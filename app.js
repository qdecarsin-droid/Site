(() => {
"use strict";
const K = window.KIT;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const todayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmt = (n, d = 2) => Number(n).toLocaleString("fr-FR", { maximumFractionDigits: d, minimumFractionDigits: 0 });

/* ---------- Stockage sûr ---------- */
const store = {
  get(k, def) { try { const v = localStorage.getItem("ck:" + k); return v == null ? def : JSON.parse(v); } catch { return def; } },
  set(k, v) { try { localStorage.setItem("ck:" + k, JSON.stringify(v)); } catch { /* stockage indisponible */ } }
};

/* ---------- Toast ---------- */
let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800);
}
async function copy(text, msg = "Copié !") {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.append(ta); ta.select();
    try { document.execCommand("copy"); toast(msg); } catch { toast("Copie impossible"); }
    ta.remove();
  }
}
function download(name, content, type = "text/plain") {
  let framed = true; try { framed = window.self !== window.top; } catch { /* cadre cross-origin */ }
  if (!framed) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return;
  }
  // Dans un cadre qui bloque les téléchargements : on affiche le contenu à copier.
  $("#exportName").textContent = name;
  $("#exportText").value = content;
  $("#exportBox").hidden = false;
  $("#exportText").focus(); $("#exportText").select();
}
// Confirmation en deux clics (confirm() n'est pas disponible partout)
function confirmClick(btn, action) {
  if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.label; action(); return; }
  btn.dataset.label = btn.textContent; btn.dataset.armed = "1"; btn.textContent = "Confirmer ?";
  setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.label; } }, 3000);
}

/* ---------- Thème ---------- */
const applyTheme = t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
applyTheme(store.get("theme", null));
$("#themeBtn").addEventListener("click", () => {
  const cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  const next = cur === "dark" ? "light" : "dark";
  applyTheme(next); store.set("theme", next);
});

/* ---------- Routing ---------- */
const routes = $$(".view").map(v => v.id);
function route() {
  const id = (location.hash || "#accueil").slice(1);
  const target = routes.includes(id) ? id : "accueil";
  $$(".view").forEach(v => v.classList.toggle("active", v.id === target));
  $$(".nav a").forEach(a => a.classList.toggle("active", a.dataset.route === target));
  const active = $(`.nav a[data-route="${target}"]`);
  const nav = $(".nav");
  if (active && innerWidth < 900) nav.scrollLeft = active.offsetLeft - nav.clientWidth / 2 + active.offsetWidth / 2;
  if (target === "accueil") renderDash();
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);

/* =========================================================
   POMODORO
   ========================================================= */
const P = {
  mode: "focus", running: false, end: 0, remaining: 0, count: 0,
  dur: store.get("pomoDur", { focus: 25, short: 5, long: 15 }),
  hist: store.get("pomoHist", {}),
  timer: null
};
const ring = $("#ringFg"); const CIRC = 2 * Math.PI * 88;
ring.style.strokeDasharray = CIRC;
$("#durFocus").value = P.dur.focus; $("#durShort").value = P.dur.short; $("#durLong").value = P.dur.long;
$("#pomoAuto").checked = store.get("pomoAuto", true);
$("#pomoSound").checked = store.get("pomoSound", true);
$("#pomoTask").value = store.get("pomoTask", "");
P.remaining = P.dur[P.mode] * 60000;

const labels = { focus: "Focus", short: "Pause courte", long: "Pause longue" };
function pomoDraw() {
  const ms = P.running ? Math.max(0, P.end - Date.now()) : P.remaining;
  const s = Math.ceil(ms / 1000);
  const txt = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  $("#pomoTime").textContent = txt;
  const total = P.dur[P.mode] * 60000;
  ring.style.strokeDashoffset = CIRC * (1 - ms / total);
  ring.style.stroke = P.mode === "focus" ? "var(--accent)" : "var(--ok)";
  $("#pomoState").textContent = P.running ? (P.mode === "focus" ? "Concentration…" : "Respire 🌿") : (ms < total ? "En pause" : "Prêt ?");
  document.title = P.running ? `${txt} · ${labels[P.mode]}` : "Checkpoint";
  return ms;
}
function pomoTick() { if (pomoDraw() <= 0) pomoDone(); }
function beep() {
  if (!$("#pomoSound").checked) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, .18, .36].forEach((t, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "square"; o.frequency.value = [660, 880, 1320][i];
      g.gain.setValueAtTime(.08, ctx.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t + .16);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + .17);
    });
  } catch { /* audio indisponible */ }
}
function pomoDone() {
  pomoStop(); beep();
  if (P.mode === "focus") {
    const k = todayKey();
    P.hist[k] = P.hist[k] || { n: 0, min: 0 };
    P.hist[k].n++; P.hist[k].min += P.dur.focus;
    store.set("pomoHist", P.hist);
    P.count++;
    toast("Session terminée ! 🎉");
    setMode(P.count % 4 === 0 ? "long" : "short");
  } else { toast("Pause finie, on y retourne 💪"); setMode("focus"); }
  try { if ("Notification" in window && Notification.permission === "granted") new Notification("Checkpoint", { body: P.mode === "focus" ? "C'est reparti pour un focus." : "Pause bien méritée !" }); } catch { /* ignore */ }
  pomoStats();
  if ($("#pomoAuto").checked) pomoStart();
}
function pomoStart() {
  if (P.running) return;
  if ("Notification" in window && Notification.permission === "default") { try { Notification.requestPermission(); } catch { /* ignore */ } }
  P.running = true; P.end = Date.now() + P.remaining;
  P.timer = setInterval(pomoTick, 250); pomoTick();
  $("#pomoStart").textContent = "Pause";
  musicSync(P.mode === "focus");
}
function pomoStop() {
  if (!P.running) return;
  P.remaining = Math.max(0, P.end - Date.now()); P.running = false; clearInterval(P.timer);
  $("#pomoStart").textContent = "Reprendre"; pomoDraw();
  musicSync(false);
}
function setMode(m) {
  pomoStop(); P.mode = m; P.remaining = P.dur[m] * 60000;
  $$("#pomoModes button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
  $("#pomoStart").textContent = "Démarrer"; pomoDraw();
}
$("#pomoStart").addEventListener("click", () => P.running ? pomoStop() : pomoStart());
$("#pomoReset").addEventListener("click", () => setMode(P.mode));
$("#pomoSkip").addEventListener("click", () => { P.running = false; clearInterval(P.timer); P.remaining = 0; P.end = Date.now(); P.running = true; pomoDone(); });
$$("#pomoModes button").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
["Focus", "Short", "Long"].forEach(n => $("#dur" + n).addEventListener("change", e => {
  const key = n.toLowerCase(); const v = Math.min(180, Math.max(1, parseInt(e.target.value) || 1));
  e.target.value = v; P.dur[key] = v; store.set("pomoDur", P.dur);
  if (!P.running && P.mode === key) { P.remaining = v * 60000; pomoDraw(); }
}));
$("#pomoAuto").addEventListener("change", e => store.set("pomoAuto", e.target.checked));
$("#pomoSound").addEventListener("change", e => store.set("pomoSound", e.target.checked));
$("#pomoTask").addEventListener("input", e => store.set("pomoTask", e.target.value));
document.addEventListener("keydown", e => {
  if (location.hash !== "#focus" || e.target.matches("input, textarea, select")) return;
  if (e.code === "Space") { e.preventDefault(); P.running ? pomoStop() : pomoStart(); }
});
function pomoStats() {
  const t = P.hist[todayKey()] || { n: 0, min: 0 };
  $("#pomoDots").innerHTML = t.n ? "<i></i>".repeat(Math.min(t.n, 40)) : '<span class="muted">Aucune session pour l\'instant.</span>';
  $("#pomoTodayTxt").textContent = `${t.n} session${t.n > 1 ? "s" : ""} · ${Math.floor(t.min / 60)} h ${pad(t.min % 60)} de focus`;
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d); }
  const max = Math.max(1, ...days.map(d => (P.hist[todayKey(d)] || {}).min || 0));
  $("#pomoBars").innerHTML = days.map(d => {
    const m = (P.hist[todayKey(d)] || {}).min || 0;
    return `<div title="${m} min"><span>${m ? m : ""}</span><b style="height:${(m / max) * 80}%"></b>${d.toLocaleDateString("fr-FR", { weekday: "short" }).slice(0, 3)}</div>`;
  }).join("");
}
pomoDraw(); pomoStats();

/* =========================================================
   MUSIQUE (Spotify)
   ========================================================= */
const SP = { uri: null, ctrl: null, started: false, paused: true, api: null, apiLoading: false, want: null };
const spFramed = (() => { try { return window.self !== window.top; } catch { return true; } })();
const spIdeas = [["Lofi", "lofi study"], ["Deep Focus", "deep focus"], ["Musiques de jeux vidéo", "video game music study"], ["Synthwave", "synthwave focus"], ["Piano", "peaceful piano"], ["Bruit blanc", "white noise"]];
$("#spIdeas").innerHTML = '<span class="c-meta">Trouver une playlist :</span>' +
  spIdeas.map(([l, q]) => `<a class="chip" href="https://open.spotify.com/search/${encodeURIComponent(q)}/playlists" target="_blank" rel="noopener noreferrer">${esc(l)} ↗</a>`).join("");

