# Captain Milo — Règles permanentes de conception pédagogique

Version 1.11 — 24 décembre 2026  
Document de référence commun à Claude Code et à Codex, qui conçoivent et programment les missions avec le créateur. Point d'entrée de la pédagogie : `docs/pedagogie/README.md`.

## 0. Statut et priorité des documents

Ce document consolide les décisions prises après le cahier des charges et les missions 1 à 3, notamment les retours du parent après essai. La v1.1 précise la bibliothèque simple de mots réussis et la priorité du bouton A/a. La v1.2 supprime les défis dédiés à la découverte d’une lettre isolée à compter de M04. La v1.3 introduit le réservoir initial de 17 correspondances simples et distingue éligibilité pédagogique, déclaration parentale et maîtrise observée. La v1.4 donne à partir de M05 la priorité aux mots réels et aux interactions graphiques intégrées au décor. La v1.5 garantit, dans les missions 1 à 5 et les suivantes, une lecture de syllabe utile tant que des mots restent fermés. La v1.6 fixe le traitement de l’erreur dans les missions 1 à 5 et les suivantes (section 7.1). La v1.7 laisse la consigne de l’adulte toujours ouverte et fait former de vrais mots par les suites de syllabes. La v1.8 met à jour la répartition des rôles (section 2), sans changer la pédagogie. La v1.9 prévoit une mission dédiée pour chaque son complexe (section 4). Les v1.10 et v1.11 fixent l’ordre : sons sans variante d’abord, CH compris, puis le E final muet, puis la lettre C en trois missions. Le nom du fichier reste stable pour les sources du projet.

Ces documents forment un ensemble : le cahier des charges V2.1 décrit le moteur et ses exigences fonctionnelles ; le référentiel V2.1 fixe le code, les prérequis et le suivi ; les règles permanentes (fichier de nom stable `Captain_Milo_Regles_permanentes_v1.md`, version interne 1.4 ou ultérieure) fixent les règles de conception les plus récentes ; les fiches de mission donnent les activités et banques concrètes. En cas de contradiction pédagogique, les règles permanentes les plus récentes puis les consignes explicites de la nouvelle mission priment, sans recalculer arbitrairement les seuils validés ni réécrire les anciennes missions. M01 v1.0 et M02 v1.1 sont des références historiques : ne pas appliquer rétroactivement leurs variantes devenues interdites à M03 ou aux suivantes. M03 v1.2 remplace les versions précédentes de sa fiche. Les décisions déjà implémentées restent en place, sauf correction ou migration expressément demandée par le créateur. Les révisions V2.1/V1.4 définissent le nouveau cadre ; elles n’autorisent pas à elles seules la réécriture des missions 1 à 4. Lors d’une migration expressément demandée, ce cadre prime sur les répertoires fermés et les anciens défis élémentaires des fiches ; préserver leurs scénarios, visuels, récompenses et historique.

Les règles s'appliquent aux futures missions et aux migrations ou corrections explicitement demandées des missions existantes. **Ne pas réécrire une mission existante sans demande explicite.** Une nouvelle règle ne constitue pas un ordre automatique de modifier le code des missions déjà livrées. Demander au créateur avant toute modification rétrospective non sollicitée.

À chaque future décision de conception durable, mettre à jour ce document (version et date), plutôt que de laisser la décision uniquement dans une conversation. Les fiches de mission ne doivent pas contredire ses règles. Distinguer une règle permanente d'une suggestion propre à une mission.

## 1. Objectif et profil

L'objectif est **d'apprendre à lire en français**, jusqu'à la lecture autonome et la compréhension de phrases et de petits textes, à un enfant initialement âgé de cinq ans. Il connaît les lettres majuscules et minuscules script. Le profil de ses sons, syllabes et mots connus évolue avec son usage réel de l'application. Ne jamais supposer que la réussite d'une mission prouve la maîtrise de toutes ses notions.

L'enfant joue avec un parent, qui lit les consignes lorsque nécessaire et introduit les nouvelles correspondances en direct. Aucun dispositif sonore, synthèse vocale ou reconnaissance vocale n'est requis. Durée indicative d'une session : dix minutes environ, sans obligation de finir une mission ou de jouer vite. Une mission peut s'étaler sur plusieurs sessions.

L'écrit est au centre du parcours. Les exercices de préparation à la lecture qui étaient utiles au démarrage ne sont plus des objectifs de routine. L'enfant doit progressivement lire pour agir dans le jeu, et non simplement effectuer des exercices en échange d'une récompense.

## 2. Contrat de conception et répartition des rôles

- **Conception (Claude Code ou Codex, avec le créateur)** : notions, ordre pédagogique, scénario, mécaniques et déroulement des défis, consignes exactes, banques de contenus, réponses, distracteurs, critères de validation, prérequis, règles de sélection et variantes autorisées. L'assistant propose ; le créateur valide l'histoire et les défis avant la rédaction de la fiche.
- **Programmation (Claude Code ou Codex)** : à partir de la fiche écrite, en réutilisant les composants, les données, le moteur adaptatif, les sauvegardes et le suivi. Un contenu absent de la fiche n'est jamais inventé pendant la programmation : compléter d'abord la fiche et signaler toute contradiction.
- **Gratification, puzzle, animation, transition, progression ludique et identité visuelle** : décidés par le créateur, sur proposition de l'assistant.
- Un mini-jeu est une mécanique réutilisable ; une mission est une aventure ; un défi est une instance de mini-jeu dans une mission ; un item est une question ou manipulation ; une notion est le contenu pédagogique ; le niveau de maîtrise dépend de l'historique individuel. Ne pas confondre ces éléments.
- Les défis d'une mission sont des ensembles d'items, pas nécessairement des écrans uniques. Réutiliser les mécanismes techniques tout en renouvelant les contenus et la difficulté.

