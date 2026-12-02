/* =========================================================
   ASSISTANT IA DE CHECKPOINT
   Agent Claude qui tourne dans le navigateur avec la clé API de l'utilisateur.
   Il accède aux données du site via window.CK (défini dans app.js).
   Le SDK n'est téléchargé qu'au premier message : le reste du site reste sans dépendance.
   ========================================================= */
const SDK_URL = "https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.10.0/+esm";
const CK = window.CK;
const $ = s => document.querySelector(s);
const { esc, store, toast } = CK;

/* ---------- Réglages ---------- */
const cfg = {
  get key() { return store.get("aiKey", ""); },
  get model() { return store.get("aiModel", "claude-opus-5-5"); },
  get web() { return store.get("aiWeb", true); }
};
function showSettings() {
  $("#aiKey").value = cfg.key;
  $("#aiModel").value = cfg.model;
  $("#aiWeb").value = cfg.web ? "1" : "0";
  $("#aiKeyState").textContent = cfg.key ? "clé enregistrée ✓" : "clé API non configurée";
  if (!cfg.key) $("#aiSetup").open = true;
}
$("#aiSave").addEventListener("click", () => {
  store.set("aiKey", $("#aiKey").value.trim());
  store.set("aiModel", $("#aiModel").value);
  store.set("aiWeb", $("#aiWeb").value === "1");
  client = null; showSettings(); $("#aiSetup").open = !cfg.key;
  toast(cfg.key ? "Réglages enregistrés" : "Ajoute une clé API pour discuter");
});
$("#aiForget").addEventListener("click", () => { store.set("aiKey", ""); client = null; showSettings(); toast("Clé supprimée de ce navigateur"); });

/* ---------- Client Claude (chargé à la demande) ---------- */
let Anthropic = null, client = null;
async function getClient() {
  if (!Anthropic) Anthropic = (await import(SDK_URL)).default;
  // La clé est celle de l'utilisateur, stockée dans son propre navigateur : l'appel direct depuis la page est voulu.
  if (!client) client = new Anthropic({ apiKey: cfg.key, dangerouslyAllowBrowser: true });
  return client;
}

/* ---------- Outils ---------- */
const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const TYPES = ["Rendu", "Examen", "Oral", "Game Jam", "Projet", "Perso"];
const SECTIONS = ["accueil", "assistant", "cours", "planning", "focus", "deadlines", "moyenne", "jam", "gdd", "outils", "ressources", "glossaire", "carriere"];
const when = ts => new Date(ts).toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
const obj = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });

