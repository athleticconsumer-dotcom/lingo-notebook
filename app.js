/* Lingo Notebook – a fill-in-the-blanks vocabulary notebook.
   Words are shown in the language you KNOW; you write them in the language you LEARN.
   Everything is saved in this browser (localStorage). Use Backup to move it elsewhere. */
(() => {
"use strict";

// Word files store each topic as text lines "English|Deutsch|Français|Русский"; turn them into arrays and put them in reading order.
TOPICS.forEach(t => { if (typeof t.words === "string") t.words = t.words.trim().split("\n").map(l => l.split("|").map(x => x.trim())).filter(r => r.length === 4); });
if (window.TOPIC_ORDER) TOPICS.sort((a, b) => { const i = x => { const k = TOPIC_ORDER.indexOf(x.id); return k < 0 ? 999 : k; }; return i(a) - i(b); });

// ---------- Languages ----------
// Languages the words are printed in (the word list has these columns).
const KNOWN = [
  { code: "en", name: "English",  native: "English" },
  { code: "de", name: "German",   native: "Deutsch" },
  { code: "fr", name: "French",   native: "Français" },
  { code: "ru", name: "Russian",  native: "Русский" },
];
const COL = { en: 0, de: 1, fr: 2, ru: 3 };

// Languages you can learn (you write these yourself, so any language works).
const TARGETS = [
  ["Arabic (Fusha)", "العربية الفصحى", "ar"],
  ["Najdi Arabic (Saudi)", "نجدي", "ar"],
  ["Gulf Arabic", "خليجي", "ar"],
  ["Egyptian Arabic", "مصري", "ar"],
  ["Levantine Arabic", "شامي", "ar"],
  ["Algerian Darija", "دارجة جزائرية", "ar"],
  ["Moroccan Darija", "الدارجة المغربية", "ar"],
  ["English", "English", "en"],
  ["German", "Deutsch", "de"],
  ["French", "Français", "fr"],
  ["Russian", "Русский", "ru"],
  ["Spanish", "Español", ""],
  ["Italian", "Italiano", ""],
  ["Portuguese", "Português", ""],
  ["Turkish", "Türkçe", ""],
  ["Kumyk", "Къумукъ тил", ""],
  ["Chechen", "Нохчийн мотт", ""],
  ["Persian", "فارسی", ""],
  ["Urdu", "اردو", ""],
  ["Japanese", "日本語", ""],
  ["Korean", "한국어", ""],
  ["Chinese", "中文", ""],
];

// ---------- Interface text (follows the language you know) ----------
const UI = {
  en: { searchPh:"Search this notebook (word, your answer, notes)…", noHits:"Nothing found.", hits:"results", inTopic:"in", openTopic:"Open topic", noteHit:"Notes", ownHit:"own word", invite:"Invite friends", inviteTitle:"Write together", inviteText:"Send this link to a friend. After signing in with Google, they can fill in the blanks in this notebook with you, live. Next to each entry you see who wrote it.", copy:"Copy link", copied:"Copied!", shareBtn:"Share", members:"Members", you:"you", owner:"owner", remove:"Remove", newLink:"New link (the old one stops working)", leave:"Leave notebook", confirmLeave:"Leave this shared notebook?", confirmRemove:"Remove this person from the notebook?", joinTitle:"You've been invited to a notebook", joinText:"Sign in with Google to write in it together.", signInBtn:"Sign in with Google", joining:"Joining…", joinFail:"This invite link doesn't work (any more). Ask for a new one.", signInFirst:"Sign in with Google first (top right) to share a notebook.", removedMsg:"You no longer have access to a shared notebook.", sharedTag:"shared", loading:"Loading…", shareFail:"Sharing didn't work", close:"Close", inviteMsg:"Let's fill in my language notebook together:", install:"Install app", installTip:"Install Lingo Notebook on your phone: it opens like an app, with its own icon, and works offline.", installIos:"On iPhone: tap Share, then “Add to Home Screen”.", my:"My notebooks", sub:"Pick a language you know and one you want to learn. Every word appears in your language with a blank next to it. Fill the blanks and build your own dictionary, topic by topic.",
    newNb:"New notebook", known:"I know…", knownHint:"The words will be printed in this language.", learn:"I want to learn…", learnHint:"You write this language in the blanks.",
    other:"Other language…", create:"Create notebook", words:"words", filled:"filled", topics:"topics", own:"own words", contents:"Contents",
    review:"Review", back:"Back", onlyBlanks:"Show only empty blanks", ownWords:"My own words", addWord:"+ Add a word", notes:"Notes & dialogues",
    promptPh:"word", answerPh:"translation", saved:"Saved", prev:"Previous", next:"Next", print:"Print topic", printBlank:"Print empty worksheet",
    backup:"Download backup", imp:"Restore backup", del:"Delete this notebook", confirmDel:"Delete this notebook and everything you wrote in it?",
    tap:"Tap to show your answer", knew:"I knew it ✓", again:"Again ↺", finished:"Session finished", restart:"Start again", noFilled:"Fill some blanks first, then come back to review them.",
    all:"All topics", reverse:"Reverse direction", importOk:"Backup restored.", importBad:"This file is not a valid backup.", same:"Choose a different language than the one you know.",
    langName:"Language name", mastered:"mastered", leftPage:"Fill in the blanks", rightPage:"Free page", cards:"cards" },
  de: { searchPh:"Im Notizbuch suchen (Wort, deine Antwort, Notizen)…", noHits:"Nichts gefunden.", hits:"Treffer", inTopic:"in", openTopic:"Thema öffnen", noteHit:"Notizen", ownHit:"eigenes Wort", invite:"Freunde einladen", inviteTitle:"Gemeinsam schreiben", inviteText:"Schick diesen Link einem Freund. Nach der Anmeldung mit Google kann er live mit dir die Lücken in diesem Notizbuch ausfüllen. Neben jedem Eintrag siehst du, wer ihn geschrieben hat.", copy:"Link kopieren", copied:"Kopiert!", shareBtn:"Teilen", members:"Mitglieder", you:"du", owner:"Besitzer", remove:"Entfernen", newLink:"Neuer Link (der alte funktioniert dann nicht mehr)", leave:"Notizbuch verlassen", confirmLeave:"Dieses geteilte Notizbuch verlassen?", confirmRemove:"Diese Person aus dem Notizbuch entfernen?", joinTitle:"Du wurdest zu einem Notizbuch eingeladen", joinText:"Melde dich mit Google an, um gemeinsam darin zu schreiben.", signInBtn:"Mit Google anmelden", joining:"Trete bei…", joinFail:"Dieser Einladungslink funktioniert nicht (mehr). Frag nach einem neuen.", signInFirst:"Melde dich zuerst oben rechts mit Google an, um ein Notizbuch zu teilen.", removedMsg:"Du hast keinen Zugriff mehr auf ein geteiltes Notizbuch.", sharedTag:"geteilt", loading:"Lädt…", shareFail:"Teilen hat nicht geklappt", close:"Schließen", inviteMsg:"Lass uns zusammen mein Sprach-Notizbuch ausfüllen:", install:"App installieren", installTip:"Installiere Lingo Notebook auf deinem Handy: Es öffnet sich wie eine App, mit eigenem Icon, und funktioniert auch offline.", installIos:"Auf dem iPhone: Teilen antippen, dann „Zum Home-Bildschirm“.", my:"Meine Notizbücher", sub:"Wähle eine Sprache, die du kannst, und eine, die du lernen willst. Jedes Wort steht in deiner Sprache mit einer Lücke daneben. Fülle die Lücken und bau dir Thema für Thema dein eigenes Wörterbuch.",
    newNb:"Neues Notizbuch", known:"Ich kann…", knownHint:"In dieser Sprache werden die Wörter angezeigt.", learn:"Ich lerne…", learnHint:"Diese Sprache schreibst du in die Lücken.",
    other:"Andere Sprache…", create:"Notizbuch anlegen", words:"Wörter", filled:"ausgefüllt", topics:"Themen", own:"eigene Wörter", contents:"Inhalt",
    review:"Wiederholen", back:"Zurück", onlyBlanks:"Nur leere Lücken zeigen", ownWords:"Meine eigenen Wörter", addWord:"+ Wort hinzufügen", notes:"Notizen & Dialoge",
    promptPh:"Wort", answerPh:"Übersetzung", saved:"Gespeichert", prev:"Zurück", next:"Weiter", print:"Thema drucken", printBlank:"Leeres Arbeitsblatt drucken",
    backup:"Backup herunterladen", imp:"Backup wiederherstellen", del:"Notizbuch löschen", confirmDel:"Dieses Notizbuch und alles, was du hineingeschrieben hast, löschen?",
    tap:"Tippen, um deine Antwort zu sehen", knew:"Gewusst ✓", again:"Nochmal ↺", finished:"Runde beendet", restart:"Neu starten", noFilled:"Fülle zuerst ein paar Lücken aus, dann kannst du sie hier wiederholen.",
    all:"Alle Themen", reverse:"Richtung umdrehen", importOk:"Backup wiederhergestellt.", importBad:"Diese Datei ist kein gültiges Backup.", same:"Wähle eine andere Sprache als die, die du kannst.",
    langName:"Name der Sprache", mastered:"gewusst", leftPage:"Lücken ausfüllen", rightPage:"Freie Seite", cards:"Karten" },
  fr: { searchPh:"Chercher dans ce cahier (mot, ta réponse, notes)…", noHits:"Rien trouvé.", hits:"résultats", inTopic:"dans", openTopic:"Ouvrir le thème", noteHit:"Notes", ownHit:"mot perso", invite:"Inviter des amis", inviteTitle:"Écrire ensemble", inviteText:"Envoie ce lien à un ami. Après s’être connecté avec Google, il peut remplir les blancs de ce cahier avec toi, en direct. À côté de chaque entrée, tu vois qui l’a écrite.", copy:"Copier le lien", copied:"Copié !", shareBtn:"Partager", members:"Membres", you:"toi", owner:"propriétaire", remove:"Retirer", newLink:"Nouveau lien (l’ancien ne marchera plus)", leave:"Quitter le cahier", confirmLeave:"Quitter ce cahier partagé ?", confirmRemove:"Retirer cette personne du cahier ?", joinTitle:"Tu as été invité à un cahier", joinText:"Connecte-toi avec Google pour y écrire ensemble.", signInBtn:"Se connecter avec Google", joining:"Connexion au cahier…", joinFail:"Ce lien d’invitation ne marche pas (ou plus). Demande un nouveau lien.", signInFirst:"Connecte-toi d’abord avec Google (en haut à droite) pour partager un cahier.", removedMsg:"Tu n’as plus accès à un cahier partagé.", sharedTag:"partagé", loading:"Chargement…", shareFail:"Le partage n’a pas marché", close:"Fermer", inviteMsg:"Remplissons ensemble mon cahier de langue :", install:"Installer l’app", installTip:"Installe Lingo Notebook sur ton téléphone : il s’ouvre comme une app, avec sa propre icône, et marche hors ligne.", installIos:"Sur iPhone : touche Partager, puis « Sur l’écran d’accueil ».", my:"Mes cahiers", sub:"Choisis une langue que tu connais et une que tu veux apprendre. Chaque mot apparaît dans ta langue avec un blanc à côté. Remplis les blancs et construis ton propre dictionnaire, thème par thème.",
    newNb:"Nouveau cahier", known:"Je parle…", knownHint:"Les mots seront affichés dans cette langue.", learn:"J'apprends…", learnHint:"Tu écris cette langue dans les blancs.",
    other:"Autre langue…", create:"Créer le cahier", words:"mots", filled:"remplis", topics:"thèmes", own:"mots perso", contents:"Sommaire",
    review:"Réviser", back:"Retour", onlyBlanks:"Afficher seulement les blancs vides", ownWords:"Mes propres mots", addWord:"+ Ajouter un mot", notes:"Notes & dialogues",
    promptPh:"mot", answerPh:"traduction", saved:"Enregistré", prev:"Précédent", next:"Suivant", print:"Imprimer le thème", printBlank:"Imprimer une fiche vide",
    backup:"Télécharger une sauvegarde", imp:"Restaurer une sauvegarde", del:"Supprimer ce cahier", confirmDel:"Supprimer ce cahier et tout ce que tu y as écrit ?",
    tap:"Touche pour voir ta réponse", knew:"Je savais ✓", again:"Encore ↺", finished:"Série terminée", restart:"Recommencer", noFilled:"Remplis d'abord quelques blancs, puis reviens les réviser.",
    all:"Tous les thèmes", reverse:"Inverser le sens", importOk:"Sauvegarde restaurée.", importBad:"Ce fichier n'est pas une sauvegarde valide.", same:"Choisis une autre langue que celle que tu parles.",
    langName:"Nom de la langue", mastered:"maîtrisés", leftPage:"Remplis les blancs", rightPage:"Page libre", cards:"cartes" },
  ru: { searchPh:"Поиск в тетради (слово, твой ответ, заметки)…", noHits:"Ничего не найдено.", hits:"найдено", inTopic:"в", openTopic:"Открыть тему", noteHit:"Заметки", ownHit:"своё слово", invite:"Пригласить друзей", inviteTitle:"Писать вместе", inviteText:"Отправь эту ссылку другу. После входа через Google он сможет вместе с тобой заполнять пропуски в этой тетради в реальном времени. Рядом с каждой записью видно, кто её написал.", copy:"Копировать ссылку", copied:"Скопировано!", shareBtn:"Поделиться", members:"Участники", you:"ты", owner:"владелец", remove:"Удалить", newLink:"Новая ссылка (старая перестанет работать)", leave:"Выйти из тетради", confirmLeave:"Выйти из этой общей тетради?", confirmRemove:"Удалить этого человека из тетради?", joinTitle:"Тебя пригласили в тетрадь", joinText:"Войди через Google, чтобы писать в ней вместе.", signInBtn:"Войти через Google", joining:"Подключение…", joinFail:"Эта ссылка не работает. Попроси новую.", signInFirst:"Сначала войди через Google (вверху справа), чтобы поделиться тетрадью.", removedMsg:"У тебя больше нет доступа к общей тетради.", sharedTag:"общая", loading:"Загрузка…", shareFail:"Не удалось поделиться", close:"Закрыть", inviteMsg:"Давай вместе заполнять мою языковую тетрадь:", install:"Установить", installTip:"Установи Lingo Notebook на телефон: он открывается как приложение, со своей иконкой, и работает офлайн.", installIos:"На iPhone: нажми «Поделиться», затем «На экран „Домой“».", my:"Мои тетради", sub:"Выбери язык, который знаешь, и язык, который хочешь выучить. Каждое слово написано на твоём языке, а рядом пустое место. Заполняй пропуски и составляй свой словарь, тема за темой.",
    newNb:"Новая тетрадь", known:"Я знаю…", knownHint:"Слова будут показаны на этом языке.", learn:"Я учу…", learnHint:"На этом языке ты пишешь в пропусках.",
    other:"Другой язык…", create:"Создать тетрадь", words:"слов", filled:"заполнено", topics:"тем", own:"своих слов", contents:"Содержание",
    review:"Повторить", back:"Назад", onlyBlanks:"Только пустые строки", ownWords:"Мои слова", addWord:"+ Добавить слово", notes:"Заметки и диалоги",
    promptPh:"слово", answerPh:"перевод", saved:"Сохранено", prev:"Назад", next:"Дальше", print:"Распечатать тему", printBlank:"Распечатать пустой лист",
    backup:"Скачать резервную копию", imp:"Восстановить копию", del:"Удалить тетрадь", confirmDel:"Удалить эту тетрадь и всё, что ты в ней написал?",
    tap:"Нажми, чтобы увидеть ответ", knew:"Знаю ✓", again:"Ещё раз ↺", finished:"Раунд окончен", restart:"Начать заново", noFilled:"Сначала заполни несколько пропусков, потом повторяй их здесь.",
    all:"Все темы", reverse:"Обратное направление", importOk:"Копия восстановлена.", importBad:"Этот файл не является резервной копией.", same:"Выбери язык, отличный от того, который знаешь.",
    langName:"Название языка", mastered:"выучено", leftPage:"Заполни пропуски", rightPage:"Свободная страница", cards:"карточек" },
};
const COVERS = ["#2f5d9e", "#b5443a", "#3d7a4f", "#c08a2d", "#6b4c8a", "#1f6f78", "#8a4b2f", "#334155"];

// ---------- Storage ----------
const KEY = "blank-notebook-v1";
const blankState = () => ({ notebooks: [], data: {}, uiLang: guessUi() });
function guessUi() { const l = (navigator.language || "en").slice(0, 2); return UI[l] ? l : "en"; }
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || blankState(); } catch { S = blankState(); }
S.notebooks ||= []; S.data ||= {}; S.uiLang ||= guessUi();
let saveTimer;
function save(flash, fromCloud) {
  if (!fromCloud) S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.warn(e); }
  if (!fromCloud && window.LN && LN.onSave) LN.onSave(S);
  if (flash) { const el = document.querySelector(".saved"); if (el) { el.classList.add("on"); clearTimeout(saveTimer); saveTimer = setTimeout(() => el.classList.remove("on"), 1200); } }
}
const D = id => { const d = (S.data[id] ||= {}); d.answers ||= {}; d.custom ||= {}; d.notes ||= {}; d.mastered ||= {}; d.authors ||= {}; return d; };
// Shared notebooks: every change is also sent to the cloud notebook (firebase-sync.js does the sending).
const cloudEdit = (nb, path, value) => { if (nb.shared && window.LN && LN.cloud) LN.cloud.edit(nb.id, path, value); };
const myUid = () => (window.LN && LN.cloud && LN.cloud.uid()) || null;
const colorFor = uid => COVERS[[...String(uid)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % COVERS.length];
function badge(nb, tid, i) {
  if (!nb.shared) return "";
  const a = (D(nb.id).authors[tid] || {})[i];
  if (!a || a === myUid()) return "";
  const m = (nb.memberInfo || {})[a] || {};
  return ` <span class="by" style="background:${colorFor(a)}" title="${esc(m.name || "")}">${esc((m.name || "?").trim()[0] || "?")}</span>`;
}
// Text fields grow with their content, so everything written is visible without scrolling.
const grow = el => { if (!el) return; el.style.height = "auto"; el.style.height = (el.scrollHeight + el.offsetHeight - el.clientHeight + 2) + "px"; };
window.addEventListener("resize", () => document.querySelectorAll(".wl .blank, .own textarea, #notes").forEach(grow));
let refreshTopic = null; // set while a topic page is open, so live changes from friends can be shown without losing focus
const nbById = id => S.notebooks.find(n => n.id === id);

// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let L = UI[S.uiLang];
const setUi = code => { S.uiLang = UI[code] ? code : "en"; L = UI[S.uiLang]; document.documentElement.lang = S.uiLang; };
setUi(S.uiLang);
const topicName = (t, k) => t.name[COL[k]];
const word = (row, k) => row[COL[k]];

function topicStats(nb, t) {
  const d = D(nb.id), a = d.answers[t.id] || {};
  const filled = t.words.reduce((n, _, i) => n + (a[i] && a[i].trim() ? 1 : 0), 0);
  const own = (d.custom[t.id] || []).filter(c => c.p || c.a).length;
  return { filled, total: t.words.length, own };
}
function nbStats(nb) {
  let filled = 0, total = 0, own = 0;
  TOPICS.forEach(t => { const s = topicStats(nb, t); filled += s.filled; total += s.total; own += s.own; });
  const mastered = Object.keys(D(nb.id).mastered).length;
  return { filled, total, own, mastered };
}
const ring = (p, color) => {
  const r = 9, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 22 22"><circle cx="11" cy="11" r="${r}" fill="none" stroke="var(--grid)" stroke-width="3"/>
  <circle cx="11" cy="11" r="${r}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${c * p} ${c}" transform="rotate(-90 11 11)"/></svg>`;
};

// ---------- Router ----------
function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  document.body.classList.remove("print-blank");
  refreshTopic = null; closeModal();
  if (parts[0] === "join") return viewJoin(parts[1], parts[2]);
  if (parts[0] === "dialog") { setUi("de"); return DialogUI.route(location.hash); }
  if (parts[0] === "course") { setUi("de"); return Course.route(parts); }
  const nb = parts[1] && nbById(parts[1]);
  if (nb) setUi(nb.known);
  if (parts[0] === "new") return viewSetup();
  if (parts[0] === "nb" && nb) {
    if (parts[2] === "t") return viewTopic(nb, parts[3]);
    if (parts[2] === "review") return viewReview(nb, parts[3]);
    if (parts[2] === "play") return Games.view(nb, parts[3]);
    return viewNotebook(nb);
  }
  return viewHome();
}
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });

function setBar(html) { $("#barRight").innerHTML = html || ""; }

// ---------- Home ----------
function viewHome() {
  const uiPick = `<select class="field" id="uiPick" aria-label="Interface language">${KNOWN.map(k => `<option value="${k.code}" ${k.code === S.uiLang ? "selected" : ""}>${k.native}</option>`).join("")}</select>`;
  setBar(uiPick);
  $("#uiPick").onchange = e => { setUi(e.target.value); save(); viewHome(); };
  const covers = S.notebooks.map((nb, i) => {
    const s = nbStats(nb), p = s.total ? s.filled / s.total : 0;
    const known = KNOWN.find(k => k.code === nb.known);
    return `<a class="cover" href="#/nb/${nb.id}" style="background:${nb.color || COVERS[i % COVERS.length]}">
      <div class="lbl"><small>${esc(known.native)} → </small><strong dir="auto">${esc(nb.targetName)}</strong></div>
      <div class="meta">${nb.shared ? `<div class="shared-tag">👥 ${UI[nb.known].sharedTag} · ${(nb.members || []).length || 1}</div>` : ""}${s.filled} / ${s.total} ${UI[nb.known].words}${s.own ? ` · +${s.own}` : ""}<div class="mini-bar"><i style="width:${(p * 100).toFixed(1)}%"></i></div></div></a>`;
  }).join("");
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const tip = (installEvent || ios) ? `<div class="install-tip"><img src="icons/icon-192.png" alt=""><div style="flex:1;min-width:200px">${L.installTip}${!installEvent && ios ? `<br><b>${L.installIos}</b>` : ""}</div>
    ${installEvent ? `<button class="btn primary small" id="installBtn">⬇ ${L.install}</button>` : ""}</div>` : "";
  app.innerHTML = `
    <div class="hero"><div><h1>${L.my}</h1><p class="muted">${L.sub}</p></div></div>
    <div class="shelf">${covers}<a class="cover add" href="#/new"><div><span>+</span><div>${L.newNb}</div></div></a></div>
    <a class="dlg-entry" href="#/dialog"><span class="de-ic">💬</span><div><b>Dialoge üben · Arabisch A0–A1</b><small>12 Level zu zweit, angepasst an euch beide (m/w, Name, Herkunft, Arbeit, Hobbys …)</small></div><span class="de-go">→</span></a>
    <a class="dlg-entry course-entry" href="#/course"><span class="de-ic">📗</span><div><b>Arabisch-Anfängerkurs</b><small>Lektion für Lektion nach der Tafel: Wörter, Grammatik, Dialog, Kitab-Seite, Spiele</small></div><span class="de-go">→</span></a>${tip}`;
  const ib = $("#installBtn");
  if (ib) ib.onclick = async () => { installEvent.prompt(); await installEvent.userChoice; installEvent = null; viewHome(); };
}

// "Install app" button (Android/Chrome/Edge): the browser offers installation once the app qualifies.
let installEvent = null;
const onHome = () => !location.hash || location.hash === "#/" || location.hash === "#";
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvent = e; if (onHome()) viewHome(); });
window.addEventListener("appinstalled", () => { installEvent = null; if (onHome()) viewHome(); });

// ---------- Setup ----------
function viewSetup() {
  setBar(`<a class="btn ghost small" href="#/">← ${L.back}</a>`);
  let known = S.uiLang, target = null, custom = "";
  const draw = () => {
    const T = UI[known];
    app.innerHTML = `<div class="setup">
      <h1>${T.newNb}</h1>
      <div class="step"><h3><span class="num">1</span>${T.known}</h3><p class="muted">${T.knownHint}</p>
        <div class="choices">${KNOWN.map(k => `<button class="choice ${k.code === known ? "on" : ""}" data-k="${k.code}"><b>${k.native}</b><span>${k.name}</span></button>`).join("")}</div></div>
      <div class="step"><h3><span class="num">2</span>${T.learn}</h3><p class="muted">${T.learnHint}</p>
        <div class="choices">${TARGETS.map(([n, nat, code], i) => `<button class="choice ${target === i ? "on" : ""}" data-t="${i}" ${code === known ? "disabled" : ""}><b dir="auto">${esc(nat)}</b><span>${esc(n)}</span></button>`).join("")}
          <button class="choice ${target === "x" ? "on" : ""}" data-t="x"><b>${T.other}</b><span>Kumyk, Swahili, …</span></button></div>
        ${target === "x" ? `<input class="field" id="customLang" style="margin-top:12px" placeholder="${T.langName}" value="${esc(custom)}" dir="auto">` : ""}</div>
      <button class="btn primary" id="go" ${target === null ? "disabled" : ""}>${T.create} →</button></div>`;
    app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { known = b.dataset.k; if (typeof target === "number" && TARGETS[target][2] === known) target = null; draw(); });
    app.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { target = b.dataset.t === "x" ? "x" : +b.dataset.t; draw(); if (target === "x") $("#customLang").focus(); });
    const ci = $("#customLang"); if (ci) ci.oninput = e => custom = e.target.value;
    $("#go").onclick = () => {
      const name = target === "x" ? custom.trim() : TARGETS[target][0];
      if (!name) return $("#customLang")?.focus();
      const nb = { id: Math.random().toString(36).slice(2, 9), known, targetName: name, color: COVERS[S.notebooks.length % COVERS.length], created: Date.now() };
      S.notebooks.push(nb); D(nb.id); setUi(known); save();
      location.hash = `#/nb/${nb.id}`;
    };
  };
  draw();
}