## 3. Exercices autorisés, prioritaires et à exclure

**Règle de contrôle :** quel élément écrit l'enfant doit-il traiter pour réussir ? Quelle action réalise-t-il ? La présence décorative d'un mot dans l'écran ou la correction ne suffit pas. La lecture doit être nécessaire ou l'enfant doit réaliser une manipulation explicite du code écrit (encodage).

### 3.1 Priorités

1. Déchiffrer des syllabes et des mots écrits ; combiner des sons connus dans des assemblages nouveaux.
2. Transformer des syllabes en changeant une consonne ou une voyelle ; comparer des combinaisons proches (MA/MI/LA/LI, puis MO/LO, etc. si enseignées).
3. Rechercher un mot entendu parmi plusieurs mots écrits, sans image permettant d'éviter l'écrit.
4. Associer un mot écrit à une image ou à une action, sans que le parent prononce le mot à lire.
5. Sélectionner des mots écrits selon leur début sonore, lorsque celui-ci est régulièrement déchiffrable.
6. Assembler des lettres ou syllabes pour construire un mot réel. Quand des syllabes sont enchaînées, elles forment de préférence un vrai mot, que l'adulte dit en entier (« Écris le mot TUBA ») et que l'enfant relit à la fin : l'enfant voit ainsi à quoi sert d'assembler (v1.7, demande du créateur).
7. Lire des groupes de mots, des phrases puis des consignes et petits textes, avec vérification de la compréhension.
8. Associer une lettre/syllabe affichée à des images ou à des mots ; le parent ne prononce pas la cible écrite lorsqu'on veut évaluer son décodage.
9. Introduire oralement la nouvelle correspondance avec le parent, puis la mobiliser directement dans une activité écrite (syllabes, construction, transformation ou lecture). En cas de difficulté réellement observée, une vérification ponctuelle du son isolé peut être proposée sans créer un défi systématique.

### 3.1 bis. Priorité aux mots réels à compter de M05

L’apprentissage du code continue (une nouveauté graphème–phonème principale par mission, selon R17 et le profil ; structures syllabiques de difficulté croissante). Toutefois, **les syllabes ne doivent plus être systématiquement travaillées comme des codes sans signification : les rattacher à des mots réels et familiers**. Dès que possible, enchaîner une manipulation ou une lecture de syllabe avec son utilisation dans un mot différent. Faire progresser CV, VC, CVC, CCV/CCVC selon les prérequis fonctionnels ; une structure syllabique plus complexe n’implique pas nécessairement l’introduction d’un graphème complexe. Respecter l’ordre de découverte du code et les conditions adaptatives de la section 4.

- La majorité des activités d’une mission doit mobiliser des mots (objectif indicatif, non quota : lorsque le profil le permet, plus de la moitié des items planifiés associent une syllabe à un mot ou font travailler un mot entier). Les véritables activités de lecture/construction/compréhension du mot entier priment sur la seule chasse à un préfixe lorsque le code nécessaire est fonctionnel. Ne jamais comptabiliser un mot simplement décoratif ou révélé en correction comme une activité sur le mot entier.
- Exemples : lire PA puis former PAPA/PAPI ; lire PI puis sélectionner PAPI ou PIRATE selon les prérequis (PIRATE : ne traiter que PI tant que R et T ainsi que la règle du E final muet et les autres prérequis nécessaires ne sont pas fonctionnels) ; construire PUMA si P/U/M/A fonctionnels et fusion accessible ; distinguer PAPA et PAPI à partir de leur mot entier ; lire un mot et choisir l'objet correspondant ou le livrer au bon endroit. Les exemples sont des pistes à expliciter dans chaque fiche, jamais des autorisations automatiques.
- Introduire ou réviser une syllabe en contexte : lire/construire le bloc seul si utile, le localiser dans un mot écrit dont la partie ciblée est régulière, construire/lire le mot entier si entièrement déchiffrable, puis associer ce mot à un objet ou une action quand son sens est accessible. Ne pas imposer toutes ces étapes avec le même exemple, ni présenter la solution avant un item d’évaluation autonome. Varier les mots et leurs contextes entre les items.
- Réserver les codes fictifs et séries de syllabes isolées à un objectif précis (fusion nouvelle, contraste, transfert, transformation, mémoire séquentielle ou révision fragile) ; ne pas en faire la majorité de la mission. Ne jamais les présenter comme des mots réels.
- Pour chaque nouveau son ou structure syllabique, fournir une banque contrôlée de mots familiers déchiffrables et de mots à repérage partiel si nécessaire. Définir explicitement les parties évaluées, les prononciations, les prérequis, les distracteurs et les replis. Si le vocabulaire entièrement déchiffrable est encore trop limité, privilégier les rares mots réels accessibles et les repérages partiels pertinents, sans forcer une lecture intégrale ni introduire un deuxième son ou une règle inconnue pour atteindre un quota.
- Tenir compte de la compréhension du vocabulaire et du profil, utiliser le mot en situation quand possible, puis vérifier sa compréhension indépendamment du décodage. La règle de la bibliothèque reste inchangée : seul un traitement réussi du mot entier y donne accès.

### 3.2 Interdictions du parcours standard (y compris les replis adaptatifs)

