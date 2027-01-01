# Captain Milo et Wonder Mila

Application web locale pour deux enfants accompagnés d'un adulte, sur tablette. Captain Milo apprend à lire (six missions : **La ville dans le noir**, **L’atelier des robots en panne**, **Les animaux se sont échappés**, **L’île aux trésors**, **Le stade en folie**, **Le toutou perdu**). Wonder Mila, 3 ans et demi, découvre les quantités, l'espace, les formes et la logique (dix missions : **La chambre sens dessus dessous**, **Les animaux cachés**, **L'anniversaire enchanté**, **L'atelier des fées**, **Le collier de la sirène**, **La licorne timide**, **Le château endormi**, **Le spectacle des étoiles**, **Le courrier des fées**, **La maison de poupées**).

Les règles de travail communes à Claude et Codex sont dans `AGENTS.md`.

## Documents du projet

| Besoin | Document |
|---|---|
| Règles de travail, décisions en vigueur, trois dernières interventions | `AGENTS.md` |
| Lancement, architecture, contrat puzzle et tablette | ce fichier |
| **Pédagogie** : par où commencer, règles, référentiels, fiches de mission, points ouverts, idées | `docs/pedagogie/README.md` |
| Changements pédagogiques, du plus récent au plus ancien | `docs/pedagogie/CHANGEMENTS_PEDAGOGIQUES.md` |
| État de la mission 5 de Milo | `docs/M05_IMPLEMENTATION_STATUS.md` |
| État de la mission 6 de Milo | `docs/M06_IMPLEMENTATION_STATUS.md` |
| État des missions de Mila, choix à valider | `docs/MILA_IMPLEMENTATION_STATUS.md` |
| Suivi détaillé, observations du parent, export | `docs/RETOUR_PEDAGOGIQUE.md` |
| Sauvegarde et restauration | `docs/SAUVEGARDE.md` |
| Compagnons (chien, licorne), friandises, chorégraphies, lots à venir | `docs/COMPAGNONS.md` |
| Chorégraphies de fin de mission de Milo et Mila, nouveaux gadgets sur le pantin | `docs/VICTOIRES.md` |
| Historique complet des interventions | `docs/JOURNAL.md` |
| Prompts d'illustration déjà utilisés, anciens états de la mission 5 de Milo et des missions 1 à 3 de Mila | `docs/archives/` |

## Lancer l'application

Pré-requis : Node.js 20 ou plus récent.

```powershell
npm install
npm run dev
```

Ouvrir l'adresse affichée (habituellement `http://localhost:5173`). Pour vérifier avant de publier :

```powershell
npm test
npm run build
```

## Publication

Chaque push sur `main` lance `.github/workflows/deploy-pages.yml` : installation, tests, build, puis mise en ligne sur GitHub Pages. Si un test ou le build échoue, rien n'est publié et la version précédente reste en ligne.

## Illustrations

Les images de `public/` sont en WebP, 700 Ko au plus. Pour une nouvelle image PNG ou JPEG : la déposer dans `public/`, lancer `python3 scripts/convertir-images.py` (Python 3 et Pillow), puis citer le fichier `.webp` dans le code. Les dimensions et la transparence sont conservées. Le script retire l'original de `public/` : garder une copie des fichiers fournis. `tests/images.test.mjs` refuse une image non convertie, trop lourde ou citée sans exister. Les PNG d'origine sont dans l'historique Git jusqu'au commit `57a011a`.

## Plein écran et données

Le bouton « Plein écran » demande au navigateur de masquer ses barres lorsque l’appareil le permet. Il est complet au choix du héros et devient une icône sur tous les autres écrans : sous « Quitter » pendant les exercices, en bas à droite ailleurs. Le toucher de nouveau quitte le plein écran. La mise en veille de la tablette peut le désactiver : toucher l’icône pour y revenir sans quitter l’exercice. Les gestes système peuvent les faire réapparaître temporairement. Si le navigateur refuse ou ne prend pas en charge le plein écran, un message l’indique.

