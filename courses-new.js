/* Cours supplémentaires de Checkpoint : Game design et Pixel art. Même format que courses.js. */
window.COURSES.push(

/* ===================================================== GAME DESIGN */
{
  id: "gamedesign", name: "Game design", icon: "♟", color: "#d9468f", track: "Game design", level: "Débutant", time: "3 h",
  keysTitle: "Mémo du game designer",
  intro: "Les bases du métier de game designer : boucles de gameplay, sensations de contrôle, difficulté, level design, équilibrage et playtests. Utile à toutes les filières.",
  lessons: [
    { t: "Ce que fait un game designer", goal: "Comprendre le rôle du game design et le modèle MDA.", body: [
      "Le game designer conçoit les **règles** et les **systèmes** du jeu pour produire une expérience précise chez le joueur. Il ne « trouve pas des idées » : il les teste, les mesure et les ajuste avec toute l'équipe.",
      "Le modèle **MDA** (Hunicke, LeBlanc et Zubek, 2004) aide à penser un jeu en trois couches :",
      { keys: [["Mécaniques", "Les règles et actions possibles : sauter, tirer, acheter, poser une carte"], ["Dynamiques", "Ce qui émerge quand le joueur utilise ces règles : se cacher, rusher, économiser"], ["Esthétiques", "L'émotion ressentie : tension, découverte, maîtrise, amitié, expression de soi"]] },
      "Le designer part des **mécaniques** pour viser une **esthétique** ; le joueur, lui, vit d'abord l'esthétique. Si l'émotion n'est pas la bonne, on remonte la chaîne pour trouver la mécanique à changer.",
      { tip: "Formule ton intention en une phrase avant tout : « Le joueur doit se sentir comme un chasseur patient. » Chaque mécanique se juge ensuite par rapport à cette phrase." }
    ], exercise: "Choisis un jeu que tu connais bien et décris 3 mécaniques, la dynamique qu'elles créent et l'émotion ressentie." },

    { t: "La boucle de gameplay", goal: "Identifier et dessiner les boucles d'un jeu.", body: [
      "La **core loop** est la suite d'actions que le joueur répète en permanence. Si elle n'est pas amusante, rien d'autre ne sauvera le jeu.",
      { code: "Core loop d'un roguelike :\n  Explorer → Combattre → Ramasser du loot → S'équiper → Explorer plus loin\n\nBoucle secondaire (dans une partie) :\n  Choisir une salle → Gagner une récompense → Choisir une amélioration\n\nMéta-boucle (entre les parties) :\n  Mourir → Dépenser la monnaie permanente → Débloquer → Relancer une partie", lang: "text" },
      { list: [
        "**Core loop** : secondes à minutes. C'est le « verbe » principal du jeu.",
        "**Boucles secondaires** : minutes, elles donnent des objectifs à moyen terme.",
        "**Méta-boucle** : heures à jours, elle donne envie de revenir."
      ]},
      { tip: "Chaque boucle doit se terminer par une **récompense** qui alimente la suivante. Une boucle qui ne mène nulle part donne l'impression de « farmer pour rien »." }
    ], exercise: "Dessine les trois niveaux de boucles du jeu de ton projet actuel (ou d'un jeu que tu aimes). Quelle est la récompense à la fin de chaque boucle ?" },

    { t: "Les 3C : personnage, caméra, contrôles", goal: "Connaître les réglages qui rendent des contrôles agréables.", body: [
      "Les **3C** (Character, Camera, Controls) sont ce que le joueur touche à chaque seconde. Un jeu avec de bons 3C est agréable même avec des cubes gris.",
      { keys: [["Accélération / décélération", "Un perso qui démarre et s'arrête instantanément paraît rigide ; trop d'inertie le rend glissant"], ["Coyote time", "Quelques images de tolérance pour sauter après avoir quitté le bord"], ["Jump buffer", "Un saut pressé juste avant d'atterrir est quand même exécuté"], ["Saut variable", "Relâcher la touche tôt coupe le saut : le joueur contrôle la hauteur"], ["Gravité asymétrique", "Retomber plus vite que monter rend le saut plus nerveux"], ["Zone morte de caméra", "La caméra ne bouge pas pour les petits mouvements : moins de mal de cœur"], ["Anticipation de caméra", "La caméra regarde un peu devant le joueur, dans sa direction"], ["Hit-stop", "Quelques images de pause à l'impact : les coups paraissent puissants"]] },
      { warn: "Tous ces réglages doivent être des variables modifiables dans l'éditeur, jamais des nombres écrits en dur dans le code. Le réglage se fait manette en main, par petites touches." }
    ], exercise: "Dans ton prototype, expose 5 variables de contrôle dans l'Inspector et fais tester 3 réglages différents à quelqu'un sans lui dire ce qui change. Lequel préfère-t-il ?" },

    { t: "Difficulté et apprentissage", goal: "Construire une progression qui apprend sans tutoriel écrit.", body: [
      "Le joueur est dans le **flow** quand le défi est proche de son niveau : trop facile, il s'ennuie ; trop dur, il abandonne. La difficulté doit monter avec sa maîtrise, avec des moments de respiration.",
      "Méthode classique pour introduire une mécanique, souvent associée aux jeux Nintendo :",
      { steps: [
        "**Introduire** dans un endroit sans danger : le joueur découvre la mécanique seul.",
        "**Développer** : la même mécanique avec un peu de risque.",
        "**Retourner** : un twist inattendu qui combine ou détourne la mécanique.",
        "**Conclure** : un défi qui demande la maîtrise complète, puis on passe à autre chose."
      ]},
      { list: [
        "Montre plutôt que dire : un ennemi qui fait la démonstration d'un danger vaut mieux qu'un texte.",
        "Un échec doit être **compris** : le joueur doit voir pourquoi il a perdu.",
        "Réduis le coût de l'échec (checkpoints proches, relance rapide) quand la difficulté monte.",
        "Les options d'accessibilité (vitesse de jeu, aide à la visée, sous-titres, remappage) élargissent ton public sans changer le jeu pour les autres."
      ]}
    ], exercise: "Conçois sur papier 4 salles qui apprennent une seule mécanique (ex : une plateforme qui s'effondre) en suivant les 4 étapes." },

    { t: "Level design : guider le joueur", goal: "Guider le regard et les pas du joueur sans flèches.", body: [
      { keys: [["Point de repère", "Un élément visible de loin (tour, lumière) qui donne une direction"], ["Lumière et contraste", "L'œil va vers la zone la plus claire ou la plus contrastée"], ["Fil d'Ariane", "Une suite d'objets (pièces, traces) qui dessine le chemin"], ["Lignes de construction", "Routes, câbles, rambardes : les lignes du décor pointent la destination"], ["Gating", "Une porte, une clé : on bloque une zone jusqu'à ce que le joueur ait ce qu'il faut"], ["Affordance", "La forme dit l'usage : rebord jaune = escaladable"], ["Respiration", "Une zone calme après un combat intense"]] },
      { steps: [
        "Définis l'**intention** du niveau : qu'apprend ou que ressent le joueur ?",
        "Fais un **plan papier** vu de dessus : chemin principal, zones, secrets.",
        "Construis un **blockout** en formes simples, aux bonnes dimensions (taille du perso, hauteur de saut, largeur de couloir).",
        "**Teste** le blockout avec d'autres personnes, corrige le rythme et la lisibilité.",
        "Seulement ensuite : l'habillage artistique."
      ]},
      { tip: "Note les mesures de ton personnage (hauteur, saut max, distance de saut) dans un document : ce sont les règles de construction de tous tes niveaux." }
    ], exercise: "Fais le blockout d'un niveau de 3 minutes avec un point de repère visible dès le départ et un secret caché hors du chemin principal." },

    { t: "Équilibrage et économie", goal: "Équilibrer des valeurs avec un tableur plutôt qu'au hasard.", body: [
      "Une **économie de jeu**, ce sont des ressources qui entrent (**sources** : butin, quêtes) et qui sortent (**puits** : achats, réparations, morts). Si les sources dépassent trop les puits, tout devient trop facile ; l'inverse frustre.",
      { code: "Comparer deux armes avec un tableur :\n\n  DPS (dégâts par seconde) = dégâts par coup × coups par seconde\n\n  Épée  : 12 dégâts × 1,5 coup/s = 18 DPS, portée courte\n  Arc   :  9 dégâts × 1,2 coup/s = 10,8 DPS, portée longue\n\n→ L'arc fait moins de dégâts mais compense par la portée et la sécurité.", lang: "text" },
      { list: [
        "Chaque option doit avoir un **avantage et un inconvénient** : pas de choix toujours meilleur.",
        "Le **pierre-feuille-ciseaux** (chaque option bat une autre et perd contre une troisième) crée des choix intéressants.",
        "Change **une seule valeur à la fois** et note pourquoi : sinon tu ne sauras pas ce qui a amélioré ou cassé l'équilibre.",
        "Les données de playtest (temps par niveau, nombre de morts, objets achetés) valent plus que les impressions."
      ]}
    ], exercise: "Fais un tableur de 4 armes ou unités de ton jeu avec dégâts, cadence, portée et coût. Calcule le DPS et vérifie qu'aucune n'est meilleure partout." },

    { t: "Prototyper et faire des playtests", goal: "Tester une idée vite et observer les joueurs correctement.", body: [
      "Un prototype répond à **une question** (« Est-ce amusant de lancer des bombes qui rebondissent ? »). Il doit être le plus rapide possible : papier, cubes gris, assets gratuits.",
      { steps: [
        "Prépare une build qui se lance sans aide et une liste de ce que tu veux observer.",
        "Explique le minimum : « Teste ce jeu, dis à voix haute ce que tu penses. »",
        "**Ne l'aide pas** et ne justifie rien. Si tu dois expliquer, c'est que le jeu n'est pas clair.",
        "Note ce que tu **vois** : où il bloque, où il sourit, où il meurt, ce qu'il ignore.",
        "Après la partie, pose des questions ouvertes : « Qu'est-ce qui t'a frustré ? », « Qu'est-ce que tu retiens ? »",
        "Classe les problèmes par fréquence et gravité. Corrige les plus fréquents, puis reteste."
      ]},
      { warn: "Les joueurs sont très bons pour dire **où** il y a un problème, beaucoup moins pour dire **comment** le régler. Écoute le ressenti, décide toi-même de la solution." }
    ], exercise: "Fais tester ton prototype à 3 personnes en suivant ces étapes et rédige une liste des 5 problèmes les plus fréquents." }
  ],
  keys: [["MDA", "Mécaniques → Dynamiques → Esthétiques"], ["Core loop", "L'action répétée en permanence"], ["3C", "Character, Camera, Controls"], ["Flow", "Défi adapté au niveau du joueur"], ["Blockout", "Niveau en formes simples avant l'art"], ["Source / puits", "Ressources qui entrent / sortent de l'économie"], ["DPS", "Dégâts × coups par seconde"], ["Playtest", "Observer sans aider"]],
  videos: [
    ["Game Maker's Toolkit (GMTK)", "https://www.youtube.com/results?search_query=game+maker%27s+toolkit"],
    ["Game design en français", "https://www.youtube.com/results?search_query=game+design+conf%C3%A9rence+fran%C3%A7ais"],
    ["Game feel et juice", "https://www.youtube.com/results?search_query=juice+it+or+lose+it+game+feel"],
    ["Level design : guider le joueur", "https://www.youtube.com/results?search_query=level+design+guiding+the+player"]
  ],
  docs: [["GDC Vault (conférences gratuites)", "https://gdcvault.com/free"], ["Game Developer (articles)", "https://www.gamedeveloper.com"], ["Machinations (simuler une économie)", "https://machinations.io"], ["Générateur de GDD (Checkpoint)", "#gdd"]],
  quiz: [
    { q: "Dans le modèle MDA, « la tension ressentie pendant une poursuite » est…", a: ["une mécanique", "une dynamique", "une esthétique", "une boucle"], ok: 2 },
    { q: "Qu'est-ce que le coyote time ?", a: ["Un bonus de vitesse", "Une tolérance pour sauter après avoir quitté le bord", "Une pause à l'impact", "Un mode facile"], ok: 1 },
    { q: "Pendant un playtest, si le joueur bloque…", a: ["Tu lui expliques", "Tu prends la manette", "Tu observes et tu notes", "Tu arrêtes le test"], ok: 2 },
    { q: "Une épée fait 10 dégâts à 2 coups par seconde. Son DPS est…", a: ["5", "12", "20", "10"], ok: 2 }
  ]
},

/* ===================================================== PIXEL ART */
{
  id: "pixelart", name: "Pixel art", icon: "▚", color: "#2bb673", track: "Art & 3D", level: "Débutant", time: "2 h 30",
  intro: "Dessiner et animer des sprites en pixel art avec Aseprite (ou les alternatives gratuites LibreSprite et Pixelorama), puis les intégrer proprement dans Unity, Godot ou Unreal.",
  lessons: [
    { t: "Bien démarrer", goal: "Choisir la bonne taille de toile et te repérer dans Aseprite.", body: [
      "Le pixel art se dessine **pixel par pixel**, sur une toute petite toile, qu'on agrandit ensuite d'un facteur entier (×2, ×3, ×4…) pour garder des pixels nets.",
      { keys: [["16×16", "Petits objets, icônes, tuiles rétro"], ["32×32", "Personnages et tuiles : bon compromis pour débuter"], ["64×64", "Personnages détaillés, boss"], ["320×180", "Résolution de jeu : ×6 = 1920×1080 exactement"], ["480×270", "Plus de place à l'écran : ×4 = 1920×1080"]] },
      { list: [
        "Aseprite est payant mais son code source est disponible ; **LibreSprite** (basé sur une ancienne version) et **Pixelorama** sont gratuits.",
        "Fichier → Nouveau : choisis la taille, le mode couleur RGBA et un fond transparent.",
        "Active la grille (Affichage → Grille) et règle-la sur la taille de tes tuiles.",
        "Dans les options du crayon, coche **Pixel-perfect** : il supprime automatiquement les pixels en trop dans les courbes."
      ]},
      { tip: "Utilise l'outil Calculateurs → « Résolution & pixel art » de Checkpoint pour vérifier qu'une résolution de base tombe juste sur l'écran visé." }
    ], exercise: "Crée une toile 32×32 et dessine la silhouette d'un objet simple (une épée, une potion) en une seule couleur. Elle doit être reconnaissable sans détail." },

    { t: "Des lignes propres", goal: "Tracer des lignes et des courbes sans « escaliers » irréguliers.", body: [
      "Les **jaggies** sont des marches irrégulières dans une ligne. Une ligne propre suit un motif régulier :",
      { code: "Pente 1:1   Pente 2:1        Pente 3:1\n■           ■■               ■■■\n ■            ■■                ■■■\n  ■             ■■                 ■■■\n\nÀ éviter (marches irrégulières) :\n■■■\n   ■\n    ■■", lang: "text" },
      { list: [
        "Pour une courbe, fais varier la longueur des segments **progressivement** : 3, 2, 1, 1, 2, 3, jamais 3, 1, 3.",
        "Évite les **doublons** : deux pixels qui se touchent en angle dans une ligne d'un pixel la font paraître épaisse.",
        "Supprime les **pixels orphelins** : un pixel isolé d'une couleur différente ressemble à du bruit.",
        "Pas de contour noir pur partout : un contour légèrement coloré (plus sombre que la couleur voisine) est plus doux."
      ]}
    ], exercise: "Dessine un cercle de 16 pixels de diamètre en respectant des segments progressifs, puis une ligne à chaque pente (1:1, 2:1, 3:1)." },

    { t: "Palette et couleurs", goal: "Travailler avec une palette limitée et des rampes de couleurs.", body: [
      "Une **palette limitée** (8 à 32 couleurs) donne un style cohérent à tout le jeu. Commence avec une palette existante sur Lospec, puis crée la tienne.",
      "Une **rampe** est une suite de nuances, de l'ombre à la lumière. Plutôt que de seulement assombrir ou éclaircir, décale aussi la **teinte** (**hue shifting**) : ombres vers le bleu ou le violet, lumières vers le jaune.",
      { code: "Rampe d'un vert de feuillage (sombre → clair) :\n  #1e3a4f  bleu-vert profond   ← ombre\n  #2d6a4f\n  #40916c  vert de base\n  #74c69d\n  #d8f3dc  vert-jaune pâle     ← lumière", lang: "text" },
      { steps: [
        "Dans Aseprite : panneau Palette → menu → **Load Palette** (ou glisse un fichier .gpl / .png téléchargé sur Lospec).",
        "Teste la lisibilité : Édition → Ajustements → **Teinte/Saturation**, saturation à 0. En niveaux de gris, ton sprite doit rester lisible.",
        "Garde la même palette pour les personnages, les décors et l'interface."
      ]},
      { tip: "Checkpoint → Outils → Générateur de palette, mode « Ramp pixel art », crée une rampe avec hue shift à partir de n'importe quelle couleur." }
    ], exercise: "Crée une rampe de 5 couleurs avec hue shifting et vérifie en niveaux de gris que les 5 nuances se distinguent bien." },

    { t: "Volume, ombres et anti-aliasing", goal: "Donner du volume à un sprite avec une source de lumière cohérente.", body: [
      { steps: [
        "Choisis **une** source de lumière (souvent en haut à gauche) et garde-la pour tous les sprites du jeu.",
        "Pose la couleur de base sur toute la forme.",
        "Ajoute l'ombre sur les faces opposées à la lumière, en suivant la forme 3D de l'objet.",
        "Ajoute quelques pixels de lumière sur les bords tournés vers la source.",
        "Ajoute un reflet (highlight) seulement sur les matières brillantes (métal, verre, peau mouillée)."
      ]},
      { warn: "Le **pillow shading** est l'erreur la plus courante : ombrer tout autour en suivant le contour, comme un coussin. Le sprite paraît plat et sans source de lumière." },
      "L'**anti-aliasing** manuel consiste à ajouter quelques pixels de couleur intermédiaire dans les marches d'une courbe pour l'adoucir. Avec parcimonie : trop d'AA rend le sprite flou, et il disparaît sur un fond d'une autre couleur.",
      { tip: "Le **selout** (selective outline) colore le contour avec la couleur voisine assombrie plutôt qu'en noir : le sprite paraît plus riche et se détache quand même du fond." }
    ], exercise: "Reprends ta potion ou ton épée : ajoute une ombre et une lumière cohérentes avec une source en haut à gauche, sans pillow shading." },

    { t: "Animer un sprite", goal: "Créer une animation d'attente et une course qui bouclent.", body: [
      { keys: [["Idle (attente)", "2 à 4 images : respiration, léger mouvement"], ["Course", "6 à 8 images"], ["Saut", "3 phases : impulsion, en l'air, réception"], ["Attaque", "Anticipation → frappe (rapide) → retour"], ["Durée d'une image", "Souvent 80 à 150 ms ; plus courte sur la frappe"]] },
      { steps: [
        "Ouvre la timeline (**Tab**). **Alt + N** ajoute une nouvelle image en copiant la précédente.",
        "Active l'**onion skin** (pelure d'oignon) dans la timeline : tu vois les images voisines en transparence.",
        "Commence par les **poses clés** (contact, passage), puis ajoute les intermédiaires.",
        "Règle la durée de chaque image (clic droit → propriétés de l'image) : tiens plus longtemps les poses fortes.",
        "Crée des **tags** (idle, run, jump) en sélectionnant des images → clic droit → New Tag. Ils seront exportés avec le sprite."
      ]},
      { tip: "Squash & stretch : écrase légèrement le personnage à la réception d'un saut et étire-le pendant l'impulsion. Deux images suffisent pour rendre le mouvement vivant." }
    ], exercise: "Anime un idle de 4 images (le personnage respire : le torse monte d'un pixel) et une course de 6 images qui boucle sans à-coup." },

    { t: "Exporter vers le moteur", goal: "Exporter une planche de sprites et l'importer sans flou.", body: [
      "Fichier → **Exporter la planche de sprites** (Export Sprite Sheet) : choisis la disposition (par lignes, par tag), coche l'export **JSON** pour garder les durées et les tags, et exporte en PNG.",
      { keys: [["Unity", "Texture : Filter Mode = Point (no filter), Compression = None, Pixels Per Unit = taille d'une tuile (ex : 16). Sprite Mode = Multiple puis Sprite Editor → Slice → Grid By Cell Size"], ["Godot", "Project Settings → Rendering → Textures → Canvas Textures → Default Texture Filter = Nearest. Puis AnimatedSprite2D → « Add frames from sprite sheet »"], ["Unreal", "Plugin Paper2D. Clic droit sur la texture → Sprite Actions → Apply Paper2D Texture Settings, puis Extract Sprites"]] },
      { list: [
        "Garde une **échelle entière** : un pixel du sprite = 2, 3 ou 4 pixels à l'écran, jamais 2,5.",
        "Dans Unity, utilise le composant **Pixel Perfect Camera** (URP 2D) pour éviter les pixels déformés pendant les mouvements.",
        "Exporte en **PNG**, jamais en JPG (compression = couleurs abîmées)."
      ]},
      { warn: "Si ton sprite est flou dans le moteur, c'est presque toujours le filtrage de texture : il doit être « Point » ou « Nearest »." }
    ], exercise: "Exporte ton animation de course en planche de sprites et fais-la jouer dans le moteur de ton choix, nette et à la bonne vitesse." }
  ],
  keys: [["B", "Crayon"], ["E", "Gomme"], ["G", "Pot de peinture"], ["I ou Alt + clic", "Pipette"], ["M", "Sélection rectangulaire"], ["V", "Déplacer"], ["U / Shift + U", "Rectangle / ellipse"], ["L", "Ligne"], ["X", "Inverser couleurs principale et secondaire"], ["Tab", "Afficher la timeline"], ["Alt + N", "Nouvelle image d'animation"], ["Espace + glisser", "Se déplacer dans la toile"]],
  videos: [
    ["Aseprite pour débutants (FR)", "https://www.youtube.com/results?search_query=aseprite+tutoriel+d%C3%A9butant+fran%C3%A7ais"],
    ["Pixel art : les bases", "https://www.youtube.com/results?search_query=pixel+art+tutorial+beginner"],
    ["Animer un personnage en pixel art", "https://www.youtube.com/results?search_query=pixel+art+run+cycle+animation+tutorial"],
    ["Hue shifting expliqué", "https://www.youtube.com/results?search_query=pixel+art+hue+shifting"]
  ],
  docs: [["Documentation Aseprite", "https://www.aseprite.org/docs/"], ["Lospec : palettes et tutos", "https://lospec.com/palette-list"], ["Pixelorama (gratuit)", "https://orama-interactive.itch.io/pixelorama"]],
  quiz: [
    { q: "Pour une courbe propre, la longueur des segments doit…", a: ["Alterner au hasard", "Varier progressivement", "Être toujours de 1", "Être toujours de 3"], ok: 1 },
    { q: "Ton sprite est flou dans le moteur. Que changer ?", a: ["La résolution", "Le filtrage : Point / Nearest", "Le format en JPG", "La palette"], ok: 1 },
    { q: "Le hue shifting consiste à…", a: ["Ajouter du noir dans les ombres", "Décaler la teinte entre ombre et lumière", "Utiliser 256 couleurs", "Flouter les bords"], ok: 1 },
    { q: "Combien d'images pour une course classique ?", a: ["1", "2", "6 à 8", "30"], ok: 2 }
  ]
}

);
