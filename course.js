/* Arabic beginner course: one page per lesson (دَرْس) with words, grammar, dialogue, a Kitab page to copy, and games. */
window.Course = (() => {
"use strict";
let C;
const LS = () => window.COURSE || [], TY = () => window.COURSE_TYPES || {};
const st = () => { const s = (C.S().course ||= {}); s.done ||= {}; if (s.de === undefined) s.de = true; s.role ||= "both"; return s; };
const esc = s => C.esc(s);
const TABS = [["words", "📝 Wörter"], ["grammar", "📘 Grammatik"], ["dialog", "💬 Dialog"], ["kitab", "📖 Kitab-Seite"], ["play", "🎮 Üben"]];

// Read aloud with the phone's Arabic voice.
let voice = null;
const pick = () => { const v = speechSynthesis.getVoices(); voice = v.find(x => /^ar(-|_)SA/i.test(x.lang)) || v.find(x => /^ar/i.test(x.lang)) || null; };
if ("speechSynthesis" in window) { pick(); speechSynthesis.addEventListener?.("voiceschanged", pick); }
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/[·…/]/g, " "));
  u.lang = voice ? voice.lang : "ar-SA"; if (voice) u.voice = voice; u.rate = 0.75;
  speechSynthesis.speak(u);
}

// Words for the games: "X / Y" pairs become two cards.
function gameEntries(les) {
  const out = [];
  les.words.forEach(([ar, de]) => {
    const a = ar.split(" / "), d = de.replace(/\s*\(.*?\)\s*/g, " ").trim().split(" / ");
    if (a.length > 1 && a.length === d.length) a.forEach((x, i) => out.push({ q: d[i].trim(), a: x.trim() }));
    else out.push({ q: de.replace(/\s*\(.*?\)\s*$/, "").trim(), a: ar });
  });
  return out;
}

// One word for the Kitab page: coloured parts, German below.
const tyColor = t => TY()[t] ? `var(--ty-${t}, ${TY()[t].color})` : "inherit";
const wordBlock = w => `<span class="kb"><span class="kb-ar" dir="rtl">${w.s.map(([txt, ty]) => `<span style="color:${tyColor(ty)}">${esc(txt)}</span>`).join("")}</span><span class="kb-de" dir="ltr">${esc(w.d)}</span></span>`;
const legend = () => `<div class="k-legend">${Object.entries(TY()).map(([k, x]) => `<span><i style="background:${tyColor(k)}"></i>${esc(x.name)} · ${x.pen}</span>`).join("")}</div>`;

function freemode() {
  st().activeJ = null; C.save();
  C.setBar(`<a class="btn ghost small" href="#/course">← Kurs</a>`);
  const s = st();
  C.app.innerHTML = `<div class="course-home">
    <div class="hero"><div><h1>🔓 Freemode</h1><p class="muted">Alle Lektionen sind offen. Lerne in deinem Tempo, ohne Karte und ohne Prüfung.</p></div></div>
    <div class="lvl-grid">${LS().map(l => `<a class="lvl ${s.done[l.n] ? "done" : ""}" href="#/course/${l.n}">
      <span class="lvl-n">${l.n}</span><span class="lvl-ic">${l.icon}</span><b class="ar-t" dir="rtl">${l.ar}</b><small>${esc(l.de)}</small>${s.done[l.n] ? `<span class="tick">✓</span>` : ""}</a>`).join("")}
      <div class="lvl soon"><span class="lvl-n">${LS().length + 1}</span><b>Nächste Lektion</b><small>kommt mit dem nächsten Dars dazu</small></div></div>
    <h2 style="margin-top:28px">📖 Quran-Wörter</h2>
    <div class="lvl-grid">${QS().map(q => `<a class="lvl q" href="#/course/q/${q.key}"><span class="lvl-ic">${q.key === "nisa" ? "🌸" : "📖"}</span>
      <b>${esc(q.key === "nisa" ? "An-Nisa: Top 10" : q.de.replace(/^.*?Liste \d+:\s*/, ""))}</b><small>${esc(q.key === "nisa" ? "Sura 4" : `${q.sec}% des Quran · Liste ${q.n}`)} · ${q.words.length} Wörter</small></a>`).join("")}</div>
  </div>`;
}

function lesson(n, tab) {
  const les = LS().find(l => l.n === n); if (!les) return home();
  tab = TABS.some(x => x[0] === tab) ? tab : "words";
  if (tab === "play") {
    return Games.open({ title: les.de, icon: "📗", back: `#/course/${n}`, kn: "Deutsch", tg: "Arabisch", entries: () => gameEntries(les) });

  }
  const s = st();
  const backTo = s.activeJ && s.activeJ.n === String(n) && jById(s.activeJ.id) ? `#/course/j/${s.activeJ.id}/${n}` : "#/course/free";
  C.setBar(`<a class="btn ghost small" href="${backTo}">← ${backTo.includes("/j/") ? "Mission" : "Lektionen"}</a>`);
  C.app.innerHTML = `<div class="lvl-page course">
    <div class="lvl-title"><span class="lvl-n big">${n}</span><div><h1 dir="rtl" class="ar-t">${les.ar}</h1><div class="muted">${les.icon} ${esc(les.de)}</div></div></div>
    ${s.activeJ && s.activeJ.n === String(n) && jById(s.activeJ.id) ? `<a class="mission-back" href="#/course/j/${s.activeJ.id}/${n}">🗺️ Zurück zur Mission</a>` : ""}
    <p class="muted" style="margin-top:-4px">${esc(les.intro || "")}</p>
    <div class="c-tabs">${TABS.map(([k, label]) => `<a class="${k === tab ? "on" : ""}" href="#/course/${n}/${k}">${label}</a>`).join("")}</div>
    <div id="cBody"></div>
    <div class="row" style="justify-content:center;margin-top:24px">
      <button class="btn ${s.done[n] ? "" : "primary"}" id="cDone">${s.done[n] ? "✓ Lektion geschafft (rückgängig)" : "✓ Lektion geschafft"}</button></div>
  </div>`;
  C.$("#cDone").onclick = () => { if (s.done[n]) delete s.done[n]; else s.done[n] = true; C.save(); lesson(n, tab); };
  ({ words: tWords, grammar: tGrammar, dialog: tDialog, kitab: tKitab })[tab](les);
}

function tWords(les) {
  C.$("#cBody").innerHTML = `<div class="vocab">${les.words.map(([ar, de, ty], i) => `<div class="voc c-voc" style="border-left:4px solid ${TY()[ty] ? tyColor(ty) : "var(--line)"}" data-i="${i}">
    <button class="say">🔊</button><span class="v-de">${esc(de)}</span><span class="v-ar" dir="rtl">${esc(ar)}</span></div>`).join("")}</div>${legend()}`;
  C.$("#cBody").querySelectorAll(".voc").forEach(r => r.querySelector(".say").onclick = () => speak(les.words[+r.dataset.i][0]));
}

function tGrammar(les) {
  C.$("#cBody").innerHTML = les.grammar.map(g => `<div class="step gram">
    <h3>${esc(g.title)}</h3><div class="gram-ar" dir="rtl">${esc(g.ar || "")}</div>
    ${g.text ? `<p>${esc(g.text)}</p>` : ""}
    ${g.rows ? `<div class="gram-rows">${g.rows.map(([a, d, ex]) => `<div class="gr"><b dir="rtl">${esc(a)}</b><span>${esc(d)}</span><span class="gr-ex" dir="rtl">${esc(ex)}</span></div>`).join("")}</div>` : ""}
  </div>`).join("");
}

