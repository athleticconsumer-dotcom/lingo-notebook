/* Recordings: record your own pronunciation next to any word and play it back.
   Audio is kept on this device in IndexedDB (it is too big for the notebook sync). */
window.Rec = (() => {
  const DB = "lingo-rec", ST = "clips", MAX = 20;   // seconds
  let db = null, keys = new Set(), cur = null, player = null;
  const T = {
    de: { rec: "Aufnehmen", stop: "Stopp", play: "Abspielen", del: "Diese Aufnahme löschen?", noMic: "Das Mikrofon geht nicht. Erlaube der App den Zugriff aufs Mikrofon (in den Browser- oder Handy-Einstellungen).", noRec: "Dieser Browser kann leider nicht aufnehmen." },
    en: { rec: "Record", stop: "Stop", play: "Play", del: "Delete this recording?", noMic: "The microphone isn't working. Allow the app to use the microphone (in your browser or phone settings).", noRec: "This browser can't record audio." },
    fr: { rec: "Enregistrer", stop: "Stop", play: "Écouter", del: "Supprimer cet enregistrement ?", noMic: "Le micro ne marche pas. Autorise l’accès au micro (réglages du navigateur ou du téléphone).", noRec: "Ce navigateur ne peut pas enregistrer." },
    ru: { rec: "Записать", stop: "Стоп", play: "Слушать", del: "Удалить эту запись?", noMic: "Микрофон не работает. Разреши приложению доступ к микрофону (в настройках браузера или телефона).", noRec: "Этот браузер не умеет записывать звук." }
  };
  const t = () => T[document.documentElement.lang] || T.de;

  const open = () => db ? Promise.resolve(db) : new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onsuccess = () => { db = r.result; res(db); };
    r.onerror = () => rej(r.error);
  });
  const tx = (mode, fn) => open().then(d => new Promise((res, rej) => { const s = d.transaction(ST, mode).objectStore(ST), r = fn(s); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const ready = tx("readonly", s => s.getAllKeys()).then(k => { keys = new Set(k); refresh(); }).catch(e => console.warn("rec db", e));

  const has = k => keys.has(k);
  const get = k => tx("readonly", s => s.get(k));
  const put = (k, blob) => tx("readwrite", s => s.put(blob, k)).then(() => { keys.add(k); });
  const del = k => tx("readwrite", s => s.delete(k)).then(() => { keys.delete(k); });
  async function move(from, to) { const b = await get(from); if (b) { await put(to, b); await del(from); } }

  function stopPlay() { if (player) { player.pause(); URL.revokeObjectURL(player.src); player = null; } document.querySelectorAll(".rec-play.on").forEach(b => b.classList.remove("on")); }
  async function play(k, btn) {
    const same = player && player.k === k; stopPlay(); if (same) return;
    const b = await get(k); if (!b) return;
    player = new Audio(URL.createObjectURL(b)); player.k = k;
    if (btn) btn.classList.add("on");
    player.onended = stopPlay; player.play().catch(stopPlay);
  }

  const mime = () => ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || "";
  async function start(k, btn) {
    if (cur) { const same = cur.k === k; stop(); if (same) return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return alert(t().noRec);
    stopPlay();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch (e) { console.warn(e); return alert(t().noMic); }
    const m = mime(), mr = new MediaRecorder(stream, m ? { mimeType: m, audioBitsPerSecond: 32000 } : undefined), parts = [];
    cur = { k, mr, stream, btn, t0: Date.now() };
    mr.ondataavailable = e => e.data.size && parts.push(e.data);
    mr.onstop = async () => {
      stream.getTracks().forEach(tr => tr.stop());
      const blob = new Blob(parts, { type: mr.mimeType || m || "audio/webm" });
      if (blob.size > 800) { await put(k, blob); }
      refresh();
    };
    mr.start();
    btn.classList.add("on");
    cur.timer = setInterval(() => { const s = Math.floor((Date.now() - cur.t0) / 1000); btn.dataset.sec = s; if (s >= MAX) stop(); }, 250);
  }
  function stop() { if (!cur) return; clearInterval(cur.timer); cur.btn.classList.remove("on"); delete cur.btn.dataset.sec; try { cur.mr.stop(); } catch {} cur = null; }

  // A pair of buttons for one entry: 🎙 records (tap again to stop), ▶ plays. Hold ▶ to delete.
  const html = k => `<span class="rec" data-rk="${k}"><button type="button" class="rec-mic" title="${t().rec}" aria-label="${t().rec}">🎙</button><button type="button" class="rec-play" title="${t().play}" aria-label="${t().play}" ${has(k) ? "" : "hidden"}>▶</button></span>`;
  function refresh(root = document) { root.querySelectorAll(".rec[data-rk]").forEach(r => { const p = r.querySelector(".rec-play"); if (p) p.hidden = !has(r.dataset.rk); }); }
  // One delegated listener for every recorder in the app.
  let pressT = null, longDone = false;
  document.addEventListener("click", e => {
    const b = e.target.closest(".rec button"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const k = b.closest(".rec").dataset.rk;
    if (b.classList.contains("rec-mic")) start(k, b);
    else if (!longDone) play(k, b);
    longDone = false;
  }, true);
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".rec .rec-play"); if (!b) return;
    longDone = false;
    pressT = setTimeout(async () => { longDone = true; const k = b.closest(".rec").dataset.rk; if (confirm(t().del)) { stopPlay(); await del(k); refresh(); } }, 700);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(ev => document.addEventListener(ev, () => clearTimeout(pressT)));
  document.addEventListener("contextmenu", e => { if (e.target.closest(".rec")) e.preventDefault(); });
  window.addEventListener("hashchange", () => { stop(); stopPlay(); });

  return { html, has, play, del, move, refresh, ready };
})();