const TOOLS = [
  { name: "lister_deadlines", label: "Lecture de tes deadlines",
    description: "Liste les deadlines (rendus, examens, oraux, jams…) enregistrées par l'étudiant dans Checkpoint, avec leur id, date, priorité (1 basse, 2 moyenne, 3 haute) et statut.",
    input_schema: obj({ filtre: { type: "string", enum: ["a_faire", "terminees", "toutes"], description: "Quelles deadlines renvoyer. Par défaut : a_faire." } }),
    run: ({ filtre = "a_faire" }) => CK.deadlines()
      .filter(x => filtre === "toutes" || (filtre === "terminees" ? x.done : !x.done))
      .sort((a, b) => a.date - b.date)
      .map(x => ({ id: x.id, titre: x.title, type: x.type, date: when(x.date), date_iso: new Date(x.date).toISOString(), priorite: x.prio, terminee: x.done, en_retard: !x.done && x.date < Date.now() })) },
  { name: "ajouter_deadline", label: "Ajout d'une deadline",
    description: "Ajoute une deadline dans Checkpoint. À utiliser seulement quand l'étudiant le demande ou l'accepte explicitement.",
    input_schema: obj({
      titre: { type: "string", description: "Intitulé court, ex : « Rendu prototype Unity »." },
      type: { type: "string", enum: TYPES },
      date: { type: "string", description: "Date et heure locales au format AAAA-MM-JJTHH:MM, ex : 2026-12-12T23:59." },
      priorite: { type: "integer", enum: [1, 2, 3], description: "1 basse, 2 moyenne, 3 haute." }
    }, ["titre", "type", "date", "priorite"]),
    run: ({ titre, type, date, priorite }) => {
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(date)) throw new Error("Format de date attendu : AAAA-MM-JJTHH:MM");
      const ts = new Date(date).getTime(); if (isNaN(ts)) throw new Error("Date invalide");
      const it = CK.addDeadline({ title: titre.trim(), type, date: ts, prio: priorite });
      toast("Deadline ajoutée par l'assistant");
      return { ok: true, id: it.id, titre: it.title, date: when(it.date) };
    } },
  { name: "marquer_deadline", label: "Mise à jour d'une deadline",
    description: "Marque une deadline comme terminée (ou à faire). Utilise l'id renvoyé par lister_deadlines.",
    input_schema: obj({ id: { type: "string" }, terminee: { type: "boolean" } }, ["id", "terminee"]),
    run: ({ id, terminee }) => { const it = CK.setDeadlineDone(id, terminee); if (!it) throw new Error("Aucune deadline avec cet id"); return { ok: true, titre: it.title, terminee: it.done }; } },
  { name: "lire_planning", label: "Lecture de ton planning",
    description: "Renvoie l'emploi du temps hebdomadaire de l'étudiant (cours, jour, horaires, salle). Les créneaux dont le nom commence par « Exemple » sont des exemples non remplacés.",
    input_schema: obj({}),
    run: () => CK.timetable().sort((a, b) => a.day - b.day || a.start.localeCompare(b.start)).map(x => ({ matiere: x.name, jour: DAYS[x.day], debut: x.start, fin: x.end, salle: x.room || "" })) },
  { name: "lire_notes", label: "Lecture de tes notes",
    description: "Renvoie les notes /20 et coefficients saisis dans la section Moyenne. Une note vide = évaluation à venir. Inclut la moyenne pondérée actuelle.",
    input_schema: obj({}),
    run: () => { const g = CK.grades(); return { notes: g.rows.map(r => ({ matiere: r.n, note: r.g === "" ? null : r.g, coefficient: r.c })), moyenne_actuelle: g.avg == null ? null : Math.round(g.avg * 100) / 100, coefficients_notes: g.coef, coefficients_a_venir: g.rest }; } },
  { name: "lister_cours", label: "Lecture du catalogue de cours",
    description: "Liste les cours de Checkpoint (id, nom, filière, niveau, titres des leçons, nombre de leçons lues par l'étudiant).",
    input_schema: obj({}),
    run: () => CK.courses() },
  { name: "chercher_cours", label: "Recherche dans les cours",
    description: "Recherche par mots-clés dans le contenu des leçons de Checkpoint (HTML, CSS, Git, C#, Unity, Unreal, Godot, Blender, Game design, Pixel art). Renvoie le texte des leçons les plus pertinentes. À utiliser avant d'expliquer une notion couverte par les cours pour s'aligner dessus et pouvoir y renvoyer.",
    input_schema: obj({ recherche: { type: "string", description: "Mots-clés, ex : « delta time », « flexbox », « rigidbody saut »." } }, ["recherche"]),
    run: ({ recherche }) => { const r = CK.searchLessons(recherche); return r.length ? r : { resultat: "Aucune leçon trouvée pour ces mots-clés." }; } },
  { name: "ouvrir_lecon", label: "Ouverture d'une leçon",
    description: "Affiche une leçon précise à l'écran. Utilise courseId et lessonIndex renvoyés par chercher_cours ou lister_cours (lessonIndex commence à 0).",
    input_schema: obj({ cours_id: { type: "string" }, lecon_index: { type: "integer", minimum: 0 } }, ["cours_id", "lecon_index"]),
    run: ({ cours_id, lecon_index }) => { if (!CK.openLesson(cours_id, lecon_index)) throw new Error("Cours inconnu"); return { ok: true }; } },
  { name: "chercher_glossaire", label: "Recherche dans le glossaire",
    description: "Cherche un terme dans le glossaire game dev / art / esport de Checkpoint.",
    input_schema: obj({ terme: { type: "string" } }, ["terme"]),
    run: ({ terme }) => CK.glossary(terme) },
  { name: "chercher_ressources", label: "Recherche dans les ressources",
    description: "Cherche dans les 60+ ressources gratuites recommandées par Checkpoint (moteurs, cours, assets, sons, offres étudiantes, jams, emploi).",
    input_schema: obj({ recherche: { type: "string" } }, ["recherche"]),
    run: ({ recherche }) => CK.resources(recherche) },
  { name: "ouvrir_section", label: "Navigation",
    description: "Affiche une section du site à l'étudiant (ex : focus pour lancer un pomodoro, jam pour le générateur de concept).",
    input_schema: obj({ section: { type: "string", enum: SECTIONS } }, ["section"]),
    run: ({ section }) => ({ ok: CK.go(section) }) }
];
const byName = Object.fromEntries(TOOLS.map(t => [t.name, t]));