function tDialog(les) {
  const s = st(), [pa, pb] = les.people;
  const isMine = sp => s.role === "both" ? sp === "A" : (s.role === sp);
  const draw = () => {
    C.$("#cBody").innerHTML = `<div class="dlg-tools">
        <span>Ich bin:</span><div class="seg" id="cRole">
          <button data-v="A" class="${s.role === "A" ? "on" : ""}">${esc(pa[1])}</button><button data-v="B" class="${s.role === "B" ? "on" : ""}">${esc(pb[1])}</button><button data-v="both" class="${s.role === "both" ? "on" : ""}">beide</button></div>
        <label class="toggle"><input type="checkbox" id="cDe" ${s.de ? "checked" : ""}> Deutsch</label>
        <label class="toggle"><input type="checkbox" id="cOther" ${s.hideOther ? "checked" : ""}> Partner verdecken</label>
        <label class="toggle"><input type="checkbox" id="cMine" ${s.hideMine ? "checked" : ""}> Meine Zeilen verdecken</label>
      </div>
      <div class="chat">${les.dialog.map(([sp, ar, de], i) => {
        const mine = isMine(sp), hidden = (mine && s.hideMine) || (!mine && s.hideOther);
        const who = sp === "A" ? pa : pb;
        return `<div class="bub ${mine ? "mine" : "other"} ${hidden ? "hid" : ""}" data-i="${i}">
          <div class="bub-who">${esc(who[1])} · <span dir="rtl">${esc(who[0])}</span></div>
          <div class="bub-ar" dir="rtl">${esc(ar)}</div>${s.de ? `<div class="bub-de">${esc(de)}</div>` : ""}
          <button class="say">🔊</button></div>`; }).join("")}</div>
      ${les.extra ? `<h3 style="margin-top:24px">Weitere Sätze von der Tafel</h3><div class="vocab">${les.extra.map(([ar, de], i) => `<div class="voc" data-x="${i}"><button class="say">🔊</button><span class="v-de">${esc(de)}</span><span class="v-ar" dir="rtl">${esc(ar)}</span></div>`).join("")}</div>` : ""}`;
    C.$("#cRole").querySelectorAll("button").forEach(b => b.onclick = () => { s.role = b.dataset.v; C.save(); draw(); });
    C.$("#cDe").onchange = e => { s.de = e.target.checked; C.save(); draw(); };
    C.$("#cOther").onchange = e => { s.hideOther = e.target.checked; C.save(); draw(); };
    C.$("#cMine").onchange = e => { s.hideMine = e.target.checked; C.save(); draw(); };
    C.$("#cBody").querySelectorAll(".bub").forEach(b => b.onclick = e => {
      if (e.target.closest(".say")) return speak(les.dialog[+b.dataset.i][1]);
      if (b.classList.contains("hid")) b.classList.replace("hid", "shown");
    });
    C.$("#cBody").querySelectorAll("[data-x]").forEach(r => r.querySelector(".say").onclick = () => speak(les.extra[+r.dataset.x][0]));
  };
  draw();
}

function tKitab(les) {
  const [pa, pb] = les.people;
  C.$("#cBody").innerHTML = `<div class="row" style="justify-content:flex-end;margin-bottom:8px"><button class="btn small" id="kPrint">🖨 Drucken</button></div>
    <p class="muted reveal-tip">👆 Tippe auf ein Wort, dann siehst du die deutsche Bedeutung. Beim Drucken steht alles da.</p>
    <div class="kitab-print reveal">${legend()}
      <h2 class="ar-t" dir="rtl" style="text-align:center">${les.ar}</h2>
      ${les.dialog.map(([sp, , de, words]) => `<div class="k-line"><div class="k-who" dir="rtl">${esc((sp === "A" ? pa : pb)[0])}:</div>
        <div class="k-words" dir="rtl">${words.map(wordBlock).join("")}</div><div class="k-tr">${esc(de)}</div></div>`).join("")}
      ${les.extra ? `<h3 style="margin-top:22px">Weitere Sätze</h3>${les.extra.map(([, de, words]) => `<div class="k-line"><div class="k-words" dir="rtl">${words.map(wordBlock).join("")}</div><div class="k-tr">${esc(de)}</div></div>`).join("")}` : ""}
    </div>`;
  C.$("#kPrint").onclick = () => { document.body.classList.add("print-kitab"); window.print(); setTimeout(() => document.body.classList.remove("print-kitab"), 500); };
}


// ================= Journey: a map where lessons unlock one after another =================
const s0 = () => st();
// The road: Dars 1, Quran list 1, Dars 2, Quran list 2 … The An-Nisa stop comes right after the 5th Quran list.
const QS = () => window.QURAN_STOPS || [];
function STOPS() {
  const D = LS(), Q = QS().filter(q => q.key !== "nisa"), nisa = QS().find(q => q.key === "nisa"), out = [];
  const dars = l => ({ key: String(l.n), kind: "dars", les: l, title: l.de.replace(/^Dars \d+:\s*/, ""), ar: l.ar, icon: l.icon, tag: `Dars ${l.n}` });
  const quran = q => ({ key: q.key, kind: "quran", q, title: q.key === "nisa" ? "An-Nisa: Top 10" : q.de.replace(/^.*?Liste \d+:\s*/, ""), ar: q.ar || "", icon: q.key === "nisa" ? "🌸" : "📖",
    tag: q.key === "nisa" ? "Sura 4" : `${q.sec}% · Liste ${q.n}` });
  for (let i = 0; i < Math.max(D.length, Q.length); i++) {
    if (D[i]) out.push(dars(D[i]));
    if (Q[i]) out.push(quran(Q[i]));
    if (i === 4 && nisa) out.push(quran(nisa));
  }
  if (nisa && Q.length < 5) out.push(quran(nisa));
  return out;
}
const stopBy = k => STOPS().find(x => x.key === String(k));
const stopEntries = x => gameEntries(x.kind === "dars" ? x.les : { words: x.q.words });
const J = () => (C.S().journeys ||= []);
const jById = id => J().find(j => j.id === id);
const cloud = () => window.LN && LN.cloud;
const AV = ["🧔", "🧕", "👳", "🧑"];

// Players of a journey: solo, two on one phone, or two online.
function players(j) {
  if (j.mode === "solo") return [{ key: "me", name: "Du", av: AV[0] }];
  if (j.mode === "local2") return [{ key: "p1", name: j.names[0] || "Spieler 1", av: AV[0] }, { key: "p2", name: j.names[1] || "Spieler 2", av: AV[1] }];
  const info = j.memberInfo || {};
  return (j.members || []).map((uid, i) => ({ key: uid, name: ((info[uid] || {}).name || "?").split(" ")[0], photo: (info[uid] || {}).photo, av: AV[i % AV.length], me: uid === C.myUid() }));
}
const starsOf = (j, k, key) => ((j.progress || {})[k] || {})[key] || 0;
const passed = (j, k) => { const ps = players(j); return ps.length > 0 && ps.every(p => starsOf(j, k, p.key) >= 1); };
const posOf = k => STOPS().findIndex(x => x.key === String(k)) + 1;
const unlocked = (j, k) => { const L = STOPS(), i = posOf(k) - 1; return i === 0 || (i > 0 && passed(j, L[i - 1].key)); };
const currentLevel = j => { const L = STOPS(); for (let i = 0; i < L.length; i++) if (!passed(j, L[i].key)) return i + 1; return L.length + 1; };
const totalStars = j => players(j).reduce((a, p) => a + STOPS().reduce((b, x) => b + starsOf(j, x.key, p.key), 0), 0);
function setStars(j, n, key, stars) {
  n = String(n); j.progress ||= {}; j.progress[n] ||= {};
  if (stars <= (j.progress[n][key] || 0)) return;
  j.progress[n][key] = stars; C.save();
  if (j.mode === "online" && cloud()) cloud().edit(j.id, ["progress", n, key], stars);
}
const avatar = p => p.photo ? `<img class="jav" src="${esc(p.photo)}" alt="" title="${esc(p.name)}" referrerpolicy="no-referrer">` : `<span class="jav" title="${esc(p.name)}">${p.av}</span>`;
const starRow = k => `<span class="stars">${[1, 2, 3].map(i => `<i class="${i <= k ? "on" : ""}">★</i>`).join("")}</span>`;

