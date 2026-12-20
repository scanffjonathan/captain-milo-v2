# Captain Milo — première version jouable

Application web locale pour les premières missions de lecture de Captain Milo. Les missions **La ville dans le noir**, **L’atelier des robots en panne**, **Les animaux se sont échappés** et **L’île aux trésors** sont disponibles. Leurs fiches historiques ciblent notamment I/i, L/l et O/o, désormais déclarés connus par défaut avec les autres sons simples choisis par le parent.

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

Les données de jeu sont enregistrées dans le `localStorage` du navigateur : fermer ou actualiser la page ne les efface pas. Le bouton de réinitialisation de l'espace parent permet de repartir d'un profil de test vierge.

## Documents pédagogiques

Les documents de référence fournis par le créateur sont conservés dans `docs/pedagogie/` : les règles permanentes (version interne 1.3), le cahier des charges pédagogique v2 et le référentiel pédagogique v2. Les consulter avec la fiche de mission avant chaque conception ou modification ; toute nouvelle décision pédagogique durable est à reporter dans les règles permanentes. Les fiches et documents pédagogiques décrivent aussi des objectifs futurs : leur présence ne signifie pas que tout est déjà implémenté.

La fiche de mission 3 v1.2 est également conservée dans ce dossier. Son ajout ne modifie pas à lui seul les exercices existants.
La fiche de mission 4 et les règles permanentes sont conservées dans le même dossier. Avec les sons simples connus par défaut, O ne constitue plus une nouveauté en M04 : une fiche adaptée est nécessaire pour introduire un autre son.

## Ce qui est livré

- Mission 01 conservée telle quelle.
- Mission 02 : recherche de lettres par casse, son → graphème, tri/chasse des sons initiaux, construction et transformation MA/MI, première syllabe orale, code et lecture orale validée par le parent.
- Mission 03 : sept défis adaptatifs autour des sons, de MA/MI/LA/LI, du repérage de débuts écrits et des mots LAMA/AMI ; introduction et puzzle du zoo distincts, avec jumelles à gagner.
- Mission 04 : introduction et puzzle de l’île, sept défis adaptatifs, reprise après interruption et casque d’explorateur gagné après les sept défis. La réserve avancée facultative AL/IL/MAL n’est pas encore activée ; la nouvelle correspondance à enseigner reste à définir dans sa fiche.
- Adaptation M02 : I n’est présenté que lorsque A/M sont disponibles ; sinon la session révise le prérequis manquant et reporte I. Une réponse effectuée après la présentation de I est marquée comme entraînement (`nearModel`).
- Modes automatique, découverte non évaluée et validation parentale.
- Correction visible après la première réponse ; l'historique conserve ce premier résultat.
- États distincts de notion, déclarations parentales, historique détaillé, sessions et prochaine révision, avec règles de maîtrise paramétrables dans `src/store.js`. Une réponse faite juste après modèle (`nearModel`) reste un entraînement et ne crédite pas une maîtrise autonome.
- Tableau de bord parent séparé, historique et états de notion persistants.
- Récompenses graphiques non pédagogiques : une pièce de puzzle par défi entièrement réussi. Le gadget de mission est débloqué dès que chacun de ses défis a été réussi au moins une fois, y compris sur plusieurs tentatives de la mission.

## Architecture

| Fichier | Rôle |
|---|---|
| `src/data.js` | Banques de contenu M01/M02, objectifs et statuts. |
| `src/store.js` | Profil persistant, historique brut et calcul de maîtrise. |
| `src/main.js` | Orchestration adaptative, écrans et mini-jeux réutilisables. |
| `src/style.css` | Interface tactile, responsive et univers graphique. |
| `src/missions/` | Contenu et planification de la mission 3, variantes de cartes réutilisables et suivi associé. |

## Moteur pédagogique

Les quatre premiers points décrivent les mécanismes historiques des missions 1 et 2 ; le cadrage prioritaire de lecture s'applique à partir de la mission 3.