Les données de jeu sont enregistrées dans le `localStorage` du navigateur : fermer ou actualiser la page ne les efface pas. Le bouton de réinitialisation de l'espace parent permet de repartir d'un profil de test vierge.

## Ce qui est livré

- Les missions 1 à 5 de Milo utilisent les correspondances R17 disponibles dans le profil, sans verrou lié au numéro de mission.
- Chaque mission présente au maximum une correspondance simple non fonctionnelle lorsqu'une combinaison admissible existe, puis propose des activités écrites et des révisions. Si les 17 sont disponibles ou si aucun prérequis n'est accessible, la nouveauté est reportée ; les sons complexes ne sont pas introduits automatiquement.
- Le zoo et les autres missions proposent des recherches sur images avec cible écrite lorsqu'un groupe compatible existe. Les mots sont révélés à la correction.
- Une pièce est gagnée par défi entièrement réussi, sans doublon ; le gadget est débloqué une fois tous les défis réussis, même sur plusieurs parties. Les puzzles restent consultables après déblocage.
- Après une erreur, l’application montre l’écart, puis propose un seul nouvel essai (`src/missions/error-help.mjs`). Cet essai ne rend pas la pièce. Les défis sans pièce se rejouent à part, en fin de mission ou depuis l’introduction ; une mission entière en cours n’est jamais remplacée. « Pas interprétable » n’est pas une erreur.
- La fin de mission (`src/victory.mjs`, commune à Milo et Mila) montre le héros content et fête seulement ce qui a été gagné dans la partie : gadget débloqué en grand, puzzle ouvert d’un toucher sur son image quand toutes les pièces sont gagnées. Pendant les défis, la pièce gagnée apparaît en grand puis rejoint le compteur (`src/piece-award.mjs`).
- Les parties migrées reprennent au même défi. Une réponse ancienne non validée peut être à refaire ; les réponses déjà enregistrées, erreurs, pièces et récompenses sont conservées.

## Architecture

| Fichier | Rôle |
|---|---|
| `src/hero-show.mjs`, `victory-show.mjs`, `stage.mjs` | Chorégraphies de fin de mission de Milo et Mila, scène en plein écran (voir `docs/VICTOIRES.md`). |
| `src/main.js` | Accueil, navigation, introductions, repaire, espace parent de Milo, puzzles des missions 1 et 2. |
| `src/style.css` | Interface tactile et univers graphique. Des règles successives se surchargent : vérifier l'effet réel. |
| `src/store.js` | Profil persistant de Milo, historique brut et calcul de maîtrise. |
| `src/missions/island-ui.mjs` | Contrôleur commun des missions 1 à 4 de Milo. |
| `src/missions/r17-content.mjs`, `r17-plan.mjs` | Banques et choix des exercices des missions 1 à 4. |
| `src/missions/mission-05-*.mjs`, `stadium-game.mjs`, `stadium-shell.mjs` | Mission 5 : banques, plan, session, écrans, puzzle. |
| `src/missions/syllable-*.mjs`, `syllable.css` | Missions 7 à 15 : une description et une banque par mission, un seul moteur. Une mission du même type s'ajoute par une entrée de `SYLLABLE_MISSIONS`. |
| `src/missions/mission-06-*.mjs`, `park-*.mjs`, `park.css` | Mission 6 : banque, niveaux, déroulé, écrans, chien gagné. Puzzle : `stadium-shell.mjs` avec `config`. |
| `src/missions/word-opening.mjs`, `error-help.mjs` | Ouverture des mots et traitement de l'erreur, missions de Milo. |
| `src/mila/` | Univers Wonder Mila complet (voir plus bas). |
| `src/feedback/`, `src/backup/` | Suivi détaillé et export ; sauvegarde des profils. |
| `src/mission-card.mjs`, `puzzle-drag.mjs`, `fullscreen.mjs` | Cartes de mission, puzzles et plein écran, communs aux deux héros. |
| `src/mission-lock.mjs` | Ferme chaque mission tant que la précédente n'est pas terminée, pour les deux héros. |
| `tests/` | Tests automatiques ; `tests/helpers/milo-simulation.mjs` simule des parties de Milo. |