function home() {
  st().activeJ = null; C.save();
  C.setBar(`<a class="btn ghost small" href="#/">← Notizbücher</a>`);
  const js = J();
  C.app.innerHTML = `<div class="course-home">
    <div class="j-hero"><div class="j-title">📗 Arabisch-Anfängerkurs</div><p>Fusha nach der Tafel, Dars für Dars, und nach jedem Dars eine Quran-Station mit den häufigsten Wörtern. Starte eine Reise und schalte Level für Level frei, allein oder zu zweit.</p>
      <div class="j-actions"><a class="btn j-big" href="#/course/new">🗺️ Neue Reise starten</a><a class="btn j-big ghosty" href="#/course/free">🔓 Freemode</a></div></div>
    ${js.length ? `<h2>Deine Reisen</h2><div class="pair-grid">${js.map(j => { const ps = players(j), cur = currentLevel(j); return `<a class="pair-card j-card" href="#/course/map/${j.id}">
      <div class="pc-top"><span class="pc-ic">${j.mode === "solo" ? "👤" : j.mode === "local2" ? "📱" : "🌐"}</span><div><b>${esc(ps.map(p => p.name).join(" & ") || "Reise")}</b>
      <small class="muted">${j.mode === "solo" ? "1 Spieler" : j.mode === "local2" ? "2 Spieler · ein Handy" : (j.members || []).length < 2 ? "2 Spieler online · wartet auf Mitspieler" : "2 Spieler online"}</small></div></div>
      <div class="progress"><i style="width:${Math.min(cur - 1, STOPS().length) / STOPS().length * 100}%"></i></div>
      <small class="muted">${cur > STOPS().length ? "Alle Level geschafft 🏆" : `Level ${cur} von ${STOPS().length}`} · ⭐ ${totalStars(j)}</small></a>`; }).join("")}</div>` : ""}
  </div>`;
}

function newJourney() {
  C.setBar(`<a class="btn ghost small" href="#/course">← Kurs</a>`);
  C.app.innerHTML = `<div class="setup"><h1>🗺️ Neue Reise</h1><p class="muted">Wie wollt ihr spielen?</p>
    <div class="j-modes">
      <button class="j-mode" data-m="solo"><span>👤</span><b>1 Spieler</b><small>Du allein, Level für Level.</small></button>
      <button class="j-mode" data-m="local2"><span>📱</span><b>2 Spieler auf einem Handy</b><small>Ihr sitzt zusammen. Bei der Prüfung seid ihr abwechselnd dran, beide müssen bestehen.</small></button>
      <button class="j-mode" data-m="online"><span>🌐</span><b>2 Spieler online</b><small>Lade jemanden per Link ein. Jeder spielt auf seinem Handy, das nächste Level öffnet sich, wenn ihr beide bestanden habt.</small></button>
    </div><div id="jExtra"></div></div>`;
  C.app.querySelectorAll(".j-mode").forEach(b => b.onclick = async () => {
    const m = b.dataset.m, id = "j" + Math.random().toString(36).slice(2, 9);
    if (m === "solo") { J().push({ id, mode: "solo", progress: {}, created: Date.now() }); C.save(); return (location.hash = `#/course/map/${id}`); }
    if (m === "local2") {
      C.$("#jExtra").innerHTML = `<div class="step"><h3>Wie heißt ihr?</h3><div class="row"><input class="field" id="n1" placeholder="Spieler 1" style="max-width:200px"><input class="field" id="n2" placeholder="Spieler 2" style="max-width:200px"></div>
        <button class="btn primary" id="go2" style="margin-top:12px">Reise starten →</button></div>`;
      C.$("#go2").onclick = () => { J().push({ id, mode: "local2", names: [C.$("#n1").value.trim() || "Spieler 1", C.$("#n2").value.trim() || "Spieler 2"], progress: {}, created: Date.now() }); C.save(); location.hash = `#/course/map/${id}`; };
      return C.$("#n1").focus();
    }
    if (!C.myUid() || !cloud()) { alert("Melde dich zuerst oben rechts mit Google an, dann kannst du jemanden einladen."); cloud() && cloud().signIn(); return; }
    try { await cloud().createJourney(id); } catch (e) { console.warn(e); return alert("Das hat nicht geklappt: " + (e.code || e.message)); }
    location.hash = `#/course/map/${id}`; setTimeout(() => invite(jById(id)), 300);
  });
}

function invite(j) {
  if (!j || !j.inviteCode) return;
  const link = `${location.origin}${location.pathname}#/join/${j.id}/${j.inviteCode}`, msg = "Lass uns zusammen die Arabisch-Reise spielen:";
  const m = C.modal(`<h2>🌐 Mitspieler einladen</h2><p class="muted">Schick diesen Link. Nach der Anmeldung mit Google seid ihr zusammen auf der Karte. Ein Level öffnet sich, wenn ihr beide das Level davor bestanden habt.</p>
    <div class="row" style="flex-wrap:nowrap"><input class="field" id="invLink" readonly value="${esc(link)}"><button class="btn primary" id="copyLink">Kopieren</button></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="shareLink">📤 Teilen</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(msg + " " + link)}">💬 WhatsApp</a>
    <button class="btn ghost" id="closeM" style="margin-left:auto">Schließen</button></div>`);
  m.querySelector("#closeM").onclick = C.closeModal;
  m.querySelector("#copyLink").onclick = async e => { try { await navigator.clipboard.writeText(link); } catch { m.querySelector("#invLink").select(); document.execCommand("copy"); } e.target.textContent = "Kopiert!"; };
  m.querySelector("#shareLink").onclick = () => navigator.share ? navigator.share({ title: "Lingo Notebook", text: msg, url: link }).catch(() => {}) : m.querySelector("#copyLink").click();
}