- Chasse purement visuelle aux lettres, « Touche les M et les m », ou appariement de casse isolé.
- Recherche de sons ou syllabes uniquement à partir d'une consigne orale et de cartes imagées, sans support écrit à interpréter ou à manipuler.
- Fusion ou segmentation uniquement orale transformée en écran d'exercice, notamment écran neutre avec seulement « Correct / À revoir / Pas interprétable ».
- Comptage simple des syllabes déjà maîtrisé.
- Défi dédié à la découverte d’une lettre isolée (QCM son→lettre ou production du son de la lettre, y compris pour une nouvelle correspondance). À compter de M04, le parent présente brièvement le nouveau son en direct, sans épreuve dédiée. L’enfant l’utilise ensuite dans les activités portant sur les syllabes ou d’autres unités écrites. Ne pas transformer une vérification ponctuelle nécessaire en série répétitive. Cette décision ne supprime pas les exercices de sélection ou lecture de syllabes, ni les vérifications ciblées motivées par une difficulté observée. Ne pas modifier rétroactivement M01–M03.
- Réapparition répétée d'une question élémentaire à l'identique malgré des réussites.
- Copie d'un modèle écrit créditée comme lecture autonome ; solution visible ou prononcée avant l'évaluation.

Le parent peut toujours expliquer un son ou faire une brève démonstration orale en direct ; il ne s'agit pas d'un défi obligatoire ni d'une preuve de lecture. En cas de difficulté, choisir un exercice écrit plus accessible (moins de choix, combinaisons familières, construction guidée) plutôt que revenir automatiquement à un exercice exclusivement oral. Prévoir explicitement dans chaque fiche les replis permis et leurs conditions. Si aucun item admissible ne subsiste, reporter l'objectif et choisir une révision écrite validée ; ne pas improviser.

### 3.3 Place des images et de l'écriture

L'écrit doit être impliqué dans tous les exercices standards d'apprentissage du code ; objectif indicatif antérieur d'au moins 80 % des exercices mobilisant réellement l'écrit, à dépasser dès que possible plutôt que d'utiliser le reste comme quota oral obligatoire. Les images restent utiles à la compréhension et au soutien initial.

Progression des supports à adapter à la notion et à l'enfant :
- Cible écrite à déchiffrer, puis sélection d'images (pas de prononciation de la cible par le parent).
- Images avec leur mot imprimé : entraînement de liaison image–écrit. Ne pas supposer que l'enfant a lu le mot parce qu'il reconnaît l'image.
- Cartes indépendantes mélangées, certaines avec une image seule, d'autres avec un mot seul ; le parent peut nommer les images seules, pas les mots écrits.
- Mots écrits seuls : le parent donne la syllabe/le son ou le mot oral à rechercher, sans afficher la cible écrite si ce serait une simple comparaison visuelle.
- Appariement d'un mot écrit à une image ou compréhension d'une consigne écrite : ne pas prononcer ce qui doit être lu.

Ne pas imposer toutes les étapes à chaque notion. Dès que la syllabe est disponible, privilégier les mots écrits seuls. Réserver les aides visuelles aux difficultés et à la compréhension. Dans un item de lecture indépendante, l'enfant ne peut pas obtenir la réponse par les couleurs, positions, décors, icônes ou indices parentaux.

## 4. Progression du code et choix des contenus

**Option B — séparer le réservoir de sons utilisables et l’ordre de découverte.** Le réservoir initial R17 est composé de 17 correspondances simples : L=/l/, M=/m/, P=/p/, T=/t/, S=/s/ (contextes réguliers validés), Z=/z/, R=/ʁ/, D=/d/, F=/f/, J=/ʒ/, V=/v/, B=/b/, N=/n/, A=/a/, U=/y/, I=/i/, O=/o/ fermé. Il est disponible dès le lancement du parcours ; aucun son connu ne doit attendre sa mission officielle. Les autres graphèmes et valeurs (OU, É, AI, CH, ON, O ouvert, etc.) ainsi que les particularités orthographiques relèvent des étapes ultérieures. É est une lettre accentuée, mais reportée volontairement ; les mots fréquents comme « et » nécessitent une règle ou exception explicitement enseignée. Ne pas traiter toutes les valeurs d’une lettre comme acquises ensemble.

- Le parent peut renseigner, directement ou dans le profil existant, les correspondances simples déjà connues, idéalement par sens (graphème→son / son→graphème si connu). Un son déclaré connu est **éligible immédiatement** à des applications écrites adaptées en tant que connaissance présumée, même sans passage par une mission. Il n’est pas automatiquement acquis, ne crée aucune réussite historique, ne modifie aucun pourcentage. Une observation autonome pertinente le confirme ; si le premier essai révèle une difficulté, revenir au guidage ou à une combinaison accessible. Un son non renseigné est indéterminé, non réputé connu ni échoué.
- Ne pas imposer de bilan initial exhaustif ni de défi sur les lettres isolées. Lorsqu’une déclaration est incertaine, vérifier ponctuellement pendant le jeu en privilégiant une syllabe ou autre application écrite. Une syllabe réussie ne valide pas automatiquement les deux correspondances isolées. Une réussite déclarée ne compte pas comme preuve observée.
- Chaque nouvelle mission vise **une seule correspondance encore inconnue ou non fonctionnelle, comme nouveauté principale**, parmi les 17 simples tant qu’elles ne sont pas toutes fonctionnelles. Choisir d’après le profil et les banques validées ; si la correspondance prévue est déjà connue, sélectionner une autre nouveauté autorisée par la fiche, ou différer la découverte si aucun contenu compatible n’existe. Au plus une correspondance réellement nouvelle par mission planifiée et par session au stade initial ; une séance de révision sans nouveauté reste permise. Présentation du nouveau son par le parent puis application dans l’écrit, sans défi isolé. Ne pas hâter les graphèmes de l’étape suivante pour varier les mots. Passer à ces derniers quand les 17 correspondances de base sont fonctionnelles dans les sens utiles et que la fusion initiale est suffisamment accessible, sans attendre qu’elles soient toutes consolidées au sens du suivi.
- A/M (M01), I (M02), L (M03), O fermé (M04) sont des choix historiques/prévus, non une liste fermée de correspondances autorisées. Les futures fiches doivent offrir des banques explicites plus larges de révision et de transfert mêlant consonnes et voyelles connues, ainsi que des variantes de nouveauté lorsque possible. Par exemple, si P/T/S/R sont disponibles, exploiter PA, PI, TA, SA, RI, etc. si la voyelle correspondante est disponible. Un mot comme PAPA, PAPI, PUMA, SALAMI ou TUBA peut être sélectionné seulement si son code et la fusion nécessaire sont fonctionnels. Ne pas fabriquer de mots au hasard à partir du réservoir. Un graphème non disponible ne peut être exigé pour la lecture autonome ni servir de distracteur nécessitant son interprétation ; les distracteurs purement graphiques d’un assemblage demeurent permis selon la fiche. Les banques historiques restent inchangées jusqu’à une migration explicitement demandée.