// Accepte https://open.spotify.com/(intl-xx/)type/ID?si=… ou spotify:type:ID
function parseSpotify(str) {
  const s = String(str).trim();
  let m = s.match(/^spotify:(playlist|album|track|artist|episode|show):([A-Za-z0-9]{10,40})$/);
  if (!m) m = s.match(/^https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]{10,40})/);
  return m ? { type: m[1], id: m[2] } : null;
}
function musicSync(play) {
  if (!SP.uri || !$("#spSync").checked) return;
  SP.want = play;
  if (!SP.ctrl) return;
  try {
    if (play) { SP.started ? SP.ctrl.resume() : SP.ctrl.play(); SP.started = true; }
    else if (SP.started) SP.ctrl.pause();
  } catch { /* lecteur indisponible */ }
}
function spPlainIframe(t) {
  $("#spPlayer").innerHTML = `<iframe title="Lecteur Spotify" src="https://open.spotify.com/embed/${t.type}/${t.id}?utm_source=generator&theme=0" width="100%" height="352" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
}
function spLoadApi(cb) {
  if (SP.api) return cb(SP.api);
  const prev = window.onSpotifyIframeApiReady;
  window.onSpotifyIframeApiReady = api => { SP.api = api; if (prev) prev(api); cb(api); };
  if (SP.apiLoading) return;
  SP.apiLoading = true;
  const sc = document.createElement("script");
  sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true;
  sc.onerror = () => { SP.apiLoading = false; cb(null); };
  document.head.append(sc);
}
function spRender() {
  const t = SP.uri && parseSpotify(SP.uri);
  $("#spClear").hidden = !t;
  $("#spSyncWrap").hidden = !t || spFramed;
  if (!t) { $("#spPlayer").innerHTML = ""; $("#spNote").textContent = "Astuce : connecte-toi à Spotify dans ce navigateur pour écouter les titres en entier (sinon, extraits de 30 s)."; SP.ctrl = null; return; }
  const open = `https://open.spotify.com/${t.type}/${t.id}`;
  if (spFramed) {
    // Dans un aperçu intégré (ex : claude.ai), les lecteurs externes sont bloqués : on propose d'ouvrir Spotify.
    $("#spPlayer").innerHTML = `<a class="sp-open" href="${open}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1ed760"/><path d="M9.5 7.5v9l7-4.5z" fill="#000"/></svg><span><b>Ouvrir dans Spotify</b><small>${t.type} · ${t.id}</small></span></a>`;
    $("#spNote").textContent = "Cette version du site ne peut pas afficher le lecteur Spotify. La musique s'ouvre dans Spotify ; sur le site en ligne (GitHub Pages ou en local), le lecteur s'affiche ici et suit le minuteur.";
    return;
  }
  $("#spNote").textContent = "Le lecteur suit le minuteur si la case est cochée. Connecte-toi à Spotify dans ce navigateur pour écouter les titres en entier.";
  const holder = document.createElement("div");
  $("#spPlayer").innerHTML = ""; $("#spPlayer").append(holder);
  SP.ctrl = null; SP.started = false;
  const uri = `spotify:${t.type}:${t.id}`;
  const fallback = setTimeout(() => { if (!SP.ctrl) spPlainIframe(t); }, 6000);
  spLoadApi(api => {
    if (!api) { clearTimeout(fallback); spPlainIframe(t); return; }
    api.createController(holder, { uri, width: "100%", height: 352 }, ctrl => {
      clearTimeout(fallback);
      SP.ctrl = ctrl;
      ctrl.addListener("playback_update", e => { SP.paused = e.data.isPaused; if (!e.data.isPaused) SP.started = true; });
      if (SP.want) musicSync(true);
    });
  });
}
$("#spForm").addEventListener("submit", e => {
  e.preventDefault();
  const t = parseSpotify($("#spUrl").value);
  if (!t) return toast("Lien Spotify non reconnu");
  SP.uri = `spotify:${t.type}:${t.id}`; store.set("spUri", SP.uri); spRender(); toast("Musique chargée 🎧");
});
$("#spClear").addEventListener("click", () => { SP.uri = null; store.set("spUri", null); $("#spUrl").value = ""; spRender(); });
$("#spSync").checked = store.get("spSync", true);
$("#spSync").addEventListener("change", e => store.set("spSync", e.target.checked));
SP.uri = store.get("spUri", null);
if (SP.uri) { const t = parseSpotify(SP.uri); if (t) $("#spUrl").value = `https://open.spotify.com/${t.type}/${t.id}`; }
spRender();

/* =========================================================
   DEADLINES
   ========================================================= */