// The world map: a winding path through the desert, one stop per lesson.
const DECO = ["🌴", "🐪", "🕌", "⛰️", "🌵", "🏜️", "⛺", "🌙", "🐫", "🌴"];
function viewMap(id) {
  const j = jById(id); if (!j) return home();
  st().activeJ = null; C.save();
  const L = STOPS(), ps = players(j), cur = currentLevel(j);
  C.setBar(`<a class="btn ghost small" href="#/course">← Kurs</a>${j.mode === "online" && j.owner === C.myUid() ? `<button class="btn small" id="jInv">🌐 Einladen</button>` : ""}
    <div class="menu" id="jmenu"><button class="btn small ghost" id="jmenuBtn">⋯</button><div class="menu-list"><button data-a="del" style="color:var(--red)">🗑 Reise ${j.mode === "online" && j.owner !== C.myUid() ? "verlassen" : "löschen"}</button></div></div>`);
  const STEP = 150, TOP = 160, H = TOP + (L.length + 1) * STEP + 60;
  const xs = [50, 76, 50, 24];
  const pts = [...L.map((l, i) => [xs[i % 4], TOP + i * STEP]), [xs[L.length % 4], TOP + L.length * STEP]];
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], my = (y0 + y1) / 2; d += ` C ${x0} ${my}, ${x1} ${my}, ${x1} ${y1}`; }
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const deco = Array.from({ length: Math.round(H / 90) }, (_, i) => { const left = rnd() < .5; return `<span class="deco" style="top:${60 + i * 90 + rnd() * 40}px;${left ? "left" : "right"}:${2 + rnd() * 8}%">${DECO[i % DECO.length]}</span>`; }).join("");
  const waiting = j.mode === "online" && (j.members || []).length < 2;
  C.app.innerHTML = `<div class="j-map-wrap">
    <div class="j-map-head"><div class="j-players">${ps.map(p => `<span class="jp">${avatar(p)}<b>${esc(p.name)}</b></span>`).join('<span class="amp">&amp;</span>')}</div>
      <div class="muted">⭐ ${totalStars(j)} · ${cur > L.length ? "Alle Level geschafft 🏆" : `Level ${cur}`}</div>
      ${waiting ? `<div class="wait-box" style="margin-top:10px">⏳ Dein Mitspieler ist noch nicht dabei. <button class="btn small primary" id="jInv2">🌐 Link senden</button></div>` : ""}</div>
    <div class="j-map" style="height:${H}px">
      <svg class="j-path" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${d}" /></svg>
      ${deco}
      <div class="j-start" style="top:${TOP - 135}px">🏁 Start</div>
      ${L.map((l, i) => {
        const [x, y] = pts[i], open = unlocked(j, l.key), done = passed(j, l.key), here = i + 1 === cur;
        return `<button class="j-node ${l.kind === "quran" ? "qn" : ""} ${l.key === "nisa" ? "nisa" : ""} ${done ? "done" : open ? "open" : "locked"} ${here ? "here" : ""}" style="left:${x}%;top:${y}px" data-n="${l.key}">
          <span class="jn-num">${open ? (l.kind === "quran" ? l.icon : i + 1) : "🔒"}</span>
          <span class="jn-label"><small class="jn-tag">${esc(l.tag)}</small><b>${esc(l.title)}</b>${ps.map(p => `<span class="jn-st">${ps.length > 1 ? `${p.av}` : ""}${starRow(starsOf(j, l.key, p.key))}</span>`).join("")}</span>
          ${here ? `<span class="jn-av">${ps.map(avatar).join("")}</span>` : ""}
        </button>`; }).join("")}
      <div class="j-node soon" style="left:${pts[L.length][0]}%;top:${pts[L.length][1]}px"><span class="jn-num">🏆</span><span class="jn-label"><b>Nächster Dars</b><small>kommt bald</small></span></div>
    </div></div>`;
  C.app.querySelectorAll(".j-node[data-n]").forEach(b => b.onclick = () => {
    const n = b.dataset.n, prev = STOPS()[posOf(n) - 2];
    if (!unlocked(j, n)) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); return toast(`🔒 ${ps.length > 1 ? "Schafft" : "Schaffe"} zuerst ${prev ? `„${prev.title}“` : "das Level davor"}${ps.length > 1 ? " (beide)" : ""}.`); }
    location.hash = `#/course/j/${j.id}/${n}`;
  });
  const inv = () => invite(j); [C.$("#jInv"), C.$("#jInv2")].forEach(b => b && (b.onclick = inv));
  const jm = C.$("#jmenu"); C.$("#jmenuBtn").onclick = e => { e.stopPropagation(); jm.classList.toggle("open"); };
  document.addEventListener("click", () => jm.classList.remove("open"), { once: true });
  jm.querySelector("[data-a=del]").onclick = () => {
    if (!confirm("Diese Reise wirklich entfernen?")) return;
    if (j.mode === "online" && cloud()) cloud().deleteShared(j).catch(e => console.warn(e));
    C.S().journeys = J().filter(x => x !== j); C.save(); location.hash = "#/course";
  };
  const here = C.app.querySelector(".j-node.here"); if (here) setTimeout(() => here.scrollIntoView({ behavior: "smooth", block: "center" }), 150);
}
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

// Mission page of one level: learn, then pass the exam.
function mission(id, n) {
  n = String(n);
  const j = jById(id), x = stopBy(n);
  if (!j || !x) return home();
  if (!unlocked(j, n)) return (location.hash = `#/course/map/${id}`);
  const s = st(); s.activeJ = { id, n }; C.save();
  const ps = players(j), seen = ((j.seen ||= {})[n] ||= {}), pos = posOf(n);
  C.setBar(`<a class="btn ghost small" href="#/course/map/${id}">← Karte</a>`);
  if (x.kind === "quran") return qMission(j, x, ps, seen, pos);
  const les = x.les;
  const steps = [["words", "📝", "Wörter lernen", `${les.words.length} Wörter mit 🔊 anhören`], ["grammar", "📘", "Grammatik lesen", `${les.grammar.length} kurze Erklärungen`],
    ["dialog", "💬", "Dialog sprechen", ps.length > 1 ? `${ps[0].name} spricht ${les.people[0][1]}, ${ps[1].name} spricht ${les.people[1][1]}. Danach Rollen tauschen.` : "Laut nachsprechen, dann deine Zeilen verdecken"],
    ["kitab", "📖", "Ins Kitab schreiben", "Die Sätze Wort für Wort abschreiben (freiwillig)"]];
  C.app.innerHTML = `<div class="lvl-page">
    <div class="lvl-title"><span class="lvl-n big">${pos}</span><div><h1 dir="rtl" class="ar-t">${les.ar}</h1><div class="muted">${les.icon} ${esc(les.de)}</div></div></div>
    <div class="j-scores">${ps.map(p => `<span>${avatar(p)} ${esc(p.name)} ${starRow(starsOf(j, n, p.key))}</span>`).join("")}</div>
    <h2>🎯 Mission</h2>
    <div class="m-steps">${steps.map(([k, ic, t, d], i) => `<a class="m-step ${seen[k] ? "done" : ""}" href="#/course/${n}/${k}" data-k="${k}"><span class="m-n">${seen[k] ? "✓" : i + 1}</span><span class="m-ic">${ic}</span><div><b>${t}</b><small>${esc(d)}</small></div><span>›</span></a>`).join("")}</div>
    <button class="btn primary j-exam" id="exam">🏆 Prüfung starten</button>
    <p class="muted" style="text-align:center;font-size:.85rem">10 Fragen zu den Wörtern. Ab 7 richtigen ist das Level geschafft: ⭐ 7–8 · ⭐⭐ 9 · ⭐⭐⭐ alle 10${ps.length > 1 ? (j.mode === "local2" ? ". Ihr seid abwechselnd dran, beide müssen bestehen." : ". Jeder macht die Prüfung auf seinem Handy.") : ""}.</p>
  </div>`;
  C.app.querySelectorAll(".m-step").forEach(a => a.addEventListener("click", () => { seen[a.dataset.k] = true; C.save(); }));
  C.$("#exam").onclick = () => exam(j, x);
}
function qMission(j, x, ps, seen, pos) {
  const n = x.key, ws = x.q.words;
  C.app.innerHTML = `<div class="lvl-page">
    <div class="lvl-title"><span class="lvl-n big q">${pos}</span><div><h1>${x.icon} ${esc(x.title)}</h1><div class="muted">${esc(x.q.de)}</div></div></div>
    <div class="j-scores">${ps.map(p => `<span>${avatar(p)} ${esc(p.name)} ${starRow(starsOf(j, n, p.key))}</span>`).join("")}</div>
    <h2>🎯 Mission</h2>
    <div class="m-steps">${[["words", "📖", "Wörter mit Ayat lernen", `${ws.length} Wörter, jedes mit einer farbigen Ayah zum Anhören (al-Husary)`], ["story", "📜", "Geschichte lesen", AN(n) ? `„${AN(n).story.de}“, mit den Wörtern der Liste` : "kommt bald"], ["games", "🎮", "Spiele", "Lücken, Satzbau, Farben, Übersetzen, Memory, Quiz, Schreiben"]]
      .map(([k, ic, t, d], i) => `<a class="m-step ${seen[k] ? "done" : ""}" href="#/course/q/${n}/${k}" data-k="${k}"><span class="m-n">${seen[k] ? "✓" : i + 1}</span><span class="m-ic">${ic}</span><div><b>${t}</b><small>${esc(d)}</small></div><span>›</span></a>`).join("")}</div>
    <button class="btn primary j-exam" id="exam">🏆 Prüfung starten</button>
    <p class="muted" style="text-align:center;font-size:.85rem">10 Fragen zu den Wörtern. Ab 7 richtigen ist das Level geschafft: ⭐ 7–8 · ⭐⭐ 9 · ⭐⭐⭐ alle 10${ps.length > 1 ? (j.mode === "local2" ? ". Ihr seid abwechselnd dran, beide müssen bestehen." : ". Jeder macht die Prüfung auf seinem Handy.") : ""}.</p>
  </div>`;
  C.app.querySelectorAll(".m-step").forEach(a => a.addEventListener("click", () => { seen[a.dataset.k] = true; C.save(); }));
  C.$("#exam").onclick = () => exam(j, x);
}

