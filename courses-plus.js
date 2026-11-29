/* Approfondissement des cours de Checkpoint.
   - goals    : { "Titre de leçon": { goal, exercise, solution } } → objectif en haut, exercice corrigé en bas
   - lessons  : nouvelles leçons, insérées avant la leçon nommée dans `before` (sinon à la fin)
   Blocs supplémentaires reconnus : { steps: [...] } (étapes numérotées)
*/
window.COURSES_PLUS = {

/* ===================================================== HTML */
html: {
  goals: {
    "Comprendre une balise": { goal: "Savoir lire et écrire une balise avec ses attributs, et repérer une balise mal fermée.",
      exercise: "Corrige ce code : `<p>Mon <strong>jeu</p></strong>` et ajoute un lien vers https://itch.io qui s'ouvre dans un nouvel onglet.",
      solution: "<p>Mon <strong>jeu</strong></p>\n<a href=\"https://itch.io\" target=\"_blank\" rel=\"noopener\">itch.io</a>" },
    "Le squelette d'une page": { goal: "Créer un fichier HTML valide qui s'ouvre dans le navigateur avec le bon titre d'onglet.",
      exercise: "Crée un dossier `portfolio`, un fichier `index.html` avec le squelette, le titre d'onglet « Portfolio de (ton prénom) », et ouvre-le dans ton navigateur (double-clic).",
      solution: "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Portfolio de Alex</title>\n</head>\n<body>\n  <h1>Alex</h1>\n</body>\n</html>" },
    "Titres, textes et listes": { goal: "Structurer un texte avec une hiérarchie de titres correcte et des listes.",
      exercise: "Écris la fiche d'un jeu que tu aimes : un h1 (nom), un h2 « Pourquoi je l'aime » avec un paragraphe, un h2 « Mécaniques » avec une liste à puces de 3 mécaniques.",
      solution: "<h1>Celeste</h1>\n<h2>Pourquoi je l'aime</h2>\n<p>Des contrôles <strong>précis</strong> et une histoire touchante.</p>\n<h2>Mécaniques</h2>\n<ul>\n  <li>Dash dans 8 directions</li>\n  <li>Escalade avec endurance</li>\n  <li>Fraises optionnelles</li>\n</ul>" },
    "Liens, images et vidéos": { goal: "Afficher des images avec un bon texte alternatif et relier plusieurs pages entre elles.",
      exercise: "Ajoute une capture d'écran de ton jeu (dans un dossier `img`) avec un alt descriptif, et un menu de deux liens : « Accueil » (index.html) et « Projets » (projets.html).",
      solution: "<nav>\n  <a href=\"index.html\">Accueil</a>\n  <a href=\"projets.html\">Projets</a>\n</nav>\n<img src=\"img/capture.png\" alt=\"Le héros affronte trois slimes dans une grotte\">" },
    "Les balises sémantiques": { goal: "Remplacer des div génériques par des balises qui décrivent le rôle de chaque zone.",
      exercise: "Transforme ce code : `<div class=\"haut\">…</div><div class=\"contenu\">…</div><div class=\"bas\">…</div>` en version sémantique.",
      solution: "<header>…</header>\n<main>…</main>\n<footer>…</footer>" },
    "Tableaux et formulaires": { goal: "Présenter des données en tableau et créer un formulaire accessible.",
      exercise: "Crée un tableau de tes 3 derniers projets (colonnes : Nom, Moteur, Rôle) puis un formulaire avec un champ e-mail obligatoire et un bouton.",
      solution: "<table>\n  <thead><tr><th>Nom</th><th>Moteur</th><th>Rôle</th></tr></thead>\n  <tbody>\n    <tr><td>Lumen</td><td>Unity</td><td>Prog</td></tr>\n  </tbody>\n</table>\n\n<form>\n  <label for=\"mail\">E-mail</label>\n  <input id=\"mail\" type=\"email\" required>\n  <button type=\"submit\">Envoyer</button>\n</form>" }
  },
  lessons: [
    { before: "À toi de jouer", t: "Les attributs à connaître", body: [
      "Les attributs ajoutent des informations à une balise. Certains marchent sur toutes les balises (attributs **globaux**), d'autres sont propres à une balise.",
      { keys: [["id=\"contact\"", "Identifiant unique dans la page (ancre, CSS, JS)"], ["class=\"carte\"", "Groupe réutilisable pour le CSS (plusieurs classes séparées par un espace)"], ["href", "Destination d'un lien (<a>, <link>)"], ["src", "Fichier à charger (<img>, <video>, <script>)"], ["alt", "Texte alternatif d'une image"], ["title", "Infobulle au survol"], ["lang", "Langue du contenu"], ["hidden", "Cache l'élément"], ["data-xxx", "Donnée personnalisée lue en JavaScript"]] },
      { code: "<article class=\"carte projet\" id=\"lumen\" data-moteur=\"unity\">\n  <h3 title=\"Global Game Jam 2026\">Lumen Drift</h3>\n</article>", lang: "html" },
      { tip: "Un `id` ne doit apparaître qu'une seule fois par page. Si tu as besoin du même style plusieurs fois, utilise une `class`." }
    ]},
    { before: "À toi de jouer", t: "Accessibilité : un site utilisable par tous", body: [
      "Environ une personne sur cinq a un handicap (visuel, moteur, auditif, cognitif). Un site accessible est aussi mieux référencé et plus agréable pour tout le monde. Les recruteurs regardent ce genre de détail.",
      { steps: [
        "Un seul `<h1>`, puis des titres dans l'ordre (h2, h3…) : les lecteurs d'écran s'en servent comme sommaire.",
        "Un `alt` sur chaque image. Image décorative : `alt=\"\"` (vide) pour qu'elle soit ignorée.",
        "Un `<label>` relié à chaque champ de formulaire.",
        "Un vrai `<button>` pour une action, un vrai `<a>` pour aller ailleurs. Jamais un `<div>` cliquable : il n'est pas atteignable au clavier.",
        "Teste ta page **uniquement au clavier** : Tab pour avancer, Entrée pour activer. Tu dois toujours voir où tu es.",
        "Contraste suffisant entre texte et fond (outil : F12 → inspecter le texte, le navigateur affiche le ratio de contraste)."
      ]},
      { code: "<!-- Mauvais -->\n<div onclick=\"jouer()\">Jouer</div>\n\n<!-- Bon -->\n<button type=\"button\" onclick=\"jouer()\">Jouer</button>\n\n<!-- Bouton qui ne contient qu'une icône : on donne un nom -->\n<button type=\"button\" aria-label=\"Fermer\">✕</button>", lang: "html" }
    ], goal: "Connaître les 6 réflexes d'accessibilité et savoir tester une page au clavier.",
      exercise: "Ouvre ton portfolio, débranche ta souris et essaie d'atteindre chaque lien avec Tab. Note ce qui ne marche pas et corrige-le." },
    { t: "Mettre ton site en ligne (GitHub Pages)", body: [
      "GitHub Pages héberge gratuitement un site HTML/CSS/JS. Ton portfolio aura une adresse du type `https://pseudo.github.io`.",
      { steps: [
        "Crée un compte sur github.com (avec ton mail étudiant pour profiter du GitHub Student Pack).",
        "Crée un dépôt nommé exactement `pseudo.github.io` (remplace « pseudo » par ton nom d'utilisateur), public.",
        "Envoie tes fichiers : bouton « Add file → Upload files », ou avec Git (voir le cours Git). Le fichier d'accueil doit s'appeler `index.html`, à la racine.",
        "Va dans Settings → Pages. Dans « Build and deployment », choisis « Deploy from a branch », branche `main`, dossier `/ (root)`, puis Save.",
        "Attends une à deux minutes puis ouvre `https://pseudo.github.io`. Chaque nouveau commit met le site à jour."
      ]},
      { warn: "Vérifie la casse des noms de fichiers : sur ton PC Windows `Image.PNG` et `image.png` marchent pareil, mais pas en ligne. Prends l'habitude de tout nommer en minuscules, sans espaces ni accents." },
      { tip: "Les jeux exportés en WebGL ou HTML5 (Unity, Godot) peuvent aussi être mis sur GitHub Pages, mais itch.io reste plus simple pour les jeux." }
    ], goal: "Publier ton portfolio en ligne avec une adresse à mettre sur ton CV.",
      exercise: "Publie la page faite dans les exercices précédents sur GitHub Pages et envoie le lien à un·e ami·e pour vérifier qu'elle s'affiche sur son téléphone." }
  ]
},

/* ===================================================== CSS */
css: {
  goals: {
    "Écrire une règle CSS": { goal: "Relier une feuille de style et cibler des éléments par balise, classe et id.",
      exercise: "Crée `style.css`, relie-le à ta page, mets le fond en gris foncé, le texte en blanc, et les liens en violet. Les liens survolés passent en cyan.",
      solution: "body { background: #16161f; color: #fff; }\na { color: #7c5cff; }\na:hover { color: #22d3ee; }" },
    "Couleurs, unités et typo": { goal: "Utiliser des variables CSS et des unités relatives pour une typo lisible.",
      exercise: "Déclare 3 variables (--fond, --texte, --accent) dans :root et utilise-les partout. Charge une police Google Fonts pour les titres.",
      solution: ":root { --fond: #0b0b14; --texte: #ecebf5; --accent: #7c5cff; }\nbody { background: var(--fond); color: var(--texte); font-size: 1rem; }\nh1, h2 { font-family: \"Space Grotesk\", sans-serif; color: var(--accent); }" },
    "Le modèle de boîte": { goal: "Maîtriser padding, border et margin, et comprendre box-sizing.",
      exercise: "Fais une carte de 320px de large, centrée, avec 20px d'espace intérieur, une bordure de 1px et des coins arrondis de 12px.",
      solution: "* { box-sizing: border-box; }\n.carte { width: 320px; margin: 40px auto; padding: 20px; border: 1px solid #333; border-radius: 12px; }" },
    "Flexbox : aligner sur une ligne": { goal: "Construire une barre de navigation avec Flexbox.",
      exercise: "Fais un header avec ton nom à gauche et 3 liens à droite, alignés verticalement au centre.",
      solution: "header { display: flex; justify-content: space-between; align-items: center; }\nheader nav { display: flex; gap: 16px; }" },
    "Grid : la mise en page en grille": { goal: "Créer une galerie de projets responsive sans media query.",
      exercise: "Affiche 6 cartes projet dans une grille qui passe automatiquement de 3 colonnes sur PC à 1 sur téléphone.",
      solution: ".galerie { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }" },
    "Responsive et animations": { goal: "Adapter la page au mobile et ajouter des micro-animations au survol.",
      exercise: "Teste ta page en mode mobile (F12 puis Ctrl + Shift + M). Corrige ce qui déborde, puis fais grossir légèrement les cartes au survol.",
      solution: "@media (max-width: 700px) { header { flex-direction: column; } }\n.carte { transition: transform .2s; }\n.carte:hover { transform: scale(1.03); }" }
  },
  lessons: [
    { before: "Responsive et animations", t: "Positionner un élément", body: [
      "La propriété `position` sort un élément du flux normal pour le placer précisément.",
      { keys: [["static", "Par défaut : suit le flux de la page"], ["relative", "Décalé par rapport à sa place normale ; sert de repère aux enfants absolute"], ["absolute", "Placé par rapport au parent positionné le plus proche"], ["fixed", "Collé à l'écran, même quand on défile"], ["sticky", "Normal, puis collé quand on défile jusqu'à lui"]] },
      { code: ".carte { position: relative; }\n\n/* Badge « Nouveau » dans le coin de la carte */\n.badge {\n  position: absolute;\n  top: 10px;\n  right: 10px;\n}\n\n/* En-tête qui reste visible en haut */\nheader {\n  position: sticky;\n  top: 0;\n  z-index: 10;   /* passe au-dessus du reste */\n}", lang: "css" },
      { tip: "Un `position: absolute` qui part n'importe où ? Il manque `position: relative` sur le parent." }
    ], goal: "Placer un badge dans le coin d'une carte et rendre un en-tête collant.",
      exercise: "Ajoute un badge « GGJ » en haut à droite de ta carte projet, et rends ton header collant.",
      solution: ".carte { position: relative; }\n.badge { position: absolute; top: 8px; right: 8px; background: #7c5cff; color: #fff; padding: 2px 8px; border-radius: 99px; }\nheader { position: sticky; top: 0; }" },
    { before: "Responsive et animations", t: "La cascade et la priorité", body: [
      "Quand plusieurs règles ciblent le même élément, le navigateur applique celle qui a la plus forte **spécificité**. À égalité, la dernière écrite gagne.",
      { keys: [["style=\"\" dans le HTML", "Le plus fort (à éviter)"], ["#id", "Fort : 1-0-0"], [".classe, :hover, [attr]", "Moyen : 0-1-0"], ["balise (p, h1)", "Faible : 0-0-1"]] },
      { code: "p { color: white; }          /* 0-0-1 */\n.intro { color: gray; }      /* 0-1-0 : gagne sur p */\n#hero .intro { color: red; } /* 1-1-0 : gagne sur tout */", lang: "css" },
      { warn: "`!important` force une règle mais rend le CSS impossible à maintenir. Si tu en as besoin, c'est souvent que tes sélecteurs sont trop compliqués." },
      { tip: "Dans F12 → onglet Styles, les règles barrées sont celles qui ont perdu. Tu vois exactement laquelle gagne et pourquoi." }
    ], goal: "Comprendre pourquoi une règle CSS ne s'applique pas et savoir le diagnostiquer." }
  ]
},

/* ===================================================== GIT */
git: {
  goals: {
    "Les concepts clés": { goal: "Comprendre le vocabulaire de Git avant de taper la moindre commande." },
    "Le cycle de base": { goal: "Faire le cycle pull → modifications → add → commit → push sans aide.",
      exercise: "Crée un dépôt sur GitHub, clone-le, ajoute un fichier README.md avec le nom de ton projet, committe et pousse. Vérifie sur GitHub que le fichier apparaît.",
      solution: "git clone https://github.com/moi/mon-jeu.git\ncd mon-jeu\necho \"# Mon jeu\" > README.md\ngit add README.md\ngit commit -m \"Ajoute le README\"\ngit push" },
    "Travailler avec des branches": { goal: "Développer une fonctionnalité sur une branche puis l'intégrer.",
      exercise: "Crée une branche `feature/menu`, fais deux commits dessus, puis fusionne-la dans main.",
      solution: "git switch -c feature/menu\n# ... commit 1, commit 2 ...\ngit switch main\ngit merge feature/menu\ngit push" },
    "Résoudre un conflit": { goal: "Ne plus paniquer devant un conflit : le lire, le résoudre, le committer.",
      exercise: "Provoque un conflit volontairement : modifie la même ligne d'un fichier sur deux branches, fusionne, puis résous-le." },
    ".gitignore et gros fichiers": { goal: "Configurer un dépôt de jeu propre dès le départ." }
  },
  lessons: [
    { t: "Annuler une erreur", body: [
      "Tout le monde fait des erreurs avec Git. Voici quoi faire dans les cas les plus courants :",
      { keys: [["git restore fichier", "Annuler mes modifs non committées sur un fichier"], ["git restore --staged fichier", "Retirer un fichier du prochain commit (après un add de trop)"], ["git commit --amend", "Corriger le message ou ajouter un oubli au dernier commit (pas encore poussé)"], ["git reset --soft HEAD~1", "Défaire le dernier commit en gardant les modifs (pas encore poussé)"], ["git revert <id>", "Créer un commit qui annule un commit déjà poussé (sans réécrire l'historique)"], ["git reflog", "Retrouver un état perdu : liste tout ce que tu as fait"]] },
      { warn: "N'utilise jamais `git push --force` sur une branche partagée : tu effaces le travail de tes coéquipiers. Si une commande te le propose, arrête-toi et demande." },
      { code: "# J'ai poussé un commit qui casse le jeu :\ngit log --oneline        # repère son identifiant, ex : a1b2c3d\ngit revert a1b2c3d       # crée un commit d'annulation\ngit push", lang: "bash" }
    ], goal: "Savoir annuler n'importe quelle erreur courante sans perdre de travail." },
    { t: "Pull Requests et revue de code", body: [
      "En équipe, personne ne pousse directement sur `main`. On passe par une **Pull Request (PR)** : une demande de fusion que les autres relisent.",
      { steps: [
        "Crée une branche pour ta tâche : `git switch -c feature/inventaire`.",
        "Committe et pousse la branche : `git push -u origin feature/inventaire`.",
        "Sur GitHub, clique « Compare & pull request ». Décris ce que tu as fait et comment le tester.",
        "Un·e coéquipier·e relit, commente, teste. Tu corriges avec de nouveaux commits sur la même branche.",
        "Une fois validée, clique « Merge ». Supprime la branche, puis `git switch main && git pull` en local."
      ]},
      { tip: "Une PR doit rester petite (une fonctionnalité). 50 lignes se relisent en 5 minutes ; 2000 lignes ne sont jamais vraiment relues." },
      { tip: "Dans Settings → Branches, une règle de protection sur `main` peut obliger à passer par une PR. Très utile pour les projets d'école." }
    ], goal: "Mettre en place un vrai workflow d'équipe avec relecture." }
  ]
},

/* ===================================================== C# */
csharp: {
  goals: {
    "Variables et types": { goal: "Choisir le bon type pour chaque donnée de ton jeu.",
      exercise: "Déclare les variables d'un personnage : nom, points de vie (entier), vitesse (décimal), est vivant (vrai/faux).",
      solution: "string nom = \"Kira\";\nint pv = 100;\nfloat vitesse = 4.5f;\nbool estVivant = true;" },
    "Conditions": { goal: "Écrire des conditions combinées avec && et ||.",
      exercise: "Écris la condition : le joueur peut ouvrir la porte s'il a la clé ET n'est pas en combat, OU s'il est admin.",
      solution: "if ((aLaCle && !enCombat) || estAdmin)\n{\n    OuvrirPorte();\n}" },
    "Boucles et listes": { goal: "Parcourir une liste d'ennemis pour agir sur chacun.",
      exercise: "Avec une `List<int>` de dégâts reçus, calcule le total avec un foreach.",
      solution: "List<int> degats = new List<int> { 5, 12, 3 };\nint total = 0;\nforeach (int d in degats)\n{\n    total += d;\n}\n// total = 20" },
    "Méthodes (fonctions)": { goal: "Découper ton code en méthodes avec paramètres et valeur de retour.",
      exercise: "Écris une méthode `EstCritique(float chance)` qui renvoie vrai avec la probabilité donnée (0 à 1). Indice : `Random.value` dans Unity renvoie un nombre entre 0 et 1.",
      solution: "bool EstCritique(float chance)\n{\n    return Random.value < chance;\n}" },
    "Classes et objets": { goal: "Modéliser un élément du jeu avec une classe, des champs privés et des méthodes publiques.",
      exercise: "Crée une classe `Arme` avec un nom, des dégâts, et une méthode `Description()` qui renvoie « Épée (12 dégâts) ».",
      solution: "public class Arme\n{\n    public string nom;\n    public int degats;\n\n    public string Description()\n    {\n        return $\"{nom} ({degats} dégâts)\";\n    }\n}" }
  },
  lessons: [
    { t: "Héritage et interfaces", body: [
      "L'**héritage** permet à une classe de reprendre tout ce qu'a une autre classe, puis de le compléter ou le modifier.",
      { code: "public class Ennemi\n{\n    protected int pv = 10;   // protected : visible par les classes enfants\n\n    public virtual void Attaquer()     // virtual : peut être redéfinie\n    {\n        Debug.Log(\"Attaque de base\");\n    }\n}\n\npublic class Archer : Ennemi             // Archer hérite d'Ennemi\n{\n    public override void Attaquer()    // override : remplace la version parente\n    {\n        Debug.Log(\"Tire une flèche\");\n    }\n}", lang: "csharp" },
      "Une **interface** est un contrat : « toute classe qui m'implémente possède ces méthodes ». Parfait pour des choses très différentes qui partagent un comportement (un ennemi, une caisse et un tonneau peuvent tous prendre des dégâts).",
      { code: "public interface IDegatable\n{\n    void PrendreDegats(int quantite);\n}\n\npublic class Caisse : MonoBehaviour, IDegatable\n{\n    public void PrendreDegats(int quantite) { Destroy(gameObject); }\n}\n\n// L'épée ne sait pas ce qu'elle touche, et n'a pas besoin de le savoir :\nvoid OnTriggerEnter(Collider other)\n{\n    if (other.TryGetComponent(out IDegatable cible))\n        cible.PrendreDegats(5);\n}", lang: "csharp" },
      { tip: "Convention C# : les noms d'interface commencent par un I majuscule (IDegatable, IInteractable)." }
    ], goal: "Factoriser du code avec l'héritage et découpler les systèmes avec des interfaces.",
      exercise: "Crée une interface `IInteractable` avec une méthode `Interagir()`, et deux classes qui l'implémentent : Porte (affiche « La porte s'ouvre ») et PNJ (affiche une réplique).",
      solution: "public interface IInteractable { void Interagir(); }\n\npublic class Porte : IInteractable\n{\n    public void Interagir() { Debug.Log(\"La porte s'ouvre\"); }\n}\n\npublic class Pnj : IInteractable\n{\n    public void Interagir() { Debug.Log(\"Bonjour, voyageur !\"); }\n}" },
    { t: "Déboguer efficacement", body: [
      "Un bug se trouve en observant, pas en devinant. Trois outils, du plus simple au plus puissant :",
      { steps: [
        "**Lire l'erreur entière** dans la console : le type d'erreur, le fichier et le numéro de ligne. Double-clic dessus ouvre le script à la bonne ligne.",
        "**Afficher des valeurs** : `Debug.Log($\"vitesse = {vitesse}, au sol = {estAuSol}\");`",
        "**Points d'arrêt** : clique dans la marge de l'éditeur de code (Visual Studio / Rider), attache le débogueur à Unity (« Attach to Unity »), lance le jeu. Il se met en pause sur la ligne et tu vois toutes les variables."
      ]},
      { keys: [["NullReferenceException", "Tu utilises une variable vide : champ non rempli dans l'Inspector, GetComponent qui n'a rien trouvé, objet détruit"], ["IndexOutOfRangeException", "Tu lis une case qui n'existe pas dans un tableau (index ≥ taille)"], ["MissingReferenceException", "L'objet a été détruit mais tu l'utilises encore"], ["error CS0103", "Le nom n'existe pas : faute de frappe ou variable déclarée ailleurs"], ["error CS1002", "Il manque un point-virgule"]] },
      { tip: "Méthode du canard en plastique : explique ton code ligne par ligne à voix haute (à un canard, un ami, un mur). On trouve la moitié des bugs comme ça." }
    ], goal: "Lire une erreur, la localiser et utiliser un point d'arrêt." }
  ]
},

/* ===================================================== UNITY */
unity: {
  goals: {
    "L'interface": { goal: "Te repérer dans les 6 fenêtres principales et créer ton premier projet.",
      exercise: "Installe Unity Hub, crée un projet avec le modèle « Universal 3D », et retrouve les fenêtres Scene, Game, Hierarchy, Project, Inspector et Console." },
    "GameObjects et composants": { goal: "Comprendre qu'un objet = un GameObject + des composants.",
      exercise: "Crée un sol (Plane) et 3 cubes avec un Rigidbody, place-les en hauteur et lance Play. Ajoute un Physic Material avec Bounciness à 0.8 sur l'un d'eux pour qu'il rebondisse." },
    "Premier script : déplacer le joueur": { goal: "Écrire, attacher et régler ton premier script de déplacement.",
      exercise: "Attache `PlayerMove` à une capsule qui a un Rigidbody (coche Freeze Rotation X et Z dans Constraints pour qu'elle ne tombe pas). Règle speed à 8 depuis l'Inspector, en Play." },
    "Prefabs": { goal: "Créer un prefab et en faire apparaître des copies par script.",
      exercise: "Fais un prefab « Balle » (petite sphère + Rigidbody) et un script qui en fait apparaître une devant le joueur à chaque appui sur la touche d'attaque, avec une vitesse vers l'avant.",
      solution: "[SerializeField] Rigidbody balle;\n[SerializeField] float force = 15f;\nInputAction attack;\n\nvoid Start() { attack = InputSystem.actions.FindAction(\"Attack\"); }\n\nvoid Update()\n{\n    if (attack.WasPressedThisFrame())\n    {\n        Rigidbody b = Instantiate(balle, transform.position + transform.forward, transform.rotation);\n        b.AddForce(transform.forward * force, ForceMode.Impulse);\n        Destroy(b.gameObject, 3f); // nettoie après 3 s\n    }\n}" },
    "Collisions et triggers": { goal: "Réagir à un contact ou à l'entrée dans une zone.",
      exercise: "Crée des pièces (cylindres aplatis, Collider en Is Trigger, tag « Piece ») que le joueur ramasse en passant dessus. Affiche le score avec Debug.Log." },
    "Exporter une build": { goal: "Produire un jeu jouable hors de Unity et le publier.",
      exercise: "Exporte ton prototype en Web, crée une page itch.io (gratuite), et envoie le lien à quelqu'un pour qu'il le teste." }
  },
  lessons: [
    { before: "Prefabs", t: "Vérifier si le joueur touche le sol", body: [
      "Le script de déplacement permet de sauter en plein air. On corrige ça avec un **raycast** : un rayon invisible lancé vers le bas depuis le joueur.",
      { code: "[SerializeField] float groundDistance = 1.1f;   // un peu plus que la demi-hauteur de la capsule\n[SerializeField] LayerMask groundMask;           // couches considérées comme « sol »\n\nbool IsGrounded()\n{\n    return Physics.Raycast(transform.position, Vector3.down, groundDistance, groundMask);\n}\n\nvoid Update()\n{\n    // ...déplacement...\n    if (jump.WasPressedThisFrame() && IsGrounded())\n    {\n        rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);\n    }\n}\n\n// Dessine le rayon dans la vue Scene pour le régler\nvoid OnDrawGizmosSelected()\n{\n    Gizmos.color = Color.green;\n    Gizmos.DrawLine(transform.position, transform.position + Vector3.down * groundDistance);\n}", lang: "csharp" },
      { steps: [
        "Inspector, en haut à droite : Layer → Add Layer → crée une couche « Ground ».",
        "Mets ton sol et tes plateformes dans la couche Ground.",
        "Sur le script du joueur, choisis Ground dans le champ Ground Mask.",
        "Sélectionne le joueur : la ligne verte doit dépasser juste sous ses pieds."
      ]},
      { tip: "Pour un sol en pente ou des rebords, remplace le Raycast par `Physics.SphereCast` ou `Physics.CheckSphere` aux pieds du personnage : plus tolérant." }
    ], goal: "Empêcher le double saut infini avec un raycast et des layers.",
      exercise: "Ajoute un « coyote time » : le joueur peut encore sauter 0,1 s après avoir quitté le sol.",
      solution: "float lastGrounded;\n\nvoid Update()\n{\n    if (IsGrounded()) lastGrounded = Time.time;\n\n    if (jump.WasPressedThisFrame() && Time.time - lastGrounded < 0.1f)\n    {\n        rb.AddForce(Vector3.up * jumpForce, ForceMode.Impulse);\n        lastGrounded = -1f; // évite un deuxième saut dans la même fenêtre\n    }\n}" },
    { before: "Exporter une build", t: "Une caméra qui suit le joueur", body: [
      "La solution simple : un script sur la caméra qui la place à un décalage fixe du joueur, dans `LateUpdate` (après que le joueur a bougé).",
      { code: "public class CameraFollow : MonoBehaviour\n{\n    [SerializeField] Transform target;\n    [SerializeField] Vector3 offset = new Vector3(0f, 5f, -8f);\n    [SerializeField] float smooth = 8f;\n\n    void LateUpdate()\n    {\n        Vector3 wanted = target.position + offset;\n        transform.position = Vector3.Lerp(transform.position, wanted, smooth * Time.deltaTime);\n        transform.LookAt(target);\n    }\n}", lang: "csharp" },
      "La solution pro : le package **Cinemachine** (Window → Package Manager → Unity Registry → Cinemachine). Il gère suivi, zones mortes, collisions avec les murs, transitions entre caméras, screen shake…",
      { steps: [
        "Installe Cinemachine depuis le Package Manager.",
        "GameObject → Cinemachine → Cinemachine Camera (selon ta version : « Follow Camera » ou « Third Person Follow »).",
        "Dans l'Inspector de la Cinemachine Camera, glisse ton joueur dans **Tracking Target**.",
        "Règle le suivi et la visée dans les composants ajoutés (Follow, Rotation Composer…)."
      ]}
    ], goal: "Faire suivre le joueur par la caméra, à la main puis avec Cinemachine." },
    { before: "Exporter une build", t: "Afficher le score (UI)", body: [
      "L'interface utilise un **Canvas** et du texte **TextMeshPro**.",
      { steps: [
        "Hierarchy → clic droit → UI → Text - TextMeshPro. Accepte « Import TMP Essentials » la première fois. Un Canvas est créé automatiquement.",
        "Sur le Canvas : Canvas Scaler → UI Scale Mode = « Scale With Screen Size », référence 1920×1080. L'UI s'adaptera à toutes les résolutions.",
        "Place le texte en haut à gauche avec les **Anchor Presets** (carré en haut à gauche du Rect Transform, Alt + clic pour aussi déplacer).",
        "Crée un script ScoreManager sur un objet vide."
      ]},
      { code: "using TMPro;\nusing UnityEngine;\n\npublic class ScoreManager : MonoBehaviour\n{\n    public static ScoreManager Instance;   // accès facile depuis les autres scripts\n    [SerializeField] TMP_Text scoreText;\n    int score;\n\n    void Awake() { Instance = this; }\n\n    public void Add(int points)\n    {\n        score += points;\n        scoreText.text = $\"Score : {score}\";\n    }\n}\n\n// Dans le script de la pièce :\n// ScoreManager.Instance.Add(1);", lang: "csharp" },
      { warn: "Pense à ajouter un **EventSystem** si tu as des boutons (créé automatiquement avec le premier bouton). Sans lui, les clics ne marchent pas." }
    ], goal: "Créer une UI qui s'adapte à l'écran et la mettre à jour depuis le code." },
    { before: "Exporter une build", t: "Animations avec l'Animator", body: [
      "L'**Animator** est une machine à états : chaque état joue une animation (Idle, Run, Jump), et des **transitions** passent de l'une à l'autre selon des **paramètres**.",
      { steps: [
        "Sélectionne ton personnage, ouvre Window → Animation → Animation et crée des clips (ou importe ceux de Mixamo).",
        "Ouvre Window → Animation → Animator. Glisse tes clips : le premier devient l'état par défaut (orange).",
        "Onglet Parameters : crée un Float `Speed` et un Trigger `Jump`.",
        "Clic droit sur Idle → Make Transition → Run. Condition : Speed Greater 0.1. Décoche **Has Exit Time** pour que la transition soit immédiate.",
        "Fais la transition retour Run → Idle avec Speed Less 0.1."
      ]},
      { code: "Animator anim;\n\nvoid Start() { anim = GetComponent<Animator>(); }\n\nvoid Update()\n{\n    Vector2 input = move.ReadValue<Vector2>();\n    anim.SetFloat(\"Speed\", input.magnitude);\n\n    if (jump.WasPressedThisFrame() && IsGrounded())\n        anim.SetTrigger(\"Jump\");\n}", lang: "csharp" },
      { tip: "Pour les sprites 2D : sélectionne toutes les images d'une animation et glisse-les dans la scène. Unity crée le clip et l'Animator d'un coup." }
    ], goal: "Lier les animations à l'état du joueur avec des paramètres." },
    { before: "Exporter une build", t: "Sons, scènes et sauvegarde", body: [
      "**Jouer un son** : ajoute un composant `AudioSource` (pour la musique, coche Loop) et joue des effets ponctuels avec `PlayOneShot`.",
      { code: "[SerializeField] AudioSource source;\n[SerializeField] AudioClip sfxSaut;\n\nvoid Sauter()\n{\n    source.pitch = Random.Range(0.9f, 1.1f);  // légère variation = moins répétitif\n    source.PlayOneShot(sfxSaut);\n}", lang: "csharp" },
      "**Changer de scène** : ajoute toutes tes scènes dans Build Profiles, puis :",
      { code: "using UnityEngine.SceneManagement;\n\nSceneManager.LoadScene(\"Niveau2\");\n// Recharger le niveau actuel (game over) :\nSceneManager.LoadScene(SceneManager.GetActiveScene().buildIndex);", lang: "csharp" },
      "**Sauvegarder** des données simples (meilleur score, volume, niveau débloqué) avec `PlayerPrefs` :",
      { code: "PlayerPrefs.SetInt(\"bestScore\", score);\nPlayerPrefs.Save();\n\nint best = PlayerPrefs.GetInt(\"bestScore\", 0); // 0 si rien n'est sauvegardé", lang: "csharp" },
      { warn: "PlayerPrefs ne convient pas aux grosses sauvegardes (inventaire, monde). Pour ça : sérialiser une classe en JSON avec `JsonUtility.ToJson` et l'écrire dans `Application.persistentDataPath`." }
    ], goal: "Ajouter du son, enchaîner les niveaux et garder le meilleur score." }
  ]
},

/* ===================================================== UNREAL */
unreal: {
  goals: {
    "L'interface": { goal: "Créer un projet à partir d'un template et te repérer dans l'éditeur.",
      exercise: "Installe l'Epic Games Launcher, crée un projet Third Person en Blueprint, et joue dans l'éditeur (Alt + P)." },
    "Acteurs et composants": { goal: "Distinguer Actor, Pawn, Character, Controller et Game Mode." },
    "Les Blueprints": { goal: "Créer un Blueprint Actor interactif avec des événements et des variables.",
      exercise: "Crée BP_Coin comme dans la leçon, ajoute un Rotating Movement Component pour qu'elle tourne, et places-en 10 dans le niveau." },
    "Les entrées (Enhanced Input)": { goal: "Ajouter une nouvelle action de jeu (ex : sprint) avec Enhanced Input.",
      exercise: "Crée IA_Sprint (Digital/bool), ajoute Shift Gauche dans IMC_Default, et dans BP_ThirdPersonCharacter : Started → Max Walk Speed = 900, Completed → Max Walk Speed = 500 (nœud Set Max Walk Speed sur Character Movement)." },
    "Un peu de C++": { goal: "Créer une classe C++ et l'utiliser dans l'éditeur." },
    "Packager le jeu": { goal: "Produire un .exe jouable hors de l'éditeur." }
  },
  lessons: [
    { before: "Un peu de C++", t: "Les matériaux", body: [
      "Un **Material** définit l'apparence d'une surface. On le construit avec des nœuds reliés au nœud principal (Base Color, Metallic, Roughness, Normal, Emissive…).",
      { steps: [
        "Content Drawer → clic droit → Material. Nomme-le `M_Base` et ouvre-le.",
        "Maintiens **3** et clique : crée une couleur (Constant3Vector). Relie-la à Base Color.",
        "Maintiens **1** et clique : crée un nombre (Constant). Relie-le à Roughness (0 = miroir, 1 = mat).",
        "Clic droit sur la couleur → **Convert to Parameter**, nomme-la `Couleur`. Fais pareil pour la roughness.",
        "Enregistre. Clic droit sur M_Base → **Create Material Instance** (`MI_Rouge`). Dans l'instance, coche et change les paramètres : instantané, sans recompiler."
      ]},
      { tip: "Un seul Material « maître » avec des paramètres + plein d'instances = projet léger et cohérent. C'est la méthode des studios." },
      { keys: [["Touche 1 + clic", "Constante (nombre)"], ["Touche 3 + clic", "Couleur (vecteur 3)"], ["T + clic", "Texture Sample"], ["M + clic", "Multiply"], ["L + clic", "Lerp (mélange)"]] }
    ], goal: "Créer un matériau paramétrable et des instances." },
    { before: "Un peu de C++", t: "Afficher un HUD (UMG)", body: [
      "L'interface se fait avec des **Widget Blueprints** (UMG).",
      { steps: [
        "Content Drawer → clic droit → User Interface → Widget Blueprint → User Widget. Nomme-le `WBP_HUD`.",
        "Onglet Designer : glisse un **Canvas Panel**, puis un **Text** (« Pièces : 0 ») ancré en haut à gauche.",
        "Sélectionne le texte, coche **Is Variable** et nomme-le `TxtPieces`.",
        "Dans BP_ThirdPersonCharacter, Event BeginPlay → Create Widget (Class = WBP_HUD) → Add to Viewport. Stocke le résultat dans une variable `HUD` (clic droit sur la sortie → Promote to Variable).",
        "Quand le joueur ramasse une pièce : incrémente une variable `Pieces`, puis HUD → TxtPieces → **Set Text** avec « Pièces : » + Pieces (nœud Format Text)."
      ]},
      { warn: "Évite les « Bind » (liaisons) sur les textes : ils sont recalculés à chaque image. Mets à jour le texte seulement quand la valeur change." }
    ], goal: "Créer un HUD et le mettre à jour à partir des événements du jeu." },
    { before: "Un peu de C++", t: "Portes et changements de niveau", body: [
      "Une **Timeline** anime une valeur dans le temps : parfait pour ouvrir une porte en douceur.",
      { code: "BP_Door (Static Mesh « Porte » + Box Collision « Zone »)\n\nOn Component Begin Overlap (Zone)\n  → Timeline TL_Ouvrir (piste Float « Alpha » : 0 à 0 s, 1 à 1 s)\n      Update → Lerp (Rotator) A = (0,0,0)  B = (0,0,90)  Alpha = Alpha\n             → Set Relative Rotation (Target = Porte)\n\nOn Component End Overlap (Zone)\n  → TL_Ouvrir : entrée « Reverse » (la porte se referme)", lang: "text" },
      "Pour passer au niveau suivant : un Trigger Box dans le niveau, et dans son événement d'overlap, le nœud **Open Level (by Name)** avec le nom du niveau (ex : `L_Niveau2`).",
      { tip: "Pour garder des données entre les niveaux (score, vies), stocke-les dans un **Game Instance** Blueprint (Project Settings → Maps & Modes → Game Instance Class) : il survit aux changements de niveau." }
    ], goal: "Animer un objet avec une Timeline et enchaîner des niveaux." }
  ]
},

/* ===================================================== GODOT */
godot: {
  goals: {
    "Nœuds et scènes": { goal: "Comprendre l'arbre de nœuds et découper un jeu en scènes réutilisables.",
      exercise: "Crée une scène `player.tscn` (CharacterBody2D + Sprite2D + CollisionShape2D) et une scène `level.tscn` (Node2D + StaticBody2D pour le sol) dans laquelle tu instancies le joueur." },
    "GDScript : un joueur de plateformer": { goal: "Comprendre ligne par ligne un script de déplacement de plateformer.",
      exercise: "Ajoute un double saut : un compteur de sauts remis à 0 quand le joueur touche le sol, et maximum 2 sauts.",
      solution: "var sauts = 0\n\nfunc _physics_process(delta):\n\tif is_on_floor():\n\t\tsauts = 0\n\telse:\n\t\tvelocity += get_gravity() * delta\n\n\tif Input.is_action_just_pressed(\"ui_accept\") and sauts < 2:\n\t\tvelocity.y = JUMP_VELOCITY\n\t\tsauts += 1\n\t# ... déplacement + move_and_slide()" },
    "Les actions d'entrée": { goal: "Créer tes propres actions clavier + manette." },
    "Les signaux": { goal: "Faire communiquer des nœuds sans qu'ils se connaissent." },
    "Exporter": { goal: "Exporter et publier ton jeu sur itch.io." }
  },
  lessons: [
    { before: "Les signaux", t: "Animer le personnage", body: [
      "Pour des sprites image par image, utilise **AnimatedSprite2D** à la place de Sprite2D.",
      { steps: [
        "Ajoute un nœud AnimatedSprite2D. Dans l'Inspector : Sprite Frames → New SpriteFrames, puis clique dessus.",
        "En bas, le panneau SpriteFrames s'ouvre. Crée les animations `idle`, `run`, `jump`.",
        "Pour une planche de sprites : icône de grille « Add frames from sprite sheet », indique le nombre de colonnes et de lignes, sélectionne les cases.",
        "Règle les FPS de chaque animation et coche la boucle (Loop) pour idle et run.",
        "Pour du pixel art net : Project Settings → Rendering → Textures → Canvas Textures → Default Texture Filter = **Nearest** (active « Advanced Settings » si tu ne le vois pas)."
      ]},
      { code: "@onready var sprite = $AnimatedSprite2D\n\nfunc _physics_process(delta):\n\t# ... gravité, saut, déplacement ...\n\tmove_and_slide()\n\n\t# Choisir l'animation\n\tif not is_on_floor():\n\t\tsprite.play(\"jump\")\n\telif velocity.x != 0:\n\t\tsprite.play(\"run\")\n\telse:\n\t\tsprite.play(\"idle\")\n\n\t# Regarder dans la bonne direction\n\tif velocity.x != 0:\n\t\tsprite.flip_h = velocity.x < 0", lang: "gdscript" },
      { tip: "`AnimationPlayer` anime n'importe quelle propriété (position, couleur, échelle, appel de fonction) : idéal pour les portes, les effets d'UI ou les cinématiques." }
    ], goal: "Jouer la bonne animation selon l'état du joueur." },
    { before: "Exporter", t: "Score global et HUD", body: [
      "Un **Autoload** est un script chargé au démarrage et accessible de partout. Parfait pour le score, les options ou la musique.",
      { code: "# game.gd\nextends Node\n\nsignal score_change(valeur)\nvar score = 0\n\nfunc ajouter_points(n):\n\tscore += n\n\tscore_change.emit(score)", lang: "gdscript" },
      { steps: [
        "Project → Project Settings → onglet **Globals** (Autoload selon ta version) → choisis `game.gd`, nom `Game`, Add.",
        "Dans la pièce : `Game.ajouter_points(1)`.",
        "Pour le HUD : crée une scène `hud.tscn` avec un **CanvasLayer** (il reste fixe à l'écran) et un **Label** dedans.",
        "Instancie le HUD dans ton niveau et attache-lui ce script :"
      ]},
      { code: "# hud.gd\nextends CanvasLayer\n\n@onready var label = $Label\n\nfunc _ready():\n\tGame.score_change.connect(_on_score_change)\n\t_on_score_change(Game.score)\n\nfunc _on_score_change(valeur):\n\tlabel.text = \"Pièces : %d\" % valeur", lang: "gdscript" }
    ], goal: "Garder le score entre les scènes et l'afficher à l'écran." },
    { before: "Exporter", t: "Niveaux avec TileMap et changement de scène", body: [
      "Pour dessiner des niveaux 2D en tuiles, ajoute un nœud **TileMapLayer** (Godot 4.3 et plus).",
      { steps: [
        "Dans l'Inspector : Tile Set → New TileSet. Règle Tile Size (ex : 16×16).",
        "En bas, onglet TileSet : glisse ta planche de tuiles. Godot propose de créer les tuiles automatiquement : accepte.",
        "Collisions : dans l'Inspector du TileSet, Physics Layers → Add Element. Puis onglet TileSet → Paint → Physics Layer 0, et peins la forme de collision sur les tuiles de sol.",
        "Onglet TileMap en bas : choisis une tuile et dessine dans la scène (clic gauche peindre, clic droit effacer)."
      ]},
      { code: "# Porte de sortie (Area2D) vers le niveau suivant\nextends Area2D\n\n@export_file(\"*.tscn\") var niveau_suivant: String\n\nfunc _on_body_entered(body):\n\tif body.is_in_group(\"player\"):\n\t\tget_tree().change_scene_to_file.call_deferred(niveau_suivant)", lang: "gdscript" },
      { tip: "`@export` affiche une variable dans l'Inspector. Avec `@export_file`, tu choisis le niveau suivant dans un sélecteur de fichier pour chaque porte." }
    ], goal: "Construire un niveau en tuiles avec collisions et passer au niveau suivant." }
  ]
},

/* ===================================================== BLENDER */
blender: {
  goals: {
    "Naviguer dans la vue 3D": { goal: "Te déplacer dans la vue 3D sans réfléchir.",
      exercise: "Ajoute 5 objets différents (Shift + A) dispersés et entraîne-toi à centrer la vue sur chacun (point du pavé) et à passer en vues de face, côté, dessus." },
    "Les transformations": { goal: "Déplacer, tourner et redimensionner avec précision au clavier.",
      exercise: "Sans toucher aux panneaux, construis une table : un plateau (cube S Z 0.1, S X 2), et 4 pieds (cubes fins) placés aux coins avec G X / G Y." },
    "Modéliser en Edit Mode": { goal: "Modéliser un objet simple de jeu à partir d'un cube.",
      exercise: "Modélise une caisse en bois low poly : cube, Inset sur chaque face (I), puis extrude vers l'intérieur (E) pour créer des cadres. Objectif : moins de 300 triangles." },
    "UV et matériaux": { goal: "Déplier un objet proprement et lui appliquer un matériau PBR.",
      exercise: "Déplie ta caisse, applique un damier pour vérifier qu'il n'y a pas d'étirement, puis une texture de bois de Poly Haven ou ambientCG." },
    "Exporter vers un moteur": { goal: "Exporter un asset propre qui arrive à la bonne taille dans le moteur.",
      exercise: "Exporte ta caisse en FBX (Unity/Unreal) ou glTF (Godot) et importe-la. Vérifie qu'elle mesure 1 m comme dans Blender, et qu'elle est bien orientée." }
  },
  lessons: [
    { before: "UV et matériaux", t: "Les modificateurs", body: [
      "Un **modificateur** transforme l'objet sans toucher au maillage d'origine. On peut le régler, le désactiver ou le supprimer à tout moment. Onglet clé à molette bleue → Add Modifier.",
      { keys: [["Mirror", "Symétrie : modélise une moitié, l'autre suit (personnages, véhicules)"], ["Subdivision Surface", "Lisse en ajoutant des faces (Ctrl + 1 à 3)"], ["Bevel", "Arrondit les arêtes : capte la lumière, rend l'objet crédible"], ["Solidify", "Donne une épaisseur à une surface"], ["Array", "Répète l'objet (escaliers, clôtures, chaînes)"], ["Boolean", "Ajoute ou creuse avec un autre objet"], ["Weighted Normal", "Corrige l'ombrage des objets low poly biseautés"]] },
      { steps: [
        "Les modificateurs s'appliquent **de haut en bas** : l'ordre change le résultat (Mirror avant Subdivision, pas l'inverse).",
        "Sur un Mirror, coche **Clipping** pour que les sommets du milieu restent collés à l'axe.",
        "Avant d'exporter : soit tu coches « Apply Modifiers » dans l'export, soit Ctrl + A sur chaque modificateur pour l'appliquer."
      ]},
      { tip: "Le combo Bevel (2 segments) + Weighted Normal donne des objets hard surface très propres avec très peu de polygones." }
    ], goal: "Travailler de façon non destructive avec les modificateurs.",
      exercise: "Modélise un tonneau : un cylindre à 12 côtés, des boucles d'arêtes (Ctrl + R) pour bomber le milieu, Solidify pour l'épaisseur et Bevel pour les bords." },
    { before: "UV et matériaux", t: "Normales et ombrage", body: [
      "Les **normales** indiquent de quel côté chaque face regarde. Si une normale est inversée, la face apparaît noire ou invisible dans le moteur.",
      { steps: [
        "Overlays (menu des deux cercles en haut de la vue) → coche **Face Orientation** : bleu = bon côté, rouge = face inversée.",
        "Pour corriger : Edit Mode, sélectionne tout (A), puis **Shift + N** (Recalculate Outside).",
        "Ombrage : clic droit en Object Mode → **Shade Smooth** (lisse) ou **Shade Flat** (facettes). Pour un mélange automatique : **Shade Auto Smooth** (lisse sous un angle, ex : 30°).",
        "Les doublons de sommets créent des coutures sombres : Edit Mode → A → M → **By Distance** pour les fusionner."
      ]},
      { warn: "Une face rouge dans Face Orientation sera souvent invisible dans Unity, Unreal et Godot (le backface culling n'affiche qu'un côté)." }
    ], goal: "Corriger les faces noires et choisir le bon lissage." },
    { t: "Rig et animation simple", body: [
      "Pour animer un personnage, on lui ajoute un **squelette** (Armature) : chaque os déforme une partie du maillage.",
      { steps: [
        "Shift + A → Armature. En Edit Mode, sélectionne la pointe de l'os et **E** pour extruder les os suivants (colonne, bras, jambes). Nomme-les avec .L / .R (ex : `bras.L`).",
        "Active In Front (Object Data de l'armature → Viewport Display) pour voir les os à travers le corps.",
        "En Object Mode : sélectionne le maillage, puis Shift + clic sur l'armature, puis **Ctrl + P → With Automatic Weights**.",
        "Sélectionne l'armature → **Ctrl + Tab** pour le **Pose Mode**. Tourne les os (R) : le maillage suit.",
        "Pour corriger une zone mal déformée : sélectionne le maillage → mode **Weight Paint** et repeins l'influence des os."
      ]},
      { keys: [["I", "Insérer une image clé (position, rotation, échelle)"], ["Espace", "Lire / arrêter l'animation"], ["Alt + R / Alt + G", "Remettre l'os à zéro (rotation / position)"], ["Ctrl + C / Ctrl + Shift + V", "Copier une pose / coller en miroir"]] },
      "Chaque animation (marche, saut, attaque) est une **Action**. Crée-les dans l'Action Editor (Dope Sheet → mode Action Editor) et clique sur le bouclier (Fake User) pour ne pas les perdre. À l'export FBX, coche Bake Animation.",
      { tip: "Pour aller vite : exporte ton personnage sans rig, envoie-le sur Mixamo, il revient riggé et animé, prêt pour Unity ou Unreal." }
    ], goal: "Rigger un personnage simple et créer une animation en boucle.",
      exercise: "Fais une animation de 24 images de balancier : un cube suspendu à un os qui oscille de -30° à 30°. Première et dernière image identiques pour une boucle parfaite." }
  ]
}

};

/* Fusion dans window.COURSES */
(function () {
  const plus = window.COURSES_PLUS || {};
  (window.COURSES || []).forEach(c => {
    const p = plus[c.id]; if (!p) return;
    const times = { html: "2 h 30", css: "2 h", git: "1 h 30", csharp: "3 h", unity: "4 h", unreal: "3 h 30", godot: "3 h", blender: "3 h 30" };
    if (times[c.id]) c.time = times[c.id];
    c.lessons.forEach(l => { const g = p.goals && p.goals[l.t]; if (g) Object.assign(l, g); });
    (p.lessons || []).forEach(nl => {
      const at = nl.before ? c.lessons.findIndex(l => l.t === nl.before) : -1;
      const lesson = Object.assign({}, nl); delete lesson.before;
      if (at >= 0) c.lessons.splice(at, 0, lesson); else c.lessons.push(lesson);
    });
  });
})();