let DL = store.get("deadlines", []);
let dlFilter = "todo";
const saveDL = () => { store.set("deadlines", DL); renderDL(); };
(function defaultDate() {
  const d = new Date(); d.setDate(d.getDate() + 7); d.setHours(23, 59, 0, 0);
  $("#dlDate").value = `${todayKey(d)}T23:59`;
})();
function until(ts) {
  const diff = ts - Date.now(); const a = Math.abs(diff);
  const d = Math.floor(a / 864e5), h = Math.floor(a % 864e5 / 36e5), m = Math.floor(a % 36e5 / 6e4);
  const s = d > 0 ? `${d} j ${h} h` : h > 0 ? `${h} h ${pad(m)} min` : `${m} min`;
  return { txt: diff < 0 ? `en retard de ${s}` : `dans ${s}`, late: diff < 0, soon: diff >= 0 && diff < 2 * 864e5 };
}
function renderDL() {
  const list = DL.filter(x => dlFilter === "all" || (dlFilter === "done" ? x.done : !x.done))
    .sort((a, b) => a.done - b.done || a.date - b.date);
  const ul = $("#dlList");
  if (!list.length) { ul.innerHTML = `<li class="empty">${dlFilter === "done" ? "Rien de terminé pour l'instant." : "Aucune deadline. Profite (ou ajoute ton prochain rendu) !"}</li>`; return; }
  ul.innerHTML = list.map(x => {
    const u = until(x.date);
    const when = new Date(x.date).toLocaleString("fr-FR", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    return `<li class="card dl-item${x.done ? " done" : ""}" data-p="${x.prio}" data-id="${x.id}">
      <input type="checkbox" ${x.done ? "checked" : ""} aria-label="Terminé">
      <div><div class="dl-title">${esc(x.title)}</div><div class="dl-meta">${esc(x.type)} · ${when}</div></div>
      <div class="dl-count ${x.done ? "" : u.late ? "late" : u.soon ? "soon" : ""}">${x.done ? "✓ fait" : u.txt}</div>
      <button class="icon-btn" aria-label="Supprimer" title="Supprimer">✕</button></li>`;
  }).join("");
}
$("#dlForm").addEventListener("submit", e => {
  e.preventDefault();
  const date = new Date($("#dlDate").value).getTime();
  if (!$("#dlTitle").value.trim() || isNaN(date)) return;
  DL.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: $("#dlTitle").value.trim(), type: $("#dlType").value, date, prio: +$("#dlPrio").value, done: false });
  $("#dlTitle").value = ""; saveDL(); toast("Deadline ajoutée");
});
$("#dlList").addEventListener("click", e => {
  const li = e.target.closest(".dl-item"); if (!li) return;
  const item = DL.find(x => x.id === li.dataset.id);
  if (e.target.matches("input")) { item.done = e.target.checked; saveDL(); }
  if (e.target.matches(".icon-btn")) { DL = DL.filter(x => x !== item); saveDL(); toast("Supprimée"); }
});
$$("#dlFilter button").forEach(b => b.addEventListener("click", () => {
  dlFilter = b.dataset.f; $$("#dlFilter button").forEach(x => x.classList.toggle("on", x === b)); renderDL();
}));
$("#dlExport").addEventListener("click", () => download("deadlines.json", JSON.stringify(DL, null, 2), "application/json"));
$("#dlImport").addEventListener("change", async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!Array.isArray(data)) throw 0;
    const clean = data.filter(x => x && typeof x.title === "string" && Number.isFinite(+x.date)).map(x => ({
      id: String(x.id || Math.random().toString(36).slice(2)), title: x.title.slice(0, 100), type: String(x.type || "Rendu").slice(0, 20),
      date: +x.date, prio: [1, 2, 3].includes(+x.prio) ? +x.prio : 2, done: !!x.done }));
    const ids = new Set(DL.map(x => x.id));
    DL = DL.concat(clean.filter(x => !ids.has(x.id))); saveDL(); toast(`${clean.length} deadline(s) importée(s)`);
  } catch { toast("Fichier invalide"); }
  e.target.value = "";
});
$("#dlIcs").addEventListener("click", () => {
  const items = DL.filter(x => !x.done); if (!items.length) return toast("Rien à exporter");
  const d = t => new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const e = s => s.replace(/[\\;,]/g, m => "\\" + m).replace(/\n/g, "\\n");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Checkpoint//FR", "CALSCALE:GREGORIAN",
    ...items.flatMap(x => ["BEGIN:VEVENT", `UID:${x.id}@checkpoint`, `DTSTAMP:${d(Date.now())}`, `DTSTART:${d(x.date - 36e5)}`, `DTEND:${d(x.date)}`,
      `SUMMARY:${e(`[${x.type}] ${x.title}`)}`, "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${e(x.title)}`, "END:VALARM", "END:VEVENT"]),
    "END:VCALENDAR"].join("\r\n");
  download("deadlines.ics", ics, "text/calendar"); toast("Fichier .ics prêt (rappel la veille)");
});
renderDL(); setInterval(() => { if (location.hash === "#deadlines") renderDL(); }, 30000);

/* =========================================================
   MOYENNE
   ========================================================= */
let GR = store.get("grades", [{ n: "Programmation C#", g: "", c: 2 }, { n: "Game design", g: "", c: 2 }, { n: "Projet de groupe", g: "", c: 3 }]);
const num = v => { const x = parseFloat(String(v).replace(",", ".")); return Number.isFinite(x) ? x : null; };
function mention(a) { return a >= 16 ? "Très bien" : a >= 14 ? "Bien" : a >= 12 ? "Assez bien" : a >= 10 ? "Validé" : "Non validé"; }
function calcAvg() {
  let s = 0, c = 0, rest = 0;
  GR.forEach(r => { const g = num(r.g), k = num(r.c) || 0; if (g == null) rest += k; else { s += g * k; c += k; } });
  return { avg: c ? s / c : null, sum: s, coef: c, rest };
}
function renderGrades() {
  $("#gradeTbl tbody").innerHTML = GR.map((r, i) => `<tr data-i="${i}">
    <td><input data-k="n" value="${esc(r.n)}" placeholder="Matière" aria-label="Matière"></td>
    <td><input data-k="g" value="${esc(r.g)}" inputmode="decimal" placeholder="—" aria-label="Note"></td>
    <td><input data-k="c" value="${esc(r.c)}" inputmode="decimal" aria-label="Coefficient"></td>
    <td><button class="icon-btn" aria-label="Supprimer la ligne">✕</button></td></tr>`).join("");
  updateAvg();
}
function updateAvg() {
  const { avg, sum, coef, rest } = calcAvg();
  $("#avgOut").textContent = avg == null ? "—" : fmt(avg);
  $("#avgMention").textContent = avg == null ? "—" : mention(avg);
  $("#avgMention").style.color = avg == null ? "" : avg >= 10 ? "var(--ok)" : "var(--bad)";
  $("#avgBar").style.width = avg == null ? "0" : `${Math.min(100, avg * 5)}%`;
  const target = num($("#target").value) ?? 10;
  const out = $("#needOut");
  if (!rest) out.innerHTML = "Laisse une note vide pour une évaluation à venir : je calculerai la note qu'il te faut.";
  else {
    const need = (target * (coef + rest) - sum) / rest;
    out.innerHTML = need <= 0 ? `✅ Objectif de ${fmt(target)} déjà assuré, même avec 0 au reste.`
      : need > 20 ? `❌ Objectif de ${fmt(target)} hors d'atteinte (il faudrait ${fmt(need)}/20).`
      : `Il te faut en moyenne <b class="mono">${fmt(need)}/20</b> sur les évaluations restantes (coef total ${fmt(rest)}) pour atteindre ${fmt(target)}.`;
  }
  store.set("grades", GR); store.set("target", $("#target").value);
}
$("#target").value = store.get("target", 12);
$("#gradeTbl").addEventListener("input", e => {
  const tr = e.target.closest("tr"); if (!tr || !e.target.dataset.k) return;
  GR[tr.dataset.i][e.target.dataset.k] = e.target.value; updateAvg();
});
$("#gradeTbl").addEventListener("click", e => {
  if (!e.target.matches(".icon-btn")) return;
  GR.splice(+e.target.closest("tr").dataset.i, 1); renderGrades();
});
$("#gradeAdd").addEventListener("click", () => { GR.push({ n: "", g: "", c: 1 }); renderGrades(); $("#gradeTbl tbody tr:last-child input").focus(); });
$("#gradeClear").addEventListener("click", e => confirmClick(e.currentTarget, () => { GR = [{ n: "", g: "", c: 1 }]; renderGrades(); toast("Notes effacées"); }));
$("#target").addEventListener("input", updateAvg);
renderGrades();

/* =========================================================
   GAME JAM
   ========================================================= */
const slotDefs = [["theme", "Thème"], ["genre", "Genre"], ["mecanique", "Mécanique"], ["contrainte", "Contrainte"], ["ambiance", "Ambiance"]];
const jam = store.get("jam", {}); const locks = store.get("jamLocks", {});
const pick = a => a[Math.floor(Math.random() * a.length)];
function renderJam(rolled = []) {
  $("#jamSlots").innerHTML = slotDefs.map(([k, l]) => `<div class="slot${locks[k] ? " locked" : ""}${rolled.includes(k) ? " roll" : ""}" data-k="${k}">
    <small>${l}</small><p>${esc(jam[k] || "?")}</p>
    <button type="button" aria-label="${locks[k] ? "Déverrouiller" : "Verrouiller"} ${l}" title="Verrouiller">${locks[k] ? "🔒" : "🔓"}</button></div>`).join("");
}
function rollJam() {
  const rolled = [];
  slotDefs.forEach(([k]) => { if (!locks[k]) { let v; do { v = pick(K.jam[k]); } while (v === jam[k] && K.jam[k].length > 1); jam[k] = v; rolled.push(k); } });
  store.set("jam", jam); renderJam(rolled);
}
$("#jamSlots").addEventListener("click", e => {
  const s = e.target.closest(".slot"); if (!s || !e.target.matches("button")) return;
  locks[s.dataset.k] = !locks[s.dataset.k]; store.set("jamLocks", locks); renderJam();
});
$("#jamRoll").addEventListener("click", rollJam);
$("#jamCopy").addEventListener("click", () => copy(slotDefs.map(([k, l]) => `${l} : ${jam[k]}`).join("\n"), "Concept copié"));
if (!jam.theme) rollJam(); else renderJam();

let jamDone = store.get("jamPlan", []);
function renderPlan() {
  $("#jamPlan").innerHTML = K.jamPlan.map(([h, t], i) => `<li><label><input type="checkbox" data-i="${i}" ${jamDone.includes(i) ? "checked" : ""}><span><span class="when">${h}</span>${esc(t)}</span></label></li>`).join("");
}
$("#jamPlan").addEventListener("change", e => {
  const i = +e.target.dataset.i; jamDone = e.target.checked ? [...jamDone, i] : jamDone.filter(x => x !== i); store.set("jamPlan", jamDone);
});
$("#jamPlanReset").addEventListener("click", () => { jamDone = []; store.set("jamPlan", jamDone); renderPlan(); });
renderPlan();

/* =========================================================
   GDD
   ========================================================= */
let G = store.get("gdd", {});
$("#gddForm").innerHTML = K.gdd.map(s => `<h4>${s.sec}</h4>` + s.fields.map(([k, l, t, ph]) =>
  `<label class="field"><span>${l}</span>${t === "input" ? `<input name="${k}" placeholder="${esc(ph)}">` : `<textarea name="${k}" rows="3" placeholder="${esc(ph)}"></textarea>`}</label>`).join("")).join("");
$$("#gddForm [name]").forEach(el => el.value = G[el.name] || "");
function list(v) { return v.split("\n").map(x => x.trim()).filter(Boolean).map(x => `- ${x.replace(/^[-*•]\s*/, "")}`).join("\n"); }
function gddMd() {
  const v = k => (G[k] || "").trim();
  const sec = (title, body) => body ? `## ${title}\n\n${body}\n\n` : "";
  let md = `# ${v("title") || "Titre du jeu"}\n\n`;
  if (v("pitch")) md += `> ${v("pitch").replace(/\n/g, " ")}\n\n`;
  const meta = [["Genre", "genre"], ["Plateformes", "platform"], ["Public cible", "target"], ["Références", "refs"], ["Moteur & outils", "tech"], ["Modèle économique", "business"]].filter(([, k]) => v(k));
  if (meta.length) md += `| | |\n|---|---|\n${meta.map(([l, k]) => `| **${l}** | ${v(k).replace(/\|/g, "\\|")} |`).join("\n")}\n\n`;
  md += sec("Arguments clés", v("usp") && list(v("usp")));
  md += sec("Boucle de gameplay", v("loop"));
  md += sec("Mécaniques", v("mechanics") && list(v("mechanics")));
  md += sec("Contrôles", v("controls") && list(v("controls")));
  md += sec("Progression & difficulté", v("progression"));
  md += sec("Victoire / défaite", v("win"));
  md += sec("Histoire & univers", v("story"));
  md += sec("Direction artistique", v("art"));
  md += sec("Son & musique", v("audio"));
  md += sec("UI / UX", v("ui"));
  md += sec("Équipe", v("team") && list(v("team")));
  md += sec("Jalons", v("milestones") && list(v("milestones")));
  md += sec("Risques", v("risks") && list(v("risks")));
  return md.trim() + `\n\n---\n_Dernière mise à jour : ${new Date().toLocaleDateString("fr-FR")}_\n`;
}
const renderGdd = () => { $("#gddOut").textContent = gddMd(); };
$("#gddForm").addEventListener("input", e => { G[e.target.name] = e.target.value; store.set("gdd", G); renderGdd(); });
$("#gddCopy").addEventListener("click", () => copy(gddMd(), "GDD copié"));
$("#gddDl").addEventListener("click", () => download(`${(G.title || "GDD").replace(/[^\w-]+/g, "_")}.md`, gddMd(), "text/markdown"));
$("#gddReset").addEventListener("click", e => confirmClick(e.currentTarget, () => { G = {}; store.set("gdd", G); $$("#gddForm [name]").forEach(el => el.value = ""); renderGdd(); toast("GDD vidé"); }));
$("#exportCopy").addEventListener("click", () => copy($("#exportText").value));
$("#exportClose").addEventListener("click", () => { $("#exportBox").hidden = true; });
renderGdd();

/* =========================================================
   OUTILS
   ========================================================= */
// Frame budget
function fps() {
  const f = Math.max(1, num($("#fpsIn").value) || 60); const ms = 1000 / f;
  $("#fpsOut").textContent = `${fmt(ms, 2)} ms par frame\n≈ ${fmt(ms * 0.6, 1)} ms CPU gameplay / ${fmt(ms * 0.4, 1)} ms marge (règle 60/40 indicative)`;
}
$("#fpsChips").innerHTML = [30, 60, 90, 120, 144, 240].map(v => `<button type="button" class="chip" data-v="${v}">${v} FPS</button>`).join("");
$("#fpsChips").addEventListener("click", e => { if (e.target.dataset.v) { $("#fpsIn").value = e.target.dataset.v; fps(); } });
$("#fpsIn").addEventListener("input", fps); fps();

// Résolution / pixel art
const parseRes = s => { const m = String(s).match(/(\d+)\s*[x×*,\s]\s*(\d+)/i); return m ? [+m[1], +m[2]] : null; };
function res() {
  const b = parseRes($("#baseRes").value), t = parseRes($("#targetRes").value);
  if (!b || !t) return $("#resOut").textContent = "Format attendu : 320x180";
  const sx = t[0] / b[0], sy = t[1] / b[1], fit = Math.floor(Math.min(sx, sy));
  const g = (a, c) => c ? g(c, a % c) : a; const d = g(b[0], b[1]);
  $("#resOut").textContent = fit < 1 ? "La base est plus grande que l'écran cible."
    : `Échelle entière max : ×${fit} → ${b[0] * fit}×${b[1] * fit}\n` +
      (sx === sy && Number.isInteger(sx) ? "✅ Pixel perfect, sans bandes noires." : `Bandes noires : ${t[0] - b[0] * fit}px horizontal, ${t[1] - b[1] * fit}px vertical`) +
      `\nRatio de base : ${b[0] / d}:${b[1] / d}`;
}
["#baseRes", "#targetRes"].forEach(s => $(s).addEventListener("input", res)); res();

// Palette
const hexToHsl = hex => {
  let [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0; const l = (mx + mn) / 2;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s * 100, l * 100];
};
const hslToHex = (h, s, l) => {
  h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(100, s)) / 100; l = Math.max(0, Math.min(100, l)) / 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => Math.round(255 * (l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)))).toString(16).padStart(2, "0");
  return `#${f(0)}${f(8)}${f(4)}`;
};
function palette() {
  const [h, s, l] = hexToHsl($("#palBase").value); const m = $("#palMode").value;
  const sets = {
    comp: [[h, s, l - 20], [h, s, l], [h, s - 20, l + 20], [h + 180, s, l], [h + 180, s, l - 20]],
    ana: [[h - 40, s, l], [h - 20, s, l], [h, s, l], [h + 20, s, l], [h + 40, s, l]],
    tri: [[h, s, l], [h, s, l + 20], [h + 120, s, l], [h + 240, s, l], [h + 240, s, l - 15]],
    split: [[h, s, l], [h, s - 15, l + 18], [h + 150, s, l], [h + 210, s, l], [h + 210, s, l - 15]],
    tetra: [[h, s, l], [h + 60, s, l], [h + 180, s, l], [h + 240, s, l], [h, s - 40, 92]],
    mono: [[h, s, 15], [h, s, 32], [h, s, 50], [h, s, 68], [h, s, 85]],
    ramp: [[h - 30, s + 10, 14], [h - 15, s + 5, 30], [h, s, 48], [h + 15, s - 5, 66], [h + 30, s - 15, 84]]
  };
  $("#palOut").innerHTML = sets[m].map(([a, b, c]) => {
    const hex = hslToHex(a, b, c); const light = Math.max(0, Math.min(100, c)) > 58;
    return `<button type="button" style="background:${hex};color:${light ? "#111" : "#fff"}" data-hex="${hex}" title="Copier ${hex}">${hex}</button>`;
  }).join("");
}
$("#palOut").addEventListener("click", e => { const b = e.target.closest("[data-hex]"); if (b) copy(b.dataset.hex, `${b.dataset.hex} copié`); });
$("#palBase").addEventListener("input", palette); $("#palMode").addEventListener("change", palette);
$("#palRand").addEventListener("click", () => { $("#palBase").value = hslToHex(Math.random() * 360, 45 + Math.random() * 45, 40 + Math.random() * 25); palette(); });
palette();