// Les entrées d'outils arrivent en streaming : on les vérifie contre le schéma avant d'exécuter quoi que ce soit.
function validate(schema, input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return "l'entrée doit être un objet";
  for (const k of schema.required) if (!(k in input)) return `champ manquant : ${k}`;
  for (const [k, v] of Object.entries(input)) {
    const p = schema.properties[k]; if (!p) return `champ inconnu : ${k}`;
    if (p.type === "string" && typeof v !== "string") return `${k} doit être un texte`;
    if (p.type === "integer" && !Number.isInteger(v)) return `${k} doit être un entier`;
    if (p.type === "boolean" && typeof v !== "boolean") return `${k} doit être un booléen`;
    if (p.enum && !p.enum.includes(v)) return `${k} doit valoir : ${p.enum.join(", ")}`;
    if (p.minimum != null && v < p.minimum) return `${k} doit être ≥ ${p.minimum}`;
  }
  return null;
}
function runTool(block) {
  const tool = byName[block.name];
  const base = { type: "tool_result", tool_use_id: block.id };
  if (!tool) return { ...base, is_error: true, content: "Outil inconnu" };
  const bad = validate(tool.input_schema, block.input);
  if (bad) return { ...base, is_error: true, content: `Entrée invalide (${bad}). Corrige et réessaie.` };
  try { return { ...base, content: JSON.stringify(tool.run(block.input)) }; }
  catch (e) { return { ...base, is_error: true, content: String(e.message || e) }; }
}
const apiTools = () => [
  ...TOOLS.map(({ name, description, input_schema }) => ({ name, description, input_schema, eager_input_streaming: true })),
  ...(cfg.web ? [{ type: "web_search_20260209", name: "web_search", max_uses: 3 }] : [])
];

const SYSTEM = `Tu es l'assistant de Checkpoint, une boîte à outils web non officielle pour les étudiants en école de jeu vidéo (programmation, art, game design, son, business/esport).

Tu aides l'étudiant à apprendre, s'organiser et avancer sur ses projets. Réponds en français, en tutoyant, de façon claire et concise ; développe seulement quand la question le demande.

Tes outils te donnent accès aux données que l'étudiant a saisies dans Checkpoint (deadlines, emploi du temps, notes) et au contenu du site (cours, glossaire, ressources). Consulte-les plutôt que de deviner : par exemple, lis les deadlines avant de proposer un planning, ou cherche dans les cours avant d'expliquer une notion qu'ils couvrent, puis propose d'ouvrir la leçon. N'ajoute ou ne modifie une deadline que si l'étudiant le demande ou l'accepte.

Pour un exercice ou un devoir noté, guide l'étudiant (indices, étapes, explication des erreurs) plutôt que de livrer la solution complète, sauf s'il insiste pour comparer avec la sienne.

Mets en forme avec du Markdown simple : paragraphes courts, listes, **gras**, et blocs de code avec le langage (\`\`\`csharp, \`\`\`gdscript…).`;

