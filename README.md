<img src="logo.svg" width="72" alt="">

# Checkpoint

**Le QG des étudiants game dev.**

Boîte à outils **non officielle** pour les étudiants en école de jeu vidéo (prog, art, game design, son, business/esport).
Site 100 % statique : HTML, CSS et JavaScript, sans dépendance ni build. Les données restent dans le navigateur (localStorage).

## Fonctionnalités

| Section | Ce que ça fait |
|---|---|
| **Accueil** | Tableau de bord : prochaine deadline, pomodoros du jour, moyenne, conseil du jour |
| **Planning** | Emploi du temps de la semaine (créneaux colorés, chevauchements gérés, ligne de l'heure actuelle), export .ics récurrent, cours en cours / prochain cours sur l'accueil |
| **Assistant IA** | Agent Claude intégré (`agent.js`) : il lit tes deadlines, ton planning et tes notes, cherche dans les cours, le glossaire et les ressources, ouvre une leçon, ajoute ou coche une deadline, et peut chercher sur le web. Chacun utilise **sa propre clé API Anthropic**, gardée dans son navigateur. Le SDK n'est chargé qu'au premier message |
| **Cours** | 10 cours (HTML et ses balises, CSS, Git, C#, Unity, Unreal, Godot, Blender, Game design, Pixel art), 81 leçons : objectif, explications pas à pas, code copiable, étapes numérotées, exercices avec solution, bac à sable HTML/CSS, raccourcis, vidéos, docs et quiz, avec suivi de progression. Contenu dans `courses.js`, `courses-new.js` et `courses-plus.js` |
| **Recherche** | Ctrl + K (ou /) : leçons, glossaire, ressources, outils et sections |
| **Focus** | Minuteur Pomodoro (durées réglables, enchaînement auto, son, notifications, historique 7 jours, touche Espace) + lecteur **Spotify** (playlist, album ou titre) qui se lance pendant le focus et se coupe pendant les pauses |
| **Deadlines** | Rendus/exams/jams avec compte à rebours, priorités, export **.ics** (rappel la veille), sauvegarde/import JSON |
| **Moyenne** | Moyenne pondérée /20, mention, et **note nécessaire** sur les évaluations restantes pour atteindre un objectif |
| **Game Jam** | Générateur de concept (thème, genre, mécanique, contrainte, ambiance) avec verrous + plan de bataille 48 h |
| **GDD** | Formulaire → Game Design Document en Markdown (copier / télécharger), sauvegarde automatique |
| **Outils** | Frame budget, échelle pixel art, palettes (dont ramp avec hue shift), mémoire des textures, ratio d'aspect, aide-mémoire Git |
| **Ressources** | 60+ liens filtrables : moteurs, cours, assets gratuits, sons, offres étudiantes, jams, business, emploi |
| **Glossaire** | ~50 termes du game dev, de l'art et de l'esport |
| **Carrière** | Checklist portfolio par filière, questions d'entretien, sites d'offres |

## Appli installable et hors ligne

Une fois en ligne (GitHub Pages), le site peut s'installer comme une appli (menu du navigateur → « Installer » ou « Ajouter à l'écran d'accueil ») et fonctionne sans connexion après la première visite (`manifest.webmanifest`, `sw.js`). Après une modification des fichiers, change le numéro de `CACHE` dans `sw.js` pour forcer la mise à jour.

## Lancer en local

Ouvre simplement `index.html` dans un navigateur, ou :

```bash
python3 -m http.server 8000
```

## Mettre en ligne (GitHub Pages)

Settings → Pages → *Deploy from a branch* → choisis la branche et le dossier `/ (root)`.

## Contribuer

Les contenus (ressources, glossaire, idées de jam, conseils, checklists) sont dans `data.js` : ajoute une entrée, c'est tout.