`src/main.js`, `src/missions/zoo-ui.mjs` et `zoo-plan.mjs` contiennent encore les anciens exercices des missions 1 à 3, remplacés par le contrôleur commun. Leurs écrans de puzzle servent toujours.

## Moteur pédagogique

- Les 17 correspondances simples choisies précédemment par le parent sont connues par défaut. L'espace parent permet de les modifier ; une déclaration ne crée aucune observation ni maîtrise et les modifications récentes sont datées. Les anciennes cases nulles ne permettaient pas de distinguer absence de choix et retrait : vérifier les coches après migration.
- Le fichier r17-content.mjs contient les syllabes, séquences et mots statiques ainsi que leurs prérequis ; r17-plan.mjs filtre les propositions selon le profil, les réponses et les activités de la partie. Les mots entiers demandent leurs graphèmes et syllabes fonctionnels ; les distracteurs écrits utilisent seulement les sons disponibles. Aucune combinaison complexe n'est introduite par défaut.
- Le fichier word-opening.mjs choisit, pour les missions 1 à 5, la syllabe à faire lire pour ouvrir de nouveaux mots et repère les mots travaillés dans les deux parties précédentes.
- Le parent présente la nouveauté sans défi de lettre isolée. Les réponses après présentation immédiate sont marquées comme accompagnées par modèle ; elles ne constituent pas une maîtrise autonome. Les difficultés répétées réduisent le nombre de choix, et les révisions échues sont prioritaires quand elles sont admissibles.
- Les modes de validation automatique et parentale restent distincts. Les résultats, identifiants de défis et seuils historiques sont conservés ; la progression des récompenses ne prouve pas une maîtrise pédagogique.
- Les syllabes réussies sont reconstruites depuis les réponses. La bibliothèque parentale contient les mots entiers réussis, sans statut de maîtrise ni ajout à partir d'un simple préfixe ou d'une correction.
- Les proportions 50/30/20, la consolidation à J+7 et la progression vers les graphèmes complexes restent des objectifs à compléter ; le planificateur actuel ne garantit pas ces proportions et ne crée pas automatiquement de textes.
- Au stade, les défis sont recalculés selon les prérequis ; une activité sans contenu admissible est reportée sans pièce. Les codes tournent entre les sessions, avec priorité aux difficultés récentes et aux révisions échues. Les structures VC/CVC/CCV de l'extension et les mots nécessitant une confirmation préalable de vocabulaire restent différés ; les livraisons illustrées LAMA, PUMA, LAVABO, TUBA, SALAMI et MILO tournent selon les prérequis. BUS, FIL et MUR exigent une preuve préalable de lecture CVC entière, obtenue depuis la mission 6 (défi 5).

## Retour pédagogique

Chaque réponse est enregistrée avec son contexte. Pendant un exercice, le petit crayon de l'en-tête permet au parent de noter une observation facultative. L'espace parent de chaque univers propose un « Export pédagogique » (JSON détaillé et rapport Markdown), téléchargé localement. Structure, règles et limites : `docs/RETOUR_PEDAGOGIQUE.md`.

## Sauvegarde des profils

La section « Sauvegarde » des deux espaces parents crée un fichier unique contenant la progression de Milo et de Mila, et permet de la restaurer sur un autre appareil. Vider les données du navigateur efface la progression : conserver ce fichier hors de la tablette. Détails : `docs/SAUVEGARDE.md`.

## Ajouter une mission