// ---------- Notebook overview ----------
function notebookMenu(nb) {
  return `<a class="btn small" href="#/nb/${nb.id}/review">🃏 ${L.review}</a>
  <div class="menu" id="menu"><button class="btn small ghost" id="menuBtn" aria-label="More">⋯</button>
    <div class="menu-list"><button data-act="backup">⬇ ${L.backup}</button><button data-act="import">⬆ ${L.imp}</button><div class="sep"></div>${nb.shared && nb.owner !== myUid() ? `<button data-act="leave" style="color:var(--red)">🚪 ${L.leave}</button>` : `<button data-act="delete" style="color:var(--red)">🗑 ${L.del}</button>`}</div></div>`;
}
function wireMenu(nb) {
  const m = $("#menu"); if (!m) return;
  $("#menuBtn").onclick = e => { e.stopPropagation(); m.classList.toggle("open"); };
  document.addEventListener("click", () => m.classList.remove("open"), { once: true });
  m.querySelectorAll("[data-act]").forEach(b => b.onclick = () => {
    const act = b.dataset.act;
    if (act === "backup") downloadBackup();
    if (act === "import") $("#importFile").click();
    if (act === "delete" && confirm(L.confirmDel)) {
      if (nb.shared && LN.cloud) LN.cloud.deleteShared(nb).catch(e => console.warn(e));
      removeNotebook(nb.id); location.hash = "#/";
    }
    if (act === "leave" && confirm(L.confirmLeave)) {
      if (LN.cloud) LN.cloud.leave(nb).catch(e => console.warn(e));
      removeNotebook(nb.id); location.hash = "#/";
    }
  });
}
function viewNotebook(nb) {
  setBar(notebookMenu(nb)); wireMenu(nb);
  const s = nbStats(nb), p = s.total ? s.filled / s.total : 0;
  const known = KNOWN.find(k => k.code === nb.known);
  app.innerHTML = `
    <a class="btn ghost small" href="#/">← ${L.my}</a>
    <div class="nb-head" style="margin-top:14px"><div>
      <div class="muted" style="font-size:.85rem;letter-spacing:.06em;text-transform:uppercase">${esc(known.native)} → </div>
      <h1 dir="auto">${esc(nb.targetName)}</h1>
      <div class="progress"><i style="width:${(p * 100).toFixed(1)}%"></i></div>
      <div class="stats">
        <div class="stat"><b>${s.filled}</b><span>/ ${s.total} ${L.filled}</span></div>
        <div class="stat"><b>${s.own}</b><span>${L.own}</span></div>
        <div class="stat"><b>${s.mastered}</b><span>${L.mastered}</span></div>
        <div class="stat"><b>${TOPICS.length}</b><span>${L.topics}</span></div>
      </div></div>
      <div class="members-box">${membersRow(nb)}<button class="btn small" id="inviteBtn">👥 ${L.invite}</button></div></div>
    <div class="nb-search"><span class="ic">🔍</span><input type="search" id="nbSearch" dir="auto" placeholder="${esc(L.searchPh)}" value="${esc(nbQuery.id === nb.id ? nbQuery.q : "")}" autocomplete="off" spellcheck="false"><button class="x" id="nbSearchX" title="✕">✕</button></div>
    <div id="nbHits"></div>
    <div id="nbToc"><h2>${L.contents}</h2>
    <div class="contents">${TOPICS.map((t, i) => {
      const ts = topicStats(nb, t), tp = ts.filled / ts.total;
      return `<a class="toc ${tp === 1 ? "done" : ""}" href="#/nb/${nb.id}/t/${t.id}">
        <span class="n">${i + 1}</span><span class="ic">${t.icon}</span><span class="t">${esc(topicName(t, nb.known))}</span>
        <span class="c">${ts.filled}/${ts.total}${ts.own ? ` +${ts.own}` : ""}</span>${ring(tp, tp === 1 ? "var(--green)" : "var(--blue)")}</a>`;
    }).join("")}</div></div>`;
  $("#inviteBtn").onclick = () => openShare(nb);
  wireSearch(nb);
}

