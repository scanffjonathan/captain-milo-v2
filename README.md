# Captain Milo — première version jouable

Application web locale pour les premières missions de lecture de Captain Milo. Les missions **La ville dans le noir**, **L’atelier des robots en panne**, **Les animaux se sont échappés**, **L’île aux trésors** et **Le stade en folie** sont disponibles. Leurs fiches historiques ciblent notamment I/i, L/l et O/o, désormais déclarés connus par défaut avec les autres sons simples choisis par le parent.

## Lancer l'application

Pré-requis : Node.js 20 ou plus récent.

```powershell
npm install
npm run dev
```

Ouvrir l'adresse affichée (habituellement `http://localhost:5173`). Pour vérifier la production :

```powershell
npm run build
```

Le bouton « Plein écran » demande au navigateur de masquer ses barres lorsque l’appareil le permet. Il est complet au choix du héros et devient une icône sur tous les autres écrans : sous « Quitter » pendant les exercices, en bas à droite ailleurs. Le toucher de nouveau quitte le plein écran. La mise en veille de la tablette peut le désactiver : toucher l’icône pour y revenir sans quitter l’exercice. Les gestes système peuvent les faire réapparaître temporairement. Si le navigateur refuse ou ne prend pas en charge le plein écran, un message l’indique.

Les données de jeu sont enregistrées dans le `localStorage` du navigateur : fermer ou actualiser la page ne les efface pas. Le bouton de réinitialisation de l'espace parent permet de repartir d'un profil de test vierge.

## Documents pédagogiques

Les documents de référence fournis par le créateur sont conservés dans `docs/pedagogie/` : les règles permanentes V1.6, le cahier des charges pédagogique V2.1 et le référentiel pédagogique V2.1. Les consulter avec la fiche de mission avant chaque conception ou modification ; toute nouvelle décision pédagogique durable est à reporter dans les règles permanentes. Les fiches et documents pédagogiques décrivent aussi des objectifs futurs : leur présence ne signifie pas que tout est déjà implémenté.

Les fiches des missions 3 et 4 sont conservées comme références historiques. Leur contenu pédagogique a été migré à la demande du créateur ; les scénarios, illustrations, récompenses et puzzles sont conservés.

## Ce qui est livré

- Les cinq missions utilisent les correspondances R17 disponibles dans le profil, sans verrou lié au numéro de mission.
- Chaque mission présente au maximum une correspondance simple non fonctionnelle lorsqu'une combinaison admissible existe, puis propose des activités écrites et des révisions. Si les 17 sont disponibles ou si aucun prérequis n'est accessible, la nouveauté est reportée ; les sons complexes ne sont pas introduits automatiquement.
- Le zoo et les autres missions proposent des recherches sur images avec cible écrite lorsqu'un groupe compatible existe. Les mots sont révélés à la correction.
- Une pièce est gagnée par défi entièrement réussi, sans doublon ; le gadget est débloqué une fois tous les défis réussis, même sur plusieurs parties. Les cinq puzzles restent consultables après déblocage.
- Après une erreur, l’application montre l’écart, puis propose un seul nouvel essai (`src/missions/error-help.mjs`). Cet essai ne rend pas la pièce. Les défis sans pièce se rejouent à part, en fin de mission ou depuis l’introduction ; une mission entière en cours n’est jamais remplacée. « Pas interprétable » n’est pas une erreur.
- Les parties migrées reprennent au même défi. Une réponse ancienne non validée peut être à refaire ; les réponses déjà enregistrées, erreurs, pièces et récompenses sont conservées.

## Architecture

| Fichier | Rôle |
|---|---|
| `src/data.js` | Banques historiques, objectifs et statuts. |
| `src/store.js` | Profil persistant, historique brut et calcul de maîtrise. |
| `src/main.js` | Orchestration adaptative, écrans et mini-jeux réutilisables. |
| `src/style.css` | Interface tactile, responsive et univers graphique. |
| `src/missions/` | Banques R17, planification commune, contrôleurs et contenu historique des missions. |

## Moteur pédagogique

