# Captain Milo — Mission 03 : Les animaux se sont échappés

Version 1.2 — 19 décembre 2026 — Fiche de production complète pour Codex. Remplace intégralement les formulations pédagogiques des v1.0 et v1.1 de M03. Conserver strictement M01 et M02 telles qu’elles sont implémentées. Si M03 existe déjà, comparer à l’existant et ne corriger que les divergences visées ; ne pas effacer l’historique, changer les récompenses, le scénario ou le visuel.
À lire avec les règles permanentes v1.1 (nom stable du fichier v1), le référentiel pédagogique V2, le cahier des charges V2, les missions 01 et 02 (M02 v1.1) et les corrections déjà intégrées dans l’application. Les anciennes fiches sont historiques, non sources de replis interdits. Cette fiche ne remplace ni le moteur de suivi ni les règles ludiques existantes.

**Changements ciblés depuis v1.1 :** supprimer de M03 et de ses replis les items sur images seules sans destination/cible écrite (D02 B, D04 A) ainsi que la fusion/segmentation sur écran neutre (D03 D). Les items historiques correspondants restent dans les données si déjà joués ; ne plus les sélectionner. Renforcer le traitement de l’écrit, clarifier la casse et les critères de la bibliothèque de mots. Les banques restantes et identifiants sont conservés ; trois séries écrites de repli explicites (TRI4, INIT-E5, MOT4-repli) sont ajoutées sans nouvelle notion. L’histoire, les sept défis, les prérequis, les règles de validation et les seuils sont préservés.

## 1. Scénario et progression

ID : `mission.03.zoo`.

### Page d’introduction narrative (avant le premier défi)

Réutiliser le composant d’introduction des missions 01/02 s’il existe. La mission 03 dispose de son titre, son texte, son illustration propre et d’un bouton « C’est parti ! ». Le parent lit l’histoire ; aucun audio ni test de lecture sur ce texte. Cette page ne constitue ni une évaluation ni une phase de découverte du son L. Elle n’ajoute pas de défi ou de score. La présentation de L se fait ensuite oralement dans D01.

**Histoire à afficher (4 phrases courtes, puis appel à l’action) :**

Le Docteur Panne rêve d’avoir plein d’animaux pour admirer ses inventions.

Il a donc bricolé une télécommande pour ouvrir les portes du zoo.

Mais il a appuyé sur le mauvais bouton : toutes les portes se sont ouvertes en même temps !

Les animaux se promènent partout et le Docteur Panne ne sait plus comment les faire rentrer.

**Aide Captain Milo à retrouver les animaux et à les ramener dans leurs enclos !**

**Illustration d’introduction :** Captain Milo arrive au zoo et découvre le Docteur Panne appuyant sur sa télécommande bricolée ; plusieurs portes s’ouvrent, un lama s’échappe et un lapin bondit sur une allée. C’est la bêtise initiale, pas le sauvetage. Illustration distincte du puzzle final déjà créé (« Captain Milo et le zoo en fête »). Demander au créateur le nouvel asset si absent, ne pas réutiliser le puzzle comme substitut. Fidélité des personnages et du style graphique existants. Format paysage 4:3 cohérent avec les introductions précédentes, sans texte incrusté.

Garder le puzzle de M03 prévu séparément. Ne pas modifier les pages d’introduction ni aucun exercice de M01/M02.