// ---------- Search inside a notebook ----------
// Finds a word in your language, your answer, your own words, your notes and topic names. Accents and Arabic vowel marks are ignored.
let nbQuery = { id: null, q: "" }, focusRow = null;
const fold = t => String(t || "").normalize("NFD").replace(/[\u0300-\u036f\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "").replace(/[ٱأإآ]/g, "ا").replace(/ى/g, "ي").replace(/ё/g, "е").toLowerCase();
function searchNotebook(nb, q) {
  const f = fold(q).trim(); if (!f) return [];
  const terms = f.split(/\s+/), hit = txt => { const x = fold(txt); return terms.every(t => x.includes(t)); };
  const d = D(nb.id), out = [];
  TOPICS.forEach(t => {
    const tn = topicName(t, nb.known);
    if (hit(tn)) out.push({ kind: "topic", t, score: 0 });
    t.words.forEach((row, i) => { const w = word(row, nb.known), a = (d.answers[t.id] || {})[i] || "";
      if (hit(w) || (a && hit(a))) out.push({ kind: "word", t, i, w, a, score: fold(w) === f || fold(a) === f ? 1 : 2 }); });
    (d.custom[t.id] || []).forEach((c, i) => { if (hit(c.p) || hit(c.a)) out.push({ kind: "own", t, i, w: c.p, a: c.a, score: 2 }); });
    const n = d.notes[t.id]; if (n && hit(n)) out.push({ kind: "note", t, n, score: 3 });
  });
  return out.sort((a, b) => a.score - b.score);
}
function wireSearch(nb) {
  const inp = $("#nbSearch"), box = $("#nbHits"), toc = $("#nbToc");
  const mark = (txt, q) => { const terms = fold(q).trim().split(/\s+/).filter(Boolean); let h = esc(txt);
    if (!terms.length) return h;
    // highlight by position in the folded text (folding keeps one char per base letter, so we map back by walking both strings)
    const src = String(txt), base = [...src].map(ch => fold(ch)), flat = base.join(""), on = new Array(src.length).fill(false);
    terms.forEach(t => { let k = flat.indexOf(t); while (k >= 0) { let pos = 0; [...src].forEach((ch, j) => { const len = base[j].length; if (pos < k + t.length && pos + len > k && len) on[j] = true; pos += len; }); k = flat.indexOf(t, k + 1); } });
    return [...src].map((ch, j) => on[j] && (j === 0 || !on[j - 1]) ? `<mark>${esc(ch)}` + (on[j + 1] ? "" : "</mark>") : on[j] ? esc(ch) + (on[j + 1] ? "" : "</mark>") : esc(ch)).join(""); };
  const draw = () => {
    const q = inp.value; nbQuery = { id: nb.id, q };
    $("#nbSearchX").style.visibility = q ? "visible" : "hidden";
    if (!q.trim()) { box.innerHTML = ""; toc.hidden = false; return; }
    toc.hidden = true;
    const res = searchNotebook(nb, q), shown = res.slice(0, 80);
    box.innerHTML = `<div class="muted hits-n">${res.length ? `${res.length} ${L.hits}` : L.noHits}</div><ul class="hits">${shown.map((r, k) => {
      const where = `<a class="hit-t" href="#/nb/${nb.id}/t/${r.t.id}" data-k="${k}">${r.t.icon} ${esc(topicName(r.t, nb.known))}</a>`;
      if (r.kind === "topic") return `<li class="hit topic"><a href="#/nb/${nb.id}/t/${r.t.id}" class="hit-big">${r.t.icon} ${mark(topicName(r.t, nb.known), q)}</a><span class="muted">${L.openTopic} →</span></li>`;
      if (r.kind === "note") { const f = fold(r.n), at = Math.max(0, f.indexOf(fold(q).trim().split(/\s+/)[0]) - 40), snip = (at ? "…" : "") + r.n.slice(at, at + 140) + (r.n.length > at + 140 ? "…" : "");
        return `<li class="hit note"><div class="hit-p">📝 ${L.noteHit}</div><div class="hit-note" dir="auto">${mark(snip, q)}</div>${where}</li>`; }
      return `<li class="hit" data-k="${k}"><div class="hit-p" dir="auto">${mark(r.w, q)}${r.kind === "own" ? ` <small class="muted">· ${L.ownHit}</small>` : ""}${Rec.html(rk(nb, r.t.id, r.kind === "own" ? "own" + r.i : r.i))}</div>
        ${r.kind === "word" ? `<textarea class="blank" rows="1" dir="auto" data-k="${k}" spellcheck="false">${esc(r.a)}</textarea>` : `<div class="hit-a" dir="auto">${mark(r.a, q)}</div>`}${where}</li>`;
    }).join("")}</ul>`;
    box.querySelectorAll("textarea.blank").forEach(ta => {
      grow(ta); const r = shown[+ta.dataset.k], d = () => D(nb.id);
      ta.addEventListener("input", () => {
        grow(ta); const filled = !!ta.value.trim(), ans = (d().answers[r.t.id] ||= {});
        if (filled) ans[r.i] = ta.value; else delete ans[r.i];
        if (nb.shared) { const au = (d().authors[r.t.id] ||= {}); if (filled) au[r.i] = myUid(); else delete au[r.i]; }
        delete d().mastered[`${r.t.id}:${r.i}`];
        save(true); cloudEdit(nb, ["answers", r.t.id, r.i], filled ? ta.value : null);
      });
      ta.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); ta.blur(); } });
    });
    box.querySelectorAll("a.hit-t").forEach(a => a.addEventListener("click", () => { const r = shown[+a.dataset.k]; focusRow = r.kind === "word" ? { tid: r.t.id, i: r.i } : null; }));
  };
  let timer; inp.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(draw, 120); });
  inp.addEventListener("keydown", e => { if (e.key === "Escape") { inp.value = ""; draw(); } });
  $("#nbSearchX").onclick = () => { inp.value = ""; draw(); inp.focus(); };
  draw();
}