// Texture
const sizes = [32, 64, 128, 256, 512, 1024, 2048, 4096, 8192];
["#texW", "#texH"].forEach(s => { $(s).innerHTML = sizes.map(v => `<option ${v === 2048 ? "selected" : ""}>${v}</option>`).join(""); $(s).addEventListener("change", tex); });
$("#texF").addEventListener("change", tex); $("#texMip").addEventListener("change", tex);
function tex() {
  const b = +$("#texW").value * +$("#texH").value * +$("#texF").value * ($("#texMip").checked ? 4 / 3 : 1);
  const u = b >= 1048576 ? `${fmt(b / 1048576, 1)} Mo` : `${fmt(b / 1024, 1)} Ko`;
  $("#texOut").textContent = `≈ ${u} en mémoire GPU\n×10 textures de ce type = ${fmt(b * 10 / 1048576, 0)} Mo`;
}
tex();

// Ratio
function ar() {
  const w = num($("#arW").value), h = num($("#arH").value), nw = num($("#arNW").value);
  if (!w || !h) return $("#arOut").textContent = "—";
  const g = (a, b) => b ? g(b, a % b) : a; const d = g(Math.round(w), Math.round(h));
  $("#arOut").textContent = `Ratio : ${Math.round(w) / d}:${Math.round(h) / d} (${fmt(w / h, 3)})` + (nw ? `\nNouvelle hauteur : ${fmt(nw * h / w, 1)} px` : "");
}
["#arW", "#arH", "#arNW"].forEach(s => $(s).addEventListener("input", ar)); ar();

// Git
$("#gitCmds").innerHTML = K.git.map(([c, d]) => `<li><code title="Copier">${esc(c)}</code><span>${esc(d)}</span></li>`).join("");
$("#gitCmds").addEventListener("click", e => { if (e.target.matches("code")) copy(e.target.textContent); });

/* =========================================================
   RESSOURCES
   ========================================================= */
