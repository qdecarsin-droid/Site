/* Cours du Campus Kit.
   Format d'une leçon : body = liste de blocs.
   - "texte"             → paragraphe (`code` et **gras** reconnus, tout le reste est échappé)
   - { code, lang }      → bloc de code
   - { list: [...] }     → liste à puces
   - { keys: [[touche, action], ...] } → tableau de raccourcis
   - { tip: "..." }      → encadré conseil
   - { warn: "..." }     → encadré attention
   - { sandbox: "..." }  → éditeur HTML/CSS avec aperçu en direct
*/
window.COURSES = [

/* ===================================================== HTML */
{
  id: "html", name: "HTML", icon: "</>", color: "#e8613a", track: "Web & bases", level: "Débutant", time: "1 h 30",
  intro: "Le HTML décrit la structure d'une page web avec des balises. C'est la base pour faire ton portfolio, une page itch.io personnalisée ou l'interface d'un jeu web.",
  lessons: [
    { t: "Comprendre une balise", body: [
      "Une balise s'écrit entre chevrons. La plupart vont par paire : une balise ouvrante `<p>` et une balise fermante `</p>`. Le contenu se place entre les deux.",
      { code: "<p>Ceci est un paragraphe.</p>\n<strong>Texte important</strong>", lang: "html" },
      "Certaines balises sont **orphelines** (elles n'ont pas de fermeture), comme `<img>`, `<br>`, `<input>` ou `<meta>`.",
      "Les balises peuvent avoir des **attributs** qui précisent leur comportement : `nom=\"valeur\"`, placés dans la balise ouvrante.",
      { code: "<a href=\"https://itch.io\" target=\"_blank\">Mon jeu sur itch.io</a>\n<img src=\"capture.png\" alt=\"Le héros saute au-dessus d'un ravin\">", lang: "html" },
      { tip: "Les balises s'emboîtent comme des poupées russes : on ferme toujours la dernière ouverte en premier. `<p><strong>ok</strong></p>` est correct, `<p><strong>faux</p></strong>` ne l'est pas." }
    ]},
    { t: "Le squelette d'une page", body: [
      "Toute page HTML suit la même structure de base. Copie-la au début de chaque nouveau fichier `index.html`.",
      { code: "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Mon portfolio</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <!-- Le contenu visible va ici -->\n</body>\n</html>", lang: "html" },
      { list: [
        "`<!DOCTYPE html>` : indique au navigateur qu'il s'agit de HTML moderne.",
        "`<html lang=\"fr\">` : la racine de la page, avec la langue (utile pour l'accessibilité et le référencement).",
        "`<head>` : les infos invisibles (titre de l'onglet, encodage, liens vers le CSS).",
        "`<body>` : tout ce qui s'affiche à l'écran.",
        "`<!-- ... -->` : un commentaire, ignoré par le navigateur."
      ]},
      { tip: "Dans VS Code, tape `!` puis Tab dans un fichier .html vide : le squelette se génère tout seul (Emmet)." }
    ]},
    { t: "Titres, textes et listes", body: [
      "Il existe 6 niveaux de titres, de `<h1>` (le plus important, un seul par page) à `<h6>`. Respecte la hiérarchie : ne saute pas de `<h2>` à `<h4>`.",
      { code: "<h1>Lumen Drift</h1>\n<h2>Le concept</h2>\n<p>Un plateformer où la <strong>lumière</strong> est ta seule arme.<br>\nSorti pour la <em>Global Game Jam</em>.</p>\n\n<h2>Mes rôles</h2>\n<ul>\n  <li>Programmation gameplay</li>\n  <li>Level design</li>\n</ul>\n\n<h2>Étapes</h2>\n<ol>\n  <li>Prototype</li>\n  <li>Vertical slice</li>\n  <li>Release</li>\n</ol>", lang: "html" },
      { list: [
        "`<p>` : paragraphe.",
        "`<strong>` : texte important (gras). `<em>` : mise en valeur (italique).",
        "`<br>` : retour à la ligne (à utiliser avec modération).",
        "`<ul>` : liste à puces. `<ol>` : liste numérotée. Chaque élément dans un `<li>`.",
        "`<blockquote>` : citation. `<code>` : bout de code dans le texte."
      ]}
    ]},
    { t: "Liens, images et vidéos", body: [
      { code: "<!-- Lien externe, ouvert dans un nouvel onglet -->\n<a href=\"https://github.com/moi\" target=\"_blank\" rel=\"noopener\">Mon GitHub</a>\n\n<!-- Lien vers une autre page du site -->\n<a href=\"projets.html\">Mes projets</a>\n\n<!-- Lien vers une section de la même page -->\n<a href=\"#contact\">Me contacter</a>\n<section id=\"contact\">...</section>\n\n<!-- Image : alt est OBLIGATOIRE -->\n<img src=\"img/boss.png\" alt=\"Concept art du boss final\" width=\"600\">\n\n<!-- Vidéo hébergée sur ton site -->\n<video src=\"trailer.mp4\" controls muted loop width=\"640\"></video>", lang: "html" },
      "L'attribut `alt` décrit l'image pour les personnes malvoyantes et s'affiche si l'image ne charge pas. Décris ce qu'on voit, pas « image de… ».",
      { warn: "Les chemins sont sensibles aux majuscules en ligne : `Boss.PNG` et `boss.png` sont deux fichiers différents sur un serveur Linux ou GitHub Pages." }
    ]},
    { t: "Les balises sémantiques", body: [
      "Les balises sémantiques disent **ce qu'est** un bloc, pas comment il s'affiche. Elles remplacent les `<div>` génériques et améliorent l'accessibilité et le référencement.",
      { code: "<body>\n  <header>\n    <nav>\n      <a href=\"#projets\">Projets</a>\n      <a href=\"#cv\">CV</a>\n    </nav>\n  </header>\n\n  <main>\n    <section id=\"projets\">\n      <h2>Projets</h2>\n      <article>\n        <h3>Lumen Drift</h3>\n        <p>Plateformer, Unity, 48 h.</p>\n      </article>\n    </section>\n  </main>\n\n  <footer>© 2026 – Mon nom</footer>\n</body>", lang: "html" },
      { list: [
        "`<header>` : en-tête (logo, titre, navigation).",
        "`<nav>` : menu de navigation.",
        "`<main>` : le contenu principal, un seul par page.",
        "`<section>` : une partie thématique avec un titre.",
        "`<article>` : un contenu autonome (une carte projet, un billet).",
        "`<aside>` : contenu annexe (encadré, barre latérale).",
        "`<footer>` : pied de page.",
        "`<div>` et `<span>` : conteneurs neutres, quand aucune balise sémantique ne convient."
      ]}
    ]},
    { t: "Tableaux et formulaires", body: [
      { code: "<table>\n  <thead>\n    <tr><th>Jeu</th><th>Moteur</th><th>Durée</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Lumen Drift</td><td>Unity</td><td>48 h</td></tr>\n    <tr><td>Echo Lab</td><td>Godot</td><td>3 semaines</td></tr>\n  </tbody>\n</table>", lang: "html" },
      "`<tr>` = ligne, `<th>` = cellule d'en-tête, `<td>` = cellule de données. Les tableaux servent aux données, jamais à la mise en page.",
      { code: "<form>\n  <label for=\"pseudo\">Pseudo</label>\n  <input id=\"pseudo\" name=\"pseudo\" type=\"text\" required>\n\n  <label for=\"mail\">E-mail</label>\n  <input id=\"mail\" name=\"mail\" type=\"email\">\n\n  <label for=\"role\">Rôle</label>\n  <select id=\"role\" name=\"role\">\n    <option>Prog</option>\n    <option>Art</option>\n  </select>\n\n  <label for=\"msg\">Message</label>\n  <textarea id=\"msg\" name=\"msg\"></textarea>\n\n  <button type=\"submit\">Envoyer</button>\n</form>", lang: "html" },
      { tip: "Relie toujours un `<label>` à son champ avec `for` = l'`id` du champ : un clic sur le texte active le champ, et les lecteurs d'écran l'annoncent." }
    ]},
    { t: "À toi de jouer", body: [
      "Modifie le code ci-dessous : l'aperçu se met à jour en direct. Essaie d'ajouter un projet, une liste de compétences ou un lien.",
      { sandbox: "<header>\n  <h1>Alex Martin</h1>\n  <p>Étudiant·e game programmer</p>\n</header>\n\n<main>\n  <section>\n    <h2>Projets</h2>\n    <article>\n      <h3>Lumen Drift</h3>\n      <p>Plateformer réalisé en <strong>48 h</strong> avec Unity.</p>\n      <a href=\"#\">Jouer sur itch.io</a>\n    </article>\n  </section>\n</main>\n\n<style>\n  body { font-family: sans-serif; }\n  h1 { color: #7c5cff; }\n  article { border: 1px solid #ccc; padding: 12px; border-radius: 8px; }\n</style>" }
    ]}
  ],
  keys: [["!  puis Tab", "Squelette HTML (VS Code)"], ["Ctrl + /", "Commenter / décommenter"], ["Alt + Shift + F", "Formater le fichier (VS Code)"], ["F12", "Outils de développement du navigateur"], ["Ctrl + U", "Voir le code source d'une page"]],
  videos: [
    ["Apprendre le HTML de zéro (FR)", "https://www.youtube.com/results?search_query=apprendre+html+d%C3%A9butant+cours+complet"],
    ["Grafikart – HTML", "https://www.youtube.com/results?search_query=grafikart+html"],
    ["Les balises sémantiques expliquées", "https://www.youtube.com/results?search_query=balises+s%C3%A9mantiques+html5"],
    ["Créer son portfolio en HTML/CSS", "https://www.youtube.com/results?search_query=cr%C3%A9er+portfolio+html+css+tutoriel"]
  ],
  docs: [["MDN – Référence des éléments HTML", "https://developer.mozilla.org/fr/docs/Web/HTML/Element"], ["Valider son HTML (W3C)", "https://validator.w3.org"]],
  quiz: [
    { q: "Quelle balise contient tout le contenu visible de la page ?", a: ["<head>", "<body>", "<main>", "<html>"], ok: 1 },
    { q: "Quel attribut est obligatoire sur une image pour l'accessibilité ?", a: ["title", "src seulement", "alt", "width"], ok: 2 },
    { q: "Combien de <h1> par page ?", a: ["Un seul", "Deux", "Autant qu'on veut", "Aucun"], ok: 0 },
    { q: "Quelle balise sert à une carte projet autonome ?", a: ["<div>", "<span>", "<article>", "<aside>"], ok: 2 }
  ]
},

/* ===================================================== CSS */
{
  id: "css", name: "CSS", icon: "{ }", color: "#2f7de1", track: "Web & bases", level: "Débutant", time: "1 h 30",
  intro: "Le CSS met en forme le HTML : couleurs, polices, espacements, mise en page. Avec Flexbox et Grid tu peux construire n'importe quel portfolio.",
  lessons: [
    { t: "Écrire une règle CSS", body: [
      "Une règle CSS = un **sélecteur** (quoi cibler) + des **déclarations** `propriété: valeur;` entre accolades.",
      { code: "h1 {\n  color: #7c5cff;\n  font-size: 2.5rem;\n}\n\n/* Classe : réutilisable, commence par un point */\n.carte {\n  background: #1d1d30;\n  padding: 16px;\n}\n\n/* Id : unique, commence par # */\n#contact { margin-top: 40px; }", lang: "css" },
      "On relie le fichier CSS dans le `<head>` du HTML avec `<link rel=\"stylesheet\" href=\"style.css\">`, et on applique une classe avec `class=\"carte\"`.",
      { list: [
        "`p` : toutes les balises p.",
        "`.carte` : les éléments avec class=\"carte\".",
        "`.carte h3` : les h3 à l'intérieur d'une .carte.",
        "`a:hover` : un lien survolé par la souris.",
        "`h1, h2` : plusieurs sélecteurs à la fois."
      ]}
    ]},
    { t: "Couleurs, unités et typo", body: [
      { code: ":root {\n  --accent: #7c5cff;      /* variable CSS */\n  --texte: #ecebf5;\n}\nbody {\n  font-family: \"Space Grotesk\", system-ui, sans-serif;\n  color: var(--texte);\n  background: #0b0b14;\n  line-height: 1.5;\n}\na { color: var(--accent); }", lang: "css" },
      { list: [
        "Couleurs : `#ff8800`, `rgb(255 136 0)`, `hsl(32 100% 50%)`.",
        "`px` : taille fixe. `rem` : relatif à la taille de police de la page (1rem = 16px par défaut), à privilégier pour le texte.",
        "`%` : relatif au parent. `vw` / `vh` : pourcentage de la largeur / hauteur de l'écran.",
        "Les variables `--nom` évitent de répéter les mêmes couleurs partout."
      ]}
    ]},
    { t: "Le modèle de boîte", body: [
      "Chaque élément est une boîte : **contenu** → **padding** (marge intérieure) → **border** (bordure) → **margin** (marge extérieure).",
      { code: "* { box-sizing: border-box; } /* la largeur inclut padding et bordure */\n\n.carte {\n  width: 300px;\n  padding: 16px;           /* intérieur */\n  border: 2px solid #333;  /* bordure */\n  margin: 20px auto;       /* extérieur ; auto = centré horizontalement */\n  border-radius: 12px;\n}", lang: "css" },
      { tip: "Ouvre les outils de développement (F12) et survole un élément : le navigateur dessine son contenu, son padding et sa margin en couleurs. C'est le meilleur moyen de comprendre un problème d'espacement." }
    ]},
    { t: "Flexbox : aligner sur une ligne", body: [
      "Flexbox aligne des éléments en ligne ou en colonne. Parfait pour une barre de navigation ou une rangée de boutons.",
      { code: "nav {\n  display: flex;\n  justify-content: space-between; /* répartition sur l'axe principal */\n  align-items: center;            /* alignement sur l'axe secondaire */\n  gap: 16px;                      /* espace entre les éléments */\n  flex-wrap: wrap;                /* passe à la ligne si pas assez de place */\n}", lang: "css" },
      { list: [
        "`flex-direction: column` : empile verticalement.",
        "`justify-content` : flex-start, center, space-between, space-around.",
        "`align-items` : stretch, center, flex-start, flex-end.",
        "`flex: 1` sur un enfant : il prend toute la place restante."
      ]}
    ]},
    { t: "Grid : la mise en page en grille", body: [
      "Grid gère lignes ET colonnes. Idéal pour une galerie de projets.",
      { code: ".galerie {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));\n  gap: 20px;\n}", lang: "css" },
      "Cette seule règle crée une galerie responsive : autant de colonnes de 250px minimum que l'écran en permet, qui s'étirent pour remplir la ligne.",
      { code: ".page {\n  display: grid;\n  grid-template-columns: 240px 1fr; /* barre latérale + contenu */\n}", lang: "css" }
    ]},
    { t: "Responsive et animations", body: [
      "Les **media queries** appliquent des règles selon la taille d'écran.",
      { code: "@media (max-width: 700px) {\n  .page { grid-template-columns: 1fr; } /* une seule colonne sur mobile */\n  h1 { font-size: 1.8rem; }\n}\n\n.bouton {\n  transition: transform .2s, background .2s;\n}\n.bouton:hover {\n  transform: translateY(-3px) scale(1.05);\n}\n\n@keyframes flotter {\n  from { transform: translateY(0); }\n  to   { transform: translateY(-10px); }\n}\n.logo { animation: flotter 1.5s ease-in-out infinite alternate; }", lang: "css" },
      { sandbox: "<div class=\"galerie\">\n  <div class=\"carte\">Lumen Drift</div>\n  <div class=\"carte\">Echo Lab</div>\n  <div class=\"carte\">Pixel Siege</div>\n  <div class=\"carte\">Night Bloom</div>\n</div>\n\n<style>\n  .galerie {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n    gap: 12px;\n    font-family: sans-serif;\n  }\n  .carte {\n    background: #7c5cff;\n    color: white;\n    padding: 30px 12px;\n    border-radius: 10px;\n    text-align: center;\n    transition: transform .2s;\n  }\n  .carte:hover { transform: scale(1.06) rotate(-2deg); }\n</style>" }
    ]}
  ],
  keys: [["F12", "Inspecter : modifier le CSS en direct"], ["Ctrl + Shift + C", "Sélectionner un élément de la page"], ["Ctrl + Shift + M", "Mode mobile (Chrome/Firefox)"]],
  videos: [
    ["Apprendre le CSS de zéro (FR)", "https://www.youtube.com/results?search_query=apprendre+css+d%C3%A9butant+cours"],
    ["Flexbox expliqué", "https://www.youtube.com/results?search_query=flexbox+css+tutoriel+fran%C3%A7ais"],
    ["CSS Grid expliqué", "https://www.youtube.com/results?search_query=css+grid+tutoriel+fran%C3%A7ais"]
  ],
  docs: [["MDN – Référence CSS", "https://developer.mozilla.org/fr/docs/Web/CSS/Reference"], ["Flexbox Froggy (jeu)", "https://flexboxfroggy.com/#fr"], ["Grid Garden (jeu)", "https://cssgridgarden.com/#fr"]],
  quiz: [
    { q: "Comment cibler les éléments ayant class=\"carte\" ?", a: ["#carte", ".carte", "carte", "*carte"], ok: 1 },
    { q: "Quelle propriété crée de l'espace À L'INTÉRIEUR d'une boîte ?", a: ["margin", "border", "padding", "gap"], ok: 2 },
    { q: "Quelle propriété active Flexbox ?", a: ["display: flex", "flex: 1", "align: flex", "position: flex"], ok: 0 }
  ]
},

/* ===================================================== GIT */
{
  id: "git", name: "Git & GitHub", icon: "⎇", color: "#f05133", track: "Outils", level: "Débutant", time: "1 h",
  intro: "Git garde l'historique de ton projet et permet de travailler à plusieurs sans s'écraser. Indispensable dès le premier projet de groupe.",
  lessons: [
    { t: "Les concepts clés", body: [
      { list: [
        "**Dépôt (repo)** : le dossier du projet suivi par Git, avec tout son historique.",
        "**Commit** : une sauvegarde nommée de l'état du projet. On peut toujours y revenir.",
        "**Branche** : une ligne de travail parallèle. `main` est la branche principale.",
        "**Remote** : la copie en ligne du dépôt (GitHub, GitLab…). On y `push` (envoie) et on en `pull` (récupère).",
        "**Staging** : la zone où on prépare ce qui ira dans le prochain commit (`git add`)."
      ]},
      { tip: "GitHub Desktop, Fork ou l'onglet Git de VS Code / Rider font la même chose avec des boutons. Comprendre les commandes t'aidera quand même à te dépanner." }
    ]},
    { t: "Le cycle de base", body: [
      { code: "# Première fois : se présenter\ngit config --global user.name \"Alex Martin\"\ngit config --global user.email \"alex@exemple.com\"\n\n# Récupérer un projet existant\ngit clone https://github.com/equipe/mon-jeu.git\ncd mon-jeu\n\n# Le cycle quotidien\ngit pull                  # 1. récupérer le travail des autres\n# ... tu travailles ...\ngit status                # 2. voir ce qui a changé\ngit add .                 # 3. préparer tous les changements\ngit commit -m \"Ajoute le double saut\"   # 4. sauvegarder\ngit push                  # 5. envoyer", lang: "bash" },
      { tip: "Un bon message de commit dit ce que fait le changement, au présent : « Corrige la collision du boss », pas « modifs » ou « wip »." }
    ]},
    { t: "Travailler avec des branches", body: [
      { code: "git switch -c feature/inventaire   # crée la branche et y va\n# ... commits ...\ngit push -u origin feature/inventaire\n\n# Revenir sur main et intégrer la branche\ngit switch main\ngit pull\ngit merge feature/inventaire", lang: "bash" },
      "Sur GitHub, on préfère ouvrir une **Pull Request** : l'équipe relit le code avant de le fusionner dans `main`.",
      { warn: "Deux personnes qui modifient la même scène Unity ou le même Blueprint en même temps = conflit quasi impossible à fusionner. Répartissez-vous les fichiers ou utilisez des prefabs / sous-niveaux séparés." }
    ]},
    { t: "Résoudre un conflit", body: [
      "Un conflit arrive quand deux personnes ont modifié les mêmes lignes. Git marque la zone dans le fichier :",
      { code: "<<<<<<< HEAD\nfloat speed = 5f;\n=======\nfloat speed = 8f;\n>>>>>>> feature/sprint", lang: "text" },
      { list: [
        "Garde la bonne version (ou un mélange des deux) et supprime les lignes `<<<<<<<`, `=======` et `>>>>>>>`.",
        "Puis `git add fichier` et `git commit` pour terminer la fusion.",
        "En cas de panique : `git merge --abort` annule la fusion en cours."
      ]}
    ]},
    { t: ".gitignore et gros fichiers", body: [
      "Le fichier `.gitignore` liste ce que Git ne doit pas suivre : fichiers générés, caches, builds. Crée-le **avant** le premier commit.",
      { code: "# Unity\n[Ll]ibrary/\n[Tt]emp/\n[Oo]bj/\n[Bb]uild/\n[Ll]ogs/\n*.csproj\n*.sln\n\n# Unreal\nBinaries/\nDerivedDataCache/\nIntermediate/\nSaved/\n\n# Godot\n.godot/", lang: "text" },
      "Les fichiers binaires lourds (textures, .psd, .fbx, sons) se gèrent avec **Git LFS** :",
      { code: "git lfs install\ngit lfs track \"*.psd\" \"*.fbx\" \"*.wav\" \"*.png\"\ngit add .gitattributes", lang: "bash" },
      { tip: "GitHub propose des modèles de .gitignore pour Unity, Unreal et Godot à la création d'un dépôt." }
    ]}
  ],
  keys: [["git status", "Voir l'état"], ["git log --oneline", "Historique court"], ["git restore fichier", "Annuler les modifs d'un fichier"], ["git stash", "Mettre de côté ses modifs"], ["git diff", "Voir les changements ligne par ligne"]],
  videos: [
    ["Git et GitHub pour débutants (FR)", "https://www.youtube.com/results?search_query=git+github+d%C3%A9butant+tutoriel+fran%C3%A7ais"],
    ["Git pour Unity (avec LFS)", "https://www.youtube.com/results?search_query=git+lfs+unity+tutorial"],
    ["Résoudre un conflit Git", "https://www.youtube.com/results?search_query=r%C3%A9soudre+conflit+git+merge"]
  ],
  docs: [["Pro Git (livre gratuit, FR)", "https://git-scm.com/book/fr/v2"], ["Learn Git Branching (interactif)", "https://learngitbranching.js.org/?locale=fr_FR"], ["Git LFS", "https://git-lfs.com"]],
  quiz: [
    { q: "Quelle commande envoie tes commits sur GitHub ?", a: ["git pull", "git push", "git commit", "git send"], ok: 1 },
    { q: "Où indiquer les dossiers à ne pas suivre (Library/, Intermediate/) ?", a: ["README.md", ".gitattributes", ".gitignore", "git config"], ok: 2 },
    { q: "Que faire avant de commencer à travailler chaque jour ?", a: ["git push --force", "git pull", "git reset --hard", "git init"], ok: 1 }
  ]
},

/* ===================================================== C# */
{
  id: "csharp", name: "C# pour le jeu", icon: "C#", color: "#8a4fd8", track: "Programmation", level: "Débutant", time: "2 h",
  intro: "Le C# est le langage de Unity (et une option dans Godot). Ce cours couvre les bases dont tu as besoin pour écrire tes premiers scripts de gameplay.",
  lessons: [
    { t: "Variables et types", body: [
      { code: "int vies = 3;              // nombre entier\nfloat vitesse = 5.5f;      // nombre à virgule (le f est obligatoire)\nbool estAuSol = true;      // vrai / faux\nstring pseudo = \"Alex\";    // texte\n\nconst int VIES_MAX = 5;    // constante : ne change jamais\nvar score = 0;             // type deviné par le compilateur (ici int)", lang: "csharp" },
      { list: ["`int` : entiers (vies, munitions, niveau).", "`float` : décimaux (vitesse, temps, position).", "`bool` : états (mort, au sol, en pause).", "`string` : texte (noms, dialogues)."] },
      { tip: "Nomme tes variables pour qu'on comprenne sans commentaire : `vitesseDeCourse` plutôt que `v`." }
    ]},
    { t: "Conditions", body: [
      { code: "if (vies <= 0)\n{\n    GameOver();\n}\nelse if (vies == 1)\n{\n    AfficherAlerte();\n}\nelse\n{\n    ContinuerPartie();\n}\n\n// Opérateurs : ==  !=  <  >  <=  >=   && (et)   || (ou)   ! (non)\nif (estAuSol && !estMort) Sauter();\n\n// switch : pratique pour des états\nswitch (etat)\n{\n    case \"idle\": Attendre(); break;\n    case \"run\":  Courir();   break;\n    default:     break;\n}", lang: "csharp" }
    ]},
    { t: "Boucles et listes", body: [
      { code: "using System.Collections.Generic;\n\n// Répéter un nombre de fois connu\nfor (int i = 0; i < 5; i++)\n{\n    FaireApparaitreEnnemi(i);\n}\n\n// Liste : taille variable\nList<string> inventaire = new List<string>();\ninventaire.Add(\"Épée\");\ninventaire.Add(\"Potion\");\ninventaire.Remove(\"Potion\");\nint nb = inventaire.Count;\n\n// Parcourir chaque élément\nforeach (string objet in inventaire)\n{\n    Debug.Log(objet);\n}\n\n// Tableau : taille fixe\nint[] scores = { 120, 340, 90 };", lang: "csharp" },
      { warn: "Une boucle `while` dont la condition ne devient jamais fausse gèle Unity complètement. Sauvegarde avant de tester." }
    ]},
    { t: "Méthodes (fonctions)", body: [
      { code: "// type de retour, nom, paramètres\nint CalculerDegats(int attaque, int defense)\n{\n    int degats = attaque - defense;\n    return Mathf.Max(degats, 1); // au moins 1 dégât\n}\n\n// void = ne renvoie rien\nvoid Soigner(int quantite)\n{\n    vies = Mathf.Min(vies + quantite, VIES_MAX);\n}\n\nint d = CalculerDegats(10, 4); // d vaut 6", lang: "csharp" },
      "Une méthode = une action réutilisable. Si tu copies-colles le même bloc de code deux fois, transforme-le en méthode."
    ]},
    { t: "Classes et objets", body: [
      "Une **classe** est un plan (Ennemi). Un **objet** est un exemplaire créé à partir de ce plan (le gobelin n°3).",
      { code: "public class Ennemi\n{\n    public string nom;\n    private int pv;               // private : invisible hors de la classe\n\n    public Ennemi(string nom, int pv)  // constructeur\n    {\n        this.nom = nom;\n        this.pv = pv;\n    }\n\n    public void PrendreDegats(int d)\n    {\n        pv -= d;\n        if (pv <= 0) Debug.Log(nom + \" est vaincu !\");\n    }\n}\n\nEnnemi gob = new Ennemi(\"Gobelin\", 20);\ngob.PrendreDegats(25);", lang: "csharp" },
      { tip: "Dans Unity, les scripts attachés aux objets héritent de `MonoBehaviour` et ne se créent pas avec `new` : on les ajoute comme composants. Voir le cours Unity." }
    ]}
  ],
  keys: [["Ctrl + Espace", "Autocomplétion (VS / Rider / VS Code)"], ["F12", "Aller à la définition"], ["Ctrl + K, Ctrl + C", "Commenter (Visual Studio)"], ["Ctrl + R, Ctrl + R", "Renommer partout (Visual Studio)"]],
  videos: [
    ["C# pour débutants (FR)", "https://www.youtube.com/results?search_query=c%23+d%C3%A9butant+cours+fran%C3%A7ais"],
    ["Brackeys – How to program in C#", "https://www.youtube.com/results?search_query=brackeys+how+to+program+in+c%23"],
    ["C# pour Unity : les bases", "https://www.youtube.com/results?search_query=c%23+unity+bases+tutoriel+fran%C3%A7ais"]
  ],
  docs: [["Microsoft Learn – Visite guidée du C#", "https://learn.microsoft.com/fr-fr/dotnet/csharp/tour-of-csharp/"], ["Exercism – piste C#", "https://exercism.org/tracks/csharp"]],
  quiz: [
    { q: "Quel type pour une vitesse de 5,5 ?", a: ["int", "float", "bool", "string"], ok: 1 },
    { q: "Que signifie void ?", a: ["La méthode est vide", "Elle ne renvoie rien", "Elle est privée", "Elle est statique"], ok: 1 },
    { q: "Quelle boucle pour parcourir chaque élément d'une liste ?", a: ["foreach", "switch", "if", "return"], ok: 0 }
  ]
},

/* ===================================================== UNITY */
{
  id: "unity", name: "Unity", icon: "◆", color: "#9aa0ac", track: "Moteurs", level: "Débutant", time: "2 h",
  intro: "Unity est un moteur très utilisé en école et dans l'indé, en 2D comme en 3D. Ce cours couvre l'interface, les composants, un premier script de déplacement, les prefabs et l'export.",
  lessons: [
    { t: "L'interface", body: [
      { list: [
        "**Scene** : la vue d'édition où tu places les objets.",
        "**Game** : ce que voit la caméra, en jeu.",
        "**Hierarchy** : la liste des objets de la scène, avec leurs parents/enfants.",
        "**Project** : tous les fichiers du projet (Assets).",
        "**Inspector** : les composants et réglages de l'objet sélectionné.",
        "**Console** : messages, avertissements et erreurs de tes scripts."
      ]},
      { tip: "Window → Layouts → 2 by 3 ou « Tall » : choisis une disposition et garde-la. Tu peux aussi enregistrer la tienne." },
      { warn: "Toute modification faite en mode Play est perdue quand tu arrêtes le jeu. Astuce : Edit → Preferences → Colors → Playmode tint, mets une couleur bien visible." }
    ]},
    { t: "GameObjects et composants", body: [
      "Dans Unity, tout est un **GameObject** (une boîte vide) auquel on ajoute des **composants** qui lui donnent un comportement.",
      { list: [
        "`Transform` : position, rotation, échelle. Toujours présent.",
        "`Mesh Renderer` / `Sprite Renderer` : affiche l'objet.",
        "`Collider` (Box, Sphere, Capsule…) : forme pour les collisions.",
        "`Rigidbody` : soumet l'objet à la physique (gravité, forces).",
        "Tes propres scripts C# sont aussi des composants."
      ]},
      "Pour essayer : clic droit dans la Hierarchy → 3D Object → Cube. Puis Add Component → Rigidbody, et lance Play : le cube tombe."
    ]},
    { t: "Premier script : déplacer le joueur", body: [
      "Dans Project : clic droit → Create → MonoBehaviour Script (ou C# Script selon ta version), nomme-le `PlayerMove`. Le nom du fichier doit être identique au nom de la classe.",
      { code: "using UnityEngine;\nusing UnityEngine.InputSystem;\n\npublic class PlayerMove : MonoBehaviour\n{\n    [SerializeField] float speed = 5f;      // modifiable dans l'Inspector\n    [SerializeField] float jumpForce = 6f;\n\n    Rigidbody rb;\n    InputAction move;\n    InputAction jump;\n\n    void Start()\n    {\n        rb = GetComponent<Rigidbody>();\n        move = InputSystem.actions.FindAction(\"Move\");\n        jump = InputSystem.actions.FindAction(\"Jump\");\n    }\n\n    void Update()\n    {\n        Vector2 input = move.ReadValue<Vector2>();\n        Vector3 dir = new Vector3(input.x, 0f, input.y);\n        transform.Translate(dir * speed * Time.deltaTime, Space.World);\n\n        if (jump.WasPressedThisFrame())\n        {\n            rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);\n        }\n    }\n}", lang: "csharp" },
      { list: [
        "`Start()` : appelée une fois au lancement.",
        "`Update()` : appelée à chaque image. Idéal pour lire les entrées.",
        "`FixedUpdate()` : appelée à intervalle fixe, pour la physique.",
        "`Time.deltaTime` : rend le mouvement indépendant du nombre de FPS.",
        "`[SerializeField]` : affiche un champ privé dans l'Inspector."
      ]},
      { tip: "Ce script utilise le nouveau Input System et les actions « Move » et « Jump » créées par défaut dans les projets Unity 6. Les touches sont lues par position physique : ZQSD sur un clavier AZERTY fonctionne directement." },
      { warn: "Ce saut ne vérifie pas si le joueur touche le sol : il peut sauter en l'air à l'infini. Étape suivante : un `Physics.Raycast` vers le bas pour vérifier le contact." }
    ]},
    { t: "Prefabs", body: [
      "Un **prefab** est un modèle d'objet réutilisable (un ennemi, une pièce, une balle). Modifie le prefab et toutes ses copies sont mises à jour.",
      { list: [
        "Crée : glisse un objet de la Hierarchy vers le dossier Project. Il devient bleu.",
        "Édite : double-clic sur le prefab pour l'ouvrir en mode isolé.",
        "Applique les changements d'une copie : Inspector → Overrides → Apply All."
      ]},
      { code: "[SerializeField] GameObject balle;      // glisse le prefab ici dans l'Inspector\n[SerializeField] Transform canon;\n\nvoid Tirer()\n{\n    Instantiate(balle, canon.position, canon.rotation);\n}", lang: "csharp" }
    ]},
    { t: "Collisions et triggers", body: [
      { code: "// Collision physique (les deux objets ont un Collider, au moins un a un Rigidbody)\nvoid OnCollisionEnter(Collision other)\n{\n    if (other.gameObject.CompareTag(\"Ennemi\"))\n        Debug.Log(\"Touché !\");\n}\n\n// Trigger : zone qui détecte sans bloquer (cocher « Is Trigger » sur le Collider)\nvoid OnTriggerEnter(Collider other)\n{\n    if (other.CompareTag(\"Piece\"))\n    {\n        score++;\n        Destroy(other.gameObject);\n    }\n}", lang: "csharp" },
      "Les tags se créent dans l'Inspector, en haut : Tag → Add Tag. En 2D, utilise les versions `OnCollisionEnter2D` et `OnTriggerEnter2D`."
    ]},
    { t: "Exporter une build", body: [
      { list: [
        "File → Build Profiles (ou Build Settings selon ta version).",
        "Ajoute tes scènes dans la liste (la première est celle qui se lance).",
        "Choisis la plateforme : Windows, macOS, Web (WebGL)…",
        "Build : choisis un dossier **vide** hors du dossier Assets."
      ]},
      { tip: "Pour une game jam ou itch.io, une build Web permet aux gens de jouer sans rien télécharger. Pour itch.io : zippe le contenu du dossier de build et coche « This file will be played in the browser »." }
    ]}
  ],
  keys: [["Q / W / E / R / T", "Main, déplacer, tourner, échelle, rect"], ["F", "Centrer la vue sur l'objet"], ["Clic droit + ZQSD", "Voler dans la scène"], ["Ctrl + P", "Lancer / arrêter le jeu"], ["Ctrl + D", "Dupliquer"], ["Ctrl + Shift + F", "Placer l'objet à la position de la vue"], ["V (maintenu)", "Accrochage aux sommets"]],
  videos: [
    ["Unity pour débutants (FR)", "https://www.youtube.com/results?search_query=unity+6+tutoriel+d%C3%A9butant+fran%C3%A7ais"],
    ["Brackeys – How to make a video game", "https://www.youtube.com/results?search_query=brackeys+how+to+make+a+video+game+unity"],
    ["Nouveau Input System", "https://www.youtube.com/results?search_query=unity+new+input+system+tutorial"],
    ["Exporter sur itch.io (WebGL)", "https://www.youtube.com/results?search_query=unity+webgl+build+itch.io"]
  ],
  docs: [["Unity Learn (parcours officiels)", "https://learn.unity.com"], ["Manuel Unity", "https://docs.unity3d.com/Manual/index.html"], ["Référence des scripts", "https://docs.unity3d.com/ScriptReference/"]],
  quiz: [
    { q: "Quel composant soumet un objet à la gravité ?", a: ["Transform", "Collider", "Rigidbody", "Mesh Renderer"], ok: 2 },
    { q: "Pourquoi multiplier par Time.deltaTime ?", a: ["Pour aller plus vite", "Pour ne pas dépendre des FPS", "Pour la physique", "C'est obligatoire"], ok: 1 },
    { q: "Comment détecter une zone sans la bloquer ?", a: ["Is Trigger + OnTriggerEnter", "Rigidbody kinematic", "OnCollisionEnter", "Un tag"], ok: 0 },
    { q: "Que se passe-t-il si tu modifies un objet en mode Play ?", a: ["C'est sauvegardé", "C'est perdu à l'arrêt", "Ça crée un prefab", "Ça plante"], ok: 1 }
  ]
},

/* ===================================================== UNREAL */
{
  id: "unreal", name: "Unreal Engine", icon: "U", color: "#4a5bd8", track: "Moteurs", level: "Débutant", time: "2 h",
  intro: "Unreal Engine est le moteur des productions AAA, avec un rendu très poussé (Lumen, Nanite). On y programme visuellement avec les Blueprints, ou en C++.",
  lessons: [
    { t: "L'interface", body: [
      { list: [
        "**Viewport** : la vue 3D du niveau.",
        "**Outliner** : la liste des acteurs du niveau (comme la Hierarchy de Unity).",
        "**Details** : les propriétés de l'acteur sélectionné.",
        "**Content Drawer** (Ctrl + Espace) : tous les fichiers du projet.",
        "**Place Actors** : ajouter lumières, formes, volumes…"
      ]},
      { tip: "Commence avec un template (Third Person, First Person, Top Down) : tu as directement un personnage jouable et des Blueprints à étudier." }
    ]},
    { t: "Acteurs et composants", body: [
      "Tout ce qui est posé dans un niveau est un **Actor**. Un acteur contient des **composants** : Static Mesh, lumière, collision, caméra, audio…",
      { list: [
        "`Actor` : objet de base posable dans le niveau.",
        "`Pawn` : acteur qui peut être contrôlé (par le joueur ou une IA).",
        "`Character` : Pawn avec déplacement humanoïde déjà prêt (marcher, sauter, gravité).",
        "`Player Controller` : reçoit les entrées du joueur et contrôle un Pawn.",
        "`Game Mode` : les règles de la partie (quel personnage, quel contrôleur)."
      ]}
    ]},
    { t: "Les Blueprints", body: [
      "Les **Blueprints** sont un langage visuel : on relie des nœuds par des fils. Les fils blancs (exécution) donnent l'ordre des actions, les fils de couleur transportent des données.",
      { list: [
        "`Event BeginPlay` : s'exécute une fois au lancement (comme Start dans Unity).",
        "`Event Tick` : à chaque image, avec `Delta Seconds` (comme Update). À utiliser avec modération.",
        "`Event ActorBeginOverlap` : un autre acteur entre dans la zone de collision.",
        "Variables : panneau My Blueprint → + Variable. L'œil ouvert = modifiable dans le niveau.",
        "Clic droit dans le graphe pour chercher n'importe quel nœud."
      ]},
      "Exemple de pièce à ramasser : crée un Blueprint Actor `BP_Coin` avec un Static Mesh et une Sphere Collision, puis dans l'Event Graph :",
      { code: "Event ActorBeginOverlap (Other Actor)\n  → Cast To BP_ThirdPersonCharacter (Object = Other Actor)\n      → Print String (\"+1 pièce\")\n      → Play Sound 2D (Sound = SFX_Coin)\n      → Destroy Actor (Target = self)", lang: "text" },
      { tip: "Sélectionne des nœuds puis touche C pour les entourer d'un commentaire. Un graphe commenté se relit dix fois plus vite." }
    ]},
    { t: "Les entrées (Enhanced Input)", body: [
      { list: [
        "**Input Action** (IA_Jump, IA_Move) : une action du joueur et son type de valeur (booléen, Axis2D…).",
        "**Input Mapping Context** (IMC_Default) : associe des touches ou boutons de manette à des actions.",
        "Le contexte est ajouté au joueur dans BeginPlay avec `Add Mapping Context` (déjà fait dans les templates).",
        "Dans le Blueprint du personnage, l'événement `EnhancedInputAction IA_Jump` se déclenche quand la touche est pressée."
      ]},
      { warn: "Le clavier est en QWERTY par défaut dans les templates : pense à ajouter Z et Q dans le Mapping Context pour les joueurs AZERTY." }
    ]},
    { t: "Un peu de C++", body: [
      "Tools → New C++ Class → Actor. Unreal crée un fichier `.h` (déclaration) et `.cpp` (code).",
      { code: "// RotatingActor.h\nUCLASS()\nclass MONJEU_API ARotatingActor : public AActor\n{\n    GENERATED_BODY()\npublic:\n    ARotatingActor();\n    virtual void Tick(float DeltaTime) override;\n\n    UPROPERTY(EditAnywhere, Category = \"Rotation\")\n    float RotationSpeed = 90.f; // degrés par seconde, modifiable dans l'éditeur\n};\n\n// RotatingActor.cpp\nARotatingActor::ARotatingActor()\n{\n    PrimaryActorTick.bCanEverTick = true;\n}\n\nvoid ARotatingActor::Tick(float DeltaTime)\n{\n    Super::Tick(DeltaTime);\n    AddActorLocalRotation(FRotator(0.f, RotationSpeed * DeltaTime, 0.f));\n}", lang: "cpp" },
      "`UPROPERTY` expose une variable à l'éditeur et aux Blueprints, `UFUNCTION(BlueprintCallable)` expose une fonction. La plupart des équipes mélangent : la logique lourde en C++, l'assemblage et les réglages en Blueprints."
    ]},
    { t: "Packager le jeu", body: [
      { list: [
        "Edit → Project Settings → Maps & Modes : choisis la map de démarrage (Game Default Map).",
        "Platforms → Windows → Package Project.",
        "Choisis un dossier de sortie. Le premier packaging peut être long (compilation des shaders)."
      ]},
      { tip: "Pour les tests, le Shipping est plus léger mais sans console. Utilise Development tant que tu veux voir les logs." }
    ]}
  ],
  keys: [["W / E / R", "Déplacer, tourner, échelle"], ["F", "Centrer sur l'acteur"], ["Clic droit + ZQSD", "Voler dans le niveau"], ["Alt + P", "Jouer dans l'éditeur"], ["Échap", "Arrêter le jeu"], ["Fin (End)", "Poser l'acteur au sol"], ["Ctrl + Espace", "Content Drawer"], ["Alt + glisser", "Dupliquer en déplaçant"]],
  videos: [
    ["Unreal Engine 5 pour débutants (FR)", "https://www.youtube.com/results?search_query=unreal+engine+5+tutoriel+d%C3%A9butant+fran%C3%A7ais"],
    ["Les Blueprints expliqués", "https://www.youtube.com/results?search_query=unreal+engine+5+blueprints+beginner"],
    ["Enhanced Input", "https://www.youtube.com/results?search_query=unreal+engine+5+enhanced+input+tutorial"],
    ["C++ dans Unreal", "https://www.youtube.com/results?search_query=unreal+engine+5+c%2B%2B+beginner+tutorial"]
  ],
  docs: [["Documentation Unreal Engine", "https://dev.epicgames.com/documentation/en-us/unreal-engine"], ["Cours officiels Epic", "https://dev.epicgames.com/community/unreal-engine/learning"]],
  quiz: [
    { q: "Quel est l'équivalent de Start() dans un Blueprint ?", a: ["Event Tick", "Event BeginPlay", "Construction Script", "Event Destroyed"], ok: 1 },
    { q: "Quelle classe a déjà marche, saut et gravité ?", a: ["Actor", "Pawn", "Character", "Game Mode"], ok: 2 },
    { q: "Que fait UPROPERTY(EditAnywhere) ?", a: ["Rend la variable privée", "L'expose dans l'éditeur", "La sauvegarde", "La réplique en réseau"], ok: 1 }
  ]
},

/* ===================================================== GODOT */
{
  id: "godot", name: "Godot", icon: "G", color: "#478cbf", track: "Moteurs", level: "Débutant", time: "1 h 30",
  intro: "Godot est un moteur gratuit et open source, léger et rapide à prendre en main. Excellent pour la 2D et les game jams. On y code en GDScript, proche de Python.",
  lessons: [
    { t: "Nœuds et scènes", body: [
      "Dans Godot, tout est un **nœud** (Node). Un nœud a une fonction précise : afficher un sprite, détecter une collision, jouer un son…",
      "On assemble des nœuds en arbre pour former une **scène** : un joueur, un ennemi, un niveau, un menu. Une scène peut être réutilisée dans une autre (comme un prefab).",
      { code: "Player (CharacterBody2D)\n├── Sprite2D\n├── CollisionShape2D\n├── Camera2D\n└── AnimationPlayer", lang: "text" },
      { tip: "Une scène par élément réutilisable : player.tscn, enemy.tscn, coin.tscn. Le niveau instancie ensuite ces scènes (icône de chaîne, ou Ctrl + Shift + A)." }
    ]},
    { t: "GDScript : un joueur de plateformer", body: [
      "Sélectionne le nœud Player → icône de parchemin « Attach Script ». Le modèle CharacterBody2D propose déjà ce code :",
      { code: "extends CharacterBody2D\n\nconst SPEED = 300.0\nconst JUMP_VELOCITY = -400.0\n\nfunc _physics_process(delta):\n\t# Gravité\n\tif not is_on_floor():\n\t\tvelocity += get_gravity() * delta\n\n\t# Saut\n\tif Input.is_action_just_pressed(\"ui_accept\") and is_on_floor():\n\t\tvelocity.y = JUMP_VELOCITY\n\n\t# Déplacement gauche / droite\n\tvar direction = Input.get_axis(\"ui_left\", \"ui_right\")\n\tif direction:\n\t\tvelocity.x = direction * SPEED\n\telse:\n\t\tvelocity.x = move_toward(velocity.x, 0, SPEED)\n\n\tmove_and_slide()", lang: "gdscript" },
      { list: [
        "`extends` : le type de nœud auquel le script est attaché.",
        "`_ready()` : appelée quand le nœud entre dans la scène.",
        "`_process(delta)` : chaque image. `_physics_process(delta)` : à pas fixe, pour la physique.",
        "En 2D, l'axe Y pointe vers le bas : un saut a donc une vitesse négative.",
        "L'indentation (tabulations) définit les blocs, comme en Python."
      ]}
    ]},
    { t: "Les actions d'entrée", body: [
      "Project → Project Settings → Input Map : crée tes propres actions (`jump`, `attack`, `move_left`) et associe-leur des touches et boutons de manette.",
      { code: "if Input.is_action_just_pressed(\"attack\"):\n\tattaquer()\n\nvar dir = Input.get_vector(\"move_left\", \"move_right\", \"move_up\", \"move_down\")", lang: "gdscript" },
      { tip: "Ajoute à la fois la touche physique et la manette à chaque action : ton jeu sera jouable des deux façons sans une ligne de code en plus." }
    ]},
    { t: "Les signaux", body: [
      "Un **signal** est un message qu'un nœud envoie quand quelque chose se passe (bouton cliqué, corps entré dans une zone, minuteur terminé). D'autres nœuds s'y connectent.",
      "Dans l'éditeur : sélectionne un nœud → onglet **Node** (à côté de l'Inspector) → double-clic sur un signal pour le connecter à un script.",
      { code: "# Pièce : nœud racine Area2D\nextends Area2D\n\nsignal ramassee  # signal personnalisé\n\nfunc _ready():\n\tbody_entered.connect(_on_body_entered)\n\nfunc _on_body_entered(body):\n\tif body.is_in_group(\"player\"):\n\t\tramassee.emit()\n\t\tqueue_free()  # supprime la pièce", lang: "gdscript" },
      "Les **groupes** (onglet Node → Groups) servent d'étiquettes : ici, le joueur est dans le groupe `player`."
    ]},
    { t: "Exporter", body: [
      { list: [
        "Editor → Manage Export Templates → Download and Install (une seule fois).",
        "Project → Export → Add… → Windows Desktop, Linux, Web…",
        "Export Project → choisis un dossier vide."
      ]},
      { tip: "L'export Web de Godot 4 marche très bien sur itch.io. Si le jeu ne se lance pas, active l'option « SharedArrayBuffer support » dans les réglages de la page itch." }
    ]}
  ],
  keys: [["F5", "Lancer le projet"], ["F6", "Lancer la scène ouverte"], ["Ctrl + A", "Ajouter un nœud"], ["Ctrl + Shift + A", "Instancier une scène"], ["W / E / S", "Déplacer, tourner, échelle (2D)"], ["Ctrl + D", "Dupliquer"], ["F1", "Rechercher dans l'aide intégrée"]],
  videos: [
    ["Godot 4 pour débutants (FR)", "https://www.youtube.com/results?search_query=godot+4+tutoriel+d%C3%A9butant+fran%C3%A7ais"],
    ["GDQuest – Godot", "https://www.youtube.com/results?search_query=gdquest+godot+4"],
    ["Brackeys – How to make a video game in Godot", "https://www.youtube.com/results?search_query=brackeys+godot+how+to+make+a+video+game"],
    ["Les signaux dans Godot", "https://www.youtube.com/results?search_query=godot+4+signals+explained"]
  ],
  docs: [["Documentation Godot (FR)", "https://docs.godotengine.org/fr/stable/"], ["Tutoriel officiel : ton premier jeu 2D", "https://docs.godotengine.org/fr/stable/getting_started/first_2d_game/index.html"]],
  quiz: [
    { q: "Dans Godot, un joueur, un ennemi ou un niveau est…", a: ["un prefab", "une scène", "un acteur", "un asset"], ok: 1 },
    { q: "En 2D, pour sauter vers le haut, velocity.y doit être…", a: ["positive", "négative", "nulle", "égale à delta"], ok: 1 },
    { q: "Comment une pièce prévient-elle le jeu qu'elle est ramassée ?", a: ["Avec un signal", "Avec un tag", "Avec un raycast", "Avec un export"], ok: 0 }
  ]
},

/* ===================================================== BLENDER */
{
  id: "blender", name: "Blender", icon: "◉", color: "#e87d0d", track: "Art & 3D", level: "Débutant", time: "2 h",
  intro: "Blender est un logiciel 3D gratuit : modélisation, sculpt, UV, textures, rig, animation et rendu. Ce cours couvre le nécessaire pour créer un asset et l'exporter vers un moteur.",
  lessons: [
    { t: "Naviguer dans la vue 3D", body: [
      { list: [
        "**Molette maintenue** : tourner autour de la scène.",
        "**Shift + molette maintenue** : se déplacer (pan).",
        "**Molette** : zoomer.",
        "**Pavé numérique** : 1 face, 3 côté, 7 dessus, 0 caméra, 5 perspective / orthographique.",
        "**Point du pavé (.)** : centrer la vue sur la sélection.",
        "**~ (ou ²)** : menu circulaire des vues, pratique sans pavé numérique."
      ]},
      { tip: "Sur un portable sans pavé numérique : Edit → Preferences → Input → coche « Emulate Numpad » (les chiffres du clavier deviennent le pavé)." }
    ]},
    { t: "Les transformations", body: [
      "Les trois outils de base se lancent au clavier, souris dans la vue 3D :",
      { keys: [["G", "Déplacer (Grab)"], ["R", "Tourner"], ["S", "Mettre à l'échelle"], ["puis X / Y / Z", "Bloquer sur un axe"], ["puis un nombre", "Valeur précise (ex : R Z 90)"], ["Clic droit ou Échap", "Annuler l'action en cours"], ["Ctrl + A", "Appliquer les transformations"]] },
      "Exemple : `G` `Z` `2` puis Entrée déplace l'objet de 2 mètres vers le haut.",
      { warn: "Avant d'exporter, applique l'échelle et la rotation (Ctrl + A → All Transforms). Sinon ton objet arrivera dans le moteur avec une taille ou une orientation bizarre." }
    ]},
    { t: "Modéliser en Edit Mode", body: [
      "**Tab** bascule entre Object Mode (les objets entiers) et Edit Mode (les sommets, arêtes et faces).",
      { keys: [["1 / 2 / 3", "Sélection sommets / arêtes / faces"], ["E", "Extruder"], ["I", "Inset (face intérieure)"], ["Ctrl + R", "Ajouter une boucle d'arêtes"], ["Ctrl + B", "Biseauter"], ["K", "Couteau"], ["M", "Fusionner des sommets"], ["Alt + clic", "Sélectionner une boucle"], ["L", "Sélectionner la partie sous la souris"], ["X", "Supprimer"]] },
      "Méthode classique pour un objet de jeu : pars d'une forme simple (cube, cylindre), donne la silhouette générale, puis ajoute du détail seulement là où ça se voit.",
      { tip: "Active Overlays → Statistics pour voir le nombre de triangles. Un accessoire de jeu tourne souvent entre quelques centaines et quelques milliers de triangles." }
    ]},
    { t: "UV et matériaux", body: [
      "Les **UV** déplient le modèle à plat pour y poser une texture.",
      { list: [
        "En Edit Mode, sélectionne les arêtes où couper → Ctrl + E → Mark Seam (comme les coutures d'un vêtement).",
        "Sélectionne tout (A) → U → Unwrap.",
        "Vérifie dans l'espace de travail **UV Editing** : applique une texture damier pour repérer les étirements.",
        "Matériau : onglet Material (sphère rouge) → New. Le nœud **Principled BSDF** est le matériau PBR standard (Base Color, Roughness, Metallic, Normal)."
      ]},
      { tip: "Garde une texel density constante : un objet deux fois plus grand doit occuper deux fois plus de place dans les UV (ou avoir une texture deux fois plus grande)." }
    ]},
    { t: "Exporter vers un moteur", body: [
      { list: [
        "Nomme ton objet proprement (`SM_Caisse_01`) et place l'origine au bon endroit : clic droit → Set Origin.",
        "Applique les transformations : Ctrl + A → All Transforms.",
        "Pour Unity ou Unreal : File → Export → **FBX**. Coche « Selected Objects » et, dans Geometry, « Apply Modifiers ».",
        "Pour Godot : File → Export → **glTF 2.0** (.glb), le format conseillé.",
        "Exporte les textures à côté (Base Color, Normal, ORM) ou fais-les dans Substance Painter / Blender."
      ]},
      { warn: "Unity et Unreal n'utilisent pas les mêmes axes que Blender. Si l'objet arrive couché ou tourné, vérifie les options Forward / Up de l'export FBX et l'option « Apply Transform »." }
    ]}
  ],
  keys: [["Shift + A", "Ajouter un objet"], ["Tab", "Object / Edit Mode"], ["Shift + D", "Dupliquer"], ["Alt + D", "Dupliquer en lien (même maillage)"], ["H / Alt + H", "Cacher / tout réafficher"], ["N", "Panneau latéral (dimensions exactes)"], ["Ctrl + Z", "Annuler"], ["F12", "Rendu"], ["F3", "Chercher une commande"]],
  videos: [
    ["Blender pour débutants (FR)", "https://www.youtube.com/results?search_query=blender+4+d%C3%A9butant+tutoriel+fran%C3%A7ais"],
    ["Blender Guru – Donut tutorial", "https://www.youtube.com/results?search_query=blender+guru+donut+tutorial"],
    ["Modéliser un asset low poly", "https://www.youtube.com/results?search_query=blender+low+poly+game+asset+tutorial"],
    ["Blender vers Unity / Unreal (FBX)", "https://www.youtube.com/results?search_query=blender+export+fbx+unity+unreal+scale"]
  ],
  docs: [["Manuel Blender (FR)", "https://docs.blender.org/manual/fr/latest/"], ["Poly Haven (textures, HDRI)", "https://polyhaven.com"]],
  quiz: [
    { q: "Quelle touche pour extruder une face ?", a: ["G", "E", "I", "X"], ok: 1 },
    { q: "Que faire avant d'exporter pour éviter les problèmes d'échelle ?", a: ["Ctrl + A → All Transforms", "Shift + D", "Tab", "F12"], ok: 0 },
    { q: "Quel format est conseillé pour Godot ?", a: ["OBJ", "FBX", "glTF (.glb)", "STL"], ok: 2 }
  ]
}

];