- La reconnaissance visuelle dispose de cinq paliers : une lettre parmi trois, plusieurs occurrences, casse mélangée, distracteurs visuellement proches, puis recherche dans des mots. Le palier monte seulement après des réussites observées ; il redescend naturellement à un palier simple lorsque les observations sont insuffisantes.
- Les sons des lettres restent validés par le parent et sont stockés séparément de la reconnaissance visuelle et du nom des lettres.
- Les chasses au son alternent A et M dès qu'ils sont connus. Elles deviennent multi-réponses après des observations suffisantes, avec plusieurs exemples dans une même question.
- Le comptage syllabique est présenté au début puis devient une révision espacée : après maîtrise, une session sur cinq au maximum le propose ; les autres sessions utilisent une révision plus utile de son initial.
- À partir de la mission 3, le cadrage de lecture de AGENTS.md prime sur les anciennes fiches, y compris pour les variantes et replis : chaque activité comporte un support écrit et une action de l’enfant ou une véritable lecture à voix haute. Une correspondance nouvelle peut être présentée brièvement ; une difficulté identifiée peut justifier une question son → lettre.
- Le premier défi du zoo propose une syllabe écrite à lire lorsque A/M/I sont disponibles. Sinon, il présente au besoin la lettre puis demande de choisir des images correspondant à la lettre écrite. Une association réussie rend la lettre utilisable pour la lecture sans inventer une réussite son → lettre ; une réponse après modèle ne prouve pas une maîtrise autonome.
- Le zoo privilégie les transformations et les mots lorsque les prérequis sont disponibles, suit les activités de la partie pour limiter les répétitions et simplifie les recherches d’images en cas de difficulté. Les cibles restent écrites : aucun repli ne remplace la lecture par une fusion ou une recherche exclusivement orale. Les déclarations parentales et les observations restent distinctes.
- En mission 3, le plan est composé de sept défis dont les variantes sont choisies parmi des banques préparées à l'avance : lecture d'une syllabe, lettre écrite et images, construction ou transformation, débuts de mots, choix de code écrit, construction de mot, puis lecture ou compréhension. Si les prérequis manquent, certains défis se replient sur des recherches d'images avec cible écrite ; ces replis peuvent se ressembler lorsque la banque est limitée.
- Pour choisir une variante du zoo, le moteur examine les déclarations parentales, les notions et les observations autonomes utilisables, les difficultés récentes, les activités déjà proposées dans la partie et le nombre de parties. Une réussite d'association entre lettre écrite et image peut rendre cette lettre disponible pour la lecture, sans prouver séparément sa reconnaissance à partir d'un son. Des erreurs récentes peuvent déclencher une révision ciblée ou réduire les choix ; elles ne rendent pas automatiquement toute une famille inconnue.
- Les familles de syllabes déclarées et les syllabes observées peuvent influencer l'adaptation du zoo. La bibliothèque des mots est actuellement un suivi : le moteur ne compose pas encore automatiquement de nouveaux exercices ou textes à partir de cette bibliothèque. Les proportions 50/30/20 restent une cible souple pour certains choix de syllabes, et non une garantie pour chaque mission ou partie.
- Dans le défi « Retrouver les animaux », toutes les variantes montrent des images sans mots jusqu'à la correction, même après changement d'images. Les variantes d'images légendées, cartes mixtes et mots seuls restent disponibles dans les défis qui ciblent la lecture des débuts de mots écrits ; leur consigne le précise.
- Dans l'espace parent, on peut cocher les lettres dont l'enfant connaît le son et les familles de syllabes simples qu'il sait lire et former. Les choix sont conservés dans le profil et peuvent être retirés. Les sons déclarés et les états observés dans les missions sont affichés séparément.
- Les syllabes réussies apparaissent aussi automatiquement, séparément des familles cochées. Le suivi précise l'activité (lecture, construction, transformation, choix de code, fusion orale ou séquence) et signale les réussites après aide ou modèle. Il est reconstruit à partir des traces suffisamment explicites de l'historique et ne transforme pas une réussite en maîtrise de toute une famille.
- La bibliothèque parentale des mots est reconstruite depuis les activités réussies sur un mot entier : lecture orale validée, choix du mot, construction ou association mot-image. Un préfixe, une image nommée ou une correction ne suffisent pas. Une réussite après nouvel essai compte lorsque l'absence de solution révélée est explicitement enregistrée ; les anciennes traces ambiguës restent exclues. Les constructions M03 clairement identifiables sont reprises. Aucun statut ni niveau de maîtrise par mot n'est créé.
- `syllableCatalog` contient les combinaisons cumulatives possibles. Une combinaison n'est proposée que si tous ses graphèmes ont déjà été déclarés/enseignés. La Mission 01 n'utilise donc que **MA** : I, L et O sont prévus pour les prochaines fiches, jamais injectés dans la première mission.

La répartition 50 % acquis / 30 % en acquisition / 20 % nouveaux est une cible du planificateur multi-missions. Elle ne peut pas être appliquée strictement à la Mission 01, qui ne contient volontairement que A et M ; le moteur privilégie alors la notion la moins sûre et alterne les deux dès que possible.