let rTrack = "all", rCat = "Toutes";
const cats = ["Toutes", ...new Set(K.resources.map(r => r.c))];
$("#resTrack").innerHTML = Object.entries(K.tracks).map(([k, l]) => `<button type="button" class="chip${k === "all" ? " on" : ""}" data-t="${k}">${l}</button>`).join("");
$("#resCat").innerHTML = cats.map(c => `<button type="button" class="chip${c === "Toutes" ? " on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function renderRes() {
  const q = norm($("#resSearch").value.trim());
  const list = K.resources.filter(r => (rTrack === "all" || r.t.includes(rTrack)) && (rCat === "Toutes" || r.c === rCat) &&
    (!q || norm(`${r.n} ${r.d} ${r.c}`).includes(q)));
  $("#resCount").textContent = `${list.length} ressource${list.length > 1 ? "s" : ""}`;
  $("#resList").innerHTML = list.length ? list.map(r => `<a class="card res" href="${esc(r.u)}" target="_blank" rel="noopener noreferrer">
    <b>${esc(r.n)} ↗</b><p>${esc(r.d)}</p>
    <div class="tags"><i>${esc(r.c)}</i>${r.f ? '<i class="free">gratuit</i>' : '<i>payant</i>'}${r.t.slice(0, 3).map(t => `<i>${K.tracks[t]}</i>`).join("")}</div></a>`).join("")
    : `<p class="empty">Aucun résultat.</p>`;
}
$("#resTrack").addEventListener("click", e => { if (!e.target.dataset.t) return; rTrack = e.target.dataset.t; $$("#resTrack .chip").forEach(c => c.classList.toggle("on", c === e.target)); renderRes(); });
$("#resCat").addEventListener("click", e => { if (!e.target.dataset.c) return; rCat = e.target.dataset.c; $$("#resCat .chip").forEach(c => c.classList.toggle("on", c === e.target)); renderRes(); });
$("#resSearch").addEventListener("input", renderRes);
renderRes();

/* =========================================================
   GLOSSAIRE
   ========================================================= */
const glTag = { prog: "prog", design: "design", art: "art", audio: "son", biz: "business", prod: "prod" };
function renderGl() {
  const q = norm($("#glSearch").value.trim());
  const items = K.glossary.filter(([t, , d]) => !q || norm(t + " " + d).includes(q)).sort((a, b) => a[0].localeCompare(b[0], "fr"));
  $("#glList").innerHTML = items.length ? items.map(([t, c, d]) => `<div><dt>${esc(t)}<small>${glTag[c]}</small></dt><dd>${esc(d)}</dd></div>`).join("")
    : `<p class="empty">Aucun terme trouvé.</p>`;
}
$("#glSearch").addEventListener("input", renderGl); renderGl();

/* =========================================================
   CARRIÈRE
   ========================================================= */
let cTrack = store.get("careerTrack", "prog");
const cDone = store.get("careerDone", {});
$("#careerTrack").innerHTML = Object.entries(K.career).map(([k, v]) => `<button type="button" data-k="${k}">${v.label}</button>`).join("");
function renderCareer() {
  const c = K.career[cTrack]; const done = cDone[cTrack] || [];
  $$("#careerTrack button").forEach(b => b.classList.toggle("on", b.dataset.k === cTrack));
  $("#careerList").innerHTML = c.list.map((t, i) => `<li><label><input type="checkbox" data-i="${i}" ${done.includes(i) ? "checked" : ""}><span>${esc(t)}</span></label></li>`).join("");
  $("#careerQ").innerHTML = c.q.map(q => `<li>${esc(q)}</li>`).join("");
  const pct = Math.round(done.length / c.list.length * 100);
  $("#careerPct").textContent = `${pct} %`; $("#careerBar").style.width = pct + "%";
}
$("#careerTrack").addEventListener("click", e => { if (!e.target.dataset.k) return; cTrack = e.target.dataset.k; store.set("careerTrack", cTrack); renderCareer(); });
$("#careerList").addEventListener("change", e => {
  const i = +e.target.dataset.i; const d = cDone[cTrack] || [];
  cDone[cTrack] = e.target.checked ? [...d, i] : d.filter(x => x !== i); store.set("careerDone", cDone); renderCareer();
});
$("#careerLinks").innerHTML = K.careerLinks.map(([n, u, d]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a> <span>— ${esc(d)}</span></li>`).join("");
renderCareer();

/* =========================================================
   ACCUEIL
   ========================================================= */
let tipI = Math.floor(Date.now() / 864e5) % K.tips.length;
const showTip = () => $("#tipText").textContent = K.tips[tipI];
$("#tipNext").addEventListener("click", () => { tipI = (tipI + 1) % K.tips.length; showTip(); });
function renderDash() {
  renderDashClass();
  const h = new Date().getHours();
  $("#greet").textContent = h < 6 ? "Encore debout ? 🌙 Pense à dormir." : h < 12 ? "Bonjour ☀️" : h < 18 ? "Bon après-midi 👋" : "Bonsoir 🌆";
  const next = DL.filter(x => !x.done).sort((a, b) => a.date - b.date)[0];
  $("#dashNext").textContent = next ? next.title : "Aucune 🎉";
  $("#dashNextWhen").textContent = next ? until(next.date).txt : "Ajoute tes rendus dans Deadlines";
  const t = P.hist[todayKey()] || { n: 0, min: 0 };
  $("#dashPomo").textContent = t.n; $("#dashPomoMin").textContent = `${t.min} min de focus`;
  const { avg } = calcAvg();
  $("#dashAvg").textContent = avg == null ? "—" : `${fmt(avg)}/20`;
  $("#dashAvgMention").textContent = avg == null ? "Ajoute tes notes" : mention(avg);
}
/* =========================================================
   COURS
   ========================================================= */
const C = window.COURSES || [];
const cProg = store.get("coursRead", {});   // { idCours: [titres des leçons lues] }
const readList = c => (cProg[c.id] || []).filter(t => c.lessons.some(l => l.t === t));
const isRead = (c, i) => (cProg[c.id] || []).includes(c.lessons[i].t);
const cQuiz = store.get("coursQuiz", {});   // { idCours: meilleur score }
let cTrackF = "Tous", cur = null, curLesson = 0;