Chaque mission peut utiliser l’écran narratif partagé : ajouter son titre, ses paragraphes, son invitation et le chemin de son illustration dans `MISSION_INTROS` de `src/main.js`. L’illustration d’introduction est distincte de celle du puzzle. Chaque mission possède son illustration narrative et son puzzle.

1. Partir d'une fiche validée. Ajouter les items, leurs prérequis et leurs objectifs stables dans une banque versionnée, sans mot ni réponse inventés.
2. Décrire chaque défi par sa mécanique, son mode de validation et ses objectifs. Ne créditer que l'objectif réellement mesuré.
3. Réutiliser un contrôleur existant (`stadium-game.mjs` pour les objets intégrés au décor) avec `feedbackHtml`, `errorHelp`, la reprise des défis manqués et `word-opening.mjs`. Ajouter la mission à `MILO_EXPORT_MISSIONS`, dans l'ordre (cette liste sert aussi à fermer les missions suivantes), enregistrer `finishedAt` dans la session à la fin de la partie et utiliser `src/mission-card.mjs` pour sa carte.
4. Ajouter les illustrations converties (voir « Illustrations ») et indiquer l'étagère du gadget dans l'armoire et son endroit du corps (`slot`, `src/gadget-slots.mjs`).
5. Vérifier les prérequis, la correction, le nouvel essai, la reprise après rechargement, l'export et la variante sans prérequis.

Chaque écran d'exercice doit proposer A/a, y compris lorsque les mots n'apparaissent qu'en correction. Le bouton change uniquement les lettres, syllabes et mots de l'activité et de sa correction ; il ne change ni les consignes ni les données de réponse, et ne doit pas effacer une sélection. Une activité qui compare volontairement les majuscules et les minuscules doit masquer ce bouton et neutraliser tout choix précédent ; les variantes futures du zoo peuvent déclarer `caseSensitive: true`.

Pour alimenter la bibliothèque des mots, enregistrer avec `record` une preuve explicite `readingEvidence: { kind, word }` pour une activité portant sur le mot entier : `kind` vaut `oral`, `word_choice`, `image_to_word`, `word_to_image` ou `word_build`. Enregistrer `solutionRevealedBeforeResponse` ; pour un nouvel essai, il doit être explicitement `false` pour distinguer une activité réalisée de la copie d'une solution déjà montrée. Fournir la cible, la réponse et la solution attendue ; le filtre de `src/reading-library.mjs` vérifie la cohérence des preuves et exclut les réponses erronées ou non interprétables. L'historique continue de distinguer les modalités sans attribuer de statut par mot.

## Espace Wonder Mila

L'accueil (`portal`) propose Captain Milo et Wonder Mila. L'espace de Mila est dans `src/mila/` : `mila-profile.mjs` (profil séparé `wonder-mila-profile-v1`), `mila-rewards.mjs` (gadgets, pièces, puzzles, liste `MILA_MISSIONS`), `mila-engine.mjs` (items, mécaniques `select_one`, `place`, `distribute`, `place_two` et `order`, suivi des notions), `mila-mission-session.mjs` (déroulé adaptatif par notion, cible et modalité), `mila-ladder.mjs` (progression par paliers, à partir de M04), `mila-mission-ui.mjs` (écrans de mission) et `mila-ui.mjs` (accueil, repaire, puzzle, espace parent). Une mission est déclarée dans `src/mila/missions/` (données, visuels) puis ajoutée à `MILA_MISSIONS`. Une pièce est gagnée par défi terminé, même avec erreurs corrigées. Les poses de Mila (course, salto, vol) sont pour l'instant animées à partir d'une seule illustration.

## Contrat obligatoire — puzzle et tablette

Ces règles s'appliquent à **toutes les missions existantes et futures**. Elles ne sont pas des pistes de design : une mission ne doit pas être considérée comme terminée si elles ne sont pas respectées.

### Puzzle : une pièce par défi