- Introduire une correspondance nouvelle comme objectif principal par mission, avec un maximum d’une par session ; zéro lors d’une séance de révision si nécessaire. Les combinaisons nouvelles de sons fonctionnels (y compris connus avant le jeu) sont encouragées.
- **Sons complexes : une mission dédiée (v1.9, demande du créateur).** Quand un graphème complexe ou une lettre à plusieurs sons est introduit (C, CH, G, etc.), la mission lui est consacrée. Le son nouveau y est très répété, dans des mots et des jeux variés. Des défis faciles, sur des sons déjà connus, sont intercalés pour alléger l'effort. Chaque valeur d'une lettre est une correspondance à part : avec une seule nouveauté par mission, C=/k/ et C=/s/ ne sont pas introduits dans la même mission.
- **Ordre après les sons simples (v1.11, décisions du créateur).** Les lettres à plusieurs sons viennent en dernier :
  1. les sons sans variante, ou presque, comme OU et CH ;
  2. le E final muet, avant la lettre C : il ouvre beaucoup de mots (LUNE, ROBE, TOMATE, puis PUCE, LIMACE) ;
  3. la lettre C, en trois missions : CA / CO / CU d'abord, car plus de mots sont disponibles ; puis CE / CI, avec dès cette mission une scène d'opposition franche avec CA / CO / CU, pour que l'enfant voie d'emblée la différence ; puis une mission qui mélange les deux.
- Alterner consonnes et voyelles dans la même série : ne pas consacrer une séance à une seule combinaison.
- Introduire progressivement CV, VC, CVC, structures complexes, graphèmes de plusieurs lettres et règles orthographiques, uniquement avec les prérequis de la fiche.
- Prononcer les sons, pas les noms des lettres : /m/ et /l/ sans voyelle ajoutée. MA = deux phonèmes /m/ + /a/ et une syllabe, pas un phonème unique.
- **Bouton A/a : priorité au choix manuel.** Le bouton est une aide de confort permettant de présenter les lettres, graphèmes, syllabes et mots de l'exercice en majuscules ou minuscules script. Il ne modifie ni les menus, ni les consignes, ni l'histoire, ni la police hors exercice ; il ne change ni l'objectif, ni la réponse attendue, ni la difficulté enregistrée, ni le score, ni l'état de maîtrise.
- Les fiches peuvent néanmoins proposer des présentations en majuscules, en minuscules ou une alternance intentionnelle entre items, voire dans un item lorsqu'elle a un intérêt pédagogique explicite (p. ex. lire ma puis LA ; combiner M et a). Ce sont des suggestions de présentation et non une obligation de neutraliser le choix manuel. Quand l'utilisateur impose une casse avec A/a, ce choix prime sur la présentation proposée, même en cas d'alternance ; respecter le fonctionnement existant du bouton. Ne pas imposer un nouveau mode ni une interface supplémentaire.
- Ne pas réserver une casse aux bonnes réponses, ne pas utiliser la casse comme indice, ne pas opposer deux écritures d'une même réponse comme si elles étaient deux réponses distinctes et ne pas pénaliser une réponse à cause de sa casse, sauf objectif orthographique explicitement enseigné dans une future fiche. Préserver les accents, et éviter les caractères indiscernables dans la police. Une variation de casse n'est pas une nouvelle connaissance ni, à elle seule, une preuve de généralisation suffisante.
- Tous les mots que l'enfant doit lire entièrement (et tous les mots d'une phrase à lire seul) doivent être déchiffrables avec les correspondances fonctionnelles (enseignées ou connues auparavant) et les règles nécessaires déjà enseignées ou confirmées, sauf exception explicitement apprise et enregistrée par une fiche. Ne pas fabriquer de faux mots en les présentant comme réels.
- Pour rechercher uniquement le début d'un mot écrit, autoriser une fin encore inconnue ; ne tester que le début régulier et accessible. Pour /ma/, MAMAN et MALADE conviennent ; MAISON (/mɛ/) non. MARTEAU commence par /m/+/a/, mais sa première syllabe orale entière est /maʁ/. Ne pas confondre initiale graphique, premier phonème, premiers phonèmes et première syllabe entière. Écarter les ambiguïtés linguistiques des banques initiales : lampe, lion, miel, etc. selon la consigne.
- Les mots illustrés ou révélés en correction peuvent contenir des graphèmes inconnus : ils ne deviennent pas des cibles de lecture complète par ce seul affichage.
- Utiliser des exemples réellement nouveaux et des mots connus en contextes variés. Vérifier la généralisation sur des combinaisons jamais mémorisées, pas seulement la reconnaissance de mots familiers.