const inline = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
function hl(code, lang) {
  let h = esc(code);
  const span = m => `<span class="c-com">${m}</span>`;
  if (lang === "html") h = h.replace(/&lt;!--[\s\S]*?--&gt;/g, span);
  if (["csharp", "cpp", "css"].includes(lang)) h = h.replace(/\/\*[\s\S]*?\*\//g, span);
  if (["csharp", "cpp"].includes(lang)) h = h.replace(/(^|[^:"])(\/\/[^\n]*)/gm, (m, a, b) => a + span(b));
  if (["bash", "gdscript", "text"].includes(lang)) h = h.replace(/(^|\s)(#[^\n]*)/gm, (m, a, b) => a + span(b));
  return h;
}
const guessLang = id => ({ gamedesign: "text", pixelart: "text", html: "html", css: "css", git: "bash", csharp: "csharp", unity: "csharp", unreal: "cpp", godot: "gdscript", blender: "text" })[id] || "text";
const langName = { html: "HTML", css: "CSS", csharp: "C#", cpp: "C++", gdscript: "GDScript", bash: "Terminal", text: "" };

function courseDone(c) { return readList(c).length; }
function renderCourseCards() {
  const tracks = ["Tous", ...new Set(C.map(c => c.track))];
  $("#coursTrack").innerHTML = tracks.map(t => `<button type="button" class="chip${t === cTrackF ? " on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  $("#coursCards").innerHTML = C.filter(c => cTrackF === "Tous" || c.track === cTrackF).map(c => {
    const pct = Math.round(courseDone(c) / c.lessons.length * 100);
    return `<button type="button" class="card course-card" data-id="${c.id}" style="--cc:${c.color}">
      <span class="c-icon">${esc(c.icon)}</span>
      <b>${esc(c.name)}</b>
      <p>${esc(c.intro)}</p>
      <span class="c-meta">${esc(c.level)} · ${c.lessons.length} leçons · ${esc(c.time)} · ${c.videos.length} vidéos</span>
      <span class="meter thin"><span style="width:${pct}%"></span></span>
      <span class="c-meta">${pct ? (pct === 100 ? "✓ Terminé" : `${pct} % lu`) : "Pas commencé"}${cQuiz[c.id] != null ? ` · quiz ${cQuiz[c.id]}/${c.quiz.length}` : ""}</span>
    </button>`;
  }).join("");
}
$("#coursTrack").addEventListener("click", e => { if (e.target.dataset.t) { cTrackF = e.target.dataset.t; renderCourseCards(); } });
$("#coursCards").addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) openCourse(b.dataset.id); });
$("#coursBack").addEventListener("click", () => { cur = null; store.set("coursCur", null); showCourseList(); });

function showCourseList() {
  $("#coursList").hidden = false; $("#coursDetail").hidden = true; renderCourseCards();
}
function openCourse(id, lesson) {
  cur = C.find(c => c.id === id); if (!cur) return showCourseList();
  const done = courseDone(cur);
  curLesson = lesson ?? (done && done < cur.lessons.length ? cur.lessons.findIndex((_, i) => !isRead(cur, i)) : 0);
  store.set("coursCur", id);
  $("#coursList").hidden = true; $("#coursDetail").hidden = false;
  $("#coursHead").style.setProperty("--cc", cur.color);
  $("#coursHead").innerHTML = `<span class="c-icon">${esc(cur.icon)}</span><div><h1>${esc(cur.name)}</h1><p class="lead">${esc(cur.intro)}</p>
    <span class="c-meta">${esc(cur.track)} · ${esc(cur.level)} · ${esc(cur.time)}</span></div>`;
  renderLesson();
  window.scrollTo(0, 0);
}
// Les pages « bonus » après les leçons : vidéos & docs, raccourcis, quiz
const extras = [["videos", "▶ Vidéos & docs"], ["keys", "⌨ Raccourcis"], ["quiz", "✔ Quiz"]];
function renderLessonNav() {
  const done = courseDone(cur);
  const n = cur.lessons.length;
  $("#lessonNav").innerHTML = `<div class="row between"><small class="c-meta">Progression</small><small class="c-meta">${done}/${n}</small></div>
    <span class="meter thin"><span style="width:${done / n * 100}%"></span></span>
    <ol>${cur.lessons.map((l, i) => `<li><button type="button" data-l="${i}" class="${i === curLesson ? "on" : ""}">
      <span class="ln ${isRead(cur, i) ? "ok" : ""}">${isRead(cur, i) ? "✓" : i + 1}</span>${esc(l.t)}</button></li>`).join("")}</ol>
    <ul>${extras.map(([k, l], j) => `<li><button type="button" data-l="${n + j}" class="${curLesson === n + j ? "on" : ""}">${k === "keys" && cur.keysTitle ? "⌨ Mémo" : l}</button></li>`).join("")}</ul>`;
}
$("#lessonNav").addEventListener("click", e => {
  const b = e.target.closest("[data-l]"); if (!b) return;
  curLesson = +b.dataset.l; renderLesson();
  if (innerWidth < 900) $("#lessonBody").scrollIntoView({ block: "start" });
});

function block(b, li, bi) {
  if (typeof b === "string") return `<p>${inline(b)}</p>`;
  if (b.code != null) return `<div class="code"><div class="code-bar"><span>${langName[b.lang] || ""}</span><button type="button" class="copy-code">Copier</button></div><pre><code>${hl(b.code, b.lang)}</code></pre></div>`;
  if (b.steps) return `<ol class="steps">${b.steps.map(x => `<li>${inline(x)}</li>`).join("")}</ol>`;
  if (b.list) return `<ul class="bullets">${b.list.map(x => `<li>${inline(x)}</li>`).join("")}</ul>`;
  if (b.keys) return keysTable(b.keys);
  if (b.tip) return `<div class="callout tip-c"><b>Astuce</b><p>${inline(b.tip)}</p></div>`;
  if (b.warn) return `<div class="callout warn-c"><b>Attention</b><p>${inline(b.warn)}</p></div>`;
  if (b.sandbox != null) {
    const key = `${cur.id}-${li}-${bi}`;
    return `<div class="sandbox" data-key="${key}"><div class="code-bar"><span>Bac à sable · modifie le code</span><button type="button" class="sb-reset">Réinitialiser</button></div>
      <div class="sb-grid"><textarea spellcheck="false" aria-label="Code HTML à modifier">${esc(store.get("sb:" + key, b.sandbox))}</textarea><div class="sb-out" aria-label="Aperçu"></div></div></div>`;
  }
  return "";
}
const keysTable = keys => `<div class="keys">${keys.map(([k, d]) => `<div><kbd>${esc(k)}</kbd><span>${esc(d)}</span></div>`).join("")}</div>`;

function renderSandbox(box) {
  const out = box.querySelector(".sb-out");
  const root = out.shadowRoot || out.attachShadow({ mode: "open" });
  const src = box.querySelector("textarea").value.replace(/(^|[\s,}])body(\s*[{,])/g, "$1.sb-body$2");
  root.innerHTML = `<style>:host{display:block;background:#fff;color:#111}.sb-body{padding:12px;font-family:Georgia,serif;line-height:1.4}</style><div class="sb-body">${src}</div>`;
}

function renderLesson() {
  renderLessonNav();
  const n = cur.lessons.length; const el = $("#lessonBody");
  let html = "";
  if (curLesson < n) {
    const l = cur.lessons[curLesson]; const read = isRead(cur, curLesson);
    html = `<small class="c-meta">Leçon ${curLesson + 1} / ${n}</small><h2>${esc(l.t)}</h2>
      ${l.goal ? `<div class="goal"><b>🎯 Objectif</b><span>${inline(l.goal)}</span></div>` : ""}
      ${l.body.map((b, bi) => block(b, curLesson, bi)).join("")}
      ${l.exercise ? `<div class="exercise"><b>✍ Exercice</b><p>${inline(l.exercise)}</p>${l.solution ? `<details><summary>Voir une solution</summary>${block({ code: l.solution, lang: guessLang(cur.id) })}</details>` : ""}</div>` : ""}
      <div class="lesson-foot">
        <button type="button" class="btn ghost" data-go="${curLesson - 1}" ${curLesson ? "" : "disabled"}>← Précédente</button>
        <button type="button" class="btn ${read ? "ghost" : "primary"}" id="markRead">${read ? "✓ Leçon lue" : "J'ai compris, suivante →"}</button>
      </div>`;
  } else if (curLesson === n) {
    html = `<h2>Vidéos conseillées</h2>
      <p class="muted">Chaque lien ouvre YouTube sur une recherche ciblée (tutos récents, souvent en français). Trie par date ou par vues selon ton besoin.</p>
      <div class="vid-list">${cur.videos.map(([t, u]) => `<a class="vid" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span class="play">▶</span><span><b>${esc(t)}</b><small>YouTube ↗</small></span></a>`).join("")}</div>
      <h2>Documentation et exercices</h2>
      <ul class="links">${cur.docs.map(([t, u]) => u.startsWith("#") ? `<li><a href="${esc(u)}">${esc(t)} →</a></li>` : `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a></li>`).join("")}</ul>
      <div class="lesson-foot"><button type="button" class="btn ghost" data-go="${n - 1}">← Dernière leçon</button><button type="button" class="btn primary" data-go="${n + 1}">${cur.keysTitle ? "Mémo" : "Raccourcis"} →</button></div>`;
  } else if (curLesson === n + 1) {
    html = `<h2>${esc(cur.keysTitle || "Raccourcis essentiels")}</h2><p class="muted">${cur.keysTitle ? "Les notions clés du cours, à garder sous la main." : "À garder sous la main. Les apprendre fait gagner un temps fou."}</p>${keysTable(cur.keys)}
      <div class="lesson-foot"><button type="button" class="btn ghost" data-go="${n}">← Vidéos</button><button type="button" class="btn primary" data-go="${n + 2}">Passer le quiz →</button></div>`;
  } else {
    html = `<h2>Quiz : ${esc(cur.name)}</h2><p class="muted">Choisis une réponse par question, puis valide.</p>
      <form id="quizForm">${cur.quiz.map((q, qi) => `<fieldset class="q"><legend>${qi + 1}. ${esc(q.q)}</legend>
        ${q.a.map((a, ai) => `<label class="check"><input type="radio" name="q${qi}" value="${ai}" required> ${esc(a)}</label>`).join("")}</fieldset>`).join("")}
        <div class="lesson-foot"><button type="button" class="btn ghost" data-go="0">Revoir le cours</button><button type="submit" class="btn primary">Valider</button></div>
        <p id="quizOut" class="need" hidden></p></form>`;
  }
  el.innerHTML = html;
  $$(".sandbox", el).forEach(renderSandbox);
}

$("#lessonBody").addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go && !go.disabled) { curLesson = +go.dataset.go; renderLesson(); $("#lessonBody").scrollIntoView({ block: "start" }); return; }
  if (e.target.id === "markRead") {
    if (!isRead(cur, curLesson)) { cProg[cur.id] = [...readList(cur), cur.lessons[curLesson].t]; store.set("coursRead", cProg); }
    curLesson++; renderLesson(); $("#lessonBody").scrollIntoView({ block: "start" });
    if (courseDone(cur) === cur.lessons.length && curLesson === cur.lessons.length) toast("Toutes les leçons lues 🎉");
    return;
  }
  if (e.target.matches(".copy-code")) { copy(e.target.closest(".code").querySelector("code").textContent, "Code copié"); return; }
  if (e.target.matches(".sb-reset")) {
    const box = e.target.closest(".sandbox"); const [, li, bi] = box.dataset.key.match(/-(\d+)-(\d+)$/);
    box.querySelector("textarea").value = cur.lessons[+li].body[+bi].sandbox;
    store.set("sb:" + box.dataset.key, box.querySelector("textarea").value); renderSandbox(box);
  }
});
$("#lessonBody").addEventListener("input", e => {
  const box = e.target.closest(".sandbox"); if (!box) return;
  store.set("sb:" + box.dataset.key, e.target.value); renderSandbox(box);
});
$("#lessonBody").addEventListener("keydown", e => {
  // Tab insère une indentation dans le bac à sable
  if (e.key === "Tab" && e.target.matches(".sandbox textarea") && !e.shiftKey) {
    e.preventDefault(); const t = e.target, s = t.selectionStart;
    t.setRangeText("  ", s, t.selectionEnd, "end"); t.dispatchEvent(new Event("input", { bubbles: true }));
  }
});
// Les liens du bac à sable ne doivent pas changer de page
$("#lessonBody").addEventListener("click", e => { if (e.composedPath().some(n => n.tagName === "A" && n.closest && n.closest(".sb-body"))) e.preventDefault(); }, true);
$("#lessonBody").addEventListener("submit", e => {
  if (e.target.closest(".sb-body") || e.composedPath().some(n => n.classList && n.classList.contains("sb-body"))) { e.preventDefault(); return; }
  if (e.target.id !== "quizForm") return;
  e.preventDefault();
  let score = 0;
  cur.quiz.forEach((q, qi) => {
    const fs = $$(".q", e.target)[qi]; const val = +new FormData(e.target).get("q" + qi);
    $$("label", fs).forEach((lab, ai) => { lab.classList.toggle("right", ai === q.ok); lab.classList.toggle("wrong", ai === val && val !== q.ok); });
    if (val === q.ok) score++;
  });
  cQuiz[cur.id] = Math.max(cQuiz[cur.id] || 0, score); store.set("coursQuiz", cQuiz);
  const out = $("#quizOut"); out.hidden = false;
  out.innerHTML = score === cur.quiz.length ? `🏆 <b>${score}/${cur.quiz.length}</b> : parfait, ce cours est acquis !`
    : `<b>${score}/${cur.quiz.length}</b>. Les bonnes réponses sont en vert : relis les leçons concernées et retente.`;
});

{ const saved = store.get("coursCur", null); if (saved && C.some(c => c.id === saved)) openCourse(saved); else showCourseList(); }

/* =========================================================
   PLANNING (emploi du temps)
   ========================================================= */
const DAYS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const TT_COLORS = ["#7c5cff", "#22d3ee", "#34d399", "#fbbf24", "#f87171", "#f472b6", "#a3e635", "#fb923c"];
let TT = store.get("timetable", null);
if (!Array.isArray(TT)) {
  // Exemple affiché au premier lancement, à remplacer par ses vrais cours
  TT = [
    { id: "ex1", name: "Exemple : Programmation gameplay", day: 1, start: "09:00", end: "12:00", room: "Salle 204", color: TT_COLORS[0] },
    { id: "ex2", name: "Exemple : Game design", day: 1, start: "13:30", end: "16:30", room: "Amphi", color: TT_COLORS[1] },
    { id: "ex3", name: "Exemple : Modélisation 3D", day: 3, start: "09:00", end: "12:30", room: "Lab 3D", color: TT_COLORS[3] },
    { id: "ex4", name: "Exemple : Projet de groupe", day: 4, start: "14:00", end: "18:00", room: "Open space", color: TT_COLORS[2] }
  ];
}
let ttColor = TT_COLORS[0], ttEdit = null;
const toMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
const hhmm = m => `${Math.floor(m / 60)}h${pad(m % 60)}`;
const saveTT = () => { store.set("timetable", TT); renderTT(); };

$("#ttColors").innerHTML = TT_COLORS.map(c => `<button type="button" role="radio" aria-label="Couleur ${c}" data-c="${c}" style="background:${c}"></button>`).join("");
function pickColor(c) { ttColor = c; $$("#ttColors button").forEach(b => b.setAttribute("aria-checked", b.dataset.c === c)); }
$("#ttColors").addEventListener("click", e => { if (e.target.dataset.c) pickColor(e.target.dataset.c); });
pickColor(ttColor);

const delBtn = document.createElement("button");
delBtn.type = "button"; delBtn.className = "btn ghost"; delBtn.textContent = "Supprimer"; delBtn.hidden = true;
const cancelBtn = document.createElement("button");
cancelBtn.type = "button"; cancelBtn.className = "btn ghost"; cancelBtn.textContent = "Annuler"; cancelBtn.hidden = true;
$("#ttSubmit").after(delBtn, cancelBtn);
function resetTTForm() {
  ttEdit = null; $("#ttName").value = ""; $("#ttRoom").value = "";
  $("#ttSubmit").textContent = "Ajouter"; delBtn.hidden = cancelBtn.hidden = true;
}
cancelBtn.addEventListener("click", resetTTForm);
delBtn.addEventListener("click", () => { TT = TT.filter(x => x.id !== ttEdit); resetTTForm(); saveTT(); toast("Créneau supprimé"); });

$("#ttForm").addEventListener("submit", e => {
  e.preventDefault();
  const s = toMin($("#ttStart").value), en = toMin($("#ttEnd").value);
  if (!(en > s)) return toast("L'heure de fin doit être après le début");
  const item = { id: ttEdit || Date.now().toString(36), name: $("#ttName").value.trim().slice(0, 60), day: +$("#ttDay").value,
    start: $("#ttStart").value, end: $("#ttEnd").value, room: $("#ttRoom").value.trim().slice(0, 30), color: ttColor };
  if (!item.name) return;
  // Le premier vrai ajout retire les exemples
  if (!ttEdit && TT.every(x => String(x.id).startsWith("ex"))) TT = [];
  TT = ttEdit ? TT.map(x => x.id === ttEdit ? item : x) : [...TT, item];
  toast(ttEdit ? "Créneau modifié" : "Cours ajouté");
  resetTTForm(); saveTT();
});
$("#ttClear").addEventListener("click", e => confirmClick(e.currentTarget, () => { TT = []; resetTTForm(); saveTT(); toast("Emploi du temps vidé"); }));

function renderTT() {
  const days = TT.some(x => x.day === 6) ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];
  const from = Math.min(8 * 60, ...TT.map(x => Math.floor(toMin(x.start) / 60) * 60));
  const to = Math.max(19 * 60, ...TT.map(x => Math.ceil(toMin(x.end) / 60) * 60));
  const H = 52; // px par heure
  const height = (to - from) / 60 * H;
  const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
  $("#tt").style.gridTemplateColumns = `44px repeat(${days.length}, minmax(120px, 1fr))`;
  let html = `<div class="tt-corner"></div>` + days.map(d => `<div class="tt-day${d === now.getDay() ? " today" : ""}">${DAYS[d]}</div>`).join("");
  html += `<div class="tt-hours" style="height:${height}px">`;
  for (let m = from; m < to; m += 60) html += `<span style="top:${(m - from) / 60 * H}px">${m / 60}h</span>`;
  html += `</div>`;
  days.forEach(d => {
    const items = TT.filter(x => x.day === d).sort((a, b) => toMin(a.start) - toMin(b.start));
    // Répartit les cours qui se chevauchent sur plusieurs colonnes
    const lanes = [];
    items.forEach(it => {
      let l = lanes.findIndex(end => end <= toMin(it.start));
      if (l < 0) { l = lanes.length; lanes.push(0); }
      lanes[l] = toMin(it.end); it._lane = l;
    });
    const nl = Math.max(1, lanes.length);
    html += `<div class="tt-col${d === now.getDay() ? " today" : ""}" style="height:${height}px;--h:${H}px">`;
    items.forEach(it => {
      const top = (toMin(it.start) - from) / 60 * H, h = (toMin(it.end) - toMin(it.start)) / 60 * H;
      html += `<button type="button" class="tt-item" data-id="${esc(it.id)}" style="top:${top}px;height:${h - 3}px;left:calc(${it._lane / nl * 100}% + 3px);width:calc(${100 / nl}% - 6px);--c:${esc(it.color)}">
        <b>${esc(it.name)}</b><span>${it.start.replace(":", "h")} – ${it.end.replace(":", "h")}${it.room ? " · " + esc(it.room) : ""}</span></button>`;
    });
    if (d === now.getDay() && nowMin > from && nowMin < to) html += `<i class="tt-now" style="top:${(nowMin - from) / 60 * H}px"></i>`;
    html += `</div>`;
  });
  $("#tt").innerHTML = html;
  $("#ttHint").textContent = TT.length && TT.every(x => String(x.id).startsWith("ex"))
    ? "Ce sont des exemples : ajoute ton premier cours et ils disparaîtront."
    : "Clique sur un créneau pour le modifier ou le supprimer.";
}
$("#tt").addEventListener("click", e => {
  const b = e.target.closest(".tt-item"); if (!b) return;
  const it = TT.find(x => x.id === b.dataset.id); if (!it) return;
  ttEdit = it.id;
  $("#ttName").value = it.name; $("#ttDay").value = it.day; $("#ttStart").value = it.start; $("#ttEnd").value = it.end; $("#ttRoom").value = it.room || "";
  pickColor(it.color); $("#ttSubmit").textContent = "Enregistrer"; delBtn.hidden = cancelBtn.hidden = false;
  $("#ttForm").scrollIntoView({ block: "nearest" }); $("#ttName").focus();
});
$("#ttIcs").addEventListener("click", () => {
  const real = TT.filter(x => !String(x.id).startsWith("ex"));
  if (!real.length) return toast("Ajoute d'abord tes cours");
  const ymd = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const e = s => s.replace(/[\\;,]/g, m => "\\" + m);
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ev = real.flatMap(x => {
    const d = new Date(); d.setDate(d.getDate() + ((x.day - d.getDay() + 7) % 7));
    return ["BEGIN:VEVENT", `UID:tt-${x.id}@checkpoint`, `DTSTAMP:${stamp}`,
      `DTSTART:${ymd(d)}T${x.start.replace(":", "")}00`, `DTEND:${ymd(d)}T${x.end.replace(":", "")}00`,
      "RRULE:FREQ=WEEKLY", `SUMMARY:${e(x.name)}`, x.room ? `LOCATION:${e(x.room)}` : null, "END:VEVENT"].filter(Boolean);
  });
  download("emploi-du-temps.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Checkpoint//FR", ...ev, "END:VCALENDAR"].join("\r\n"), "text/calendar");
});
function nextClass() {
  const real = TT;
  if (!real.length) return null;
  const now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  const cur = real.find(x => x.day === d && toMin(x.start) <= m && m < toMin(x.end));
  if (cur) return { it: cur, now: true };
  let best = null, bestDelta = Infinity;
  real.forEach(x => {
    let delta = ((x.day - d + 7) % 7) * 1440 + toMin(x.start) - m;
    if (delta <= 0) delta += 7 * 1440;
    if (delta < bestDelta) { bestDelta = delta; best = x; }
  });
  const dd = Math.floor((bestDelta + m) / 1440);
  return { it: best, now: false, when: dd === 0 ? "Aujourd'hui" : dd === 1 ? "Demain" : DAYS[best.day] };
}
function renderDashClass() {
  const n = nextClass();
  if (!n) { $("#dashClassLbl").textContent = "Prochain cours"; $("#dashClass").textContent = "—"; $("#dashClassWhen").textContent = "Remplis ton emploi du temps"; return; }
  $("#dashClassLbl").textContent = n.now ? "En ce moment" : "Prochain cours";
  $("#dashClass").textContent = n.it.name;
  $("#dashClassWhen").textContent = (n.now ? `jusqu'à ${n.it.end.replace(":", "h")}` : `${n.when} à ${n.it.start.replace(":", "h")}`) + (n.it.room ? ` · ${n.it.room}` : "");
}
renderTT();
setInterval(() => { if (location.hash === "#planning") renderTT(); }, 60000);

/* =========================================================
   RECHERCHE GLOBALE (Ctrl + K)
   ========================================================= */
const plain = s => String(s).replace(/`|\*\*/g, "");
let searchIndex = null, sSel = 0, sResults = [];
function buildIndex() {
  const idx = [];
  $$(".nav a").forEach(a => idx.push({ type: "Section", title: a.textContent.trim(), text: "", go: () => { location.hash = a.dataset.route; } }));
  C.forEach(c => {
    idx.push({ type: "Cours", title: c.name, text: c.intro, go: () => { location.hash = "cours"; openCourse(c.id, 0); } });
    c.lessons.forEach((l, i) => idx.push({ type: c.name, title: l.t,
      text: [l.goal || "", l.exercise || "", ...l.body.map(b => typeof b === "string" ? b : (b.list || b.steps || []).join(" ") + " " + (b.tip || b.warn || "") + " " + (b.keys || []).flat().join(" ") + " " + (b.code || ""))].map(plain).join(" "),
      go: () => { location.hash = "cours"; openCourse(c.id, i); } }));
  });
  K.glossary.forEach(([t, , d]) => idx.push({ type: "Glossaire", title: t, text: d, go: () => { location.hash = "glossaire"; $("#glSearch").value = t; renderGl(); } }));
  K.resources.forEach(r => idx.push({ type: "Ressource", title: r.n, text: r.d + " " + r.c, url: r.u }));
  $$("#outils .card h3").forEach(h => idx.push({ type: "Outil", title: h.textContent.replace(/^\W+/, "").trim(), text: "", go: () => { location.hash = "outils"; setTimeout(() => h.scrollIntoView({ block: "center" }), 50); } }));
  idx.forEach(x => { x.nt = norm(x.title); x.nx = norm(x.text); });
  return idx;
}
function runSearch() {
  const q = norm($("#searchIn").value.trim());
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.length) {
    sResults = searchIndex.filter(x => x.type === "Section" || x.type === "Cours").slice(0, 12);
  } else {
    sResults = searchIndex.map(x => {
      let sc = 0;
      for (const w of words) {
        if (x.nt.startsWith(w)) sc += 6; else if (x.nt.includes(w)) sc += 4; else if (x.nx.includes(w)) sc += 1; else return null;
      }
      return { x, sc };
    }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 14).map(r => r.x);
  }
  sSel = 0; drawSearch();
}
function snippet(x) {
  const q = norm($("#searchIn").value.trim()).split(/\s+/)[0];
  if (!q || !x.text) return esc(x.text.slice(0, 90));
  const i = x.nx.indexOf(q); if (i < 0) return esc(x.text.slice(0, 90));
  const a = Math.max(0, i - 40);
  return (a ? "…" : "") + esc(x.text.slice(a, i)) + "<mark>" + esc(x.text.slice(i, i + q.length)) + "</mark>" + esc(x.text.slice(i + q.length, i + 70)) + "…";
}
function drawSearch() {
  $("#searchOut").innerHTML = sResults.length ? sResults.map((x, i) => {
    const inner = `<small>${esc(x.type)}</small><b>${esc(x.title)}</b>${x.text ? `<span>${snippet(x)}</span>` : ""}`;
    return `<li role="option" aria-selected="${i === sSel}">${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" data-i="${i}">${inner}<em>↗</em></a>` : `<button type="button" data-i="${i}">${inner}</button>`}</li>`;
  }).join("") : `<li class="s-empty">Aucun résultat. Essaie un autre mot (ex : « saut », « UV », « flexbox »).</li>`;
  const sel = $("#searchOut [aria-selected=true]"); if (sel) sel.scrollIntoView({ block: "nearest" });
}
function openSearch() {
  searchIndex = searchIndex || buildIndex();
  $("#search").hidden = false; $("#searchIn").value = ""; runSearch(); $("#searchIn").focus();
}
function closeSearch() { $("#search").hidden = true; }
function choose(i) {
  const x = sResults[i]; if (!x) return;
  if (x.url) { $(`#searchOut a[data-i="${i}"]`).click(); closeSearch(); return; }
  closeSearch(); x.go();
}
$("#searchBtn").addEventListener("click", openSearch);
$("#searchIn").addEventListener("input", runSearch);
$("#search").addEventListener("click", e => {
  if (e.target === $("#search")) return closeSearch();
  const b = e.target.closest("[data-i]"); if (!b) return;
  if (b.tagName === "A") { closeSearch(); return; } // le lien s'ouvre normalement
  choose(+b.dataset.i);
});
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#search").hidden ? openSearch() : closeSearch(); return; }
  if (e.key === "/" && $("#search").hidden && !e.target.matches("input, textarea, select")) { e.preventDefault(); openSearch(); return; }
  if ($("#search").hidden) return;
  if (e.key === "Escape") closeSearch();
  else if (e.key === "ArrowDown") { e.preventDefault(); sSel = Math.min(sResults.length - 1, sSel + 1); drawSearch(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); sSel = Math.max(0, sSel - 1); drawSearch(); }
  else if (e.key === "Enter" && e.target === $("#searchIn")) { e.preventDefault(); choose(sSel); }
});