function membersRow(nb) {
  if (!nb.shared) return "";
  const info = nb.memberInfo || {};
  return `<div class="avatars" title="${L.members}">${(nb.members || []).map(uid => {
    const m = info[uid] || {};
    return m.photo ? `<img src="${esc(m.photo)}" alt="" title="${esc(m.name || "")}" referrerpolicy="no-referrer" style="border-color:${colorFor(uid)}">`
      : `<span class="av" style="background:${colorFor(uid)}" title="${esc(m.name || "")}">${esc((m.name || "?")[0])}</span>`;
  }).join("")}</div>`;
}

// ---------- Sharing ----------
let modalEl = null;
function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; } }
function modal(html) {
  closeModal();
  modalEl = document.createElement("div");
  modalEl.className = "modal-bg";
  modalEl.innerHTML = `<div class="modal" role="dialog">${html}</div>`;
  modalEl.onclick = e => { if (e.target === modalEl) closeModal(); };
  document.body.appendChild(modalEl);
  return modalEl;
}
async function openShare(nb) {
  if (!myUid()) { alert(L.signInFirst); if (LN.cloud) LN.cloud.signIn(); return; }
  if (!nb.shared) {
    modal(`<p class="muted">${L.loading}</p>`);
    try { await LN.cloud.share(nb); } catch (e) { console.warn(e); closeModal(); return alert(`${L.shareFail}: ${e.code || e.message}`); }
  }
  drawShare(nb);
}
function drawShare(nb) {
  const link = `${location.origin}${location.pathname}#/join/${nb.id}/${nb.inviteCode}`;
  const isOwner = nb.owner === myUid(), info = nb.memberInfo || {};
  const m = modal(`<h2>👥 ${L.inviteTitle}</h2><p class="muted">${L.inviteText}</p>
    <div class="row" style="flex-wrap:nowrap"><input class="field" id="invLink" readonly value="${esc(link)}"><button class="btn primary" id="copyLink">${L.copy}</button></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="shareLink">📤 ${L.shareBtn}</button>
      <a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(L.inviteMsg + " " + link)}">💬 WhatsApp</a></div>
    <div class="section-lbl" style="margin-top:20px">${L.members}</div>
    <ul class="mem-list">${(nb.members || []).map(uid => { const p = info[uid] || {}; return `<li>
      ${p.photo ? `<img src="${esc(p.photo)}" alt="" referrerpolicy="no-referrer">` : `<span class="av" style="background:${colorFor(uid)}">${esc((p.name || "?")[0])}</span>`}
      <span style="flex:1">${esc(p.name || "?")}${uid === myUid() ? ` (${L.you})` : ""}${uid === nb.owner ? ` · <small class="muted">${L.owner}</small>` : ""}</span>
      ${isOwner && uid !== nb.owner ? `<button class="btn small ghost" data-rm="${uid}">${L.remove}</button>` : ""}</li>`; }).join("")}</ul>
    <div class="row" style="justify-content:space-between;margin-top:16px">
      ${isOwner ? `<button class="btn small ghost" id="newLink">↻ ${L.newLink}</button>` : "<span></span>"}
      <button class="btn small" id="closeM">${L.close}</button></div>`);
  m.querySelector("#closeM").onclick = closeModal;
  m.querySelector("#copyLink").onclick = async e => { try { await navigator.clipboard.writeText(link); } catch { m.querySelector("#invLink").select(); document.execCommand("copy"); } e.target.textContent = L.copied; };
  m.querySelector("#shareLink").onclick = () => navigator.share ? navigator.share({ title: "Lingo Notebook", text: L.inviteMsg, url: link }).catch(() => {}) : m.querySelector("#copyLink").click();
  const nl = m.querySelector("#newLink"); if (nl) nl.onclick = async () => { await LN.cloud.resetInvite(nb); drawShare(nb); };
  m.querySelectorAll("[data-rm]").forEach(b => b.onclick = async () => { if (confirm(L.confirmRemove)) { await LN.cloud.removeMember(nb, b.dataset.rm); drawShare(nb); } });
}
function viewJoin(id, code) {
  setBar("");
  const have = nbById(id);
  if (have && have.shared) return (location.hash = `#/nb/${id}`);
  if (DialogUI.pairById(id)) return (location.hash = `#/dialog/${id}`);
  if (Course.jById(id)) return (location.hash = `#/course/map/${id}`);
  const box = (inner) => app.innerHTML = `<div class="join"><img src="icons/icon-192.png" alt=""><h1>${L.joinTitle}</h1>${inner}</div>`;
  if (!LN.cloud || !LN.cloud.ready()) return box(`<p class="muted">${L.loading}</p>`);
  if (!myUid()) { box(`<p class="muted">${L.joinText}</p><button class="btn primary" id="joinIn">${L.signInBtn}</button>`); $("#joinIn").onclick = () => LN.cloud.signIn(); return; }
  box(`<p class="muted">${L.joining}</p>`);
  LN.cloud.join(id, code).then(kind => { location.hash = kind === "dialog" ? `#/dialog/${id}` : kind === "journey" ? `#/course/map/${id}` : `#/nb/${id}`; })
    .catch(e => { console.warn(e); box(`<p>${L.joinFail}</p><a class="btn" href="#/">← ${L.my}</a>`); });
}
window.addEventListener("ln-auth", () => { if (location.hash.startsWith("#/join/")) route(); else if (onHome()) viewHome(); });
function removeNotebook(id) { S.notebooks = S.notebooks.filter(n => n.id !== id); delete S.data[id]; save(); }