## 5. Composition des séances, itérations et niveau de difficulté

Répartition indicative sur les items planifiés selon les connaissances réelles : 50 % acquis/consolidés, 30 % en acquisition, 20 % nouveaux. Objectif souple, pas une contrainte à satisfaire artificiellement lorsque les données sont insuffisantes. Privilégier les révisions échues et les prérequis fragiles. Réviser une notion acquise dans un contexte plus riche, plutôt que réévaluer constamment la même tâche isolée.

**Distinction importante :** répéter une *mécanique* est souhaitable, répéter exactement le même exercice facile n'est pas le but. Dans une même série, conserver la consigne et le geste pour que l'enfant se concentre sur le contenu. Varier les cibles, les distracteurs, les positions et les manipulations et augmenter la difficulté si pertinent.

Repères de conception, à ajuster aux résultats et à la durée réelle :
- Première découverte d'une mécanique : 2 à 3 itérations.
- Missions 4 et suivantes : 3 à 5 itérations par défi familier si possible.
- Mécanique bien connue : 5 à 8.
- Séries de consolidation rapides : 8 à 12 seulement si fluides et compatibles avec la durée de séance.
- Exemple : transformer MI→MA, MA→LA, LA→LI, LI→MI, puis modifier deux graphèmes si la variante est enseignée. Ne pas enchaîner des transformations à deux changements dans une mécanique limitée à un remplacement.
- Ne pas rendre ces quantités ou tous les défis obligatoires en une seule séance ; les actions d'un tri ou d'une construction prennent du temps. Viser davantage d'items au fil des missions, grâce aux mécaniques déjà connues, sans contrainte de vitesse.

Au moins 5 propositions ou éléments manipulables par défaut (souvent 5 à 8). Dans un tri, compter les cartes, pas les bacs ; dans un assemblage, les cartes offertes, pas les emplacements. Privilégier des pièges qui changent une consonne, une voyelle, l'ordre ou distinguent des mots proches. Ne pas inventer de syllabes invalides, de choix redondants ou d'éléments illégitimes pour atteindre cinq. Une réponse orale ouverte sur cible écrite n'a pas d'options ; si le répertoire est insuffisant, utiliser une banque valide différente ou une exception explicite. Une réduction temporaire à 2–4 choix peut être utile en entraînement, puis retour au niveau normal.

Chaque défi doit préciser le nombre indicatif d'itérations, une banque assez large, les cibles, la progression interne et les variantes autorisées. Éviter les suites de réponses prévisibles. Les positions des bonnes réponses ne sont pas fixes. Ne pas multiplier les modèles de jeux dans une même séance simplement pour augmenter le nombre d'items.

## 6. Mémoire des apprentissages et bibliothèque de mots

Le moteur doit conserver le profil réel, les correspondances, syllabes et mots rencontrés, ainsi que l'historique des résultats et les états de maîtrise. Ne pas effacer l'historique des missions précédentes. Les connaissances déclarées par le parent (alphabet reconnu, sons déjà connus) ne sont pas des réponses observées. La déclaration d’un son ouvre l’accès aux exercices adaptés sans modifier son état de maîtrise ni le créditer comme acquis.

Distinguer :
- Non abordé ; présenté/découverte ; en acquisition ; acquis ; consolidé, conformément au référentiel.
- Son→graphème et graphème→son.
- Construction/encodage, lecture/décodage, transformation, repérage du début écrit et compréhension.
- Syllabe déjà rencontrée, réussie, autonome, consolidée ; une combinaison peut être inédite si elle n'a pas été précédemment montrée, y compris en correction.
**Bibliothèque personnelle de mots : une liste unique, cumulative, sans niveaux de maîtrise.** Un mot y entre dès lors qu'il a fait l'objet d'au moins une activité pédagogique validée comme réussie portant sur le mot entier (lecture à voix haute, reconnaissance du mot entendu parmi des mots écrits, construction du mot complet, compréhension mot écrit → image/action, ou sélection du mot écrit correspondant à une image). L'activité doit effectivement demander de traiter le mot entier ; une réponse validée après un nouvel essai peut compter si l'enfant réalise bien l'activité, pas une simple copie de la solution révélée. Ne pas exiger une série de réussites autonomes ou un seuil de maîtrise pour l'ajouter.