/* =========================================================
   PASSERELLE POUR L'ASSISTANT IA (agent.js)
   ========================================================= */
window.CK = {
  deadlines: () => DL.map(x => ({ ...x })),
  addDeadline({ title, type, date, prio }) {
    const item = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), title: String(title).slice(0, 100), type, date, prio, done: false, };
    DL.push(item); saveDL(); renderDash(); return { ...item };
  },
  setDeadlineDone(id, done) {
    const item = DL.find(x => x.id === id); if (!item) return null;
    item.done = !!done; saveDL(); renderDash(); return { ...item };
  },
  timetable: () => TT.map(x => ({ ...x })),
  grades: () => ({ rows: GR.map(r => ({ ...r })), ...calcAvg() }),
  courses: () => C.map(c => ({ id: c.id, name: c.name, track: c.track, level: c.level, lessons: c.lessons.map(l => l.t), read: readList(c).length })),
  searchLessons(q, max = 4) {
    const words = norm(q).split(/\s+/).filter(w => w.length > 1);
    const hits = [];
    C.forEach(c => c.lessons.forEach((l, i) => {
      const text = [l.goal || "", ...l.body.map(b => typeof b === "string" ? b : [...(b.list || b.steps || []), b.tip || "", b.warn || "", b.code || ""].join("\n")), l.exercise || ""].map(plain).join("\n");
      const nt = norm(l.t), nx = norm(text);
      let sc = 0; words.forEach(w => { if (nt.includes(w)) sc += 5; else if (nx.includes(w)) sc += 1; });
      if (sc) hits.push({ sc, courseId: c.id, course: c.name, lessonIndex: i, title: l.t, text: text.slice(0, 1800) });
    }));
    return hits.sort((a, b) => b.sc - a.sc).slice(0, max).map(({ sc, ...h }) => h);
  },
  glossary: q => { const n = norm(q); return K.glossary.filter(([t, , d]) => norm(t + " " + d).includes(n)).slice(0, 8).map(([t, cat, d]) => ({ terme: t, categorie: cat, definition: d })); },
  resources: q => { const n = norm(q); return K.resources.filter(r => norm(`${r.n} ${r.d} ${r.c}`).includes(n)).slice(0, 10).map(r => ({ nom: r.n, description: r.d, categorie: r.c, url: r.u })); },
  openLesson(courseId, i) { if (!C.some(c => c.id === courseId)) return false; location.hash = "cours"; openCourse(courseId, i); return true; },
  go(section) { if (!routes.includes(section)) return false; location.hash = section; return true; },
  esc, toast, store, copy
};

showTip();
route();

/* Appli installable et hors ligne (uniquement sur le site en ligne, pas dans un aperçu intégré) */
if ("serviceWorker" in navigator && !spFramed && /^https?:$/.test(location.protocol)) {
  addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => { /* pas de cache hors ligne */ }));
}
})();