const rk = (nb, tid, i) => `${nb.id}|${tid}:${i}`;   // key of a recording
// ---------- Topic (the two-page spread) ----------
function viewTopic(nb, tid) {
  const idx = TOPICS.findIndex(t => t.id === tid);
  if (idx < 0) return (location.hash = `#/nb/${nb.id}`);
  const t = TOPICS[idx];
  // Always read the current data (a friend's change can replace these objects at any time).
  const d = () => D(nb.id);
  const ans = () => (d().answers[t.id] ||= {});
  const own = () => (d().custom[t.id] ||= []);
  setBar(notebookMenu(nb)); wireMenu(nb);
  const prev = TOPICS[idx - 1], next = TOPICS[idx + 1];

  app.innerHTML = `
    <div class="topic-head">
      <a class="btn ghost small" href="#/nb/${nb.id}">← ${L.contents}</a>
      <div class="row">
        <span class="saved">✓ ${L.saved}</span>
        <label class="toggle"><input type="checkbox" id="onlyBlanks" ${S.onlyBlanks ? "checked" : ""}> ${L.onlyBlanks}</label>
        <a class="btn small" href="#/nb/${nb.id}/review/${t.id}">🃏 ${L.review}</a>
        <button class="btn small" id="printBtn">🖨 ${L.print}</button>
        <button class="btn small ghost" id="printBlankBtn" title="${L.printBlank}">▢</button>
        <a class="btn small primary" href="#/nb/${nb.id}/play/${t.id}">🎮 ${{ de: "Spiele", en: "Games", fr: "Jeux", ru: "Игры" }[S.uiLang] || "Games"}</a>
      </div></div>
    <div class="spread ${S.onlyBlanks ? "hide-filled" : ""}" id="spread">
      <section class="page">
        <div class="page-title"><h2>${t.icon} ${idx + 1}. ${esc(topicName(t, nb.known))}</h2><small id="count"></small></div>
        <ul class="wl">${t.words.map((row, i) => {
          const v = ans()[i] || "";
          const w = word(row, nb.known).replace(/\(([^)]+)\)/g, "<em>($1)</em>");
          return `<li class="w ${v.trim() ? "filled" : ""}" data-i="${i}"><div class="p">${w}${badge(nb, t.id, i)}${Rec.html(rk(nb, t.id, i))}</div>
            <textarea class="blank" rows="1" dir="auto" data-i="${i}" autocomplete="off" spellcheck="false" aria-label="${esc(word(row, nb.known))}">${esc(v)}</textarea></li>`;
        }).join("")}</ul>
      </section>
      <section class="page grid-page">
        <div class="page-title"><h2>${L.rightPage}</h2><small dir="auto">${esc(nb.targetName)}</small></div>
        <div class="section-lbl">${L.ownWords}</div>
        <div id="ownList"></div>
        <button class="btn small" id="addOwn" style="margin-top:6px">${L.addWord}</button>
        <div><div class="section-lbl">${L.notes}</div></div>
        <textarea class="notes" id="notes" dir="auto" spellcheck="false">${esc(d().notes[t.id] || "")}</textarea>
      </section>
    </div>
    <div class="pager">
      ${prev ? `<a class="btn" href="#/nb/${nb.id}/t/${prev.id}">← ${prev.icon} ${esc(topicName(prev, nb.known))}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="#/nb/${nb.id}/t/${next.id}">${next.icon} ${esc(topicName(next, nb.known))} →</a>` : "<span></span>"}
    </div>`;

  const count = () => { const s = topicStats(nb, t); $("#count").textContent = `${s.filled} / ${s.total}`; };
  count();

  // Blanks: save on typing, Enter jumps to the next empty blank.
  const inputs = [...app.querySelectorAll(".wl .blank")];
  inputs.forEach((inp, k) => {
    grow(inp);
    inp.addEventListener("input", () => {
      grow(inp);
      const i = inp.dataset.i;
      const filled = !!inp.value.trim();
      if (filled) ans()[i] = inp.value; else delete ans()[i];
      if (nb.shared) { const au = (d().authors[t.id] ||= {}); if (filled) au[i] = myUid(); else delete au[i]; }
      delete d().mastered[`${t.id}:${i}`];
      save(true); count();
      cloudEdit(nb, ["answers", t.id, i], filled ? inp.value : null);
    });
    inp.addEventListener("blur", () => inp.closest(".w").classList.toggle("filled", !!inp.value.trim()));
    inp.addEventListener("keydown", e => {
      if (e.key === "Enter" || (e.key === "ArrowDown")) { e.preventDefault(); const n = inputs.slice(k + 1).find(x => x.offsetParent); n ? n.focus() : inp.blur(); }
      if (e.key === "ArrowUp") { e.preventDefault(); const n = inputs.slice(0, k).reverse().find(x => x.offsetParent); n && n.focus(); }
    });
  });
  const firstEmpty = inputs.find(i => !i.value.trim());
  if (focusRow && focusRow.tid === t.id) {
    const li = app.querySelector(`.wl .w[data-i="${focusRow.i}"]`); focusRow = null;
    if (li) { li.classList.add("flash"); setTimeout(() => li.scrollIntoView({ block: "center", behavior: "smooth" }), 50); setTimeout(() => li.classList.remove("flash"), 2600); }
  } else if (firstEmpty && matchMedia("(min-width: 821px)").matches) firstEmpty.focus({ preventScroll: true });

  $("#onlyBlanks").onchange = e => { S.onlyBlanks = e.target.checked; save(); $("#spread").classList.toggle("hide-filled", S.onlyBlanks); inputs.forEach(grow); app.querySelectorAll(".wl .w").forEach(li => li.classList.toggle("filled", !!li.querySelector(".blank").value.trim())); };

  // Own words on the free page.
  const drawOwn = () => {
    $("#ownList").innerHTML = own().map((c, i) => `<div class="own" data-o="${i}">
      <textarea class="p-in" rows="1" dir="auto" placeholder="${L.promptPh}" data-f="p">${esc(c.p)}</textarea>
      <textarea class="blank" rows="1" dir="auto" placeholder="${L.answerPh}" data-f="a">${esc(c.a)}</textarea>
      ${Rec.html(rk(nb, t.id, "own" + i))}<button class="x" title="✕">✕</button></div>`).join("");
    $("#ownList").querySelectorAll(".own").forEach(row => {
      const i = +row.dataset.o;
      row.querySelectorAll("textarea").forEach(inp => { grow(inp); inp.oninput = () => { grow(inp); own()[i][inp.dataset.f] = inp.value; save(true); cloudEdit(nb, ["custom", t.id], own()); };
        inp.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); inp.blur(); } }; });
      row.querySelector(".x").onclick = async () => { const n = own().length; own().splice(i, 1); save(true); cloudEdit(nb, ["custom", t.id], own());
        // keep each recording with its word: drop this one, move the later ones up by one
        await Rec.del(rk(nb, t.id, "own" + i)).catch(() => {}); for (let j = i + 1; j < n; j++) await Rec.move(rk(nb, t.id, "own" + j), rk(nb, t.id, "own" + (j - 1))).catch(() => {});
        drawOwn(); };
    });
  };
  drawOwn();
  $("#addOwn").onclick = () => { own().push({ p: "", a: "" }); save(); cloudEdit(nb, ["custom", t.id], own()); drawOwn(); $("#ownList .own:last-child textarea").focus(); };
  grow($("#notes"));
  $("#notes").oninput = e => { grow(e.target); d().notes[t.id] = e.target.value; save(true); cloudEdit(nb, ["notes", t.id], e.target.value); };

  // Live updates from friends: refresh everything except the field you are typing in.
  refreshTopic = id => {
    if (id !== nb.id) return;
    const focus = document.activeElement;
    inputs.forEach(inp => {
      const i = inp.dataset.i, v = ans()[i] || "", li = inp.closest(".w");
      if (inp !== focus && inp.value !== v) { inp.value = v; li.classList.toggle("filled", !!v.trim()); grow(inp); }
      const p = li.querySelector(".p"), old = p.querySelector(".by"), b = badge(nb, t.id, i);
      if (old) old.remove();
      if (b) p.insertAdjacentHTML("beforeend", b);
    });
    const n = $("#notes"); if (n && n !== focus && n.value !== (d().notes[t.id] || "")) { n.value = d().notes[t.id] || ""; grow(n); }
    if (!$("#ownList").contains(focus)) drawOwn();
    count();
  };

  $("#printBtn").onclick = () => { document.body.classList.remove("print-blank"); window.print(); };
  $("#printBlankBtn").onclick = () => { document.body.classList.add("print-blank"); window.print(); setTimeout(() => document.body.classList.remove("print-blank"), 500); };
}