- Un mot seulement rencontré, montré en correction, prononcé, utilisé comme distracteur, traité par son initiale ou son début n'entre pas dans la bibliothèque pour cette seule raison. Un code de syllabes sans statut de mot réel n'y entre pas non plus.
- Conserver une seule entrée pour le mot, indépendamment de la casse et des réutilisations ; conserver son orthographe et ses accents. Aucun statut « découvert », « en acquisition », « acquis », « consolidé », aucune catégorie « lu/construit/reconnu/compris », aucun score ni exigence de reclassement dans cette bibliothèque. Une erreur ultérieure ne retire pas un mot déjà ajouté.
- L'historique normal des activités conserve les réponses et leurs objectifs pédagogiques pour le suivi des compétences. Ne pas effacer ces informations ni confondre la présence d'un mot dans la bibliothèque avec une preuve de maîtrise de toutes les compétences de lecture. Les états de maîtrise et les pourcentages des graphèmes, syllabes et compétences restent inchangés ; aucun état de maîtrise propre au mot dans la bibliothèque.
- **Ouverture des mots (v1.5).** Tant qu'un mot de la banque dont les sons sont disponibles reste fermé faute d'une syllabe lue, chaque partie propose au moins une lecture à voix haute d'une syllabe qui aide à l'ouvrir, sans modèle vu auparavant dans la partie. Se limiter à une ou deux de ces lectures par partie (trois seulement si aucun mot n'est encore lisible en M05), et passer les syllabes manquées après les autres. Un mot travaillé dans les deux parties précédentes laisse la place à un autre mot disponible. Les conditions d'ouverture elles-mêmes ne changent pas : deux échecs récents sur une syllabe referment les mots qui la contiennent.
- Réutiliser les mots de cette liste dans des activités variées, avec les prérequis linguistiques adaptés. L'appartenance à la bibliothèque n'autorise pas de proposer un mot en lecture autonome avant que le code et les règles nécessaires soient fonctionnels (enseignement ou connaissance antérieure confirmée, sauf exception explicitement apprise). Les banques de contenus validés et les mots rencontrés dans l'historique restent distincts de cette bibliothèque personnelle.

Exemples : retrouver MOTO parmi des mots écrits après l'avoir entendu, construire LAMA ou relier LAMA à la bonne image après lecture ajoute le mot à la même liste, sans distinction de modalité. Retrouver MAMAN dans une chasse aux mots commençant par MA ou voir MAMAN en correction ne l'ajoute pas. La lecture autonome complète de MOTO demeure une preuve pédagogique différente de sa reconnaissance à partir de l'oral, dans l'historique des activités, et non dans la bibliothèque.

Former des phrases et textes à partir de banques pédagogiques validées, de mots connus et de mots nouveaux complètement déchiffrables. Éviter la concaténation automatique de mots donnant une phrase agrammaticale, sans sens, ou contenant une règle non enseignée. Le but final reste la lecture de mots inédits, non la seule mémorisation d'un dictionnaire.

Conserver les scores et états déjà actés : couverture d'évaluation, réussite au premier essai, maîtrise par sous-objectif et pourcentage de compétence distincts. Les méthodes et seuils indicatifs du référentiel sont paramétrables, non des normes scolaires ; ne pas ajouter de nouvelles mesures fictives. Ne pas assimiler une absence de donnée à une erreur ; une erreur isolée ne retire pas un acquis. Préférer une réussite autonome répétée dans différents exemples et à distance avant le statut consolidé. Une même série multi-cartes n'est pas autant de preuves indépendantes du décodage complet que de clics.

## 7. Validation, consignes et correction

- Parent lit l'histoire et les consignes, nomme les images si nécessaire, prononce les cibles orales des exercices d'encodage/recherche. Il ne prononce pas le mot ou la syllabe que l'enfant est censé déchiffrer. Dans un item mixte, il ne lit pas les cartes texte seules.
- **Consigne de l'adulte toujours ouverte (v1.7)** : dans tous les défis, l'encadré reste déplié, y compris quand il contient la réponse à dicter. L'adulte le cache si l'enfant le recopie.
- Validation automatique des actions de l'enfant : clic, glisser-déposer, assemblage, transformation, choix de porte, mot→image, etc.
- Validation parentale seulement si une production effectivement orale doit être jugée, en particulier la lecture d'un élément écrit affiché. La présence de commandes parentales ne remplace jamais le support écrit à lire. Pas de reconnaissance vocale nécessaire.
- Dans les exercices imagés, afficher le mot entier après réponse, en vert si correct et en rouge si incorrect, avec mise en évidence de la lettre/syllabe correcte lorsque linguistiquement pertinente. Pour les cartes texte, conserver le texte et montrer la bonne réponse. Les couleurs complètent l'explication.
- Dans une sélection multiple, permettre de corriger les choix avant soumission et attendre la fin pour révéler les bonnes réponses ; distinguer intrus et omissions. Ne pas dévoiler les réponses non traitées.
- Noter la première réponse, les aides éventuelles, la modalité, le support, le résultat final, les erreurs, les reprises et la date. Une correction suivie d'une copie ou d'une répétition n'est pas une réussite autonome. Une répétition normale de la consigne n'est pas nécessairement une aide révélatrice.
- Ne pas rendre l'erreur punitive, ne pas imposer de vitesse. Demander au créateur les choix d'animations et de gratification lors de la mise en œuvre.

### 7.1. Traitement de l’erreur (v1.6)

- **Expliquer, puis faire réessayer une fois.** Après une erreur, montrer la réponse donnée et la réponse attendue, avec la lettre qui diffère, ou le découpage en morceaux pour une lecture. L’adulte reçoit la phrase à dire. L’enfant refait ensuite la même question, propositions remélangées et solution cachée. Si ce second essai est aussi manqué, corriger de nouveau et continuer : pas de répétition sans fin.
- **Le nouvel essai sert à apprendre.** Il suit la solution : il ne compte ni comme réussite autonome, ni comme seconde erreur, n’ajoute pas de mot à la bibliothèque et ne modifie pas l’adaptation. Il est conservé avec la première réponse. Une cible corrigée est ensuite considérée comme vue d’après modèle dans la même partie.
- **Une erreur ne donne ni pièce ni gadget** (décision du créateur, 23 décembre 2026). Une erreur corrigée ne rend pas la pièce. Il faut réussir le défi entier sans erreur, éventuellement en le rejouant.
- **Rejouer seulement les défis manqués.** En fin de mission et sur la page d’introduction, proposer les défis encore sans pièce, avec de nouvelles questions autant que la banque le permet. Ne pas proposer un défi que le profil ne permet pas encore de jouer.
- **« Pas interprétable » n’est pas une erreur.** Proposer de relire, comme un vrai premier essai, ou de passer. Une lecture passée ne retire pas la pièce si le reste du défi est réussi, mais un défi sans aucune réponse jugée n’en donne pas.

## 8. Dimension jeu vidéo : lire pour avancer

Construire des aventures cohérentes. Le Docteur Panne est un inventeur maladroit, malicieux, jaloux de Captain Milo, dont les idées se retournent souvent contre lui. L'univers reste drôle et rassurant.

Intégrer progressivement la lecture aux actions : ouvrir un coffre portant le mot demandé, choisir une porte, trouver une clé, suivre un panneau, choisir une potion, assembler un code ou une inscription, livrer un colis à la bonne destination. Une bonne lecture peut mener vers une nouvelle salle, un passage ou une animation ; une erreur vers un cul-de-sac amusant puis une correction et un nouvel essai. Ces conséquences sont des propositions ludiques, pas des règles de récompense imposées. Le créateur décide des effets exacts.

Les étiquettes écrites doivent être le véritable indice de choix ; éviter que la couleur, le décor ou un indice graphique ne révèle la bonne porte. Préserver la validation et la correction pédagogiques même lorsque l'exercice est intégré à une aventure.

Au début, le parent peut demander oralement « Ouvre le coffre où il est écrit LAMA ». Plus tard, lorsque les mots et règles nécessaires sont disponibles, l'enfant peut lire seul une consigne écrite et choisir son action. Ne pas accélérer artificiellement vers des mots ou des phrases non déchiffrables.

### 8.1. Intégration graphique et actions jouables à compter de M05

Le niveau visuel doit évoluer vers une expérience de jeu vidéo, au-delà d’un personnage statique, d’un fond uni, d’un titre narratif et de cartes rectangulaires génériques. Le décor ne se contente pas d’illustrer l'histoire : **l’élément écrit se trouve sur un véritable objet de la scène, et l’action pédagogique agit sur le monde du jeu.**

- Pour la majorité des défis et en priorité toute action facilement scénarisable, proposer un écran illustré cohérent avec le lieu de l’aventure et des objets interactifs intégrés à cet écran. Une carte neutre peut être utile ponctuellement (lecture orale ou manipulation nécessitant une grande lisibilité), mais elle ne doit pas constituer le modèle unique de tous les défis.
- Exemples réutilisables : ouvrir le coffre portant le mot demandé ; choisir une porte étiquetée pour entrer dans une salle ; réparer un vrai pont en plaçant une planche portant la syllabe attendue ; faire glisser le ballon portant un mot ou une syllabe dans un but ; déplacer une caisse vers un bateau portant son étiquette ; choisir l'ingrédient indiqué sur un panneau, mettre la bonne pièce dans une machine, recomposer une inscription sur un panneau.
- Dans chacun de ces exemples, l’écriture est placée sur l’objet ou dans une zone graphique lisible associée à celui-ci. Le geste (clic, glisser-déposer, sélection puis destination, placement/assemblage) correspond à l'action de la scène. Après validation, proposer une conséquence visuelle courte et directement liée au geste : coffre qui s’ouvre, porte franchie, planche posée, ballon qui entre dans le but, colis livré. Ces effets sont des suggestions fonctionnelles ; préserver le système de points, puzzle et récompenses déjà défini, sauf décision explicite.
- L'aspect et l'emplacement des objets ne doivent jamais dévoiler la bonne réponse. Les distracteurs sont aussi crédibles que le bon objet ; positions mélangées, aucune couleur, illustration du mot ou animation anticipée n’indique la cible dans un exercice de décodage. La lisibilité de l’écrit (taille, police, contraste, choix A/a), les contrôles tactiles et l’alternative au glisser-déposer priment sur les détails décoratifs. L’image peut être la réponse lorsque la tâche est explicitement une compréhension mot→image.
- Ne pas transformer le jeu en test d'adresse, de rapidité ou de physique : un ballon correctement choisi doit pouvoir être envoyé dans le but par une action simple, pas par un tir chronométré ou précis. Les animations sont courtes, lisibles et non punitives ; garder la première réponse, la correction, les aides et le nouvel essai. Les consignes pour l’adulte restent accessibles et distinctes de la zone enfant afin de ne pas afficher la cible orale en guise d’indice. Préserver les repères de progression existants et la navigation.
- Réutiliser les moteurs de sélection, de tri, d’assemblage, de transformation et de validation existants, en leur donnant des présentations thématiques réutilisables, plutôt que d’écrire un nouveau mini-jeu technique pour chaque exercice. Ne pas multiplier les gestes ou décors différents entre chaque item d’une série familière.
- Dans chaque fiche de mission, spécifier pour chaque défi : décor/lieu, objets interactifs, position et nature de l'élément écrit, geste attendu, différentes étapes ou états visuels (avant, réponse correcte/incorrecte, correction, reprise), éléments réutilisables, nouveaux assets éventuels et comportement accessible. Si l'inventaire réel est inconnu, le vérifier dans le dépôt. Les éléments écrits doivent être des textes rendus dans le jeu, pas des lettres incrustées dans les illustrations, afin de préserver la variation des contenus et le bouton A/a. Les fonds et objets peuvent être réalisés avec les ressources existantes ou des assets supplémentaires dédiés ; prévoir les visuels complémentaires nécessaires dans les prompts, sans demander un nouveau dessin complet pour chaque item.
- Ces exigences s’appliquent aux futures missions à partir de M05. Elles ne constituent pas une demande de refonte automatique du graphisme des missions 1 à 4.

## 9. Format obligatoire des quatre livrables par nouvelle mission

1. **Fiche de mission Markdown (.md)** complète, programmable sans autre source, rangée dans `docs/pedagogie/`, numérotée, versionnée, avec :
   - titre, scénario et texte exact de l'histoire initiale (4–5 phrases courtes racontant la motivation du Docteur Panne et sa bêtise, puis « Aide Captain Milo à… ») ;
   - page d'introduction avant le premier défi, lue par le parent, illustration distincte du puzzle, bouton de démarrage ; aucune note ni nouvel exercice de découverte imposé ;
   - nouveautés, révisions, objectifs, conditions adaptatives, déroulement des défis et répartition indicative ;
   - pour chaque défi : mécanique, interaction, écran fonctionnel, consigne exacte, nombre d'itérations, exemples complets, banques, distracteurs, réponses, critères de validation et correction, prérequis, variantes et replis permis/interdits, objectifs de suivi ;
   - à partir de M05, banque de mots réels liée aux syllabes travaillées, action intégrée à la scène pour chaque défi lorsque pertinente, objet/support écrit, geste, effets visuels et replis accessibles ;
   - ressources nécessaires, checklist d'acceptation, et limites de modification des anciennes missions.
2. **Prompt d'image pour l'histoire initiale** : héros et méchant, bêtise/problème avant sa résolution, format paysage 4:3 cohérent avec les introductions existantes, même apparence et même style, aucun texte ; distinct du puzzle.
3. **Prompt d'image du puzzle** : scène de déroulement ou résolution de l'aventure, composition distincte de l'introduction, format des puzzles précédents, détails répartis sur toute la surface, aucun texte, bordure ni quadrillage ; fidélité aux modèles des personnages fournis.
4. **Prompt de planche des nouvelles illustrations nécessaires aux exercices** : une seule planche d'images isolées, simples, sans mot ni texte, facilement identifiables, même style que l'imagier existant ; énumérer précisément les assets, éviter les doublons en vérifiant les banques précédentes. Distinguer les nouvelles images indispensables et facultatives. Si l'inventaire réel est inconnu, le vérifier dans `public/` plutôt que déclarer à tort un asset manquant.

Les prompts d'illustration sont livrés séparément, même lorsque la fiche contient une description fonctionnelle des assets. À partir de M05, compléter si nécessaire le quatrième livrable par des prompts distincts de décors ou d’objets interactifs (fonds et états visuels réutilisables, sans lettres ni mots incrustés) ; ne pas confondre ces images de jeu avec la planche d’imagier ni avec l’introduction et le puzzle. L'image initiale ne doit jamais être le puzzle recyclé. Conserver l'apparence de Captain Milo (costume turquoise, éclair jaune, masque/gants/bottes bleu foncé, cheveux bruns, sans cape) et du Docteur Panne selon les images de référence.

## 10. Checklist impérative

Avant de produire ou livrer une mission, vérifier :
- [ ] Toutes les activités standards demandent un traitement ou une manipulation de l'écrit ; aucune variante de repli exclusivement orale ou chasse visuelle aux lettres.
- [ ] Aucun défi dédié à l’introduction d’une lettre isolée à compter de M04 ; la nouvelle correspondance est présentée par le parent puis utilisée dans les activités écrites. Les sons acquis ne sont pas constamment réévalués isolément ; les notions nouvelles sont introduites sans surcharge.
- [ ] Les 17 correspondances simples déjà connues sont éligibles dès le début, sans attendre une mission dédiée ; aucune maîtrise ni réussite n’est inventée. Une seule nouveauté principale par mission et au maximum une par session ; révisions riches, graphèmes de l’étape suivante différés.
- [ ] Les exercices sont réellement interactifs, variés entre les défis, et répétés avec des contenus différents au sein d'un défi.
- [ ] À partir de M05, les syllabes sont rattachées à des mots réels ; les activités portant sur les mots prédominent lorsque le profil le permet, sans quota forcé ni crédit fictif du décodage.
- [ ] Les mots complets à lire sont déchiffrables ; les exercices sur les débuts de mots sont clairement séparés et linguistiquement corrects.
- [ ] À partir de M05, les défis sont majoritairement intégrés à des scènes et objets réellement interactifs ; l’écrit participe à l’action, les conséquences visuelles sont précisées, les distracteurs ne dévoilent rien, et aucune habileté motrice ou vitesse n’est exigée.
- [ ] Le parent ne fournit pas la réponse lors d'une lecture ; les choix et les images ne permettent pas de contourner le décodage évalué.
- [ ] Les banques ont au moins cinq propositions lorsque possible, avec pièges pertinents et une solution bien définie.
- [ ] Les choix de replis sont explicitement fournis. Le moteur ne sélectionne aucun item interdit du seul fait d'une donnée de maîtrise manquante.
- [ ] Les résultats sont enregistrés pour la compétence réellement mesurée ; avancement ludique et maîtrise sont distincts.
- [ ] La bibliothèque contient uniquement les mots ayant fait l’objet d’une activité réussie sur le mot entier, sans statut ni distinction ; les mots seulement vus ou repérés par leur début en sont exclus.
- [ ] Le choix manuel A/a est prioritaire et ne modifie que les lettres de l’exercice ; les variations de casse proposées n’indiquent jamais les réponses.
- [ ] Corrections et validation respectent les principes du document.
- [ ] Les quatre livrables sont fournis, et les anciens niveaux, leur graphisme et leurs règles ludiques sont préservés sauf demande.