// A Quran stop: the words with one ayah each, played in al-Husary's recitation.
let qAudio = null;
function playAyah(ref, btn) {
  const [su, ay] = ref.split(":").map(Number); if (!su || !ay) return;
  if (qAudio) { qAudio.pause(); document.querySelectorAll(".q-play.on").forEach(b => b.classList.remove("on")); if (qAudio.ref === ref) return (qAudio = null); }
  qAudio = new Audio(`https://everyayah.com/data/Husary_128kbps/${String(su).padStart(3, "0")}${String(ay).padStart(3, "0")}.mp3`); qAudio.ref = ref;
  btn && btn.classList.add("on"); qAudio.onended = () => { btn && btn.classList.remove("on"); qAudio = null; };
  qAudio.play().catch(() => { btn && btn.classList.remove("on"); toast("Audio geht gerade nicht, bist du online?"); });
}
// ---- Colour-coded words: "seg/type+seg/type=German", words split by " | ", * marks a word of the list.
const AN = k => (window.QURAN_ANNOT || {})[k];
function parseA(str) {
  return String(str || "").split(" | ").map(tok => {
    tok = tok.trim(); if (!tok.includes("/")) return { punct: tok };
    const star = tok.includes("*"); tok = tok.replace(/\*/g, "");
    const eq = tok.indexOf("="), segs = (eq < 0 ? tok : tok.slice(0, eq)).split("+").map(x => { const i = x.lastIndexOf("/"); return [x.slice(0, i), x.slice(i + 1)]; });
    let gl = eq < 0 ? "" : tok.slice(eq + 1), li = null;
    const at = gl.match(/@(\d+)$/); if (at) { li = +at[1]; gl = gl.slice(0, at.index); }   // "@n": this is list word n (for words written the same, like مَكَان and مَكَانَ)
    return { star, gl, li, segs, ar: segs.map(z => z[0]).join("") };
  });
}
const colAr = segs => segs.map(([txt, ty]) => `<span style="color:${tyColor(ty)}">${esc(txt)}</span>`).join("");
// German under a word. A word of the list shows the meaning from the list (bold); if it carries more (like بِ + noun), the meaning in the sentence comes below.
const deHtml = w => w.lm ? `<b class="lm">${esc(w.lm)}</b>${w.segs.length > 1 && w.gl ? `<br>${esc(w.gl)}` : ""}` : esc(w.gl);
const tokBlock = (w, de = true, extra = "") => w.punct ? `<span class="kb kb-p"><span class="kb-ar">${esc(w.punct)}</span></span>`
  : `<span class="kb ${extra} ${w.lm ? "has-lm" : ""}"><span class="kb-ar" dir="rtl">${colAr(w.segs)}</span>${de ? `<span class="kb-de" dir="ltr">${deHtml(w)}</span>` : ""}</span>`;
// Find the list word inside a token. Compared as a bare skeleton: no vowels, no article, no alif, so ٱلْكِتَٰبِ matches كِتَاب and شَدِيدًا matches شَدِيد.
// Three passes, strictest first: (0) with vowels, (1) without vowels, (2) bare skeleton without alif. Each also tries the word without the article.
const MARKS = /[ۖ-ۭـ]/g, VOW = /[ً-ٰٟ]/g;
const ALIAS = { "نبين": "نبيين", "دود": "دوود", "توريه": "توره" };   // Mushaf spellings: ٱلنَّبِيِّـۧنَ, دَاوُۥدَ, ٱلتَّوْرَىٰةَ
function formsOf(t, pass) {
  let x = String(t).normalize("NFC").replace(MARKS, "").replace(/ٱ/g, "ا").replace(/[\u064B-\u0650\u0652]+$/, "");   // drop the last vowel (case ending), keep a shadda
  if (pass >= 1) x = x.replace(/\u0670/g, "ا").replace(VOW, "").replace(/ءا|آ/g, "ا").replace(/ى/g, "ي");
  if (pass >= 2) x = x.replace(/ء(?=ا)/g, "").replace(/[أإآ]/g, "ا");
  const fin = y => pass < 2 ? y : (ALIAS[y = y.replace(/ا/g, "").replace(/ى/g, "ي").replace(/ة$|ت$/, "ه").replace(/و(?=ه$)/, "").replace(/[ءؤئ]/g, "").trim()] || y);
  const m = x.match(/^و?[ً-ْ]*(?:[بكف][ً-ْ]*)?ال[ً-ْ]*(.+)$/) || x.match(/^و?[ً-ْ]*ل[ً-ْ]*ل[ً-ْ]*(.+)$/);
  return [fin(x), m ? fin(m[1]) : null].filter(y => y && (pass < 2 || y.length >= 2));
}
const varsOf = (ar, pass) => ar.replace(/[()]/g, " / ").split(/\s*[\/…]\s*|\s+/).flatMap(v => formsOf(v, pass)).filter(Boolean);
function tokParts(w) { const segs = w.segs.map(z => z[0]), parts = [w.ar]; for (let i = 0; i < segs.length; i++) for (let j = i + 1; j <= segs.length; j++) parts.push(segs.slice(i, j).join("")); return parts; }
function listMeaning(x, w, only, maxPass = 2) {
  if (!w.segs) return null;
  if (w.li != null && x.q.words[w.li]) return x.q.words[w.li][1];
  const ws = only != null ? [x.q.words[only]] : [...x.q.words].sort((a, b) => /…/.test(a[0]) - /…/.test(b[0])), parts = tokParts(w);
  for (let pass = 0; pass <= maxPass; pass++) {
    const forms = new Set(parts.flatMap(t => formsOf(t, pass)));
    for (const [ar, de] of ws) if (varsOf(ar, pass).some(v => forms.has(v))) return de;
  }
  return null;
}
// In an ayah only the list word it belongs to is marked: strict matches first, the loose skeleton only if nothing strict was found.
const markList = (x, ws, only) => {
  if (only == null) return ws.map(w => { if (w.segs && w.star) { const m = listMeaning(x, w); if (m) w.lm = m; } return w; });
  for (let maxPass = 0; maxPass <= 2; maxPass++) { const hits = ws.filter(w => w.segs && listMeaning(x, w, only, maxPass)); if (hits.length) { hits.forEach(w => w.lm = x.q.words[only][1]); break; } }
  return ws;
};
const lineHtml = (str, de = true, x = null, only = null) => `<div class="k-words" dir="rtl">${(x ? markList(x, parseA(str), only) : parseA(str)).map(w => tokBlock(w, de)).join("")}</div>`;
const plainAr = str => parseA(str).map(w => w.punct || w.ar).join(" ").replace(/ ([.،؟!:])/g, "$1");
const shuffleA = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// All words of a stop for Memory, Quiz and Writing: the list words plus nouns and verbs from the story and the ayat.
function bigEntries(x) {
  const a = AN(x.key), out = stopEntries(x), seen = new Set(out.map(e => Games.norm(e.a)));
  if (!a) return out;
  [...a.ex, ...a.story.lines.map(l => l[0])].forEach(str => parseA(str).forEach(w => {
    if (!w.segs || w.segs.length !== 1 || !["n", "v"].includes(w.segs[0][1]) || !w.gl || w.ar.length < 3) return;
    const k = Games.norm(w.ar); if (seen.has(k)) return; seen.add(k); out.push({ q: w.gl, a: w.ar });
  }));
  return out;
}