// ---------- Review (flashcards from YOUR answers) ----------
function viewReview(nb, tid) {
  setBar(`<a class="btn ghost small" href="#/nb/${nb.id}${tid ? `/t/${tid}` : ""}">← ${L.back}</a>`);
  const d = D(nb.id);
  const pool = () => {
    const cards = [];
    TOPICS.filter(t => !tid || t.id === tid).forEach(t => {
      const a = d.answers[t.id] || {};
      t.words.forEach((row, i) => { if (a[i] && a[i].trim()) cards.push({ key: `${t.id}:${i}`, q: word(row, nb.known), a: a[i], t }); });
      (d.custom[t.id] || []).forEach((c, i) => { if (c.p && c.a) cards.push({ key: `${t.id}:own${i}`, q: c.p, a: c.a, t }); });
    });
    // Unmastered cards first, shuffled.
    cards.sort(() => Math.random() - .5).sort((x, y) => (!!d.mastered[x.key]) - (!!d.mastered[y.key]));
    return cards;
  };
  let deck = pool(), pos = 0, shown = false, knew = 0;
  const reverse = () => !!S.reverse;
  const topicPick = `<select class="field" id="tp"><option value="">${L.all}</option>${TOPICS.map(t => `<option value="${t.id}" ${t.id === tid ? "selected" : ""}>${t.icon} ${esc(topicName(t, nb.known))}</option>`).join("")}</select>`;

  const draw = () => {
    const head = `<h1>🃏 ${L.review}</h1>
      <div class="row" style="justify-content:center;margin-top:8px">${topicPick}
      <label class="toggle"><input type="checkbox" id="rev" ${reverse() ? "checked" : ""}> ${L.reverse}</label></div>`;
    if (!deck.length) { app.innerHTML = `<div class="review">${head}<div class="empty" style="margin-top:20px">${L.noFilled}</div></div>`; return wire(); }
    if (pos >= deck.length) {
      app.innerHTML = `<div class="review">${head}<div class="flash" style="cursor:default"><div class="q">${L.finished}</div>
        <div class="hint">${knew} / ${deck.length} ✓</div></div><button class="btn primary" id="restart">${L.restart}</button></div>`;
      wire(); $("#restart").onclick = () => { deck = pool(); pos = 0; knew = 0; shown = false; draw(); };
      return;
    }
    const c = deck[pos];
    const front = reverse() ? `<div class="a" dir="auto">${esc(c.a)}</div>` : `<div class="q">${esc(c.q)}</div>`;
    const recK = `${nb.id}|${c.key}`, recB = Rec.has(recK) ? `<div class="flash-rec">${Rec.html(recK)}</div>` : "";
    const back = (reverse() ? `<div class="q">${esc(c.q)}</div>` : `<div class="a" dir="auto">${esc(c.a)}</div>`) + recB;
    app.innerHTML = `<div class="review">${head}
      <div class="muted" style="margin-top:14px;font-size:.85rem">${pos + 1} / ${deck.length} ${L.cards}</div>
      <div class="flash" id="card"><div class="tp">${c.t.icon} ${esc(topicName(c.t, nb.known))}</div>${front}${shown ? back : `<div class="hint">${L.tap}</div>`}</div>
      <div class="row" ${shown ? "" : 'style="visibility:hidden"'}><button class="btn" id="again">${L.again}</button><button class="btn primary" id="knew">${L.knew}</button></div></div>`;
    wire();
    $("#card").onclick = () => { if (!shown) { shown = true; draw(); } };
    if (shown) {
      $("#knew").onclick = () => { d.mastered[c.key] = Date.now(); knew++; save(); pos++; shown = false; draw(); };
      $("#again").onclick = () => { delete d.mastered[c.key]; save(); deck.push(c); pos++; shown = false; draw(); };
    }
  };
  const wire = () => {
    $("#tp").onchange = e => { location.hash = `#/nb/${nb.id}/review${e.target.value ? "/" + e.target.value : ""}`; };
    $("#rev").onchange = e => { S.reverse = e.target.checked; save(); draw(); };
  };
  document.onkeydown = e => {
    if (!location.hash.includes("/review")) return (document.onkeydown = null);
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); $("#knew") && shown ? $("#knew").click() : $("#card")?.click(); }
    if (e.key === "ArrowLeft" && shown) $("#again")?.click();
    if (e.key === "ArrowRight" && shown) $("#knew")?.click();
  };
  draw();
}