/* ---------- Mini rendu Markdown (sûr : tout est échappé d'abord) ---------- */
function inlineMd(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (m, t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`);
}
function md(text) {
  const out = []; const lines = text.split("\n"); let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    const fence = l.match(/^```\s*([\w#+-]*)/);
    if (fence) {
      const code = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++;
      out.push(`<div class="code"><div class="code-bar"><span>${esc(fence[1])}</span><button type="button" class="copy-code">Copier</button></div><pre><code>${esc(code.join("\n"))}</code></pre></div>`);
      continue;
    }
    if (/^\s*[-*•]\s+/.test(l) || /^\s*\d+[.)]\s+/.test(l)) {
      const ordered = /^\s*\d/.test(l); const items = [];
      while (i < lines.length && (ordered ? /^\s*\d+[.)]\s+/ : /^\s*[-*•]\s+/).test(lines[i])) items.push(lines[i++].replace(/^\s*(?:[-*•]|\d+[.)])\s+/, ""));
      out.push(`<${ordered ? "ol" : "ul"}>${items.map(x => `<li>${inlineMd(x)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    const h = l.match(/^#{1,4}\s+(.*)/);
    if (h) { out.push(`<h4>${inlineMd(h[1])}</h4>`); i++; continue; }
    if (!l.trim()) { i++; continue; }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^```|^#{1,4}\s|^\s*[-*•]\s+|^\s*\d+[.)]\s+/.test(lines[i])) para.push(lines[i++]);
    out.push(`<p>${para.map(inlineMd).join("<br>")}</p>`);
  }
  return out.join("");
}

/* ---------- Affichage ---------- */
const log = $("#aiLog");
const scrollEnd = () => { log.scrollTop = log.scrollHeight; };
function addEl(cls, html) {
  const d = document.createElement("div"); d.className = cls; d.innerHTML = html; log.append(d); scrollEnd(); return d;
}
const toolLabel = b => b.type === "server_tool_use" ? "🌐 Recherche sur le web" : `🔧 ${byName[b.name]?.label || b.name}`;
log.addEventListener("click", e => {
  const b = e.target.closest(".copy-code"); if (b) CK.copy(b.closest(".code").querySelector("code").textContent);
});
function renderHistory() {
  log.innerHTML = "";
  for (const m of messages) {
    if (m.role === "user") {
      const shown = userText(m);
      if (shown != null) addEl("ai-msg user", esc(shown));
      continue;
    }
    for (const b of m.content) {
      if (b.type === "text" && b.text.trim()) addEl("ai-msg bot", md(b.text));
      else if (b.type === "tool_use" || b.type === "server_tool_use") addEl("ai-tool", esc(toolLabel(b)));
    }
  }
  $("#aiSugg").hidden = messages.length > 0;
}

/* ---------- Conversation et boucle d'agent ---------- */
// Message de l'étudiant = [date du jour, texte]. L'historique n'est jamais réécrit (prompt en cache, réflexion conservée).
const userText = m => Array.isArray(m.content) && m.content[0]?.type === "text" ? m.content.at(-1).text : null;
let messages = store.get("aiChat", []);
if (!Array.isArray(messages)) messages = [];
const saveChat = () => store.set("aiChat", messages);
let busy = false, current = null, stopped = false;

function setBusy(on) {
  busy = on;
  $("#aiSend").textContent = on ? "Arrêter" : "Envoyer";
  $("#aiSend").classList.toggle("ghost", on);
  $("#aiSend").classList.toggle("primary", !on);
}

function requestParams() {
  const model = cfg.model;
  const params = {
    model, max_tokens: 64000,
    system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
    tools: apiTools(),
    output_config: { effort: "medium" },
    messages
  };
  // Repli automatique côté serveur si le modèle refuse une demande (pas disponible pour Haiku).
  if (model !== "claude-haiku-5-5") { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }
  return params;
}

function errorText(err) {
  if (!Anthropic) return "Impossible de charger le client Claude. Vérifie ta connexion internet.";
  if (err instanceof Anthropic.AuthenticationError) return "Clé API refusée. Vérifie-la dans les réglages.";
  if (err instanceof Anthropic.PermissionDeniedError) return "Cette clé n'a pas accès à ce modèle.";
  if (err instanceof Anthropic.RateLimitError) return "Trop de requêtes pour l'instant. Réessaie dans un moment.";
  if (err instanceof Anthropic.APIConnectionError) return "Connexion à l'API impossible. Vérifie ta connexion internet.";
  if (err instanceof Anthropic.APIError) return `Erreur de l'API (${err.status ?? "?"}) : ${err.message}`;
  return `Erreur : ${err.message || err}`;
}

async function send(text) {
  if (!cfg.key) { $("#aiSetup").open = true; $("#aiKey").focus(); toast("Ajoute d'abord ta clé API"); return; }
  const date = new Date().toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const start = messages.length, conv = messages;
  messages.push({ role: "user", content: [{ type: "text", text: `[Date et heure : ${date}]` }, { type: "text", text }] });
  addEl("ai-msg user", esc(text)); $("#aiSugg").hidden = true;
  setBusy(true); stopped = false;
  let retries = 0;
  try {
    const api = await getClient();
    while (true) {
      const params = requestParams();
      let bubble = null, buf = "";
      const stream = current = api.beta.messages.stream(params);
      stream.on("streamEvent", ev => {
        if (ev.type !== "content_block_start") return;
        const b = ev.content_block;
        if (b.type === "tool_use" || b.type === "server_tool_use") { addEl("ai-tool", esc(toolLabel(b))); bubble = null; buf = ""; }
        if (b.type === "text") { bubble = null; buf = ""; }
      });
      stream.on("text", d => {
        buf += d;
        if (!bubble) bubble = addEl("ai-msg bot ai-typing", "");
        bubble.innerHTML = md(buf); scrollEnd();
      });
      let msg;
      try { msg = await stream.finalMessage(); retries = 0; }
      catch (err) {
        if (stopped || err instanceof Anthropic.APIUserAbortError) throw err;
        // Entrée d'outil illisible ou connexion coupée en plein flux : on relance le tour (2 fois max).
        if (err instanceof Anthropic.APIError || retries++ >= 2) throw err;
        log.querySelectorAll(".ai-typing").forEach(el => el.remove());
        continue;
      } finally { log.querySelectorAll(".ai-typing").forEach(el => el.classList.remove("ai-typing")); }

      messages.push({ role: "assistant", content: msg.content }); saveChat();

      if (msg.stop_reason === "refusal") { addEl("ai-msg err", "Je ne peux pas répondre à cette demande. Essaie de la reformuler."); break; }
      if (msg.stop_reason === "pause_turn") continue;
      const uses = msg.content.filter(b => b.type === "tool_use");
      if (!uses.length) { if (msg.stop_reason === "max_tokens") addEl("ai-msg err", "Réponse coupée (trop longue)."); break; }
      if (msg.stop_reason === "max_tokens") { addEl("ai-msg err", "Réponse coupée avant la fin d'un appel d'outil."); messages.pop(); break; }
      messages.push({ role: "user", content: uses.map(runTool) }); saveChat();
    }
  } catch (err) {
    const aborted = stopped || (Anthropic && err instanceof Anthropic.APIUserAbortError);
    // Échange incomplet : on le retire pour garder un historique valide (sauf si la dernière réponse est complète).
    const last = messages.at(-1);
    const complete = messages.length > start + 1 && last.role === "assistant" && !last.content.some(b => b.type === "tool_use");
    if (!complete && conv === messages) messages.length = start;
    saveChat();
    addEl("ai-msg err", aborted ? "Réponse interrompue." : esc(errorText(err)));
    if (Anthropic && err instanceof Anthropic.AuthenticationError) $("#aiSetup").open = true;
  } finally {
    current = null; setBusy(false); $("#aiIn").focus();
  }
}

$("#aiForm").addEventListener("submit", e => {
  e.preventDefault();
  if (busy) { stopped = true; current?.abort(); return; }
  const text = $("#aiIn").value.trim(); if (!text) return;
  $("#aiIn").value = ""; send(text);
});
$("#aiIn").addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("#aiForm").requestSubmit(); }
});
$("#aiSugg").addEventListener("click", e => {
  if (e.target.matches(".chip") && !busy) send(e.target.textContent);
});
$("#aiClear").addEventListener("click", () => {
  if (busy) { stopped = true; current?.abort(); }
  messages = []; saveChat(); renderHistory();
});

showSettings();
renderHistory();
