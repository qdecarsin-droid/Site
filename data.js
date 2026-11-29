/* Données statiques du Checkpoint */
window.KIT = {
  tips: [
    "Commit petit et souvent : un message clair par fonctionnalité te sauvera la veille d'un rendu.",
    "Avant de coder une mécanique, prototype-la sur papier ou avec des cubes gris. Le fun se trouve tôt ou pas du tout.",
    "Fais tester ton jeu par quelqu'un qui ne l'a jamais vu, et tais-toi pendant qu'il joue. Note où il bloque.",
    "Garde une build jouable à tout moment. « Ça marchait hier » n'est pas un livrable.",
    "Ton portfolio vaut plus avec 3 projets aboutis qu'avec 10 projets à moitié finis.",
    "Nomme tes fichiers proprement (T_Rock_01_D.png, SM_Crate…) : ton futur toi et ton équipe te remercieront.",
    "Coupe le scope au milieu du projet, pas la veille du rendu.",
    "Un post-mortem écrit après chaque projet (ce qui a marché, ce qui a raté) accélère énormément ta progression.",
    "La première chose que le joueur voit, c'est le menu et le premier niveau : polis-les en priorité.",
    "Le blocage créatif se règle souvent en changeant de contrainte : palette limitée, résolution réduite, un seul bouton.",
    "Dors avant un oral. Une nuit blanche fait perdre plus de points qu'une slide manquante.",
    "Lis le code des autres (repos open source, samples officiels) : c'est le moyen le plus rapide d'apprendre les bonnes pratiques.",
    "Pour l'art : étudie les silhouettes. Un personnage doit être reconnaissable en ombre chinoise.",
    "Profile avant d'optimiser : mesure le frame time réel au lieu de deviner ce qui rame.",
    "En équipe, un channel Discord par discipline + un board de tâches (Trello, HacknPlan, Notion) évite 80 % du chaos.",
    "Participe à au moins une game jam par semestre : c'est du portfolio, du réseau et de l'expérience d'équipe.",
    "Va aux salons et événements pros avec une carte ou un QR code vers ton portfolio.",
    "Sauvegarde ailleurs que sur ton PC : Git distant, cloud ou disque externe. Les disques meurent toujours au pire moment.",
    "Écris ton GDD comme un outil de communication, pas comme un roman : clair, court, à jour.",
    "Pour progresser en game design, analyse un jeu que tu aimes : boucle principale, récompenses, courbe de difficulté."
  ],

  jam: {
    theme: ["Tout est connecté","Une seule chance","Plus c'est petit, plus c'est fort","Le monde à l'envers","Ce n'est pas un bug, c'est une feature","Boucle temporelle","Sous la surface","Rôles inversés","Deux pour le prix d'un","Ça grandit","Perdre pour gagner","Lumière et ombre","Seul ensemble","Construire et détruire","Hors de contrôle","Le dernier","Écho","Équilibre fragile","Ne regarde pas en arrière","Tout a un prix","Invasion","Mémoire","Chaînes","Le calme avant la tempête"],
    genre: ["Plateformer","Puzzle","Roguelike","Tower defense","Shoot'em up","Jeu de rythme","Narratif","Survie","Course","Stratégie au tour par tour","Metroidvania mini","Party game local","Simulation de gestion","Infiltration","Idle / clicker","Bullet hell","Point & click","Combat en arène","Jeu de cartes","Exploration"],
    mecanique: ["Gravité inversable","Rembobiner le temps","Un seul bouton","Échanger de corps","Le son est ta vue","Fusionner des objets","Grappin","Taille variable","Dessiner les plateformes","Ennemis = munitions","Contrôler deux persos à la fois","Les murs bougent au rythme","Copier les ennemis","Lumière qui révèle","Le décor est ton arme","Clones de tes runs précédents","Pousser/tirer","Magnétisme","Ressource unique pour tout","Portails"],
    contrainte: ["Palette de 4 couleurs","Pas de texte","Résolution 64×64","Partie de moins de 2 minutes","Jouable à la souris uniquement","Pas de mort","Uniquement en noir et blanc","Un seul écran","Pas de saut","Le joueur ne voit jamais son perso","Tout en formes géométriques","Musique faite à la voix","Le menu fait partie du jeu","Pas d'ennemis","10 secondes par niveau","Contrôles qui changent"],
    ambiance: ["Cozy","Horreur","Cyberpunk","Mythologie","Sous-marin","Cuisine","Bureau absurde","Espace profond","Médiéval décalé","Rétro arcade","Nature apaisante","Rêve étrange","Western","Mini-monde (insectes)","Fête foraine"]
  },

  jamPlan: [
    ["H0","Brainstorm 30 min max : 3 idées, on vote, on fige."],
    ["H0","Repo Git créé, .gitignore, tout le monde clone. Board de tâches prêt."],
    ["H1","Pitch en une phrase + liste des features « must / should / could »."],
    ["H6","Prototype jouable avec cubes gris : déplacement + objectif + condition de fin."],
    ["H10","Le fun est là ? Sinon, on pivote MAINTENANT."],
    ["H12","Première build exportée et testée sur une autre machine."],
    ["H16","Dormir (au moins 5-6 h)."],
    ["H24","Gameplay complet, art en cours d'intégration."],
    ["H30","Son : SFX principaux + musique."],
    ["H36","Feature freeze : plus aucune nouvelle mécanique."],
    ["H40","Juice : feedback, particules, screen shake, menus, écran de fin."],
    ["H44","Playtest externe + correction des bugs bloquants."],
    ["H46","Page itch : captures, GIF, description, contrôles."],
    ["H47","Upload final + vérification que la build se lance. Ne rien toucher après."]
  ],

  gdd: [
    { sec: "Identité", fields: [
      ["title","Titre du jeu","input","ex : Lumen Drift"],
      ["pitch","Pitch (une phrase)","textarea","Un jeu de ___ où le joueur ___ pour ___."],
      ["genre","Genre","input","ex : Plateformer puzzle"],
      ["platform","Plateformes","input","PC, Switch, mobile, web…"],
      ["target","Public cible","input","ex : 15-25 ans, joueurs casual"],
      ["refs","Jeux de référence","input","ex : Celeste, Inside, Portal"]
    ]},
    { sec: "Gameplay", fields: [
      ["usp","Arguments clés / USP","textarea","Ce qui rend ton jeu unique (une ligne par point)"],
      ["loop","Boucle de gameplay principale","textarea","Explorer → récupérer → améliorer → explorer plus loin"],
      ["mechanics","Mécaniques","textarea","Une mécanique par ligne"],
      ["controls","Contrôles","textarea","ZQSD : déplacement\nEspace : saut"],
      ["progression","Progression & difficulté","textarea","Comment le joueur progresse, courbe de difficulté…"],
      ["win","Conditions de victoire / défaite","textarea",""]
    ]},
    { sec: "Univers & direction", fields: [
      ["story","Histoire / univers","textarea","Contexte, personnages, ton…"],
      ["art","Direction artistique","textarea","Style, palette, références visuelles"],
      ["audio","Son & musique","textarea","Ambiance sonore, style musical"],
      ["ui","UI / UX","textarea","HUD, menus, accessibilité"]
    ]},
    { sec: "Production", fields: [
      ["tech","Moteur & outils","input","Unity 6, Blender, FMOD…"],
      ["team","Équipe & rôles","textarea","Prénom – rôle (une ligne par personne)"],
      ["milestones","Jalons","textarea","S1 : prototype\nS3 : vertical slice\nS6 : alpha"],
      ["business","Modèle économique","input","Premium, F2P, gratuit (projet école)…"],
      ["risks","Risques & solutions","textarea","Risque → plan B (une ligne par risque)"]
    ]}
  ],

  git: [
    ["git status","Où j'en suis ?"],
    ["git add -A && git commit -m \"msg\"","Tout committer"],
    ["git pull --rebase","Récupérer sans merge inutile"],
    ["git push","Envoyer mes commits"],
    ["git switch -c ma-branche","Nouvelle branche"],
    ["git log --oneline --graph","Historique lisible"],
    ["git restore fichier","Annuler mes modifs locales"],
    ["git stash / git stash pop","Mettre de côté / reprendre"],
    ["git commit --amend","Corriger le dernier commit (non poussé)"]
  ],

  tracks: { all: "Tous", prog: "Programmation", art: "Art & 3D", design: "Game design", audio: "Son", biz: "Business & esport", prod: "Prod & orga" },

  resources: [
    // Moteurs
    { n:"Godot", u:"https://godotengine.org", d:"Moteur open source léger, idéal en 2D et pour les jams. GDScript ou C#.", c:"Moteurs", t:["prog","design"], f:1 },
    { n:"Unity Learn", u:"https://learn.unity.com", d:"Parcours officiels gratuits : bases, C#, VFX, prototypage.", c:"Cours", t:["prog","design","art"], f:1 },
    { n:"Unreal Engine – Learning", u:"https://dev.epicgames.com/community/unreal-engine/learning", d:"Cours et tutos officiels Epic : Blueprints, C++, Niagara, Lumen.", c:"Cours", t:["prog","design","art"], f:1 },
    { n:"Unity Student", u:"https://unity.com/products/unity-student", d:"Licence et ressources gratuites pour les étudiants.", c:"Offres étudiantes", t:["prog","design","art"], f:1 },
    { n:"GitHub Student Pack", u:"https://education.github.com/pack", d:"Des dizaines d'outils pro gratuits pour étudiants (Copilot, domaines, cloud…).", c:"Offres étudiantes", t:["prog","prod"], f:1 },
    { n:"JetBrains pour étudiants", u:"https://www.jetbrains.com/community/education/", d:"Rider, CLion et tous les IDE JetBrains gratuits avec ton mail étudiant.", c:"Offres étudiantes", t:["prog"], f:1 },
    { n:"Autodesk Education", u:"https://www.autodesk.com/education/home", d:"Maya, 3ds Max, MotionBuilder gratuits en licence éducative.", c:"Offres étudiantes", t:["art"], f:1 },
    // Prog
    { n:"Game Programming Patterns", u:"https://gameprogrammingpatterns.com", d:"Le livre de référence sur les design patterns appliqués au jeu, lisible en ligne.", c:"Cours", t:["prog"], f:1 },
    { n:"Red Blob Games", u:"https://www.redblobgames.com", d:"Explications interactives : pathfinding, grilles hexagonales, génération procédurale.", c:"Cours", t:["prog","design"], f:1 },
    { n:"The Book of Shaders", u:"https://thebookofshaders.com", d:"Apprendre les fragment shaders pas à pas, avec éditeur intégré.", c:"Cours", t:["prog","art"], f:1 },
    { n:"Shadertoy", u:"https://www.shadertoy.com", d:"Des milliers de shaders à étudier et modifier en direct.", c:"Outils", t:["prog","art"], f:1 },
    { n:"Catlike Coding", u:"https://catlikecoding.com/unity/tutorials/", d:"Tutos Unity très poussés : rendu, maths, procédural.", c:"Cours", t:["prog"], f:1 },
    { n:"LearnOpenGL", u:"https://learnopengl.com", d:"Comprendre le rendu temps réel depuis zéro.", c:"Cours", t:["prog"], f:1 },
    { n:"Refactoring.Guru", u:"https://refactoring.guru/fr/design-patterns", d:"Design patterns illustrés, en français.", c:"Cours", t:["prog"], f:1 },
    { n:"Learn Git Branching", u:"https://learngitbranching.js.org/?locale=fr_FR", d:"Apprendre Git visuellement, en jouant.", c:"Cours", t:["prog","prod"], f:1 },
    { n:"Git LFS", u:"https://git-lfs.com", d:"Gérer les gros fichiers binaires (textures, sons, .fbx) dans Git.", c:"Outils", t:["prog","prod","art"], f:1 },
    { n:"cppreference", u:"https://en.cppreference.com", d:"La référence C++ pour Unreal et les moteurs maison.", c:"Docs", t:["prog"], f:1 },
    { n:"Microsoft Learn – C#", u:"https://learn.microsoft.com/fr-fr/dotnet/csharp/", d:"Documentation et tutoriels C# officiels en français.", c:"Docs", t:["prog"], f:1 },
    // Art
    { n:"Blender", u:"https://www.blender.org", d:"Modélisation, sculpt, rig, anim, rendu. Gratuit et open source.", c:"Outils", t:["art"], f:1 },
    { n:"Krita", u:"https://krita.org/fr/", d:"Peinture numérique open source, parfait pour le concept art.", c:"Outils", t:["art"], f:1 },
    { n:"Aseprite", u:"https://www.aseprite.org", d:"L'outil de référence pour le pixel art et l'animation de sprites.", c:"Outils", t:["art"], f:0 },
    { n:"Lospec", u:"https://lospec.com/palette-list", d:"Des milliers de palettes pixel art + tutos.", c:"Assets", t:["art"], f:1 },
    { n:"Poly Haven", u:"https://polyhaven.com", d:"HDRI, textures PBR et modèles 3D en CC0.", c:"Assets", t:["art"], f:1 },
    { n:"ambientCG", u:"https://ambientcg.com", d:"Matériaux PBR en CC0, haute qualité.", c:"Assets", t:["art"], f:1 },
    { n:"Kenney", u:"https://kenney.nl/assets", d:"Des milliers d'assets 2D/3D/UI/sons en CC0. Parfait pour prototyper.", c:"Assets", t:["art","prog","design"], f:1 },
    { n:"OpenGameArt", u:"https://opengameart.org", d:"Sprites, modèles, musiques sous licences libres (vérifie chaque licence).", c:"Assets", t:["art","audio"], f:1 },
    { n:"itch.io – assets gratuits", u:"https://itch.io/game-assets/free", d:"Packs d'assets gratuits de la communauté indé.", c:"Assets", t:["art","audio","design"], f:1 },
    { n:"Mixamo", u:"https://www.mixamo.com", d:"Auto-rig et animations de personnages 3D gratuites.", c:"Assets", t:["art","prog"], f:1 },
    { n:"Sketchfab", u:"https://sketchfab.com", d:"Bibliothèque 3D, nombreux modèles téléchargeables + vitrine portfolio.", c:"Assets", t:["art"], f:1 },
    { n:"ArtStation", u:"https://www.artstation.com", d:"LA plateforme portfolio des artistes du jeu vidéo.", c:"Portfolio", t:["art"], f:1 },
    { n:"Line of Action", u:"https://line-of-action.com", d:"Sessions de croquis chronométrés (gesture drawing).", c:"Cours", t:["art"], f:1 },
    { n:"PureRef", u:"https://www.pureref.com", d:"Tableau de références visuelles, indispensable pour les moodboards.", c:"Outils", t:["art","design"], f:1 },
    // Audio
    { n:"Freesound", u:"https://freesound.org", d:"Énorme banque de sons libres (vérifie la licence CC).", c:"Assets", t:["audio"], f:1 },
    { n:"jsfxr", u:"https://sfxr.me", d:"Générateur de bruitages rétro en un clic. Le meilleur ami des jams.", c:"Outils", t:["audio","design"], f:1 },
    { n:"Audacity", u:"https://www.audacityteam.org", d:"Montage audio gratuit : découper, normaliser, nettoyer.", c:"Outils", t:["audio"], f:1 },
    { n:"LMMS", u:"https://lmms.io", d:"Composer de la musique gratuitement (DAW open source).", c:"Outils", t:["audio"], f:1 },
    { n:"Incompetech", u:"https://incompetech.com/music/royalty-free/", d:"Musiques libres de droits (avec attribution).", c:"Assets", t:["audio"], f:1 },
    { n:"FMOD", u:"https://www.fmod.com", d:"Middleware audio pro, gratuit pour petits projets/étudiants.", c:"Outils", t:["audio","prog"], f:1 },
    // Design
    { n:"GMTK (YouTube)", u:"https://www.youtube.com/@GMTK", d:"Game Maker's Toolkit : analyses de game design de référence.", c:"Cours", t:["design"], f:1 },
    { n:"GDC Vault", u:"https://gdcvault.com/free", d:"Conférences de la GDC, beaucoup en accès gratuit.", c:"Cours", t:["design","prog","art","audio","biz","prod"], f:1 },
    { n:"Game Developer", u:"https://www.gamedeveloper.com", d:"Actus et articles de fond de l'industrie (ex-Gamasutra).", c:"Veille", t:["design","prog","biz","prod"], f:1 },
    { n:"Twine", u:"https://twinery.org", d:"Prototyper de la narration interactive sans coder.", c:"Outils", t:["design"], f:1 },
    { n:"ink", u:"https://www.inklestudios.com/ink/", d:"Langage de narration à embranchements, intégrable dans Unity.", c:"Outils", t:["design","prog"], f:1 },
    { n:"Machinations", u:"https://machinations.io", d:"Simuler et équilibrer des économies de jeu.", c:"Outils", t:["design","biz"], f:1 },
    { n:"Figma", u:"https://www.figma.com/education/", d:"Maquettes UI/UX, plan éducation gratuit.", c:"Outils", t:["design","art"], f:1 },
    { n:"Miro", u:"https://miro.com/education/", d:"Tableau blanc collaboratif : brainstorm, flowcharts, level design.", c:"Outils", t:["design","prod"], f:1 },
    // Jams
    { n:"itch.io Jams", u:"https://itch.io/jams", d:"Toutes les game jams en cours et à venir.", c:"Jams", t:["design","prog","art","audio"], f:1 },
    { n:"Global Game Jam", u:"https://globalgamejam.org", d:"La plus grande jam mondiale, chaque année fin janvier.", c:"Jams", t:["design","prog","art","audio"], f:1 },
    { n:"Ludum Dare", u:"https://ldjam.com", d:"Jam historique, deux fois par an, formats 48 h et 72 h.", c:"Jams", t:["design","prog","art","audio"], f:1 },
    // Biz / esport
    { n:"How To Market A Game", u:"https://howtomarketagame.com", d:"Le blog de Chris Zukowski : marketing Steam pour indés.", c:"Business", t:["biz","prod"], f:1 },
    { n:"GameDiscoverCo", u:"https://gamediscover.co", d:"Newsletter de référence sur la découvrabilité et les tendances.", c:"Veille", t:["biz"], f:1 },
    { n:"SteamDB", u:"https://steamdb.info", d:"Données Steam : ventes, joueurs simultanés, tags, prix.", c:"Business", t:["biz","design"], f:1 },
    { n:"Steamworks Docs", u:"https://partner.steamgames.com/doc/home", d:"Tout pour publier sur Steam : page, wishlists, festivals.", c:"Business", t:["biz","prod"], f:1 },
    { n:"Liquipedia", u:"https://liquipedia.net", d:"Wiki esport : tournois, équipes, résultats, formats.", c:"Esport", t:["biz"], f:1 },
    { n:"Esports Charts", u:"https://escharts.com", d:"Audiences et statistiques des compétitions esport.", c:"Esport", t:["biz"], f:1 },
    { n:"Hitmarker", u:"https://hitmarker.net", d:"Offres d'emploi jeu vidéo et esport.", c:"Emploi", t:["biz","prod","prog","art","design","audio"], f:1 },
    { n:"AFJV", u:"https://www.afjv.com", d:"Agence française pour le jeu vidéo : offres d'emploi/stage, annuaire des studios.", c:"Emploi", t:["biz","prod","prog","art","design","audio"], f:1 },
    { n:"SNJV", u:"https://www.snjv.org", d:"Syndicat national du jeu vidéo : baromètre annuel et études du secteur en France.", c:"Veille", t:["biz","prod"], f:1 },
    // Prod
    { n:"HacknPlan", u:"https://hacknplan.com", d:"Gestion de projet pensée pour le game dev (GDD + tâches).", c:"Organisation", t:["prod","design"], f:1 },
    { n:"Trello", u:"https://trello.com", d:"Kanban simple pour organiser l'équipe.", c:"Organisation", t:["prod"], f:1 },
    { n:"Notion", u:"https://www.notion.so/product/notion-for-education", d:"Wiki, docs et tâches. Plan gratuit pour étudiants.", c:"Organisation", t:["prod","design"], f:1 },
    { n:"Obsidian", u:"https://obsidian.md", d:"Prise de notes en Markdown local, parfait pour les cours.", c:"Organisation", t:["prod","prog","design"], f:1 }
  ],

  glossary: [
    ["Game loop","prog","Boucle principale du moteur : lire les entrées → mettre à jour la logique → afficher, des dizaines de fois par seconde."],
    ["Delta time","prog","Temps écoulé depuis la dernière frame. On multiplie les déplacements par dt pour qu'ils ne dépendent pas des FPS."],
    ["Frame budget","prog","Temps max pour calculer une image : 16,67 ms à 60 FPS, 33,3 ms à 30 FPS."],
    ["Draw call","prog","Commande envoyée au GPU pour dessiner un objet. Trop de draw calls = goulot CPU. On les réduit par batching/instancing."],
    ["Shader","prog","Petit programme exécuté par le GPU qui calcule la position des sommets (vertex) ou la couleur des pixels (fragment)."],
    ["Raycast","prog","Lancer un rayon invisible pour détecter ce qu'il touche : tir, visée, détection du sol."],
    ["Hitbox / Hurtbox","design","Hitbox : zone qui inflige des dégâts. Hurtbox : zone qui peut en recevoir."],
    ["Coyote time","design","Petit délai pendant lequel le joueur peut encore sauter après avoir quitté une plateforme. Rend les contrôles « justes »."],
    ["Input buffering","design","Mémoriser une touche pressée un peu trop tôt pour l'exécuter dès que possible."],
    ["Juice","design","Retours visuels et sonores qui rendent une action satisfaisante : shake, particules, squash & stretch, sons."],
    ["Core loop","design","Boucle d'actions que le joueur répète en permanence (ex : combattre → looter → s'équiper)."],
    ["Game feel","design","Sensation physique des contrôles : réactivité, inertie, feedback."],
    ["Vertical slice","prod","Petite portion du jeu finie à qualité finale, pour prouver la vision."],
    ["MVP","prod","Minimum Viable Product : la version minimale qui prouve que le concept fonctionne."],
    ["Feature creep","prod","Ajout incontrôlé de fonctionnalités qui fait exploser le scope et le planning."],
    ["Alpha / Bêta / Gold","prod","Alpha : toutes les features, plein de bugs. Bêta : contenu complet, on polit. Gold : version finale livrée."],
    ["Post-mortem","prod","Analyse après projet : ce qui a marché, ce qui a raté, ce qu'on change la prochaine fois."],
    ["Playtest","design","Session où des joueurs testent le jeu pendant qu'on observe. La source n°1 de vérité."],
    ["Level blockout","design","Version grise d'un niveau, faite de formes simples, pour valider l'espace et le gameplay avant l'art."],
    ["Affordance","design","Ce qu'un élément suggère comme interaction (une poignée suggère qu'on peut tirer)."],
    ["PBR","art","Physically Based Rendering : rendu réaliste basé sur les propriétés physiques (albedo, roughness, metallic…)."],
    ["UV mapping","art","Dépliage d'un modèle 3D à plat pour y appliquer une texture."],
    ["Texel density","art","Nombre de pixels de texture par unité de surface. À garder constant pour une qualité homogène."],
    ["Normal map","art","Texture qui simule du relief en modifiant l'éclairage, sans ajouter de polygones."],
    ["LOD","art","Level Of Detail : versions simplifiées d'un modèle affichées de loin pour économiser des ressources."],
    ["Retopologie","art","Reconstruire un maillage propre et léger par-dessus un sculpt haute définition."],
    ["Baking","art","Transférer des détails (normales, AO…) d'un modèle HD vers les textures d'un modèle léger."],
    ["Rig / Skinning","art","Rig : squelette qui anime un modèle. Skinning : lier les sommets aux os avec des poids."],
    ["Trim sheet","art","Texture réutilisable découpée en bandes, pour texturer beaucoup d'objets avec peu de mémoire."],
    ["Hue shifting","art","En pixel art, décaler la teinte (pas seulement la luminosité) dans les ombres et lumières pour des couleurs plus vivantes."],
    ["9-slice","art","Découpe d'une image UI en 9 zones pour l'étirer sans déformer les coins."],
    ["Mipmap","prog","Versions de plus en plus petites d'une texture, utilisées de loin pour éviter le scintillement."],
    ["Middleware","audio","Logiciel tiers intégré au moteur (FMOD, Wwise pour l'audio)."],
    ["Audio adaptatif","audio","Musique qui change selon l'action (calme → combat) par couches ou transitions."],
    ["Foley","audio","Bruitages enregistrés à la main (pas, tissus, objets)."],
    ["Live ops","biz","Exploitation continue d'un jeu après sa sortie : événements, saisons, mises à jour."],
    ["DAU / MAU","biz","Joueurs actifs quotidiens / mensuels. Indicateurs clés des jeux service."],
    ["Rétention J1/J7/J30","biz","Pourcentage de joueurs qui reviennent 1, 7 ou 30 jours après leur première session."],
    ["Wishlist","biz","Ajout d'un jeu à la liste de souhaits Steam. Principal indicateur pré-lancement pour un indé."],
    ["Publisher","biz","Éditeur : finance, marketing et distribution en échange d'une part des revenus."],
    ["Meta","biz","En esport : stratégies et choix dominants du moment, influencés par l'équilibrage."],
    ["Patch notes","biz","Liste des changements d'une mise à jour (équilibrage, correctifs, contenu)."],
    ["Caster","biz","Commentateur d'un match esport (play-by-play ou analyste)."],
    ["Bracket","biz","Arbre d'un tournoi (simple ou double élimination, phase de poules…)."],
    ["Scrim","biz","Match d'entraînement entre deux équipes esport."],
    ["Netcode / Rollback","prog","Gestion du réseau en multijoueur. Le rollback prédit les entrées et corrige en revenant en arrière si besoin."],
    ["ECS","prog","Entity Component System : architecture qui sépare données (composants) et logique (systèmes), très performante."],
    ["Pathfinding / A*","prog","Recherche du chemin le plus court pour l'IA. A* est l'algorithme classique."],
    ["State machine","prog","Machine à états : un objet est dans un état (idle, course, saut) avec des transitions définies. Base de l'IA et des anims."]
  ],

  career: {
    prog: {
      label: "Programmation",
      list: ["Un GitHub propre avec README, captures et instructions de build","2-3 projets jouables (itch.io / WebGL) avec ton rôle précis expliqué","Un projet qui montre un système complexe (IA, réseau, outil, shader…)","Du code lisible : nommage, commentaires utiles, architecture claire","Un outil ou plugin pour éditeur (montre que tu penses aux autres métiers)","Une démo en C++ si tu vises Unreal ou les gros studios","Explication de tes choix techniques et de ce que tu ferais mieux","CV d'une page + lien portfolio cliquable","Un profil LinkedIn à jour"],
      q: ["Explique la différence entre Update et FixedUpdate (ou Tick et physics).","Comment optimiserais-tu une scène qui tombe à 20 FPS ?","Pointeur vs référence, stack vs heap ?","Raconte un bug difficile que tu as résolu.","Comment structurer le code d'un personnage avec beaucoup d'états ?"]
    },
    art: {
      label: "Art & 3D",
      list: ["ArtStation avec 4 à 8 pièces de qualité (pas de remplissage)","Ta meilleure pièce en premier","Vues 3D : wireframe, textures séparées, polycount et tailles de textures","Une pièce intégrée en moteur (Unreal/Unity), éclairée","Des croquis / process pour montrer ta démarche","Une spécialité claire (props, persos, environnement, VFX, anim, UI…)","Concept art : silhouettes, variations, planches de recherche","Showreel d'1 min max si tu fais de l'anim / VFX","CV d'une page + lien portfolio"],
      q: ["Présente ton process sur cette pièce, du concept au moteur.","Comment gères-tu le budget polygones et la texel density ?","Comment réagis-tu à un retour négatif d'un lead ?","Quels artistes ou jeux t'inspirent et pourquoi ?","Combien de temps t'a pris cette pièce ?"]
    },
    design: {
      label: "Game design",
      list: ["2-3 jeux jouables où ton apport design est évident","Un document de design clair et court (1-pager ou GDD)","Un niveau blockout présenté avec intentions et flow","Des analyses de jeux (vidéo ou écrit) qui montrent ton regard","Des données de playtest et les itérations qui ont suivi","Un prototype papier ou systémique (économie, équilibrage)","Capacité à scripter (Blueprints, C#, Lua…)","CV d'une page + lien portfolio"],
      q: ["Analyse la boucle de gameplay d'un jeu que tu aimes.","Comment équilibrerais-tu ce système de combat ?","Un playtest montre que les joueurs s'ennuient au niveau 3 : que fais-tu ?","Comment communiques-tu une idée à un programmeur et à un artiste ?","Un jeu récent que tu aurais fait différemment ?"]
    },
    biz: {
      label: "Business & esport",
      list: ["Un projet concret : tournoi organisé, stratégie marketing, étude de marché","Des chiffres : audience, budget, résultats, KPI","Une veille sectorielle active (newsletters, rapports, LinkedIn)","Un business plan ou go-to-market pour un jeu (même fictif)","Une expérience de gestion de communauté (Discord, réseaux)","Connaissance des acteurs FR : éditeurs, studios, structures esport","Pitch deck propre","CV d'une page + LinkedIn soigné"],
      q: ["Comment lancerais-tu un jeu indé sur Steam avec 10 k€ ?","Quels KPI suivrais-tu pour un jeu free-to-play ?","Comment monter un tournoi rentable ?","Parle-nous d'une tendance actuelle du marché.","Comment gères-tu un conflit dans une équipe ?"]
    }
  },

  careerLinks: [
    ["AFJV – offres", "https://www.afjv.com", "Emplois et stages en France"],
    ["Hitmarker", "https://hitmarker.net", "Jeu vidéo & esport, international"],
    ["Work With Indies", "https://www.workwithindies.com", "Studios indépendants"],
    ["LinkedIn", "https://www.linkedin.com/jobs/", "Filtre « jeux vidéo » + alertes"],
    ["Welcome to the Jungle", "https://www.welcometothejungle.com/fr", "Studios et entreprises tech FR"],
    ["ArtStation Jobs", "https://www.artstation.com/jobs", "Offres pour artistes"]
  ]
};