Les ressources source sont conservées dans `public/`. Les pictogrammes utilisés pour les objets de la banque B1 sont des remplaçants clairement temporaires : les illustrations isolées prévues par la fiche ne figuraient pas parmi les ressources transmises.

## Ajouter une mission

Chaque mission peut utiliser l’écran narratif partagé : ajouter son titre, ses paragraphes, son invitation et le chemin de son illustration dans `MISSION_INTROS` de `src/main.js`. L’illustration d’introduction est distincte de celle du puzzle. Les missions existantes utilisent `public/mission-01-introduction.png`, `public/mission-02-introduction.png` et `public/mission-03-introduction.png` ; en leur absence, Milo est affiché temporairement.

1. Ajouter les graphèmes introduits, les items validés, leurs prérequis et leurs objectifs stables dans `src/data.js` (ou, pour la suite, dans un nouveau module `src/missions/mission-XX.js`). Ajouter uniquement les nouvelles syllabes permises au `syllableCatalog`.
2. Décrire le défi par son `mechanic_id`, son mode de validation et ses objectifs principaux/secondaires. Ne créditer que l'objectif réellement mesuré.
3. Ajouter le composant de mécanique réutilisable dans `src/main.js`, puis l'orchestration dans le plan de session. Une découverte appelle `setDiscovery`; un item évalué appelle `record` via `logItem`.
4. Ajouter les illustrations isolées dans `public/` et référencer leur `asset_id`, plutôt que d'inventer des mots ou des réponses.
5. Vérifier les prérequis, la correction post-réponse, la persistance et la variante sans prérequis.

Chaque écran d'exercice doit proposer A/a, y compris lorsque les mots n'apparaissent qu'en correction. Le bouton change uniquement les lettres, syllabes et mots de l'activité et de sa correction ; il ne change ni les consignes ni les données de réponse, et ne doit pas effacer une sélection. Une activité qui compare volontairement les majuscules et les minuscules doit masquer ce bouton et neutraliser tout choix précédent ; les variantes futures du zoo peuvent déclarer `caseSensitive: true`.

Pour alimenter la bibliothèque, enregistrer avec `record` une preuve explicite `readingEvidence: { kind, word }` pour une activité portant sur le mot entier : `kind` vaut `oral`, `word_choice`, `image_to_word`, `word_to_image` ou `word_build`. Enregistrer `solutionRevealedBeforeResponse` ; pour un nouvel essai, il doit être explicitement `false` pour distinguer une activité réalisée de la copie d'une solution déjà montrée. Fournir la cible, la réponse et la solution attendue ; le filtre de `src/reading-library.mjs` vérifie la cohérence des preuves et exclut les réponses erronées ou non interprétables. L'historique continue de distinguer les modalités sans attribuer de statut par mot.

## Contrat obligatoire — puzzle et tablette

Ces règles s'appliquent à **toutes les missions existantes et futures**. Elles ne sont pas des pistes de design : une mission ne doit pas être considérée comme terminée si elles ne sont pas respectées.

### Puzzle : une pièce par défi

- Le nombre de pièces est calculé à partir du plan réel de la mission : `nombreDePieces = nombreDeDefis`.
- Ainsi, 7 défis donnent 7 pièces, 10 défis donnent 10 pièces, et ainsi de suite. Il ne doit jamais exister de nombre de pièces fixé arbitrairement dans une nouvelle mission.
- Le générateur de découpe reçoit ce nombre et fabrique autant de contours polygonaux et de fragments ; les missions ne réutilisent pas une liste de formes fixée à 7.
- Chaque défi possède un identifiant de récompense stable et unique. Une réussite complète donne sa pièce ; un échec ne donne pas de pièce ; une pièce déjà obtenue n'est pas dupliquée.
- Le plateau doit être découpé en exactement le même nombre de zones que de pièces. Les zones, les fragments disponibles et les pièces placées doivent toujours totaliser ce nombre.
- Les fragments proviennent tous de la même illustration source, sans déformation, et chaque contour doit pouvoir recevoir une seule pièce correspondante.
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
- La disponibilité M02 de A/M/I exige désormais à la fois une déclaration parentale et une réponse observée sans modèle récent (ou un état acquis/consolidé). Cette disponibilité sert à choisir les exercices ; elle ne vaut pas maîtrise durable.
- Le calcul de consolidation à J+7, l'équilibrage fin 50/30/20 et le planificateur multi-missions restent des paramètres de travail : les seuils dans `src/store.js` sont modifiables sans perdre l'historique et ne doivent pas être présentés comme validés scientifiquement.