const QTABS = [["words", "📖 Wörter & Ayat"], ["story", "📜 Geschichte"], ["games", "🎮 Spiele"]];
function quranPage(key, tab) {
  const x = stopBy(key); if (!x || x.kind !== "quran") return home();
  const s = st(), inJ = s.activeJ && s.activeJ.n === x.key && jById(s.activeJ.id);
  const back = inJ ? `#/course/j/${s.activeJ.id}/${x.key}` : "#/course/free", here = `#/course/q/${x.key}`;
  if (tab === "play") return Games.open({ title: x.title, icon: x.icon, back: `${here}/games`, kn: "Deutsch", tg: "Arabisch", entries: () => stopEntries(x) });
  if (tab === "playall") return Games.open({ title: x.title + " · alle Wörter", icon: x.icon, back: `${here}/games`, kn: "Deutsch", tg: "Arabisch", entries: () => bigEntries(x) });
  if (["gap", "order", "colors", "trans"].includes(tab)) return qGame(x, tab);
  tab = QTABS.some(t => t[0] === tab) ? tab : "words";
  C.setBar(`<a class="btn ghost small" href="${back}">← ${inJ ? "Mission" : "Lektionen"}</a>`);
  C.app.innerHTML = `<div class="lvl-page course">
    <div class="lvl-title"><span class="lvl-n big q">${x.icon}</span><div><h1>${esc(x.title)}</h1><div class="muted">${esc(x.q.de)}</div></div></div>
    <div class="c-tabs">${QTABS.map(([k, l]) => `<a class="${k === tab ? "on" : ""}" href="${here}/${k}">${l}</a>`).join("")}</div>
    <div id="qBody"></div></div>`;
  ({ words: qWords, story: qStory, games: qGames })[tab](x);
}

function qWords(x) {
  const a = AN(x.key), ts = a ? a.t.split(" ") : [], nisa = x.key === "nisa";
  C.$("#qBody").innerHTML = `<p class="muted">${nisa ? "Die 10 Wörter, die in Sura An-Nisa am häufigsten vorkommen, gezählt mit allen Formen und Vorsilben (وَ, فَ, بِ, لِ, ٱلْ). Kleine Wörter wie مِنْ, فِي, إِنَّ sind hier weggelassen, die kennst du schon aus den 50%-Listen. Jede Beispiel-Ayah stammt aus An-Nisa." : "Tippe ▶ und hör die Ayah von al-Husary, 🔊 spricht nur das Wort."}</p>${legend()}
    <div class="q-words">${x.q.words.map(([ar, de, ref, exAr, exDe, note, cnt], i) => `<div class="q-word" data-i="${i}" style="border-left-color:${tyColor(ts[i])}">
      <div class="q-top">${cnt ? `<span class="q-rank">${i + 1}</span>` : ""}<span class="q-ar" dir="rtl" style="color:${tyColor(ts[i])}">${esc(ar)}</span><span class="q-de">${esc(de)}</span>${cnt ? `<span class="q-cnt">≈ ${cnt}×</span>` : ""}<button class="say">🔊</button></div>
      ${exAr ? `<div class="q-ex"><button class="q-play" data-ref="${esc(ref)}">▶</button><div style="flex:1" class="${st().qshow ? "" : "reveal"}">${a && a.ex[i] ? lineHtml(a.ex[i], true, x, i) : `<div class="q-ex-ar" dir="rtl">${esc(exAr)}</div>`}<div class="q-ex-de">${esc(exDe)} <small class="muted">(${esc(ref)})</small></div></div></div>` : ""}
      ${note ? `<small class="q-note">${esc(note)}</small>` : ""}</div>`).join("")}</div>`;
  C.app.querySelectorAll(".q-word").forEach(r => r.querySelector(".say").onclick = () => speak(x.q.words[+r.dataset.i][0].split(" / ")[0]));
  C.app.querySelectorAll(".q-play").forEach(b => b.onclick = () => playAyah(b.dataset.ref, b));
}

function qStory(x) {
  const a = AN(x.key), s = st(); if (!a) return (C.$("#qBody").innerHTML = `<p class="muted">Für diese Liste gibt es noch keine Geschichte.</p>`);
  const draw = () => {
    C.$("#qBody").innerHTML = `<div class="dlg-tools"><label class="toggle"><input type="checkbox" id="qDe" ${s.qshow ? "checked" : ""}> Deutsch immer zeigen</label>
        <label class="toggle"><input type="checkbox" id="qMark" ${s.qmark ? "checked" : ""}> Listenwörter markieren</label><button class="btn small" id="qAll">🔊 Ganze Geschichte</button></div>${legend()}
      <p class="muted reveal-tip">${s.qshow ? "" : "👆 Tippe auf ein Wort, dann siehst du die deutsche Bedeutung. Die Satzübersetzung deckst du mit einem Tipp auf den grauen Balken auf."}</p><div class="kitab-print q-story ${s.qmark ? "mark" : ""} ${s.qshow ? "" : "reveal"}">${window.STORY_ART ? `<div class="q-scene">${STORY_ART.scene(x.key)}</div>` : ""}<h2 class="ar-t" dir="rtl" style="text-align:center">${esc(a.story.ar)}</h2><p class="muted" style="text-align:center;margin-top:-8px">${esc(a.story.de)}</p>
      ${a.story.lines.map(([str, de], i) => `<div class="k-line" data-i="${i}"><div class="k-words" dir="rtl">${window.STORY_ART && STORY_ART.pic(x.key, i) ? `<span class="q-pic">${STORY_ART.pic(x.key, i)}</span>` : ""}${markList(x, parseA(str)).map(w => tokBlock(w, true, w.star ? "star" : "")).join("")}<button class="say" title="Satz vorlesen">🔊</button></div><div class="k-tr">${esc(de)}</div></div>`).join("")}</div>
      <div class="row" style="justify-content:center;margin-top:18px"><a class="btn primary" href="#/course/q/${x.key}/games">🎮 Zu den Spielen</a></div>`;
    C.$("#qDe").onchange = e => { s.qshow = e.target.checked; C.save(); draw(); };
    C.$("#qMark").onchange = e => { s.qmark = e.target.checked; C.save(); draw(); };
    C.$("#qBody").querySelectorAll(".k-line").forEach(l => l.querySelector(".say").onclick = () => speak(plainAr(a.story.lines[+l.dataset.i][0])));
    C.$("#qAll").onclick = () => speak(a.story.lines.map(l => plainAr(l[0])).join(" "));
  };
  draw();
}