- Les 17 correspondances simples choisies précédemment par le parent sont connues par défaut. L'espace parent permet de les modifier ; une déclaration ne crée aucune observation ni maîtrise et les modifications récentes sont datées. Les anciennes cases nulles ne permettaient pas de distinguer absence de choix et retrait : vérifier les coches après migration.
- Le fichier r17-content.mjs contient les syllabes, séquences et mots statiques ainsi que leurs prérequis ; r17-plan.mjs filtre les propositions selon le profil, les réponses et les activités de la partie. Les mots entiers demandent leurs graphèmes et syllabes fonctionnels ; les distracteurs écrits utilisent seulement les sons disponibles. Aucune combinaison complexe n'est introduite par défaut.
- Le fichier word-opening.mjs choisit, pour les cinq missions, la syllabe à faire lire pour ouvrir de nouveaux mots et repère les mots travaillés dans les deux parties précédentes.
- Le parent présente la nouveauté sans défi de lettre isolée. Les réponses après présentation immédiate sont marquées comme accompagnées par modèle ; elles ne constituent pas une maîtrise autonome. Les difficultés répétées réduisent le nombre de choix, et les révisions échues sont prioritaires quand elles sont admissibles.
- Les modes de validation automatique et parentale restent distincts. Les résultats, identifiants de défis et seuils historiques sont conservés ; la progression des récompenses ne prouve pas une maîtrise pédagogique.
- Les syllabes réussies sont reconstruites depuis les réponses. La bibliothèque parentale contient les mots entiers réussis, sans statut de maîtrise ni ajout à partir d'un simple préfixe ou d'une correction.
- Les proportions 50/30/20, la consolidation à J+7 et la progression vers les graphèmes complexes restent des objectifs à compléter ; le planificateur actuel ne garantit pas ces proportions et ne crée pas automatiquement de textes.
- Au stade, les défis sont recalculés selon les prérequis ; une activité sans contenu admissible est reportée sans pièce. Les codes tournent entre les sessions, avec priorité aux difficultés récentes et aux révisions échues. Les structures VC/CVC/CCV de l'extension et les mots nécessitant une confirmation préalable de vocabulaire restent différés ; les livraisons illustrées LAMA, PUMA, LAVABO, TUBA, SALAMI et MILO tournent selon les prérequis. BUS, FIL et MUR exigent une preuve préalable de lecture CVC entière ; l’extension qui permet de l’obtenir dans un nouveau profil reste à réaliser.

## Retour pédagogique

Chaque réponse est enregistrée avec son contexte. Pendant un exercice, le petit crayon de l'en-tête permet au parent de noter une observation facultative. L'espace parent de chaque univers propose un « Export pédagogique » (JSON détaillé et rapport Markdown), téléchargé localement. Structure, règles et limites : `docs/RETOUR_PEDAGOGIQUE.md`.

## Sauvegarde des profils

La section « Sauvegarde » des deux espaces parents crée un fichier unique contenant la progression de Milo et de Mila, et permet de la restaurer sur un autre appareil. Vider les données du navigateur efface la progression : conserver ce fichier hors de la tablette. Détails : `docs/SAUVEGARDE.md`.

## Ajouter une mission

Chaque mission peut utiliser l’écran narratif partagé : ajouter son titre, ses paragraphes, son invitation et le chemin de son illustration dans `MISSION_INTROS` de `src/main.js`. L’illustration d’introduction est distincte de celle du puzzle. Les cinq missions possèdent chacune leur illustration narrative et leur puzzle.

1. Ajouter les graphèmes introduits, les items validés, leurs prérequis et leurs objectifs stables dans une banque versionnée. Ajouter les syllabes ou mots contrôlés au répertoire approprié, sans génération arbitraire.
2. Décrire le défi par son `mechanic_id`, son mode de validation et ses objectifs principaux/secondaires. Ne créditer que l'objectif réellement mesuré.
3. Ajouter le composant de mécanique réutilisable dans `src/main.js`, puis l'orchestration dans le plan de session. Une découverte appelle `setDiscovery`; un item évalué appelle `record` via `logItem`.
4. Ajouter les illustrations isolées dans `public/` et référencer leur `asset_id`, plutôt que d'inventer des mots ou des réponses.
5. Vérifier les prérequis, la correction post-réponse, la persistance et la variante sans prérequis.

Chaque écran d'exercice doit proposer A/a, y compris lorsque les mots n'apparaissent qu'en correction. Le bouton change uniquement les lettres, syllabes et mots de l'activité et de sa correction ; il ne change ni les consignes ni les données de réponse, et ne doit pas effacer une sélection. Une activité qui compare volontairement les majuscules et les minuscules doit masquer ce bouton et neutraliser tout choix précédent ; les variantes futures du zoo peuvent déclarer `caseSensitive: true`.

Pour alimenter la bibliothèque, enregistrer avec `record` une preuve explicite `readingEvidence: { kind, word }` pour une activité portant sur le mot entier : `kind` vaut `oral`, `word_choice`, `image_to_word`, `word_to_image` ou `word_build`. Enregistrer `solutionRevealedBeforeResponse` ; pour un nouvel essai, il doit être explicitement `false` pour distinguer une activité réalisée de la copie d'une solution déjà montrée. Fournir la cible, la réponse et la solution attendue ; le filtre de `src/reading-library.mjs` vérifie la cohérence des preuves et exclut les réponses erronées ou non interprétables. L'historique continue de distinguer les modalités sans attribuer de statut par mot.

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
