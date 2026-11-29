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
  document.title = P.running ? `${txt} · ${labels[P.mode]}` : "Campus Kit";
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
  try { if ("Notification" in window && Notification.permission === "granted") new Notification("Campus Kit", { body: P.mode === "focus" ? "C'est reparti pour un focus." : "Pause bien méritée !" }); } catch { /* ignore */ }
  pomoStats();
  if ($("#pomoAuto").checked) pomoStart();
}
function pomoStart() {
  if (P.running) return;
  if ("Notification" in window && Notification.permission === "default") { try { Notification.requestPermission(); } catch { /* ignore */ } }
  P.running = true; P.end = Date.now() + P.remaining;
  P.timer = setInterval(pomoTick, 250); pomoTick();
  $("#pomoStart").textContent = "Pause";
}
function pomoStop() {
  if (!P.running) return;
  P.remaining = Math.max(0, P.end - Date.now()); P.running = false; clearInterval(P.timer);
  $("#pomoStart").textContent = "Reprendre"; pomoDraw();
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
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Campus Kit//FR", "CALSCALE:GREGORIAN",
    ...items.flatMap(x => ["BEGIN:VEVENT", `UID:${x.id}@campus-kit`, `DTSTAMP:${d(Date.now())}`, `DTSTART:${d(x.date - 36e5)}`, `DTEND:${d(x.date)}`,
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
showTip();
route();
})();