const QG = { gap: ["🧩", "Lücken füllen", "Welches Listenwort fehlt in der Geschichte?"], order: ["🔀", "Satzbau", "Bring die Wörter eines Satzes in die richtige Reihenfolge."],
  colors: ["🎨", "Wortarten-Farben", "Nomen, Verb, Partikel oder Pronomen? Tipp die richtige Stiftfarbe."], trans: ["💬", "Was heißt der Satz?", "Lies den arabischen Satz und wähle die Übersetzung."] };
function qGames(x) {
  const best = (st().qbest ||= {})[x.key] || {};
  C.$("#qBody").innerHTML = `<h3>Mit der Geschichte und den Ayat</h3><div class="q-games">${Object.entries(QG).map(([k, [ic, t, d]]) => `<a class="q-game" href="#/course/q/${x.key}/${k}"><span class="q-gic">${ic}</span><div><b>${t}</b><small>${d}</small>${best[k] != null ? `<small class="q-best">Bestes Ergebnis: ${best[k]}%</small>` : ""}</div></a>`).join("")}</div>
    <h3 style="margin-top:22px">Memory, Quiz und Schreiben</h3><div class="q-games">
      <a class="q-game" href="#/course/q/${x.key}/play"><span class="q-gic">📋</span><div><b>Nur die Listenwörter</b><small>${stopEntries(x).length} Wörter</small></div></a>
      <a class="q-game" href="#/course/q/${x.key}/playall"><span class="q-gic">📚</span><div><b>Alle Wörter aus Liste, Geschichte und Ayat</b><small>${bigEntries(x).length} Wörter</small></div></a></div>`;
}

function qRounds(x, kind) {
  const a = AN(x.key); if (!a) return [];
  const lines = a.story.lines.map(([str, de]) => ({ w: parseA(str), str, de }));
  if (kind === "gap") {
    const pool = [...new Set(lines.flatMap(l => l.w.filter(w => w.star).map(w => w.ar)))];
    return shuffleA(lines.flatMap(l => l.w.map((w, i) => w.star ? { l, i } : null).filter(Boolean))).slice(0, 10).map(({ l, i }) => {
      const right = l.w[i].ar, wrong = shuffleA(pool.filter(p => Games.norm(p) !== Games.norm(right))).slice(0, 3);
      return { l, i, right, opts: shuffleA([right, ...wrong]) };
    });
  }
  if (kind === "order") return shuffleA(lines.filter(l => { const n = l.w.filter(w => w.segs).length; return n >= 3 && n <= 8; })).slice(0, 8).map(l => ({ l, words: l.w.filter(w => w.segs) }));
  if (kind === "trans") return shuffleA(lines).slice(0, 10).map(l => ({ l, right: l.de, opts: shuffleA([l.de, ...shuffleA(lines.filter(o => o !== l).map(o => o.de)).slice(0, 3)]) }));
  if (kind === "colors") {
    const all = [...a.ex, ...lines.map(l => l.str)].flatMap(str => parseA(str)).flatMap(w => w.segs ? w.segs.map(([t, ty]) => ({ t, ty, gl: w.gl, whole: w })) : []).filter(z => z.t.replace(/[ً-ٰٟۖ-ۭ]/g, "").length >= 2);
    const by = {}; all.forEach(z => (by[z.ty] ||= []).push(z));
    const out = []; for (let i = 0; i < 12; i++) { const types = Object.keys(by); const ty = types[i % types.length]; out.push(by[ty][Math.floor(Math.random() * by[ty].length)]); }
    return shuffleA(out);
  }
  return [];
}