- Le nombre de pièces est calculé à partir du plan réel de la mission : `nombreDePieces = nombreDeDefis`.
- Ainsi, 7 défis donnent 7 pièces, 10 défis donnent 10 pièces, et ainsi de suite. Il ne doit jamais exister de nombre de pièces fixé arbitrairement dans une nouvelle mission.
- Le générateur de découpe reçoit ce nombre et fabrique autant de contours polygonaux et de fragments ; les missions ne réutilisent pas une liste de formes fixée à 7.
- Chaque défi possède un identifiant de récompense stable et unique. Une réussite complète donne sa pièce ; un échec ne donne pas de pièce ; une pièce déjà obtenue n'est pas dupliquée.
- Le plateau doit être découpé en exactement le même nombre de zones que de pièces. Les zones, les fragments disponibles et les pièces placées doivent toujours totaliser ce nombre.
- Les fragments proviennent tous de la même illustration source, sans déformation, et chaque contour doit pouvoir recevoir une seule pièce correspondante.
- Une pièce posée reste dans la page avec la classe `placed` (masquée) : sa place vide est conservée et les pièces restantes ne bougent pas. Ne pas la retirer de la liste affichée.
- Une pièce se place en la touchant puis en touchant son contour, ou en la faisant glisser au doigt ou à la souris. Tout puzzle, présent ou futur, utilise `bindPuzzlePieces` (`src/puzzle-drag.mjs`). Le glisser-déposer HTML5 (`draggable`) n'est pas utilisé, car il ne convient pas au tactile.
- Avant livraison, vérifier au minimum : `zones du plateau = pièces disponibles + pièces placées = nombre de défis` ; refaire une mission partiellement réussie ; compléter puis rouvrir le puzzle.

### Affichage tablette : aucune action hors écran

- La référence de validation est une tablette en paysage, notamment 1280 × 800 et 1024 × 768. Le jeu ne doit pas nécessiter de défilement vertical pendant un défi.
- L'en-tête (compteur d'exercices, pièces, jauge, maison et parent), l'exercice et son action principale doivent être visibles simultanément.
- Milo conserve sa colonne dédiée : aucune carte, illustration, réponse ou correction ne doit le recouvrir.
- Chaque état ne contient qu'une action principale à la fois : par exemple « J'ai fini », puis ce même emplacement devient « Vérifier » ou « Continuer ». Deux boutons d'avancement ne doivent jamais coexister.
- Après une réponse, la correction reste intégrée à l'exercice ; le bouton pour poursuivre demeure atteignable dans le viewport. Les contrôles tactiles gardent une zone cliquable effective et un état sélectionné visible.
- Toute nouvelle mécanique doit déclarer une variante compacte avant d'être intégrée : nombre maximal de cartes par ligne, dimensions de cartes/images, emplacement de la validation et comportement si le contenu dépasse la hauteur disponible.
- Avant livraison d'une mission ou d'un exercice, tester une partie complète au toucher aux deux dimensions de référence, y compris l'état de correction, les cas avec plusieurs réponses et les écrans de fin.

### Variantes d'illustrations

- Toute activité de recherche parmi des images doit proposer « Changer les images » avant la réponse. Ce choix ne compte ni comme essai ni comme erreur.
- Le renouvellement conserve strictement la compétence recherchée et fournit un nouveau groupe d'images, sans reprendre les cartes du groupe immédiatement précédent quand la banque le permet.

## Limites à traiter avant une expérimentation longue

- Certains éléments B1 restent représentés par des emoji. La banque M02 utilise les planches d’illustrations fournies, découpées à l’affichage sans texte avant la réponse.
- Le calcul de consolidation à J+7, l'équilibrage fin 50/30/20 et le planificateur multi-missions restent des paramètres de travail : les seuils dans `src/store.js` sont modifiables sans perdre l'historique et ne doivent pas être présentés comme validés scientifiquement.