**Nouvelle correspondance : L/l = /l/** (`gp.l.l`).
Révisions : A/a = /a/, I/i = /i/ et M/m = /m/.
Combinaisons : MA, MI, LA, LI (et minuscules).
Premiers mots : LAMA et AMI, entièrement déchiffrables. AMI a pu être abordé à la fin de M02.

Objectif central : faire comprendre que l'enfant peut fabriquer de nouvelles syllabes en changeant **aussi bien la consonne que la voyelle**, puis les enchaîner pour lire un mot. Il ne suffit plus de reconnaître MA et MI par cœur.

| | A | I |
|---|---|---|
| M | MA | MI |
| L | LA | LI |

Cette matrice est un outil de conception pour le parent et Codex, pas un modèle à laisser visible pendant une évaluation.

Évolution depuis M02 :
- Supprimer du parcours standard de M03 et des missions suivantes le défi de **reconnaissance visuelle des lettres** (« Touche les M et les m », recherche de toutes les occurrences majuscules/minuscules, `letter_hunt`). Le parent confirme que cette compétence est acquise. Ne pas supprimer l'historique ou les anciens niveaux. Ne pas réintroduire ce défi sous un autre nom ni comme étape obligatoire.
- Conserver « Quelle lettre fait ce son ? » (`sound_to_graph`) pour introduire ou réviser un son fragile ; le son produit sur graphème affiché, le tri vers des lettres écrites, le choix de syllabes écrites, la construction, la transformation et la lecture. Aucun défi standard exclusivement oral ni écran neutre de fusion.
- Le comptage simple des syllabes, les chasses visuelles ou exclusivement orales des missions précédentes ne sont pas des replis valides pour M03.
- Les exemples en majuscules/minuscules sont des présentations proposées, non des contraintes. Le bouton A/a choisi par l’utilisateur prime : il change seulement la casse des lettres, graphèmes, syllabes et mots de l’exercice, pas les consignes, le récit, les menus, les réponses, ni les scores. L’alternance entre items ou dans un item lorsqu’elle est explicitement utile reste possible en l’absence de choix manuel. Ne pas utiliser la casse comme indice ou créer de doublons de réponses ; conserver les accents.
- Mobiliser l’écrit dans chaque défi : tri d’images vers des graphèmes écrits, sélection d’images étiquetées en support guidé, cartes indépendantes mélangeant images seules et mots seuls, puis mots seuls prioritaires dès disponibilité. D02 et surtout D04 disposent de ces variantes ; aucun item complet uniquement sur images sans code écrit à traiter. Après une syllabe travaillée/révisée, proposer si possible une série écrite sur son début avec d’autres mots.
- Autoriser les mots partiellement déchiffrables uniquement pour un exercice ciblé sur leur début connu. Ne pas exiger de lire le reste. Distinguer ce repérage écrit du décodage complet et de la reconnaissance phonologique orale.
- Ajouter des mots entièrement décodables (LAMA, AMI) et une compréhension mot écrit → image, sans faire deviner le mot.
- Au moins cinq choix ou cartes à manipuler par item, lorsque le répertoire le permet. Priorité aux distracteurs proches et aux choix de longueur égale. En cas de difficulté temporaire, revenir à 2–4 choix.
- Ne pas modifier le visuel existant, les animations, la course-poursuite, les récompenses, le puzzle ni le contenu ou la difficulté des missions 01/02. Créer les variantes et la page narrative pour M03 uniquement, sous forme réutilisable pour les futures missions. Demander au créateur les arbitrages ludiques et les illustrations nécessaires.

## 2. Conditions adaptatives

Lire l'historique réel. La réussite narrative d'une mission ne signifie pas que ses notions sont acquises. La disponibilité fonctionnelle (« ready ») suit M02 : enseignée ou déclarée connue ET confirmée au moins une fois sans modèle récent dans la modalité travaillée, ou acquise/consolidée ; une erreur isolée ne suffit pas à la retirer, mais des erreurs répétées appellent une révision. Vérifier séparément graphème→son et son→graphème. Un essai guidé est autorisé lorsque le passage n'a pas été vérifié ; ne pas le créditer comme autonomie.

| Situation | Conduite |
|---|---|
| A, M, I disponibles ; L non présenté | Présenter L oralement avec le parent, le vérifier, puis combiner progressivement LA/LI avec MA/MI. |
| A, M, I et L déjà disponibles | Aucun nouveau graphème obligatoire ; priorité aux quatre CV et au mot LAMA, sans introduire O. |
| A, M ou I manquant | Reprendre la correspondance manquante (ordre A, M, I) avec un essai D01, ou les seules variantes écrites compatibles de M01/M02 (construction MA/MI, code entendu→écrit, lecture d’une syllabe, tri vers graphèmes écrits). Au plus une correspondance nouvelle pendant la session. Reporter L. |
| L présenté mais encore fragile | Réviser le son L et des sons anciens, utiliser D01/D02 adaptés ; reporter les assemblages si nécessaire. |
| MA/MI difficiles | Revenir aux combinaisons maîtrisables, proposer une construction guidée ou lecture sur syllabe affichée et un nouvel essai. Ne pas faire lire LAMA tant que LA et MA ne sont pas fonctionnelles. |
| Les quatre CV sont faciles | Renforcer les contrastes consonne/voyelle, séquences doubles et mots. Envisager l'extension VC (AL, IL) dans une autre session ou en fin de parcours si cela ne surcharge pas l'enfant. |

Une seule nouvelle correspondance graphème-phonème par session ; une session peut n'en introduire aucune. Les combinaisons de graphèmes enseignés peuvent être nouvelles. Aucune page de découverte dédiée : le parent présente L en direct, l'application mémorise la présentation comme activité pédagogique non évaluée.

Répartition cible sur les réponses planifiées : environ 50 % sur des notions acquises/consolidées, 30 % en acquisition, 20 % nouvelles (selon l'état réel au moment de la planification). Ne pas classer artificiellement comme acquis ce qui est seulement déclaré ou vu une fois. La nouveauté L, les premières combinaisons LA/LI et la lecture de mots peuvent nécessiter plusieurs sessions. Les proportions sont souples et la priorité reste aux prérequis. Réviser régulièrement les notions anciennes, notamment aux échéances définies dans le référentiel.

**Planification des supports (distincte du 50/30/20) :** proposer en priorité des séries écrites seules (D02 C, D04 E) lorsque les prérequis sont disponibles. Les variantes mixtes et images étiquetées peuvent aider temporairement. Les images du tri D02 A sont permises parce que l'enfant interprète les lettres écrites des destinations ; les cartes imagées D04 B accompagnent le choix du code écrit. Sur une carte image étiquetée, la lecture n'est pas nécessairement prouvée. Après difficultés sur l'écrit, revenir à une construction guidée, à une série annotée, ou réduire temporairement les choix sans rendre la réponse triviale.

**Replis autorisés (sans introduire de notion indisponible).** D01 : vérifier ou présenter le son prioritaire manquant sur graphème affiché, puis 1–2 essais écrits ; D02 : tri A/M/I vers destinations écrites disponibles, ou INIT-E5 si A/M/I sont disponibles (sans L) ; D03 : les variantes de construction/transformation MA/MI de M02 si A/M/I disponibles, sinon construction MA guidée si A/M disponibles ; D04 : ECR17/18 si A/M/I sont prêts, sinon reporter et choisir un item D03/D05 valide ; D05 : choix écrit MA/MI si accessibles (liste réduite temporaire), ou construction MA accessible ; D06 : MOT4-repli si A/M/I et MI fonctionnels ; sinon reporter ; D07 : lecture écrite MA/MI ou un mot admissible. Si aucun item écrit de repli n'est disponible, le parent peut expliquer le son en direct, sans écran évalué ; différer l'objectif et demander un contenu écrit validé. Aucun repli exclusivement oral ou visuel isolé.

## 3. Orchestration des défis

| ID | Défi | Mécanique | Objectifs principaux | Validation |
|---|---|---|---|---|
| M03.D01 | Réactiver les portes du zoo | Son ↔ graphème ; choix et oral | GP_ENC, GP_DEC | Auto pour clic, parent pour oral |
| M03.D02 | Retrouver les animaux | Tri d’images vers lettres écrites ; chasse aux débuts sur images étiquetées, cartes mixtes, mots seuls | PH_INIT, initial_map ; repérage écrit initial | Auto |
| M03.D03 | Réparer les serrures | Construire, transformer et lire les syllabes écrites | SYL_ENC, SYL_MAN, SYL_READ | Auto / parent si lecture orale |
| M03.D04 | Suivre les traces | Associer une première syllabe entendue à un code écrit ; repérer les débuts réguliers sur cartes mixtes ou mots seuls | OR_SYL_INIT (avec choix écrit), WORD_PREFIX | Auto |
| M03.D05 | Ouvrir les enclos | Codes simples et doubles, ordre des syllabes | SYL_ENC, SYL_SEQ.two_CV | Auto |
| M03.D06 | Reconstruire les pancartes | Assembler les syllabes ou lettres d'un mot réel | WORD_BUILD | Auto |
| M03.D07 | Ramener les animaux chez eux | Lire un mot, choisir son image, lire des codes | WORD_COMP, WORD_READ, SYL_READ | Auto / parent si oral |

Un défi est un modèle d’activité, pas nécessairement un écran. Sélectionner des items dans les banques ci-dessous, pas toutes les lignes. Conserver la possibilité de reprendre un défi non terminé dans une session ultérieure. Repères M03 par passage de défi : D01 1–2 essais ciblés seulement, D02 1 tri de six à huit dépôts ou 2–3 chasses écrites si le temps le permet, D03 2–3 manipulations contrastant voyelle/consonne, D04 1–3 séries écrites, D05 2–3 codes, D06 et D07 1–2 items chacun si les prérequis sont réunis. Répéter avec des exemples différents lors d’une autre session plutôt que d’imposer l’intégralité en dix minutes ; les chiffres de la session ci-dessous restent indicatifs.

Session indicative (10 minutes) : 1–2 essais D01 ; 1 chasse de mots écrits (ou mixte) de 5–6 cartes OU un tri d’images vers graphèmes écrits D02 ; 2–3 manipulations D03 dont une révision MA/MI ; 1–2 items D04 écrits, en priorité mots seuls après D03 lorsque prêt ; 1–2 codes D05 ; selon disponibilité, un mot D06 et/ou D07. Alterner les cibles au sein des activités. Si le tri prend six dépôts, il représente six réponses, pas une. Ne pas imposer de chronomètre ni de réponse rapide. Mettre un item de lecture indépendante avant un modèle du même mot ou de la même syllabe, lorsque possible. Par exemple D03 MA→MI, puis D04 repérage des mots en MI ; ensuite changer la consonne (LI) et tester une nouvelle série. Intercaler une lecture à voix haute ou une compréhension LAMA avant un modèle du mot entier, si les prérequis sont suffisants. Si un mot a déjà été montré, ne pas le qualifier d’inédit. La mission peut s'étaler sur plusieurs sessions : ne pas enchaîner toutes les extensions dès le premier passage.

## 4. Fiches des défis

### D01 — Réactiver les portes du zoo

Conserver la mécanique de M02 « Quelle lettre fait ce son ? » : `sound_to_graph`. Deux sens distincts, comme précédemment.

Présentation orale de L si nécessaire : le parent dit « L fait le son llll, comme dans lune, lapin, lama. Écoute : llll. » Il peut faire répéter. Produire /l/ sans dire « elle » ni ajouter « euh ». Cette présentation n'est pas une évaluation. Ne pas créer de page de découverte dédiée.

| Item | Consigne parentale | Écran (mélanger les choix) | Réponse | Objectif |
|---|---|---|---|---|
| M03-PORTE1 | « Quelle lettre fait llll ? » | A, M, L, I, N | L | GP_ENC / gp.l.l |
| M03-PORTE2 | « Quelle lettre fait mmmm ? » | a, m, l, i, n | m | GP_ENC / gp.m.m |
| M03-PORTE3 | « Quelle lettre fait iii ? » | M, L, I, A, O | I | GP_ENC / gp.i.i |
| M03-PORTE4 | « Quelle lettre fait aaa ? » | l, i, m, a, o | a | GP_ENC / gp.a.a |
| M03-PORTE5 | « Quel son fait cette lettre ? » | L seul | /l/ | GP_DEC / gp.l.l |
| M03-PORTE6 | Même consigne | m seul | /m/ | GP_DEC / gp.m.m |
| M03-PORTE7 | Même consigne | i seul | /i/ | GP_DEC / gp.i.i |
| M03-PORTE8 | Même consigne | a seul | /a/ | GP_DEC / gp.a.a |

Pour PORTE1–4, le parent prononce le phonème, l'enfant clique, validation automatique ; N/O peuvent être des formes familières parasites sans exiger d'en connaître le son. Remplacer ces intrus par des graphèmes déjà enseignés dès que disponibles dans le profil. Ne pas confondre I et l minuscule si la police les rend identiques. Pour PORTE5–8, le parent valide la réponse orale ouverte. Ne pas utiliser un modèle ou prononcer le son avant la réponse de GP_DEC.

Correction : lettre correcte mise en évidence, selon la convention de feedback déjà utilisée. Exemple facultatif illustré (« lune » pour L), mot entier révélé après réponse. Annoter la proximité d'une présentation récente. Sélectionner surtout L et une révision utile ; éviter de répéter longuement les sons déjà faciles. Aucun exercice « retrouve toutes les lettres L/l », ni association de casse sans lien sonore.

### D02 — Retrouver les animaux

Réutiliser `image_sort` / `sound_hunt`. Dans A le parent nomme chaque image, sans article ajouté, sans accentuer le début ; l’enfant interprète les destinations écrites. Ne pas montrer les noms des images avant réponse. Le tri est une association son→graphème, pas une preuve de lecture du mot entier. C propose des supports écrits. La variante historique B sans lettre affichée est retirée.

**A. Tri de six cartes.** Glisser ou sélectionner puis choisir la destination. Consigne : « Range chaque image dans la case de la lettre qui correspond à son premier son. » Toutes les destinations doivent être disponibles.

| Item | Destinations | Cartes | Affectations dans le même ordre |
|---|---|---|---|
| M03-TRI1 | L, M, A | lapin, maison, avion, lama, mouton, arbre | L, M, A, L, M, A |
| M03-TRI2 | l, m, i | lune, micro, igloo, lion, moto, iguane | l, m, i, l, m, i |
| M03-TRI3 | L, M, A, I | lama, marteau, arbre, iguane, lit, maison, avion, igloo | L, M, A, I, L, M, A, I |
| M03-TRI4 (repli sans L) | M, A, I | maison, avion, igloo, moto, arbre, image | M, A, I, M, A, I |

Variante deux bacs L/M : lune, lama, lapin, moto, maison, mouton. Si L fragile, préférer un tri A/M/I vers les graphèmes disponibles, ou une chasse écrite initiale compatible. Chaque dépôt = une réponse, et peut mesurer `initial_map.<gp-id>` ; ne pas créditer GP_DEC pur.

**B. Variante historique désactivée.** CHA1–6 (chasse uniquement orale sur images seules, sans lettre affichée) ne sont plus sélectionnables, y compris en repli. Utiliser A ou C. Conserver leurs résultats éventuels, ne pas recycler leurs identifiants.

Correction des tris d’images A : après réponse, afficher le mot entier (par exemple **lama**, **maison**, **igloo**) sous l’image, en vert si correct, en rouge si incorrect, mettre en évidence l’initiale pertinente. Ne pas révéler la réponse d’une carte non traitée. L’enfant n’a pas à déchiffrer les graphèmes inconnus de la fin du mot ; ce n’est pas un ajout à la bibliothèque.

**C. Variante de progression vers l'écrit.** Utiliser une multisélection avec les trois supports comportant de l’écrit. Cible prononcée par le parent, non affichée sous forme de lettre ; l'enfant sélectionne toutes les cartes dont le mot commence par le son demandé. Le parent ne lit pas les cartes texte seules. Les images seules peuvent être nommées normalement, sans accentuer le premier son ; les images étiquetées peuvent être nommées dans la variante guidée, mais ne mesurent alors pas une lecture indépendante.

| Item | Support | Cible | Cartes (mélanger) | Réponses |
|---|---|---|---|---|
| M03-INIT-E1 | Images étiquetées | /l/ | lapin, micro, lune, igloo, moto, lit | lapin, lune, lit |
| M03-INIT-E2 | Mixte | /m/ | image maison, texte MICRO, image lune, texte LAPIN, image iguane, texte MOTO | maison, MICRO, MOTO |
| M03-INIT-E3 | Mots seuls | /l/ | LAPIN, MICRO, LIT, MAMAN, IGLOO, LUNE | LAPIN, LIT, LUNE |
| M03-INIT-E4 | Mots seuls | /m/ | micro, lit, maman, iguane, moto, lapin | micro, maman, moto |
| M03-INIT-E5 (repli sans L) | Mots seuls | /m/ | MICRO, AVION, MOTO, IGLOO, MAMAN, ARBRE | MICRO, MOTO, MAMAN |

Ces items testent la localisation du premier son et, sur les cartes texte sans lecture parentale, son repérage dans l'écrit. Leur réussite n'est pas une preuve de lecture complète des mots. Les initiales à interpréter sont toutes enseignées/disponibles dans ces exemples. Si L est indisponible, utiliser TRI4 ou INIT-E5 de cette mission, si leurs prérequis sont disponibles ; ne pas forcer une sélection écrite sur une correspondance nouvelle non présentée. Le texte n'est ni découpé ni coloré avant réponse. Enregistrer le support de chaque carte et les erreurs/omissions. Le support écrit seul est prioritaire lorsque accessible, puis mixte si nécessaire, sans répéter toutes les variantes. INIT-E2 comporte une vraie sélection sur texte et un intrus écrit, donc l’enfant doit aussi traiter les mots écrits.

### D03 — Réparer les serrures

`syllable_builder`, `syllable_transform`, avec lecture orale de cible écrite. C'est l'exercice central : mélanger MA, MI, LA, LI dans une même session, dès que les quatre correspondances sont disponibles.

**A. Essai de transfert indépendant.** Avant d'avoir affiché ou prononcé le couple écrit/oral LA ou LI, si L et les voyelles sont disponibles et la fusion MA/MI comprise, choisir un code inédit, le montrer seul, demander « Lis ce code ». Attendu /la/ ou /li/. Parent valide. Si une combinaison était déjà rencontrée (p. ex. variante avancée de M02, modèle, correction), la présenter comme révision et non transfert inédit. Un échec entraîne un accompagnement, pas une nouvelle règle de sanction. SYL_READ.CV. Si les prérequis ne sont pas réunis, le parent montre en direct comment prolonger /llll/ puis enchaîner /a/ ou /i/.

**B. Construction à partir de la syllabe entière entendue.** Deux emplacements vides et cinq à six lettres. Consigne : « Fabrique le code [ma/mi/la/li] ». Le parent prononce la syllabe entière sans épeler. L'enfant place les cartes dans l'ordre et valide.

| Item | Cible orale | Cartes (ordre mélangé) | Attendu |
|---|---|---|---|
| M03-CONS1 | /ma/ | I, L, M, A, N | M A |
| M03-CONS2 | /li/ | M, A, L, I, O | L I |
| M03-CONS3 | /mi/ | L, A, I, M, N | M I |
| M03-CONS4 | /la/ | M, I, A, L, N | L A |
| M03-CONS5 | /la/ | i, a, l, m, o | l a |
| M03-CONS6 | /mi/ | i, l, a, m, n | m i |
| M03-CONS7 | /li/ | m, a, l, i, n | l i |
| M03-CONS8 | /ma/ | l, i, m, a, o | m a |

L et M sont de vrais distracteurs concurrents ; A et I le sont aussi. N/O non enseignés éventuels sont seulement des cartes parasites graphiques, jamais des syllabes à lire. Lorsque L n’est pas disponible, reprendre seulement les variantes écrites M02 de construction MA/MI si leurs prérequis sont réunis. Pour un essai accompagné, réduire à deux cartes utiles et réaugmenter progressivement. SYL_ENC.CV et `syl.<ma|mi|la|li>.encode`. Validation automatique de l'ordre final. Si l'enfant fabrique AL au lieu de LA, montrer LA et expliquer l'ordre avec le parent ; ne pas exiger encore les structures inverses.

**C. Transformation de la syllabe.** Montrer une syllabe en deux cartes déjà placées. Le parent dit « Transforme ce code en [cible] ». L'enfant décide quelle carte enlever/remplacer. Cinq cartes ou plus, aucune instruction sur la position à changer. Deux des réponses concurrentes changent un son différent.

| Item | Départ | Cible orale | Choix de remplacement (mélanger) | Attendu |
|---|---|---|---|---|
| M03-TRF1 | MA | /mi/ | A, I, L, M, N | MI ; changer A en I |
| M03-TRF2 | MI | /li/ | A, I, L, M, O | LI ; changer M en L |
| M03-TRF3 | LI | /la/ | A, I, L, M, N | LA ; changer I en A |
| M03-TRF4 | LA | /ma/ | A, I, L, M, O | MA ; changer L en M |
| M03-TRF5 | ma | /la/ | a, i, l, m, n | la |
| M03-TRF6 | li | /mi/ | a, i, l, m, o | mi |
| M03-TRF7 | la | /li/ | a, i, l, m, n | li |
| M03-TRF8 | mi | /ma/ | a, i, l, m, o | ma |

Alterner les transformations de voyelle et consonne. La variation de consonne est une nouveauté centrale : M et L ne sont pas interchangeables. Enregistrer SYL_MAN.replace_vowel pour TRF1/3/7/8 et SYL_MAN.replace_consonant pour TRF2/4/5/6. Correction : afficher le résultat attendu ; attirer l'attention sur le graphème et le son changés. Une chaîne MA→MI→LI→LA peut être proposée comme petit circuit, mais ne pas la répéter dans le même ordre à chaque session.

**D. Variante historique désactivée — pas de fusion/segmentation sur écran neutre.** Ne plus sélectionner les items précédemment réservés à une production orale sans cible écrite. Une brève démonstration parentale de fusion ou segmentation est possible en direct, sans écran évalué ; l’application peut ensuite proposer CONS/TRF, l’essai sur syllabe affichée A, ou les lectures écrites D07. Ne pas créditer FUS/PH_SEG par simple copie ou assemblage ; conserver les éventuelles preuves historiques.

### D04 — Suivre les traces

Réutiliser la recherche de première syllabe de M02, enrichie avec quatre syllabes. L'objectif est de distinguer MA de MI et LA de LI, puis de distinguer M de L malgré une même voyelle. C’est un défi de transfert vers l’écrit : A est désactivée ; B nécessite le choix d’un code écrit ; C/D/E introduisent le repérage du début de mots écrits.

**Disambiguïsation indispensable :**
- B cherche la première syllabe orale entière et impose le choix d’une syllabe écrite. Ainsi le premier morceau de marteau est /maʁ/, pas /ma/ ; marteau n’est pas une réponse MA en B.
- C/D/E cherchent les deux premiers phonèmes (par exemple /m/ suivi de /a/), qu'ils forment ou non une syllabe orale entière. Marteau est donc correct pour /m/+/a/ dans ces variantes.
- Maison, main, lait, laine, lampe, lion, miel et autres débuts présentant des graphèmes complexes ou une discordance entre les deux premières lettres et les deux premiers sons doivent être exclus des banques de repérage écrit CV à ce stade. Maison, lampe et lion ne sont pas proposés comme exemples positifs de MA/LA/LI dans B. Un mot qui commence par les caractères MA n'est pas automatiquement une cible sonore MA.
- La cible du parent est entendue et non affichée dans C/D/E. Ne pas afficher un modèle « MA » au-dessus des choix : cela permettrait une simple comparaison visuelle. Le parent peut répéter « mmm… aaa » puis /ma/, mais ne nomme pas les mots écrits sans image. Tous les préfixes écrits à interpréter dans les séries C/D/E sont réguliers, déjà travaillés, choisis et vérifiés ; la fin du mot peut contenir des graphèmes inconnus et n'est pas évaluée.

**A. Variante historique désactivée.** TRACE1–7 (choix sur images seules sans traitement du code écrit) ne sont plus sélectionnables dans M03, même en repli. Utiliser B, C, D ou E selon les prérequis. Conserver les résultats historiques éventuels, sans recycler les identifiants.

**B. Retrouver le code du premier morceau.** Une seule image est nommée par le parent. Cinq à six codes proposés : LA, LI, MA, MI, A (option I en sixième). A/I sont des voyelles syllabiques seules ; ne pas appeler ces options « six syllabes CV ». Prérequis : les quatre CV suffisamment accessibles à l'enfant dans le sens son→écrit.

| Item | Mot prononcé | Réponse |
|---|---|---|
| M03-TRACE8 | lama | LA |
| M03-TRACE9 | limace | LI |
| M03-TRACE10 | micro | MI |
| M03-TRACE11 | maman | MA |
| M03-TRACE12 | lapin | LA |
| M03-TRACE13 | lit | LI |
| M03-TRACE14 | magie | MA |
| M03-TRACE15 | mitaine | MI |

Une fois par session au moins, favoriser des cibles de consonnes et de voyelles différentes, sans imposer les huit items B. A mesure des progrès, privilégier les pièges LA/LI et MA/MI plutôt que les voyelles seules. L'objectif principal est OR_SYL_INIT.match / contrast (phonologie avec, pour B, association à l'écrit). Ne pas créditer une lecture orale indépendante. Correction : mot entier en vert/rouge sous l'image et première syllabe pertinente mise en évidence après réponse ; faire entendre la syllabe oralement. Pour les intrus complexes, ne pas appliquer naïvement une mise en évidence des deux premiers caractères (lampe, lion, maison).

**C. Niveau 2 — Images avec leur mot écrit.**

Afficher cinq à huit cartes, chacune constituée d'une image avec son nom en dessous, en casse homogène dans l'item. Le parent dit : « Écoute mmm… aaa. Sélectionne tout ce qui commence par ces deux sons. » L'enfant sélectionne toutes les bonnes cartes, puis valide. Le parent peut nommer les images en cas de difficulté ; cette aide n'est pas une preuve de lecture. Ne pas lire les étiquettes à l'enfant pendant une évaluation visant l'écrit.

| Item | Cible orale | Images + mots visibles | Réponses |
|---|---|---|---|
| M03-ECR1 | /ma/ | marteau, micro, malade, lapin, limace, maman | marteau, malade, maman |
| M03-ECR2 | /mi/ | micro, magie, limace, minute, lapin, maman | micro, minute |
| M03-ECR3 | /la/ | lapin, limace, maman, lavabo, micro, lit | lapin, lavabo |
| M03-ECR4 | /li/ | lapin, lit, micro, magie, licorne, limace | lit, licorne, limace |

Les variantes où les mots sont visibles dès le départ constituent un entraînement de liaison image–écrit. Elles ne suffisent pas à prouver que l'enfant s'est servi de l'écriture ; privilégier ensuite D/E.

**D. Niveau 3 — Images seules et mots seuls mélangés.**

Des cartes indépendantes partagent la même grille, certaines contiennent uniquement une illustration, d'autres uniquement du texte. L'enfant sélectionne parmi les deux types. Le parent peut nommer uniquement les images seules ; il ne prononce aucun mot figurant sur une carte texte, ne les lit pas dans l'aide adulte à voix haute, et ne montre pas la réponse. Il dit « Trouve les images et les mots qui commencent par [consonne prolongée puis voyelle, puis syllabe] ». Les images n'ont pas d'étiquette avant la correction. Les mots sans image n'ont pas d'icône évocatrice. Les bonnes réponses sont réparties entre les deux types, et les images et mots peuvent tous être intrus. Ne pas afficher le même mot comme image et texte sur le même écran.

| Item | Cible orale | Cartes indépendantes (ordre mélangé) | Sélections attendues |
|---|---|---|---|
| M03-ECR5 | /ma/ | IMAGE marteau, TEXTE MAMAN, IMAGE micro, TEXTE MALADE, IMAGE limace, TEXTE MINUTE | image marteau + MAMAN + MALADE |
| M03-ECR6 | /mi/ | IMAGE micro, TEXTE MAGIE, IMAGE lapin, TEXTE MITAINE, IMAGE lit, TEXTE MINUTE | image micro + MITAINE + MINUTE |
| M03-ECR7 | /la/ | IMAGE lapin, TEXTE LAVABO, IMAGE limace, TEXTE MAMAN, IMAGE micro, TEXTE LICORNE | image lapin + LAVABO |
| M03-ECR8 | /li/ | IMAGE licorne, TEXTE LIMACE, IMAGE maman, TEXTE LAPIN, IMAGE micro, TEXTE LIT | image licorne + LIMACE + LIT |

**E. Niveau 4 — Mots seuls, sans illustration.**

Dès qu'une syllabe cible est connue ou révisée dans D03/D05 et disponible en lecture, proposer cette variante en priorité, à la suite d'une manipulation ou d'une autre activité de révision. Parent : « Écoute mmm… aaa. Trouve tous les mots dont le début fait ce son. Tu n’as pas besoin de lire le reste. » La cible n'apparaît pas à l'écrit, aucun mot ni début de mot n'est lu par le parent. L'enfant déchiffre le début et sélectionne ; l'application valide. Six à huit mots distincts, deux à trois cibles correctes (variables), distracteurs différant seulement par la consonne ou la voyelle autant que possible. Mélanger les positions à chaque question.

| Item | Cible orale | Mots proposés | Bonnes réponses |
|---|---|---|---|
| M03-ECR9 | /ma/ | MAMAN, MICRO, LAPIN, MALADE, LIT, MAGIE | MAMAN, MALADE, MAGIE |
| M03-ECR10 | /mi/ | MINUTE, LICORNE, MAGIE, MICRO, LAPIN, MITAINE | MINUTE, MICRO, MITAINE |
| M03-ECR11 | /la/ | LAVABO, LIT, MAMAN, LAPIN, MICRO, LIMACE | LAVABO, LAPIN |
| M03-ECR12 | /li/ | LIMACE, LAPIN, MICRO, LICORNE, MALADE, LIT | LIMACE, LICORNE, LIT |
| M03-ECR13 | /ma/ | mardi, limace, micro, marin, lavabo, mitaine | mardi, marin |
| M03-ECR14 | /mi/ | madame, minute, lilas, micro, lacet, mitaine | minute, micro, mitaine |
| M03-ECR15 | /la/ | lacet, licorne, magie, lavabo, libellule, minute | lacet, lavabo |
| M03-ECR16 | /li/ | lilas, lavabo, minute, libellule, maman, lapin | lilas, libellule |
| M03-ECR17 (repli sans L) | /ma/ | MAMAN, MICRO, MALADE, MINUTE, MAGIE, AMI | MAMAN, MALADE, MAGIE |
| M03-ECR18 (repli sans L) | /mi/ | minute, magie, micro, maman, mitaine, ami | minute, micro, mitaine |

ECR13–16 introduisent des mots inédits dans les chasses sans imposer leur lecture complète ni nécessiter de nouvelles illustrations. Le début de mardi /maʁ.di/ contient les phonèmes /m/ puis /a/ même si sa première syllabe entière n'est pas MA. Lilas commence par /li/ : la lettre S finale muette ne doit pas être enseignée pour cet item de repérage du début. Aucune réponse orale sur ces mots entiers avant que leurs graphèmes soient étudiés. Pour ECR1–16, vérifier la disponibilité pertinente des contrastes MA/MI/LA/LI ; pour ECR17–18, seuls A, M, I sont requis. Dans ces deux derniers items AMI est un distracteur commençant par A. Varier la casse proposée entre les questions lorsque pertinent ; le choix manuel A/a reste prioritaire. Ne jamais réserver une casse aux bonnes réponses.

**Validation, correction et traces des variantes C/D/E.** Sélection multiple, même composant, choix réversibles jusqu'au bouton existant « J'ai fini ». Ne pas révéler le résultat au premier clic. Après soumission, afficher le mot entier pour toutes les cartes concernées, en vert/rouge selon réussite/erreur, et indiquer précisément les cibles manquées et les intrus. Sur les bonnes cartes, mettre en évidence les deux premiers graphèmes à la correction, pas avant ; le parent fait entendre les sons correspondants. Ne pas exiger de déchiffrer le reste.

Ajouter un objectif distinct, par exemple `WORD_PREFIX.code` (adaptable au modèle existant), avec suivi par cible `prefix.ma`, `prefix.mi`, `prefix.la`, `prefix.li` ; pour D02 son initial écrit, `WORD_PREFIX.phoneme`, sans assimiler ces deux objectifs. Pour chaque carte conserver `presentation: image | image_word | word`, cible phonémique, réponse attendue, présence d'aide et résultat. Une série mixte évalue séparément ses cartes image et texte : image seule = phonologie orale, image + étiquette = entraînement de liaison, texte seul sans aide = repérage du début écrit. Une réussite WORD_PREFIX n'est pas une preuve de lecture orale complète, de fusion orale ou de compréhension du mot. Ne pas déclarer une syllabe acquise à partir de la seule reconnaissance graphique d'un début de mot ; corroborer avec D03/D07.

**Orchestration et priorité.** Ne pas imposer B → C → D → E à chaque session (A est désactivée). Si MA/MI sont déjà faciles, sélectionner directement ECR17/18 ou une série mixte dès la première session M03. B reste une variante écrite d’association son→syllabe. Une cible travaillée dans D03 peut être réutilisée dans une nouvelle série écrite D04 juste après, pour s'entraîner au transfert (ne pas qualifier cette cible de nouvelle), puis reprise avec d'autres mots à distance. Ne pas montrer successivement une série d'images étiquetées et la même série de mots seuls dans le même ordre : ce serait principalement de la mémoire. L'enfant doit également pratiquer le décodage de mots entiers de D07 lorsqu'il est prêt. M03 garde sept modèles de défis, pas un défi supplémentaire par support.

### D05 — Ouvrir les enclos

`spoken_syllable_choice` et variante séquentielle. Les programmes sont des codes, pas des mots à apprendre.

**A. Code simple.** Le parent prononce « Trouve le code [cible] », sans montrer le texte. Cartes MA, MI, LA, LI, A, I (6 distinctes) ; version minuscule ma, mi, la, li, a, i. Les quatre codes CV sont les choix centraux. On ne peut pas fabriquer cinq CV distinctes avec seulement M/L × A/I : ne pas introduire O ni une syllabe avec un graphème inconnu uniquement pour gonfler les choix. Les voyelles seules testent aussi que la réponse représente la syllabe entière.

| Item | Cible entendue | Attendu |
|---|---|---|
| M03-CODE1 | /la/ | LA |
| M03-CODE2 | /mi/ | MI |
| M03-CODE3 | /li/ | LI |
| M03-CODE4 | /ma/ | MA |
| M03-CODE5–8 | quatre mêmes cibles, autre contexte/casse | la, mi, li, ma respectivement |

Mélanger l'ordre des questions et des cartes. Auto, SYL_ENC.CV et item concret. Ne pas créditer SYL_READ. Si L n’est pas disponible, utiliser MA/MI avec les codes écrits M02, ou MA seul en construction guidée si I manque.

**B. Code double : difficulté supérieure sans nouvelle lettre.** Quand l'enfant distingue les quatre CV sans modèle, proposer des séquences de deux blocs. Le parent prononce deux syllabes avec une courte pause ; il peut répéter la consigne sans montrer la solution. L'enfant trouve le programme parmi six propositions de deux syllabes, toutes de même longueur. Utiliser uniquement des combinaisons accessibles.

| Item | Cible entendue (deux blocs) | Choix (mélanger) | Attendu |
|---|---|---|---|
| M03-SEQ1 | la… mi | LA–MI ; LI–MI ; MA–MI ; LA–MA ; MI–LA ; LA–LI | LA–MI |
| M03-SEQ2 | mi… la | MI–LI ; MA–LA ; MI–LA ; LI–LA ; LA–MI ; MI–MA | MI–LA |
| M03-SEQ3 | li… ma | LI–MA ; LA–MA ; MI–MA ; LI–MI ; MA–LI ; LI–LA | LI–MA |
| M03-SEQ4 | ma… li | MA–MI ; LA–LI ; LI–MA ; MA–LI ; MI–LI ; MA–LA | MA–LI |
| M03-SEQ5 | la… la | LI–LA ; LA–LI ; MA–LA ; LA–MA ; LA–LA ; LI–LI | LA–LA |
| M03-SEQ6 | mi… mi | MA–MI ; MI–MA ; LI–MI ; MI–LI ; MA–MA ; MI–MI | MI–MI |

Variante à manipuler : six à huit cartes de syllabes parmi MA, MI, LA, LI, MA, MI, LA, LI ; deux emplacements ; enfant construit le code entendu. Toutes les copies textuellement identiques sont équivalentes. Employer six cartes seulement si elles contiennent les occurrences requises par la cible ; huit cartes garantissent les doubles. Ne pas révéler le résultat d'un bloc avant validation du code complet.

L'erreur peut porter sur la consonne, la voyelle ou l'ordre ; enregistrer ce type si simple à faire, sans inférer automatiquement deux échecs de lecture. Objectif SYL_SEQ.two_CV, pas deux crédits SYL_ENC. Les répétitions non révélatrices de la consigne ne sont pas de l'aide donnant la réponse. Si difficulté, revenir au code simple ; ne pas imposer la mémoire séquentielle triple. Correction : afficher les deux blocs corrects dans l'ordre, parent fait entendre la séquence.

### D06 — Reconstruire les pancartes

Nouvelle M03 : construire de **vrais mots** avec les graphèmes déjà enseignés. Ne pas utiliser de pseudo-mots présentés comme des mots français.

`word_builder` avec tuiles syllabes ou lettres. Le parent nomme une image (lama) ou donne le mot oral (ami) sans le découper ni l'épeler. L'enfant assemble, l'application valide l'ordre.

| Item | Cible orale | Écran et cartes à déplacer (mélanger) | Attendu |
|---|---|---|---|
| M03-MOT1 | lama | Image lama, deux emplacements ; LA, MA, LI, MI, A, I | LA + MA → LAMA |
| M03-MOT2 | ami | Pas d'image imposée ; deux emplacements ; MA, MI, LA, LI, A, I | A + MI → AMI |
| M03-MOT3 | lama | Image lama, quatre emplacements ; l, a, m, a, i, n (deux a distincts) | l a m a |
| M03-MOT4 | ami | Pas de texte cible ; trois emplacements ; a, m, i, l, n, o | a m i |
| M03-MOT4-repli (sans L) | ami | Pas de texte cible ; trois emplacements ; a, m, i, n, o | a m i |

MOT1/3 : prérequis A, L, M et LA/MA disponibles ; les distracteurs CV de MOT1 demandent I et LI/MI disponibles, sinon adapter avec les variantes lettres. MOT2/4 et MOT4-repli : A/M/I et MI disponibles ; les distracteurs LA/LI demandent L disponible. Privilégier l'assemblage par syllabes, puis les lettres comme variante plus exigeante si les syllabes sont faciles. Une carte peut être déplacée et retirée avant soumission ; deux occurrences A sont indispensables à LAMA par lettres. Les cartes parasites n et o ne sont pas des cibles de lecture. Une aide qui segmente « la… ma » ou affiche le mot est un étayage, à enregistrer, pas une preuve d'encodage autonome.

Correction : faire apparaître le mot entier dans la casse utilisée, vert si correct, rouge si incorrect ; afficher la bonne segmentation (LA | MA ou A | MI) si nécessaire. Faire lire avec le parent après correction, mais ne pas convertir cette lecture étayée en réussite indépendante. Objectif WORD_BUILD.2syl, préciser `word.lama.build` et `word.ami.build`.

Ne pas introduire MAMIE (E final), MAMAN (AN), LAPIN (P/IN), LION (ION, règles non enseignées), LILAS (S final muet) comme mots à lire intégralement ou à construire. Les mots au préfixe régulier peuvent toutefois servir à D04 C/D/E pour déchiffrer uniquement leur début. La banque de phonologie et de repérage écrit partiel reste plus large que la banque de lecture complète. Éviter les pseudo-mots LAMI/LIMA, les noms propres et les lectures orthographiquement ambiguës.

### D07 — Ramener les animaux chez eux

Objectif : passer de la lecture de codes à une lecture qui donne du sens. Une lecture orale et une association mot→image sont deux preuves différentes. Ne pas montrer ou prononcer le mot juste avant un item censé évaluer sa lecture. Programmer les variantes dans des sessions différentes ou les séparer par d'autres activités ; marquer les modèles récents.

**A. Lire pour trouver l'animal (nouvelle mécanique de compréhension indépendante).**

- M03-COMP1 : montrer **LAMA** seul et cinq images sans nom : lama, lapin, lion, loup, mouton. Parent : « Lis le mot, puis touche le bon animal. » Ne pas prononcer LAMA, ne pas lire les noms des images, ni donner d'indice. L'enfant sélectionne lama. Évaluation automatique WORD_COMP.same_initial. Plusieurs animaux commencent par L, et deux noms par LA, donc la première lettre ou le premier morceau seuls ne suffisent pas.
- M03-COMP2 : montrer **lama** seul, six images sans texte : lapin, lama, lion, limace, iguane, mouton. Même consigne. Attendu lama.
- Le mot écrit est le seul indice. L'image du lama doit être clairement reconnaissable ; si l'enfant ne connaît pas cet animal, traiter la difficulté de vocabulaire à part (parent peut enseigner les noms dans un autre moment, puis reprendre plus tard), ne pas conclure automatiquement à un échec du décodage. Si l'enfant dit le mot et sélectionne l'image, l'app valide uniquement la compréhension ; pour créditer WORD_READ il faut un item oral distinct ou validation explicite indépendante.
- Correction : afficher le mot entier avec l'image correcte ; vert/rouge selon le résultat, faire lire LAMA avec le parent si nécessaire. Ne pas montrer la réponse correcte avant le clic.

Prérequis de COMP1/2 : A/L/M disponibles en lecture, LA et MA fonctionnelles, enfant prêt à enchaîner deux syllabes. Si ces conditions ne sont pas remplies, reporter et reprendre D03/D05. Ne pas remplacer LAMA par un mot non déchiffrable pour varier les images. Les variantes COMP1/2 portent sur le même mot ; ne pas présenter deux choix corrects comme preuve sur deux mots distincts.

**B. Lire à voix haute.** Écran enfant : cible écrite seule, sans image. Le parent dit « Lis ce code » ou « Lis ce mot », puis valide ce que l'enfant produit. Aucune prononciation préalable de la cible.

| Item | Écran | Réponse attendue | Objectif |
|---|---|---|---|
| M03-LIRE1 | MA ou ma | /ma/ | SYL_READ.CV, syl.ma.read |
| M03-LIRE2 | LI ou li | /li/ | SYL_READ.CV, syl.li.read |
| M03-LIRE3 | MI ou mi | /mi/ | SYL_READ.CV, syl.mi.read |
| M03-LIRE4 | LA ou la | /la/ | SYL_READ.CV, syl.la.read |
| M03-LIRE5 | LAMA ou lama | /la.ma/ | WORD_READ.2syl, word.lama.read |
| M03-LIRE6 | AMI ou ami | /a.mi/ | WORD_READ.2syl, word.ami.read |

Prérequis mots : graphèmes et syllabes constitutives fonctionnels. Si difficulté, enregistrer le premier résultat, proposer ensuite le découpage LA | MA ou A | MI et faire fusionner, en tant qu'entraînement accompagné. Ne pas exiger une vitesse particulière, permettre la lecture syllabe par syllabe. AMI est un vrai mot mais son image est ambiguë (deux personnes peuvent être amis ou frères) : réserver à la lecture orale/construction, pas à une compréhension mot-image automatique. Comparer les erreurs MA/MI, LA/LI, M/L dans le suivi. L'enfant peut lire deux syllabes séparées et encore avoir besoin d'aide pour les rapprocher : ne pas confondre ces étapes.

## 5. Réserve avancée — retourner les codes (facultatif, sans nouvelle correspondance)

À activer seulement si les quatre CV sont bien disponibles et que l'enfant comprend que l'ordre des graphèmes détermine l'ordre des phonèmes. Cette extension ne constitue pas un huitième défi obligatoire. Elle prolonge D03/D05/D07, de préférence lorsqu'une nouvelle session ne nécessite pas de nouveau graphème. Le parent introduit explicitement la fusion voyelle→consonne (VC) : A puis L → /al/, I puis L → /il/. AL est un code, IL peut aussi être le pronom français. Ne pas générer AM/IM isolés en raison de leurs valeurs nasales contextuelles. Ne pas supposer que réussir CV suffit à savoir lire VC.

| Item | Consigne | Choix / écran | Réponse et objectif |
|---|---|---|---|
| M03-REV1 | « Fabrique al » | L, A, I, M, N ; deux emplacements | A L ; SYL_ENC.VC |
| M03-REV2 | « Fabrique il » | A, L, M, I, O ; deux emplacements | I L ; SYL_ENC.VC |
| M03-REV3 | « Trouve al » | AL, LA, IL, LI, MA, MI | AL ; SYL_ENC.VC |
| M03-REV4 | « Trouve li » | AL, LA, IL, LI, MA, MI | LI ; SYL_ENC.CV |
| M03-REV5 | « Lis ce code » | IL seul | /il/ ; SYL_READ.VC |
| M03-REV6 | « Lis ce code » | AL seul | /al/ ; SYL_READ.VC |
| M03-REV7 | « Transforme LA en al en échangeant les deux cartes » | L A déjà placées ; déplacement | A L ; SYL_MAN.reverse (deux cartes, exception structurelle) |

REV3/4 nécessitent CV et VC présentées et suffisamment disponibles, donc six véritables codes à deux lettres et des inversions comme pièges. REV7 ne prétend pas mesurer une sélection parmi cinq : c'est une permutation des deux cartes et une consigne ciblée sur l'ordre. Valider automatiquement les constructions, le choix ou la permutation ; parent pour la prononciation ouverte.

**Réserve encore plus avancée : MAL.** Uniquement si fusion VC disponible, CVC brièvement enseignée par le parent et /m/ + /a/ + /l/ fonctionnels. Montrer MAL ou mal et demander « Lis ce mot » (attendu /mal/, WORD_READ.1syl) ; ou faire construire à partir de cinq lettres M,A,L,I,N, en prononçant /mal/ et en laissant trois emplacements vides (WORD_BUILD.1syl). Ne pas utiliser une image ambiguë de blessure comme mesure de compréhension. Rien n'oblige à inclure MAL en M03 : mieux vaut consolider LAMA, AMI et les contrastes. Si la réserve n'est pas présentée, les futurs niveaux ne devront pas prétendre qu'AL/IL/MAL sont acquis.

## 6. Banque de mots, prononciations et illustrations

Chercher et réutiliser les assets des M01/M02, puis demander uniquement les manquants au créateur. Ce tableau donne des identifiants logiques, pas les noms des fichiers déjà présents. Les noms sont à prononcer sans article dans les tris vers graphèmes, choix de code écrit et variantes mixtes. Les images doivent être identifiables, sans mot inscrit dans l’illustration. Ne montrer le mot entier qu’après la réponse dans les activités où les images sont associées à des graphèmes/codes écrits. Dans les variantes explicitement étiquetées ou écrites D02/D04, il est visible avant réponse, sans surlignage du début.

| Asset logique | Mot | Initiale écrite | Premier phonème | Première syllabe orale si utilisée | Représentation |
|---|---|---|---|---|---|
| lama | lama | L | /l/ | /la/ | Lama à long cou, grandes oreilles ; le distinguer d'un mouton |
| lapin | lapin | L | /l/ | /la/ | Lapin aux longues oreilles |
| limace | limace | L | /l/ | /li/ | Limace sans coquille, distincte d'un escargot |
| lit | lit | L | /l/ | /li/ | Lit seul, oreiller et couverture |
| licorne | licorne | L | /l/ | /li/ | Cheval imaginaire, corne unique |
| lune | lune | L | /l/ | /lyn/ | Lune, croissant ou disque |
| lion | lion | L | /l/ | /ljɔ̃/ | Lion avec crinière |
| loup | loup | L | /l/ | /lu/ | Loup reconnaissable et non menaçant |
| lampe | lampe | L | /l/ | /lɑ̃p/ | Lampe de chevet, sans texte |
| maison | maison | M | /m/ | /mɛ/ | Asset M01 |
| mouton | mouton | M | /m/ | /mu/ | Asset M01 |
| moto | moto | M | /m/ | /mo/ | Asset M01 |
| marteau | marteau | M | /m/ | /maʁ/ | Asset M01 |
| avion, arbre, ananas | avion, arbre, ananas | A | /a/ | non utilisée | Assets M01 |
| avocat (facultatif) | avocat | A | /a/ | non utilisée | Fruit vert en coupe ; sinon substituer avion |
| igloo, iguane, image | igloo, iguane, image | I | /i/ | non utilisée | Assets M02 |
| pirate | pirate | P | /p/ | /pi/ | Asset M02 |
| maman | maman | M | /m/ | /ma/ | Asset M02 |
| magie | magie | M | /m/ | /ma/ | Asset M02 |
| malade | malade | M | /m/ | /ma/ | Asset M02 |
| micro | micro | M | /m/ | /mi/ | Microphone, asset M02 |
| mitaine | mitaine | M | /m/ | /mi/ | Mitaine, asset M02 |
| minute | minute | M | /m/ | /mi/ | Minuterie, asset M02 ; nommée « minute » par l'adulte si image |
| lavabo | lavabo | L | /l/ | /la/ | Lavabo isolé ; nouvelle image uniquement si ECR3 choisi |
| textes sans image | mardi, marin, madame, lilas, lacet, libellule | M/L | /m/ ou /l/ | Ne tester que leurs deux premiers phonèmes | Aucun asset nécessaire pour ECR13–16 |

Nouveaux visuels prioritaires si absents : lama, lapin, limace, lit, lune, lion, loup, licorne. Lampe pour les variantes à pièges. Avocat et lavabo facultatifs (si l’asset lavabo manque dans ECR3, utiliser lama si compatible avec l’ordre des essais de lecture autonome, ou remplacer par une autre série validée). Les mots seuls comme mardi, marin, madame, lilas, lacet et libellule ne demandent aucun nouvel asset. Pour la compréhension COMP1/2, s'assurer que les animaux sont différents et facilement nommables (en particulier lama/lapin/limace/lion). Ne pas prétendre connaître l'inventaire exact des assets du dépôt ; vérifier celui-ci avant demande. Si un asset manque, sélectionner un autre item complet ou remplacer par une image validée de même catégorie uniquement lorsque la réponse reste unique et les pièges cohérents.

Lecture autonome autorisée dans le noyau : MA, MI, LA, LI (syllabes), LAMA, AMI (mots). Après enseignement explicite réservé : AL, IL, MAL. Tous les autres noms illustrés relèvent des associations à un graphème/code écrit, des corrections ou du repérage écrit partiel de débuts réguliers. Ils ne sont pas des cibles de lecture complète. Les mots présentés dans les consignes parentales ne doivent pas être visibles comme indice dans la zone de choix de l'enfant.

## 7. Intégration et suivi pédagogique

Réutiliser les identifiants et les conventions déjà en production. Ajouter `gp.l.l`, `syl.la.encode/read`, `syl.li.encode/read`, `word.lama.build/read`, `word.ami.build/read` ; si extension présentée, `syl.al.encode/read`, `syl.il.encode/read`, `word.mal.build/read`. Pour compréhension suivre également l’item concret LAMA dans l’historique, sans gonfler les dénominateurs du référentiel. Ne créer aucun statut individuel dans la bibliothèque de mots.

Préserver les objectifs et données historiques GP_DEC, GP_ENC, PH_INIT, initial_map, OR_SYL_INIT, PH_SEG, FUS, SYL_ENC, SYL_READ, SYL_MAN, SYL_SEQ, WORD_BUILD, WORD_READ, WORD_COMP et WORD_PREFIX (ou équivalent), sans nourrir PH_SEG/FUS par des exercices oraux seuls ni fabriquer de nouvelles preuves. Distinguer les résultats selon le support image, image étiquetée, mixte, texte seul. En mixte, conserver aussi le support de chaque carte, sans gonfler les preuves indépendantes : même item multi-cartes, pas autant de preuves de lecture de mots que de clics. Ne pas ajouter un nouveau pourcentage calculé seulement sur les réussites narratives. Les états, taux de réussite et couverture d'évaluation restent ceux du moteur validé. Le parent considère VIS/CASE acquises dans le quotidien : conserver cette déclaration distincte des observations passées, sans fabriquer de nouveaux résultats ni forcer des items VIS/CASE.

Chaque item doit être annoté avec identifiant, mécanique, objectif principal, notions, prérequis enseignés et fonctionnels, mode, cible, choix, réponse attendue, consigne parentale, correction, assets et difficulté selon le référentiel. Agrandir les banques plutôt que générer des mots arbitraires. Choisir les distracteurs dans les correspondances déjà étudiées dès que possible ; variantes préconstruites pour les cas plus fragiles.

Suivre la première réponse, les aides éventuelles, la modalité (auto ou orale parent), l'erreur, les reprises et la date. Distinguer une répétition normale d'une réponse soufflée. Une combinaison est inédite seulement si son association écrite/sonore n'a jamais été montrée, y compris via correction, dans la mesure où l'historique le permet ; sinon marquer inconnue ou révision, pas transfert certain. Un mot ou un code récemment affiché et prononcé par le parent est un modèle proche (`near_model`), à ne pas considérer comme preuve indépendante forte.

Corrections pour les images et les cartes texte : afficher le vrai mot entier (ou le laisser visible lorsque c’était le support), vert ou rouge selon le résultat, souligner la partie qui explique la correction si linguistiquement pertinente. Ne pas révéler les réponses encore attendues dans une multisélection. La couleur complète l'information de réussite/erreur, elle ne remplace pas le mot correct ni l'explication éventuelle. La correction d'un item oral ou la présentation explicite du nouveau son n'exige pas de modification des règles de récompense.

Règles de validation : clic, glisser-déposer, assemblage, transformation, mot→image = auto. Production orale sur graphème, syllabe ou mot écrit affiché = parent. L'application n'a pas besoin de reconnaissance vocale ni d'audio. Le parent ne valide pas les clics à la place du moteur.

### 7.1. Bibliothèque personnelle des mots

Appliquer le référentiel V2 et les règles permanentes v1.1 : une liste unique de mots ayant fait l’objet d’une activité réussie portant sur le mot entier, sans statut, niveau, score ou distinction de modalité. LAMA/AMI s’ajoutent après réussite valide de MOT1–4 (y compris MOT4-repli), LIRE5–6 ou COMP1–2 (LAMA), MAL après réussite d’une activité sur le mot entier si enseigné. Une réussite après un nouvel essai peut compter si le traitement du mot entier a été effectivement réalisé, pas une simple copie de la correction. Codes non lexicaux, mots seulement rencontrés, repérés par leur initiale/préfixe (TRI, INIT-E, TRACE avec code écrit, ECR), ou révélés en correction ne s’ajoutent pas. Une occurrence unique quelle que soit la casse, accents conservés. Une erreur ultérieure ne retire pas le mot. Les activités conservent leurs propres preuves dans l’historique, sans étiquettes ni niveaux dans la bibliothèque. Ne pas modifier le suivi des graphèmes, syllabes et compétences.

## 8. Vérifications avant livraison à l'utilisateur

- [ ] Les missions 1/2 (y compris leurs introductions, leurs exercices, leurs banques et leur progression) et les résultats antérieurs restent strictement intacts ; aucun écran « Touche les M et les m » dans M03.
- [ ] M03 possède sa page d’introduction narrative avant le premier défi, avec le texte fourni, le bouton de démarrage et une illustration distincte du puzzle ; demander l’asset manquant, jamais prendre le puzzle comme substitut.
- [ ] D02/D04 proposent des images avec destinations ou codes écrits, images étiquetées, mélange de cartes image seule/texte seul, mots seuls. Les variantes exclusivement orales CHA1–6, TRACE1–7 et D03 D ne sont jamais sélectionnées, y compris en repli ; aucun défi supplémentaire obligatoire.
- [ ] D04 peut passer à des mots seuls après révision de MA/MI/LA/LI ; si L manque, ECR17/18 restent disponibles. La banque écrite ne demande pas le décodage de graphèmes inconnus après le préfixe.
- [ ] Dans ECR1–18 la cible n’est pas écrite avant réponse et le parent ne lit pas les cartes texte seules. Dans les séries mixtes les bonnes réponses sont réparties entre images et mots ; l’évaluation distingue ces supports. Les positions des réponses varient et les mots ne sont ni surlignés ni découpés avant réponse.
- [ ] Les items tout texte comportent au moins cinq mots par défaut et des pièges contrastant voyelle/consonne ; ils ne sont pas crédités comme lecture du mot entier. L’enfant ne doit pas simplement retrouver une étiquette écrite identique à un modèle affiché.
- [ ] Le défi « Quelle lettre fait ce son ? » est conservé. L est présenté oralement sans page dédiée ; A, M et I sont révisés.
- [ ] L est la seule correspondance nouvellement enseignée si les prérequis sont disponibles ; sinon parcours de repli, pas de cumul forcé.
- [ ] MA, MI, LA, LI sont effectivement mélangés dès que L est prêt ; les transformations portent sur les consonnes ET les voyelles.
- [ ] Au moins cinq choix/cartes manipulables par défaut (sauf réponse orale, retours temporaires à une difficulté moindre, permutation explicite de deux cartes). Aucune cible phonologique ambiguë ; aucun mot non déchiffrable à lire entièrement. Les mots partiellement déchiffrables restent permis dans les exercices explicitement limités au début régulier.
- [ ] Les constructions vérifient l'ordre ; LAMA par lettres dispose de deux A (ou a). Les copies identiques sont équivalentes.
- [ ] Les six codes doubles ont une seule solution chacun ; les distracteurs sont de même longueur et les positions mélangées.
- [ ] Le tri et la chasse différencient début et intérieur du mot ; le tri ne propose pas un bac dont le son est indisponible.
- [ ] La recherche de première syllabe avec choix de code écrit ne confond pas LA avec lampe, LI avec lion, MA avec maison ou marteau. En revanche marteau est correct pour les deux premiers sons /m/+/a/ ; maison, lampe et lion sont exclus des banques de repérage écrit CV à ce stade. Les critères et corrections correspondent à la consigne exacte.
- [ ] Les mots complets sont révélés après les exercices où les images sont associées à des lettres/codes écrits ; pour les cartes déjà étiquetées ou écrites, le texte reste visible à la correction. Feedback vert/rouge sans dévoiler d’autres réponses avant soumission.
- [ ] Un choix de code entendu ou une construction ne sont pas enregistrés comme une lecture orale. Le défi LAMA→image est réellement sans prononciation préalable.
- [ ] Les lectures de mots respectent les prérequis ; AL/IL et MAL sont facultatifs et subordonnés à l'enseignement de leurs structures.
- [ ] La bibliothèque de mots respecte §7.1 ; un repérage du début de mot ou une correction ne suffit pas.
- [ ] A/a reste prioritaire et n’affecte que la casse des éléments écrits de l’exercice. La variation de casse suggérée n’est pas un indice de réponse.
- [ ] Le suivi des acquis est conservé, revisité et utilisé pour planifier les notions (50/30/20 cible souple). Un niveau terminé ne vaut pas maîtrise et l'application permet de reprendre.
- [ ] La durée est ajustée à l'enfant ; pas de nouvelle règle de vitesse, de récompenses, d'animations ou d'interface imposée.

**Demande à Codex :** utiliser cette fiche complète v1.2 dans le cadre des corrections ciblées de M03. Identifier les éventuels écarts avec le code existant avant de modifier. Réutiliser les composants disponibles, ajouter l’introduction narrative spécifique, les variantes fonctionnelles nécessaires (supports de cartes variés et repérage de début écrit, changement de consonne, choix de deux CV parmi six programmes, construction de mot, compréhension mot→image). Déclarer les variantes réutilisables, mais ne les activer que dans M03 : aucune modification des missions 01/02. Vérifier l’inventaire d’images et demander l’illustration d’introduction distincte du puzzle si manquante. Respecter les consignes et les prérequis, demander les arbitrages ludiques et visuels au créateur. Ne pas générer la mission 4 sans sa fiche pédagogique.

## 9. Prompt séparé pour créer l’illustration d’introduction de M03 (à transmettre par le créateur)

Crée une illustration pour l’introduction de la troisième aventure de Captain Milo, « Les animaux se sont échappés », au format paysage 4:3. Respecte exactement l’apparence de Captain Milo et du Docteur Panne et le style coloré des images de référence. Dans un zoo en journée, le Docteur Panne, persuadé d’avoir eu une idée géniale, appuie sur une grande télécommande bricolée. Les portails des enclos commencent à s’ouvrir tous en même temps. Un lama passe la porte, un lapin bondit et quelques animaux regardent curieusement. Captain Milo arrive et découvre la bêtise avec surprise. L’expression du Docteur Panne passe de la fierté à la consternation. La scène représente l’origine du problème, et non le sauvetage représenté dans le puzzle. Ambiance drôle, dynamique et rassurante, aucun danger apparent. Aucun texte, chiffre, bulle, logo ni quadrillage de puzzle. Illustration différente de l’image du puzzle de la mission 3, avec une composition centrée sur la télécommande et les enclos qui s’ouvrent.