let QS_ = null;
function qGame(x, kind) {
  const [ic, title] = QG[kind], rounds = qRounds(x, kind);
  C.setBar(`<a class="btn ghost small" href="#/course/q/${x.key}/games">← Spiele</a>`);
  if (!rounds.length) return (C.app.innerHTML = `<div class="g-page"><p class="muted">Für diese Liste gibt es noch keine Geschichte.</p></div>`);
  QS_ = { x, kind, rounds, i: 0, score: 0, picked: [] };
  qRound();
}
function qRound() {
  const g = QS_, r = g.rounds[g.i], [ic, title] = QG[g.kind];
  if (!r) return qEnd();
  const head = `<div class="g-head"><span>${ic} ${title}</span><span>${g.i + 1} / ${g.rounds.length}</span><span>✓ ${g.score}</span></div>`;
  let body = ""; const pic = window.STORY_ART && r.l ? STORY_ART.pic(g.x.key, AN(g.x.key).story.lines.findIndex(l => l[0] === r.l.str)) : "";
  const picHtml = pic ? `<div class="q-gpic">${pic}</div>` : "";
  if (g.kind === "gap") body = `${picHtml}<div class="k-words q-big" dir="rtl">${r.l.w.map((w, i) => i === r.i ? `<span class="kb gapbox"><span class="kb-ar">＿＿</span><span class="kb-de">${esc(listMeaning(g.x, w) || w.gl)}</span></span>` : tokBlock(w)).join("")}</div>
      <p class="k-tr" style="text-align:center">${esc(r.l.de)}</p><div class="q-opts">${r.opts.map(o => `<button class="q-opt ar" data-v="${esc(o)}" dir="rtl">${esc(o)}</button>`).join("")}</div>`;
  if (g.kind === "trans") body = `${picHtml}<div class="k-words q-big" dir="rtl">${r.l.w.map(w => tokBlock(w, false)).join("")}</div><button class="btn small" id="qSay" style="display:block;margin:6px auto">🔊 Anhören</button>
      <div class="q-opts col">${r.opts.map(o => `<button class="q-opt" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  if (g.kind === "colors") body = `<p class="muted" style="text-align:center">Welche Wortart ist das markierte Stück? Bedeutung: <b>${esc(r.gl)}</b></p>
      <div class="q-color-word" dir="rtl">${r.whole.segs.map(([t]) => `<span class="${t === r.t ? "hl" : "dim"}">${esc(t)}</span>`).join("")}</div>
      <div class="q-opts">${Object.entries(TY()).map(([k, v]) => `<button class="q-opt colb" data-v="${k}" style="--c:${tyColor(k)}"><i></i>${esc(v.name)}<small>${esc(v.pen)}</small></button>`).join("")}</div>`;
  if (g.kind === "order") {
    g.picked = [];
    body = `<p class="k-tr" style="text-align:center;font-size:1rem">${esc(r.l.de)}</p><div class="q-slot k-words" dir="rtl" id="qSlot"></div>
      <div class="q-tiles" dir="rtl" id="qTiles">${shuffleA(r.words.map((w, i) => i)).map(i => `<button class="q-tile" data-i="${i}">${colAr(r.words[i].segs)}</button>`).join("")}</div>
      <div class="row" style="justify-content:center"><button class="btn ghost small" id="qUndo">↶ Zurück</button></div>`;
  }
  C.app.innerHTML = `<div class="g-page qg">${head}${body}<div id="qFb"></div></div>`;
  if (g.kind === "trans") { C.$("#qSay").onclick = () => speak(plainAr(r.l.str)); }
  const next = ok => { if (ok) g.score++; const fb = C.$("#qFb"); fb.innerHTML = `<div class="q-fb ${ok ? "ok" : "no"}">${ok ? "✓ Richtig!" : `✗ Richtig ist: <b dir="rtl">${esc(g.kind === "colors" ? TY()[r.ty].name : g.kind === "order" ? plainAr(r.l.str) : r.right)}</b>`}</div><button class="btn primary" id="qNext">Weiter →</button>`; C.$("#qNext").onclick = () => { g.i++; qRound(); }; C.$("#qNext").focus(); };
  if (g.kind !== "order") C.app.querySelectorAll(".q-opt").forEach(b => b.onclick = () => {
    if (C.$("#qNext")) return;
    const ok = g.kind === "colors" ? b.dataset.v === r.ty : b.dataset.v === r.right;
    b.classList.add(ok ? "good" : "bad");
    if (!ok) C.app.querySelectorAll(".q-opt").forEach(o => { if (g.kind === "colors" ? o.dataset.v === r.ty : o.dataset.v === r.right) o.classList.add("good"); });
    if (g.kind === "gap" && ok) speak(r.right);
    next(ok);
  });
  if (g.kind === "order") {
    const slot = C.$("#qSlot");
    const redraw = () => { slot.innerHTML = g.picked.map(i => tokBlock(r.words[i], false)).join("") || `<span class="muted" style="font-size:.85rem">Tippe die Wörter unten in der richtigen Reihenfolge (von rechts nach links)</span>`;
      C.app.querySelectorAll(".q-tile").forEach(t => t.disabled = g.picked.includes(+t.dataset.i)); };
    redraw();
    C.app.querySelectorAll(".q-tile").forEach(t => t.onclick = () => {
      if (C.$("#qNext")) return; g.picked.push(+t.dataset.i); redraw();
      if (g.picked.length === r.words.length) { const ok = g.picked.map(i => r.words[i].ar).join(" ") === r.words.map(w => w.ar).join(" "); slot.classList.add(ok ? "good" : "bad"); if (ok) speak(plainAr(r.l.str)); next(ok); }
    });
    C.$("#qUndo").onclick = () => { if (C.$("#qNext")) return; g.picked.pop(); redraw(); };
  }
}
function qEnd() {
  const g = QS_, pct = Math.round(g.score / g.rounds.length * 100), b = ((st().qbest ||= {})[g.x.key] ||= {});
  const rec = b[g.kind] == null || pct > b[g.kind]; if (rec) { b[g.kind] = pct; C.save(); }
  C.app.innerHTML = `<div class="g-page end"><div class="g-trophy">${pct >= 70 ? "🏆" : "💪"}</div><h2>${g.score} / ${g.rounds.length}</h2><p class="muted">${QG[g.kind][1]}${rec ? " · neuer Rekord!" : ""}</p>
    <div class="row" style="justify-content:center;margin-top:18px"><button class="btn" id="qAgain">↻ Nochmal</button><a class="btn primary" href="#/course/q/${g.x.key}/games">🎮 Andere Spiele</a></div></div>`;
  C.$("#qAgain").onclick = () => qGame(g.x, g.kind);
}
const starsFor = (score, total) => { const p = score / total; return p >= 1 ? 3 : p >= .9 ? 2 : p >= .7 ? 1 : 0; };
function exam(j, x) {
  const ps = players(j), n = x.key, pos = posOf(n);
  const myKey = j.mode === "online" ? C.myUid() : null;
  const src = { title: `Prüfung · ${x.title}`, icon: "🏆", back: `#/course/j/${j.id}/${n}`, kn: "Deutsch", tg: "Arabisch", entries: () => stopEntries(x),
    onQuit: () => mission(j.id, n),
    onFinish: res => {
      const results = j.mode === "local2" ? ps.map((p, i) => ({ p, score: res.players[i].score })) : [{ p: ps.find(p => p.key === (myKey || "me")) || ps[0], score: res.players[0].score }];
      results.forEach(r => { r.stars = starsFor(r.score, res.total); if (r.stars) setStars(j, n, r.p.key, r.stars); });
      const allPassed = passed(j, n), next = STOPS()[pos];
      C.app.innerHTML = `<div class="g-page end"><div class="g-trophy">${results.every(r => r.stars) ? "🏆" : "💪"}</div>
        ${results.map(r => `<div class="ex-res"><b>${avatar(r.p)} ${esc(r.p.name)}</b><span>${r.score} / ${res.total}</span>${starRow(r.stars)}<small>${r.stars ? "Bestanden!" : "Noch nicht bestanden, ab 7 richtigen."}</small></div>`).join("")}
        ${allPassed ? `<h2>${next ? `🔓 Level ${pos + 1} ist frei: ${esc(next.title)}` : "🎉 Alle Level geschafft!"}</h2>` : j.mode === "online" && results[0].stars ? `<p class="muted">Sobald dein Mitspieler auch bestanden hat, öffnet sich Level ${pos + 1}.</p>` : ""}
        <div class="row" style="justify-content:center;margin-top:18px"><button class="btn" id="again">↻ Nochmal</button><a class="btn primary" href="#/course/map/${j.id}">🗺️ Zur Karte</a></div></div>`;
      C.$("#again").onclick = () => exam(j, x);
    } };
  const names = j.mode === "local2" ? ps.map(p => p.name) : [ps.find(p => p.key === (myKey || "me"))?.name || "Du"];
  Games.play(src, "quiz", { mode: j.mode === "local2" ? "hot" : "solo", dir: Math.random() < .5 ? 0 : 1, seed: Math.floor(Math.random() * 1e9), names });
}

// Live update from the online partner
function refresh(id) {
  const h = location.hash;
  if (h === `#/course/map/${id}`) viewMap(id);
  else if (h.startsWith(`#/course/j/${id}/`) && !Games.isPlaying() && C.app.querySelector(".m-steps")) mission(id, decodeURIComponent(h.split("/").pop()));
}

function route(parts) { // ["course", …]
  if (!parts[1]) return home();
  if (parts[1] === "free") return freemode();
  if (parts[1] === "new") return newJourney();
  if (parts[1] === "map") return viewMap(parts[2]);
  if (parts[1] === "j") return mission(parts[2], parts[3]);
  if (parts[1] === "q") return quranPage(parts[2], parts[3]);
  return lesson(+parts[1], parts[2]);
}
// Hidden German: a tap on a word (or on the grey sentence bar) uncovers it, a second tap covers it again.
document.addEventListener("click", e => {
  const el = e.target.closest(".reveal .kb:not(.kb-p), .reveal .k-tr, .reveal .q-ex-de");
  if (!el || e.target.closest("button")) return;
  el.classList.toggle("open");
});
return { init(ctx) { C = ctx; }, route, refresh, journeys: () => J(), jById,
  addJourney(j) { if (!jById(j.id)) J().push(j); }, removeJourney(id) { C.S().journeys = J().filter(j => j.id !== id); } };
})();