// ---------- Backup ----------
function downloadBackup() {
  const blob = new Blob([JSON.stringify({ app: "blank-notebook", version: 1, saved: new Date().toISOString(), ...S }, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = `lingo-notebook-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$("#importFile").onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (!Array.isArray(j.notebooks) || typeof j.data !== "object") throw 0;
    // Merge: notebooks from the backup replace ones with the same id.
    j.notebooks.forEach(nb => { S.notebooks = S.notebooks.filter(n => n.id !== nb.id); S.notebooks.push(nb); S.data[nb.id] = j.data[nb.id] || {}; });
    save(); alert(L.importOk); location.hash = "#/"; route();
  } catch { alert(L.importBad); }
  e.target.value = "";
};

// ---------- Dialogue section (dialog.js) ----------
DialogUI.init({ S: () => S, save, setBar, esc, $, app, myUid, modal, closeModal, colorFor });
Course.init({ S: () => S, save, setBar, esc, $, app, myUid, modal, closeModal });
Games.init({ S: () => S, save, setBar, esc, $, app, myUid, D, word, topicName, lang: () => S.uiLang,
  topic: id => TOPICS.find(x => x.id === id), knownName: nb => (KNOWN.find(k => k.code === nb.known) || {}).native || nb.known });

// ---------- Bridge for cloud sync (firebase-sync.js) ----------
window.LN = {
  onSave: null,
  get: () => S,
  lang: () => S.uiLang,
  // Merge a state from the cloud with this device. Notebooks that exist on only one side are kept;
  // for notebooks on both sides, the side that was changed more recently wins.
  merge(remote) {
    if (!remote || !Array.isArray(remote.notebooks)) return S;
    const newer = (remote.updated || 0) > (S.updated || 0) ? remote : S;
    const older = newer === remote ? S : remote;
    const out = { ...older, ...newer, notebooks: [...newer.notebooks], data: { ...newer.data } };
    older.notebooks.forEach(nb => { if (!out.notebooks.some(n => n.id === nb.id)) { out.notebooks.push(nb); out.data[nb.id] = older.data[nb.id] || {}; } });
    out.updated = Math.max(remote.updated || 0, S.updated || 0);
    S = out; S.data ||= {}; setUi(S.uiLang); save(false, true); route();
    return S;
  },
  clear() { S = blankState(); save(false, true); location.hash = "#/"; route(); },
  // Shared notebooks
  ui: () => L,
  rerender() { const h = location.hash; if (h.includes("/t/") || h.includes("/review") || h.includes("/play") || h.startsWith("#/course")) return; route(); },
  markShared(id, meta) { const nb = nbById(id); if (!nb) return; Object.assign(nb, { shared: true }, meta); save(); },
  addShared(nb, data) { if (!nbById(nb.id)) S.notebooks.push(nb); LN.applyShared(nb.id, data); },
  applyShared(id, data) {
    const nb = nbById(id); if (!nb) return;
    Object.assign(nb, { shared: true, owner: data.owner, members: data.members || [], memberInfo: data.memberInfo || {}, inviteCode: data.inviteCode || nb.inviteCode, games: data.games || {},
      known: data.known || nb.known, targetName: data.targetName || nb.targetName, color: data.color || nb.color });
    const d = D(id);
    d.answers = data.answers || {}; d.authors = data.authors || {}; d.custom = data.custom || {}; d.notes = data.notes || {};
    save(false, true);
    if (refreshTopic) refreshTopic(id); else LN.rerender();
    Games.onShared(id);
  },
  removeShared(id) {
    if (Course.jById(id)) { Course.removeJourney(id); save(); alert(L.removedMsg); if (location.hash.includes(id)) location.hash = "#/course"; return; }
    if (DialogUI.pairById(id)) { DialogUI.removePair(id); save(); alert(L.removedMsg); if (location.hash.includes(id)) location.hash = "#/dialog"; else route(); return; }
    if (!nbById(id)) return; removeNotebook(id); alert(L.removedMsg); if (location.hash.includes(id)) location.hash = "#/"; else route();
  },
  addPair(p, data) { DialogUI.addPair(p); LN.applyPair(p.id, data); },
  applyPair(id, data) {
    const pair = DialogUI.pairById(id); if (!pair) return;
    Object.assign(pair, { shared: true, owner: data.owner, members: data.members || [], memberInfo: data.memberInfo || {}, inviteCode: data.inviteCode || pair.inviteCode,
      players: data.players || {}, done: data.done || {}, roles: data.roles || {}, kumyk: data.kumyk || {}, kvocab: data.kvocab || {} });
    save(false, true);
    DialogUI.refresh(id);
  },
  pairs: () => DialogUI.data().pairs,
  journeys: () => Course.journeys(),
  addJourney(j, data) { Course.addJourney(j); LN.applyJourney(j.id, data); },
  applyJourney(id, data) {
    const j = Course.jById(id); if (!j) return;
    Object.assign(j, { mode: "online", owner: data.owner, members: data.members || [], memberInfo: data.memberInfo || {}, inviteCode: data.inviteCode || j.inviteCode, progress: data.progress || {} });
    save(false, true);
    Course.refresh(id);
  },
};

route();
})();

// Dark mode button in the top bar: 🌙 switches to dark, ☀️ back to light. The choice is remembered on this device.
(function () {
  const btn = document.getElementById("themeBtn"); if (!btn) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = t => { document.documentElement.dataset.theme = t; btn.textContent = t === "dark" ? "☀️" : "🌙"; btn.title = t === "dark" ? "Heller Modus" : "Dark Mode"; if (meta) meta.content = t === "dark" ? "#12161d" : "#1f2a37"; };
  apply(document.documentElement.dataset.theme || "light");
  btn.onclick = () => { const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("ln-theme", t); } catch {} apply(t); };
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", e => { let saved; try { saved = localStorage.getItem("ln-theme"); } catch {} if (!saved) apply(e.matches ? "dark" : "light"); });
})();
