# Captain Milo — Cahier des charges pédagogique et fonctionnel

**Document à transmettre à Codex**  
Version 2.1 — 20 décembre 2026  
Objet : définir le fonctionnement général du moteur pédagogique et des futures missions, en préservant l’application existante.

---

## 0. Statut et priorité

Ces documents forment un ensemble : le cahier des charges V2.1 décrit le moteur et ses exigences fonctionnelles ; le référentiel V2.1 fixe le code, les prérequis et le suivi ; les règles permanentes (fichier de nom stable `Captain_Milo_Regles_permanentes_v1.md`, version interne 1.3 ou ultérieure) fixent les règles de conception les plus récentes ; les fiches de mission donnent les activités et banques concrètes. En cas de contradiction pédagogique, les règles permanentes les plus récentes puis les consignes explicites de la nouvelle mission priment, sans recalculer arbitrairement les seuils validés ni réécrire les anciennes missions. M01 v1.0 et M02 v1.1 sont des références historiques : ne pas appliquer rétroactivement leurs variantes devenues interdites à M03 ou aux suivantes. M03 v1.2 remplace les versions précédentes de sa fiche. Les décisions déjà implémentées restent en place, sauf correction ou migration expressément demandée par le créateur. Les révisions V2.1/V1.3 définissent le nouveau cadre ; elles n’autorisent pas à elles seules la réécriture des missions 1 à 4. Lors d’une migration expressément demandée, ce cadre prime sur les répertoires fermés et les anciens défis élémentaires des fiches ; préserver leurs scénarios, visuels, récompenses et historique.

Cette V2.1 adapte le moteur au réservoir initial R17 (option B) et à une nouveauté principale par mission, sans modifier les états de maîtrise, les seuils ni ordonner une refonte du design ou des niveaux existants.

## 1. Contexte et objectif

Je développe un jeu vidéo éducatif pour apprendre progressivement à lire à un enfant de cinq ans. L'univers narratif est celui de Captain Milo. L'enfant doit accomplir des missions composées de défis interactifs, variés et courts, qui mobilisent progressivement les compétences nécessaires à la lecture.

### Profil initial de l'enfant

- Reconnaît déjà les lettres majuscules et minuscules script.
- Connaît quelques sons de lettres, mais leur inventaire précis reste à établir. Le parent peut renseigner les 17 correspondances simples connues dans le profil ; celles-ci sont disponibles pour des exercices adaptés dès le début, sans être considérées comme acquises.
- Ne sait pas encore identifier de manière fiable le premier phonème d'un mot.
- Ne lit pas encore les syllabes de manière autonome.
- Joue accompagné d'un parent, qui lit les consignes et prononce les sons ou les mots lorsque nécessaire.
- Durée cible d'une session : environ 10 minutes, sans obligation de terminer une mission dans ce délai.
- Aucun son, aucune synthèse vocale et aucune reconnaissance vocale ne sont nécessaires.
- Objectif final : lire et comprendre des phrases simples de manière autonome.

L'enfant doit pouvoir agir lui-même à l'écran le plus souvent possible. Il ne s'agit pas de numériser des fiches scolaires ni de construire uniquement une succession de QCM : la lecture doit devenir le moyen d’agir dans l’aventure (portes, coffres, pancartes, codes, consignes). Les éléments de jeu ne doivent pas fournir un indice de réponse qui contourne l’écrit. Le profil de départ est historique ; utiliser l’historique réel pour les notions actuelles.

## 2. Répartition des responsabilités

### ChatGPT — conception pédagogique et conception des défis

ChatGPT fournit, progressivement et dans des documents séparés :

- Le référentiel des compétences, la progression des correspondances graphèmes-phonèmes et les prérequis entre notions.
- Le catalogue des mécaniques de mini-jeux : présentation à l'écran, interaction, consigne, déroulement, réponse attendue et correction pédagogique.
- Les missions numérotées et scénarisées (mission 1, mission 2, etc.), avec leurs objectifs et leurs défis.
- Les variantes et niveaux de difficulté de chaque défi.
- Les banques de contenus validés : lettres, phonèmes, graphèmes, syllabes, mots, phrases, images à prévoir, réponses et distracteurs.
- Les indications permettant de mesurer les apprentissages et de sélectionner les exercices appropriés.

Les fiches de M01 à M03 sont séparées de ce document. Les nouvelles missions sont transmises une par une ; ne pas inventer des exercices non validés.

### Codex — conception technique et implémentation

Codex doit :

- Traduire les fiches pédagogiques en mini-jeux fonctionnels et réutilisables.
- Concevoir le stockage persistant du profil pédagogique, l'historique des réponses et le moteur adaptatif.
- Composer les sessions à partir des missions, des fiches et des banques de contenus fournies, en fonction des apprentissages réels de l'enfant.
- Gérer la validation automatique et les validations parentales nécessaires.
- Créer les écrans de suivi pédagogique décrits dans ce document.
- Intégrer le tout dans l'application existante, sans écraser les choix techniques ou graphiques déjà validés avec le créateur.
- Prévoir l'ajout de nouvelles missions, notions, mécaniques et banques de données sans devoir reconstruire le moteur pédagogique.
- Signaler les données manquantes, incohérences pédagogiques ou cas non couverts plutôt que d'inventer une progression ou des exemples non vérifiés.

Le créateur de l'application et Codex décident ensemble des animations, récompenses, pièces de puzzle, transitions, points éventuels, design et modalités de gratification. ChatGPT peut proposer des pistes, mais ne fixe pas ces décisions. Les choix déjà actés avec Codex doivent être conservés.

## 3. Architecture : quatre éléments indépendants mais liés

| Élément | Définition | Exemple |
|---|---|---|
| Mission | Aventure narrative donnant un objectif à l'enfant. | Réparer le générateur de la ville. |
| Mini-jeu | Mécanique interactive réutilisable dans différents contextes. | Assembler des lettres. |
| Notion pédagogique | Contenu précis ou savoir-faire travaillé par le défi. | Le graphème M associé à /m/ ; fusionner /m/ et /a/. |
| Niveau de maîtrise | État individuel de l'apprentissage d'une notion ou compétence. | M est en acquisition ; A est acquis. |

Un **défi** est une instance concrète d'un mini-jeu à l'intérieur d'une mission : par exemple, « Réparer le générateur » utilise la machine à fusionner avec M et A. Un défi peut comporter plusieurs items (questions ou manipulations successives).

Une **session** correspond à une période de jeu d'environ dix minutes. Une mission peut s'étendre sur plusieurs sessions. Les missions suivent un scénario, mais leur contenu pédagogique doit rester adaptable. L'avancement narratif, les récompenses et la maîtrise pédagogique ne sont pas équivalents.

### Exemple de séparation

- Mission : L'atelier des robots en panne.
- Défi : Ranger les pièces des robots.
- Mini-jeu : tri d'images dans des caisses étiquetées.
- Notions : identifier /m/ et /l/ en début de mot, associer M et L à ces sons.
- Contenu : maison, mouton, lune, lapin.
- Maîtrise : M déjà étudié ; L en découverte ou en acquisition selon le profil.

La même mécanique peut être réutilisée plus tard pour trier MA/MI, OU/CH ou associer des mots à des images. Ne pas lier définitivement un mini-jeu à un son ou à un numéro de mission.

## 4. Progression pédagogique générale

Les phases suivantes se chevauchent ; il ne s'agit pas de niveaux strictement cloisonnés.

| Phase | Apprentissages | Exemples |
|---|---|---|
| 1 | Préparation phonologique (historique et aide parentale) | Explication orale du son ; ne plus programmer d’exercices exclusivement oraux comme défis standards. |
| 2 | Correspondances lettres-sons | Associer A à /a/, M à /m/, L à /l/. |
| 3 | Fusion phonémique | /m/ + /a/ = /ma/, puis MA, MI, LA, LI. |
| 4 | Manipulation des sons et syllabes écrites | Compléter MA, transformer MA en MI, lire AL, MAL. |
| 5 | Lecture et construction de mots simples | LAMA, MOTO, VÉLO lorsque tous les graphèmes et règles requis sont fonctionnels. |
| 6 | Complexification progressive | Syllabes fermées, groupes consonantiques, graphèmes OU, CH, ON, etc. |
| 7 | Lecture et compréhension de phrases | Associer une phrase à une scène, exécuter une consigne écrite. |
| 8 | Compréhension de petits textes | Lire quelques phrases, retrouver une information, ordonner des événements. |

### Règles pédagogiques fondamentales

- Distinguer le nom d'une lettre du son qu'elle représente. Le parent prononce /m/ (« mmmm »), pas « ème », pour un exercice de fusion.
- Distinguer une lettre, un graphème (une ou plusieurs lettres représentant un son) et un phonème (unité sonore).
- Ne pas attendre la connaissance de tous les sons avant de commencer la fusion et la lecture de syllabes.
- Travailler les correspondances, la fusion et la conscience phonologique dans des exercices écrits et manipulations du code. Exclure les chasses visuelles aux lettres et appariements de casse isolés, la chasse de sons/syllabes sur images seules sans lettre à interpréter, le comptage de syllabes de routine, la fusion/segmentation sur écran neutre et les QCM son→lettre isolés répétitifs et les défis dédiés à la découverte d’une lettre isolée (à compter de M04 et lors des migrations explicitement demandées). Le parent peut expliquer oralement ; cette présentation ne constitue pas un défi évalué.
- Distinguer les syllabes orales du découpage écrit ; par exemple « tomate » comporte généralement deux syllabes orales, même si l'on utilise TO-MA-TE comme découpage écrit d'assemblage.
- Pour une activité de lecture autonome, utiliser des mots et phrases déchiffrables à partir des correspondances fonctionnelles (enseignées ou connues auparavant) et des particularités orthographiques nécessaires enseignées ou confirmées. Les exceptions éventuellement enseignées devront être explicitement répertoriées.
- Les mots illustrés ou utilisés pour le repérage d’un début régulier peuvent contenir des graphèmes inconnus dans la partie non évaluée. Leur affichage après correction est une exposition à l’écrit, pas une preuve de lecture du mot entier.
- Ne pas confondre reconnaissance visuelle, encodage (passer du son à l'écrit), décodage (passer de l'écrit au son) et compréhension.
- Une image peut soutenir la compréhension, le tri vers une destination écrite, l’encodage ou la lecture ; elle ne doit pas permettre de contourner le décodage évalué. Les séries mixtes distinguent les preuves fournies par les cartes illustrées et écrites. Dès que possible, privilégier les mots écrits seuls.
- L'ordre détaillé des graphèmes et les banques de mots seront fournis par ChatGPT ; les exemples de ce document sont illustratifs, pas une progression obligatoire.

## 5. Mémoire pédagogique persistante

### 5.1. Notions à suivre individuellement

L'application doit pouvoir enregistrer séparément :

- Reconnaissance visuelle des lettres, en majuscules et minuscules script, et association entre les deux écritures.
- Connaissance des correspondances graphèmes-phonèmes, dans chaque sens pertinent (lettre vers son, son vers lettre).
- Identification d'un phonème dans un mot oral : début, milieu, fin.
- Discrimination de phonèmes proches.
- Syllabes orales : comptage, segmentation, comparaison.
- Fusion et segmentation phonémiques.
- Syllabes écrites : reconnaissance, lecture orale, construction, transformation.
- Graphèmes complexes et particularités orthographiques enseignés.
- Activités portant sur le mot entier : lecture, construction, reconnaissance et compréhension, dans l’historique des réponses et le suivi des compétences. La bibliothèque personnelle est une liste unique, sans statut par mot (section 5.4).
- Phrases et textes : lecture et compréhension.

Un son connu ne signifie pas automatiquement que l'enfant sait le retrouver au début d'un mot ou le fusionner avec un autre son. La reconnaissance de M, l'association M → /m/, la lecture de MA et la capacité générale de fusionner deux phonèmes doivent donc pouvoir être suivies séparément.

### 5.2. États de maîtrise (hors bibliothèque de mots)

| État | Définition | Couleur indicative pour le tableau |
|---|---|---|
| Non abordée | Notion jamais enseignée ou évaluée. | Gris |
| En découverte | Notion présentée ou introduite, maîtrise non encore évaluée. | Bleu |
| En acquisition | Réussites insuffisamment stables, erreurs ou aides fréquentes. | Orange |
| Acquise | Réussites autonomes répétées dans des situations variées. | Vert |
| Consolidée | Réussites autonomes confirmées à distance, sur de nouveaux exemples. | Vert foncé ou vert avec symbole distinctif |

Une notion non évaluée ne doit pas être assimilée à une notion échouée. Une notion acquise peut redevenir prioritaire en révision si les erreurs se répètent. Ne pas imposer de régression sur une seule erreur.

Le profil initial indique que l’alphabet est reconnu d’après le parent. Enregistrer cette information comme **déclarée**, et non comme 52 réussites réellement observées. Ne pas réintégrer des défis VIS/CASE en routine ni en repli des nouvelles missions. Déterminer le profil des sons par les déclarations parentales et les véritables observations dans des activités écrites. Réutiliser le profil existant ou prévoir un renseignement simple et modifiable des correspondances R17 connues, inconnues ou incertaines/non renseignées, par direction si cette donnée existe. Ne pas rendre ce renseignement obligatoire pour jouer et ne pas imposer un test exhaustif de lettres. Stocker la provenance et la date de la déclaration distinctement de l’observation ; ne pas passer une notion en acquise par déclaration, simuler un résultat, ni écraser l’historique. Le parent peut actualiser son appréciation.

### 5.3. Historique des réponses

Pour chaque item évalué, prévoir au minimum :

- Identifiants de session, mission, défi, mini-jeu et item de contenu.
- Notion principale évaluée, notions secondaires mobilisées, compétence et niveau de difficulté.
- Modalité de réponse et modalité de validation (automatique ou parentale).
- Première réponse, résultat de cette réponse, nombre de tentatives, aides utilisées avant ou après la réponse.
- Résultat final, correction présentée, date et heure.
- Caractère autonome, accompagné ou non interprétable (par exemple consigne mal comprise, manipulation interrompue).

Ne pas compter comme réussite autonome une réponse donnée après révélation de la solution. Une réponse obtenue avec l'aide du parent n'est pas nécessairement observable dans un jeu automatique : ne pas prétendre pouvoir la détecter sans information disponible. Les interventions orales prévues par la consigne ne constituent pas une aide en elles-mêmes.

Une carte de découverte ou une démonstration guidée ne compte ni comme réussite ni comme échec. Les erreurs techniques, abandons et manipulations annulées ne constituent pas des erreurs de lecture.

Conserver l'historique afin de pouvoir recalculer la maîtrise si les règles évoluent. Éviter de créditer automatiquement toutes les notions secondaires d'un défi : attribuer la preuve à ce que le défi mesure réellement.

### 5.4. Bibliothèque personnelle des mots

**Bibliothèque personnelle de mots : une liste unique, cumulative, sans niveaux de maîtrise.** Un mot y entre dès lors qu'il a fait l'objet d'au moins une activité pédagogique validée comme réussie portant sur le mot entier (lecture à voix haute, reconnaissance du mot entendu parmi des mots écrits, construction du mot complet, compréhension mot écrit → image/action, ou sélection du mot écrit correspondant à une image). L'activité doit effectivement demander de traiter le mot entier ; une réponse validée après un nouvel essai peut compter si l'enfant réalise bien l'activité, pas une simple copie de la solution révélée. Ne pas exiger une série de réussites autonomes ou un seuil de maîtrise pour l'ajouter.

- Un mot seulement rencontré, montré en correction, prononcé, utilisé comme distracteur, traité par son initiale ou son début n'entre pas dans la bibliothèque pour cette seule raison. Un code de syllabes sans statut de mot réel n'y entre pas non plus.
- Conserver une seule entrée pour le mot, indépendamment de la casse et des réutilisations ; conserver son orthographe et ses accents. Aucun statut « découvert », « en acquisition », « acquis », « consolidé », aucune catégorie « lu/construit/reconnu/compris », aucun score ni exigence de reclassement dans cette bibliothèque. Une erreur ultérieure ne retire pas un mot déjà ajouté.
- L'historique normal des activités conserve les réponses et leurs objectifs pédagogiques pour le suivi des compétences. Ne pas effacer ces informations ni confondre la présence d'un mot dans la bibliothèque avec une preuve de maîtrise de toutes les compétences de lecture. Les états de maîtrise et les pourcentages des graphèmes, syllabes et compétences restent inchangés ; aucun état de maîtrise propre au mot dans la bibliothèque.
- Réutiliser les mots de cette liste dans des activités variées, avec les prérequis linguistiques adaptés. L'appartenance à la bibliothèque n'autorise pas de proposer un mot en lecture autonome avant que le code et les règles nécessaires soient fonctionnels (enseignement ou connaissance antérieure confirmée, sauf exception explicitement apprise). Les banques de contenus validés et les mots rencontrés dans l'historique restent distincts de cette bibliothèque personnelle.

Exemples : retrouver MOTO parmi des mots écrits après l'avoir entendu, construire LAMA ou relier LAMA à la bonne image après lecture ajoute le mot à la même liste, sans distinction de modalité. Retrouver MAMAN dans une chasse aux mots commençant par MA ou voir MAMAN en correction ne l'ajoute pas. La lecture autonome complète de MOTO demeure une preuve pédagogique différente de sa reconnaissance à partir de l'oral, dans l'historique des activités, et non dans la bibliothèque.

## 6. Tableau de bord pédagogique destiné au parent

Créer un espace de suivi distinct de l'interface de jeu de l'enfant. Sa présentation graphique est à valider avec le créateur.

### 6.1. Tableau des lettres et des sons

Prévoir une grille A–Z avec, pour chaque lettre, un état de reconnaissance visuelle et un état de connaissance du son étudié. Un sélecteur ou deux onglets peuvent séparer ces deux informations pour éviter toute confusion.

Exemple de données fictives pour illustrer l'onglet « Sons des lettres » :

| A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|
| Acquis | — | — | — | — | — | — |
| **H** | **I** | **J** | **K** | **L** | **M** | **N** |
| — | Acquis | — | — | En acquisition | Acquis | — |
| **O** | **P** | **Q** | **R** | **S** | **T** | **U** |
| En acquisition | — | — | Découverte | En acquisition | — | — |
| **V** | **W** | **X** | **Y** | **Z** | | |
| — | — | — | — | — | | |

— = non abordée. Dans l'application, remplacer les libellés de chaque case par un codage visuel clair, avec légende et états accessibles autrement que par la seule couleur.

Cliquer sur une lettre doit idéalement permettre de consulter les correspondances étudiées, leur état, les dernières réponses et les révisions à prévoir. Pour les lettres ayant plusieurs valeurs sonores (C, G, S, etc.), prévoir des sous-notions distinctes : une lettre ne doit pas être considérée entièrement maîtrisée lorsque seul l'un de ses sons a été appris.

### 6.2. Tableau des graphèmes et syllabes

Prévoir une grille distincte pour les graphèmes complexes (OU, CH, ON, AI…) et une grille pour les syllabes, avec les mêmes états de maîtrise.

Exemple fictif : MA et MI acquises ; LA, LI et MO en acquisition ; LO, AM et AL non abordées.

Prévoir si possible des filtres par état, graphème et structure syllabique (CV, VC, CVC, CCV…). Ne pas créer un inventaire exhaustif de toutes les syllabes françaises : afficher celles du référentiel fourni et celles effectivement rencontrées. Une syllabe mémorisée ne suffit pas à démontrer une compétence générale de fusion ; vérifier aussi des combinaisons nouvelles de sons connus.

### 6.3. Compétences et pourcentages

Afficher des barres de progression par compétence, par exemple :

| Compétence | Pourcentage fictif d'illustration |
|---|---:|
| Reconnaissance visuelle des lettres | 100 % |
| Association graphèmes-phonèmes | 30 % |
| Identification du son initial | 25 % |
| Discrimination des sons | 20 % |
| Comptage des syllabes orales | 45 % |
| Segmentation phonémique | 15 % |
| Fusion des sons | 20 % |
| Lecture de syllabes | 10 % |
| Construction de mots | 5 % |
| Lecture de mots | Non évaluée |
| Compréhension de mots écrits | Non évaluée |
| Lecture de phrases | Non évaluée |
| Compréhension de phrases | Non évaluée |

Ces chiffres sont fictifs, destinés uniquement à montrer le type d'interface souhaité. Ne jamais les préremplir comme résultats réels de l'enfant.

Le pourcentage doit représenter une progression pédagogique définie, et non une simple proportion de clics corrects ni une estimation de niveau scolaire. Proposition initiale à discuter avec le créateur et ChatGPT :

- Chaque compétence possède un ensemble versionné de sous-objectifs pédagogiques de référence, de poids égaux par défaut.
- Attribuer une valeur par sous-objectif : non abordé ou en découverte = 0 ; en acquisition = 0,5 ; acquis ou consolidé = 1.
- Calculer la progression = 100 × somme des valeurs pondérées / somme des poids des sous-objectifs du périmètre choisi. Arrondir à l'entier.
- Afficher le périmètre (par exemple « correspondances simples du niveau initial »), le nombre de sous-objectifs acquis et le nombre de sous-objectifs évalués. Si aucune évaluation n'existe, afficher « Non évaluée » plutôt que 0 %. Séparer les connaissances déclarées par le parent des connaissances observées.
- Afficher éventuellement, à part, le taux de réussite autonome au premier essai et le nombre d'items correspondants. Ne pas le confondre avec la progression de la compétence.
- Ne pas calculer de pourcentage de maîtrise si le référentiel de sous-objectifs n'a pas encore été fourni. Afficher alors « Référentiel à définir » ou les résultats bruts disponibles.

Exemple : sur 10 sous-objectifs, 3 acquis, 4 en acquisition et 3 non abordés donnent une progression indicative de 50 % et une couverture d'évaluation d'au moins 7/10. Ce score n'est pas un test standardisé de lecture.

### 6.4. Proposition de règles d'acquisition (paramétrable)

Conserver les seuils paramétrables validés avec Codex ; le référentiel V2 reprend les repères V1 sans les recalculer : passage à « acquise » après au moins 5 items distincts pertinents sur au moins 2 sessions, au moins 80 % de réussites autonomes au premier essai parmi les 10 derniers items admissibles, et variété des exemples/combinaisons. Ne pas utiliser une série de répétitions du même item comme preuves indépendantes.

Passage à « consolidée » proposé après au moins 2 réussites autonomes nouvelles à partir de J+7 après acquisition, conformément au référentiel V2. Pour les notions qui ne peuvent pas être évaluées dans plusieurs mécaniques, appliquer une règle adaptée à la fiche. Si deux erreurs autonomes récentes sur trois réapparaissent, remettre la notion en révision et réexaminer son état, selon les paramètres validés.

Ces seuils sont des heuristiques, pas des normes scolaires ni des critères d’ajout d’un mot à la bibliothèque. Prévoir qu’ils puissent être modifiés sans perdre l’historique ; ne pas modifier ceux déjà paramétrés sans demande.

## 7. Moteur adaptatif : composition des sessions et missions

### 7.1. Répartition cible des activités pédagogiques

| Catégorie | Part cible | Rôle |
|---|---:|---|
| Notions déjà acquises ou consolidées | **50 %** | Réactivation, confiance, maintien des acquis et transfert. |
| Notions en cours d'acquisition | **30 %** | Consolider les connaissances fragiles et retravailler les erreurs. |
| Nouvelles notions | **20 %** | Découvrir de nouveaux sons, graphèmes ou savoir-faire. |

Ces pourcentages sont une cible souple, pas une obligation mathématique à chaque mission. Pour les calculs, prendre comme unité les activités/items pédagogiques planifiés, en attribuant à chacun une catégorie principale selon l'objectif dominant. Une découverte non évaluée peut compter dans les 20 % de nouveauté, sans être comptabilisée comme une réponse réussie. Tenir compte du temps réel de jeu pour conserver des sessions d'environ dix minutes.

Exemple : une session comportant dix items planifiés peut contenir cinq items de révision d'acquis, trois de consolidation et deux de découverte ou d'application d'une nouvelle notion. Ces dix items peuvent être répartis dans quatre ou cinq défis différents. Ce n'est pas nécessairement dix écrans ni dix mini-jeux.

### 7.2. Règles de sélection

1. Lire le profil pédagogique et les prérequis des défis disponibles.
2. Choisir les révisions dues, en privilégiant les notions fragiles et celles non retravaillées depuis longtemps.
3. Construire le réservoir de révision à partir de R17 (L, M, P, T, S, Z, R, D, F, J, V, B, N, A, U, I, O dans leurs valeurs initiales décrites au référentiel). Inclure les correspondances simples déjà fonctionnelles ou déclarées connues, indépendamment de la mission qui les a initialement introduites. Une déclaration autorise un premier essai adapté dans le sens pertinent sans test préalable obligatoire ; si non fonctionnel, guider ou substituer un item. Une réussite ou erreur n’est enregistrée que si l’enfant a effectivement répondu. Ne pas confondre connaissance du son et capacité de fusion.
4. Choisir **une seule correspondance inconnue comme nouveauté principale de la mission**, parmi R17 en priorité, avec possibilité de report en cas de difficulté. Maximum une correspondance réellement nouvelle par mission planifiée et par session au stade initial. Si déjà connue, sélectionner une alternative explicitement validée dans la fiche ou différer ; ne pas inventer une banque. Présenter en direct par le parent et appliquer en contexte écrit, sans défi de lettre isolée. Quand les 17 sont fonctionnelles et la fusion accessible, passer aux correspondances ultérieures (OU, É, AI, CH, etc.). Les combinaisons nouvelles de sons connus sont des transferts, pas des nouveautés graphémiques. Les seuils de maîtrise et les révisions espacées restent inchangés.
5. Alterner les mécaniques de jeu et mélanger les notions anciennes et nouvelles au fil de la session.
6. Après une première découverte guidée, proposer une application adaptée, puis réutiliser cette notion dans de futurs défis.
7. Évaluer les réponses et actualiser les états de maîtrise. Prévoir des révisions espacées, par exemple J+1, J+3, J+7, puis davantage si la maîtrise est stable, avec adaptation selon les résultats. Ces intervalles sont indicatifs.

### 7.3. Situations particulières

- **Peu de sons sont disponibles :** ne pas chercher à remplir artificiellement les 50 %. Utiliser les écrits accessibles, les découvertes guidées et les révisions de combinaisons connues ; ne pas réutiliser un exercice ancien oral seul ou purement visuel.
- **En cas de difficultés répétées :** réduire ou supprimer temporairement la nouveauté, simplifier les distracteurs et retravailler le même objectif dans une autre mécanique.
- **Si une notion est déjà acquise ou fonctionnelle :** remplacer une découverte inutile par une révision enrichie ou une nouveauté autorisée, sans changer l’histoire de la mission. Une correspondance déclarée connue n’a pas à attendre son introduction narrative ; tester sa fonctionnalité lors d’une application écrite adaptée et non dans une série de QCM de lettre isolée.
- **Si un défi de lecture a des prérequis manquants :** choisir une variante écrite accessible, remplacer le défi par un équivalent écrit prévu ou le différer. Ne pas introduire prématurément des graphèmes pour respecter le scénario.
- **Si aucune variante valide n'existe :** signaler le besoin de contenu pédagogique supplémentaire ; ne pas générer arbitrairement des mots ou des réponses ambiguës.
- **Si l'enfant est fatigué :** permettre d'arrêter la session et de reprendre la mission ultérieurement sans perte des données.

Le moteur doit pouvoir proposer une combinaison nouvelle de phonèmes connus pour vérifier le transfert, sans présenter celle-ci comme un nouveau son. Les réponses et distracteurs devront respecter le type d'activité et ses prérequis. Un exercice sur le début régulier ou la correction illustrée peut contenir des graphèmes inconnus en dehors de la partie évaluée ; un défi de décodage autonome du mot entier ne le peut pas. Un mot figurant dans la bibliothèque ne dispense pas de vérifier les prérequis.

## 8. Fonctionnement des mini-jeux

### 8.1. Catalogue indicatif de mécaniques

Ce catalogue définit les types de composants admissibles pour les nouvelles missions. Les composants anciens de chasse visuelle, mémoire de casse, phonologie exclusivement orale, rimes et comptage/segmentation oraux peuvent rester dans M01/M02 et leurs résultats historiques, mais ne sont pas sélectionnables dans le parcours standard des nouvelles missions ni en repli. Ne pas tout implémenter d’un seul coup.

| Famille | Mini-jeu | Action principale de l'enfant |
|---|---|---|
| Lettres | Lettre mystère | Cliquer sur la lettre correspondant au son initial d'une image nommée. |
| Sons | Chasse aux sons | Sélectionner des mots écrits dont le début régulier correspond au son entendu ; support mixte possible. |
| Sons | Intrus | Éliminer un mot écrit dont le début régulier diffère, selon la consigne. |
| Sons | Tri des colis | Glisser des images vers des catégories de graphèmes écrits à interpréter. |
| Syllabes | Machine à fusionner | Rapprocher des graphèmes et découvrir leur fusion sonore avec le parent. |
| Syllabes | Code secret | Choisir la syllabe écrite correspondant à celle prononcée. |
| Syllabes | Réparateur | Compléter une syllabe avec la lettre ou le graphème manquant. |
| Syllabes | Transformateur | Remplacer ou réordonner les lettres pour former une autre syllabe. |
| Syllabes | Portes magiques | Déplacer le héros vers la porte portant la combinaison demandée. |
| Syllabes | Domino | Associer des éléments selon la règle pédagogique donnée dans la fiche. |
| Syllabes | Labyrinthe | Suivre un parcours en sélectionnant les graphèmes ou syllabes attendus. |
| Mots | Puzzle des mots | Assembler des syllabes pour construire un mot. |
| Mots | Mot en désordre | Réordonner des lettres pour construire un mot. |
| Mots | Syllabe disparue | Insérer le morceau manquant d'un mot. |
| Mots | Constructeur de mots | Assembler des éléments écrits, puis identifier l'image du mot obtenu. |
| Mots | Mot-image | Lire un mot non prononcé par le parent et choisir l'image. |
| Mots | Image-mot | Choisir parmi plusieurs mots écrits celui qui désigne l'image. |
| Mots | Marchand | Lire une liste de mots et déplacer les objets correspondants. |
| Mots | Lecture orale | Prononcer une syllabe ou un mot affiché ; validation parentale. |
| Phrases | Photo mystère | Lire une phrase et choisir la scène qui lui correspond précisément. |
| Phrases | Réalisateur | Déplacer des objets ou personnages pour respecter une phrase écrite. |
| Phrases | Phrase cassée | Remettre des mots dans le bon ordre. |
| Phrases | Dessin guidé | Construire un décor en suivant des consignes écrites. |
| Textes | Enquête | Lire des indices pour sélectionner une solution. |
| Textes | Histoire mélangée | Réordonner des événements après lecture de phrases ou d'un texte. |

Prévoir des interactions tactiles accessibles : gros éléments cliquables, sélection simple et multiple, glisser-déposer, assemblage, liaison, tri, remplacement, remise en ordre, déplacement et manipulation d'un décor. Pour le glisser-déposer, proposer si possible une alternative « sélectionner l'objet puis sa destination ». Une difficulté motrice ne doit pas être interprétée comme une difficulté pédagogique.

### 8.2. Trois modes de validation

| Mode | Rôle du parent | Rôle de l'enfant | Qui valide ? |
|---|---|---|---|
| Automatique, sans prononciation de la cible | Lit la consigne sans lire le mot ou la phrase à déchiffrer. | Clique, assemble ou manipule pour répondre. | Application. |
| Automatique, avec intervention orale | Nomme les images, prononce un son, une syllabe ou un mot selon la consigne. | Sélectionne, construit ou trie des éléments en interprétant les écrits. | Application. |
| Parentale | Écoute une réponse orale sur la cible écrite et la valide. | Lit la cible écrite non prononcée. | Parent, via un contrôle discret. |

Prévoir aussi un mode non évalué pour les découvertes et démonstrations. La validation parentale peut se limiter à « Correct / Incorrect », avec une option « Avec aide » si le créateur souhaite la conserver. Le parent ne doit pas avoir à valider manuellement un résultat que l'application peut déterminer automatiquement.

Le fait que l'enfant appuie sur un bouton pour soumettre sa réponse n'est pas une autoévaluation : c'est l'application qui compare la réponse aux critères attendus.

### 8.3. Correction pédagogique après réponse

La correction n'est pas seulement un signal de réussite ou d'échec. Elle doit rendre visible l'information à apprendre.

**Exemple imposé pour les activités de lettre initiale :**

- Afficher une illustration de maison, sans mot écrit, et au moins cinq graphèmes écrits disponibles lorsque le répertoire le permet (M, L, A, I, O si appropriés ; aucun graphème inconnu nécessaire pour atteindre cinq).
- Le parent lit la consigne et nomme l'image si nécessaire : « Par quelle lettre commence maison ? » (pour une activité phonologique, insister sur le premier son).
- L'enfant clique sur une lettre.
- Si M est choisi : afficher le mot complet MAISON sous l'image en vert, en mettant en évidence le M initial.
- Si une autre lettre est choisie : afficher MAISON en rouge, en mettant en évidence le M correct. Enregistrer l'item comme non réussi au premier essai, même si l'enfant corrige ensuite sa réponse.
- Le mot affiché suit la casse proposée et le choix manuel prioritaire A/a (section 8.6). Aucune lecture autonome de MAISON n'est exigée avant l'enseignement de AI, S entre voyelles et ON.

Adapter le même principe aux autres jeux lorsque pertinent : révéler le mot entier, la syllabe correcte, la lettre manquante, le découpage ou l'association attendue. Pour une sélection multiple, permettre de corriger les choix avant soumission et révéler les bonnes réponses seulement après soumission de l’ensemble ; enregistrer aussi les cibles non sélectionnées et intrus. Dans un tri ou un assemblage, une réponse partiellement réalisée n'est pas nécessairement une réponse soumise.

Le vert et le rouge doivent être accompagnés d'un signe visuel ou d'une mise en évidence de la solution, afin que la couleur ne soit pas le seul signal. Les modalités précises (animation, temporisation, bouton suivant, nouvelle tentative, aide) sont à discuter avec le créateur.

### 8.4. Exemple de défi combinant plusieurs étapes

**Construire un mot puis comprendre ce qu'il désigne.**

1. Le parent prononce « LAMA ». L’écran présente les lettres mélangées M, A, L, A, I, N (dont deux A) et quatre emplacements vides ; N peut être une lettre parasite familière.
2. L'enfant place les lettres dans le bon ordre. L'application vérifie LAMA.
3. Le mot construit apparaît avec cinq images : lama, lapin, lion, loup, mouton. L'enfant sélectionne le lama.
4. L'application valide l'association.

Cette activité entraîne l'encodage puis l'association mot-image. Comme le parent a prononcé la cible à l'étape 1, l'étape 3 ne suffit pas à démontrer le décodage autonome. Prévoir un autre item ultérieur présentant un mot déchiffrable nouveau, sans prononciation préalable, pour évaluer la lecture.

### 8.5. Progression de la difficulté

Les fiches de ChatGPT préciseront les axes à faire varier selon le mini-jeu : nombre de choix, proximité sonore ou visuelle des distracteurs, longueur des combinaisons, position du phonème, casse, nombre de graphèmes, degré d'aide, nombre d'actions et complexité des consignes.

Exemple pour le code secret : répertoire mêlant MA/MI/LA/LI, puis pièges partageant voyelle ou consonne, puis inversion régulière explicitement enseignée (LA/AL), puis structures plus complexes. Deux à quatre choix sont réservés au guidage ou au repli temporaire. Il n'est pas nécessaire d'introduire de nouveaux sons pour augmenter la difficulté.

Par défaut proposer au moins cinq choix ou cartes manipulables si le répertoire le permet ; pas de choix artificiellement invalides. Faire évoluer les défis de 2–3 itérations lors de la découverte à 3–5 pour les mécaniques familières dès M04, puis 5–8 si la fluidité le permet (8–12 seulement pour des séries rapides). Répéter la mécanique avec des contenus variés, pas le même item facile. Mélanger l’ordre des réponses et varier les exemples à difficulté comparable. Ne pas augmenter simultanément tous les paramètres. Les distracteurs doivent rester pédagogiquement cohérents et non ambigus. Ne pas imposer de chronomètre ou de contrainte de rapidité au début de l'apprentissage.

### 8.6. Présentation de la casse

- **Bouton A/a : priorité au choix manuel.** Le bouton est une aide de confort permettant de présenter les lettres, graphèmes, syllabes et mots de l'exercice en majuscules ou minuscules script. Il ne modifie ni les menus, ni les consignes, ni l'histoire, ni la police hors exercice ; il ne change ni l'objectif, ni la réponse attendue, ni la difficulté enregistrée, ni le score, ni l'état de maîtrise.
- Les fiches peuvent néanmoins proposer des présentations en majuscules, en minuscules ou une alternance intentionnelle entre items, voire dans un item lorsqu'elle a un intérêt pédagogique explicite (p. ex. lire ma puis LA ; combiner M et a). Ce sont des suggestions de présentation et non une obligation de neutraliser le choix manuel. Quand l'utilisateur impose une casse avec A/a, ce choix prime sur la présentation proposée, même en cas d'alternance ; respecter le fonctionnement existant du bouton. Ne pas imposer un nouveau mode ni une interface supplémentaire.
- Ne pas réserver une casse aux bonnes réponses, ne pas utiliser la casse comme indice, ne pas opposer deux écritures d'une même réponse comme si elles étaient deux réponses distinctes et ne pas pénaliser une réponse à cause de sa casse, sauf objectif orthographique explicitement enseigné dans une future fiche. Préserver les accents, et éviter les caractères indiscernables dans la police. Une variation de casse n'est pas une nouvelle connaissance ni, à elle seule, une preuve de généralisation suffisante.

## 9. Format des futures fiches de mission et de défi

ChatGPT fournit quatre livrables par nouvelle mission selon les règles permanentes :
1. La fiche de mission Markdown avec histoire initiale de 4–5 phrases courtes et appel à l’action, page d’introduction distincte avant les défis, nouveautés/révisions, banques, règles adaptatives, corrections, ressources et checklist.
2. Prompt séparé pour l’illustration d’introduction (bêtise initiale, paysage 4:3, pas de texte).
3. Prompt séparé pour le puzzle (scène de résolution distincte, pas de quadrillage ni de texte).
4. Prompt séparé de planche des nouvelles illustrations nécessaires (images isolées sans texte, vérifier l’inventaire réel des assets, éviter les doublons).

L’objectif narratif et la progression ludique restent distincts des apprentissages mesurés. Les règles de gratification sont décidées avec le créateur et Codex.

Chaque fiche de mission contiendra : identifiant, titre, scénario, objectifs, prérequis, notions à réviser, nouveauté principale et éventuelles alternatives validées, liste des défis, variantes possibles, banques de données diversifiées selon R17 et conditions de remplacement ou de report. Les options nécessitant de lire un graphème doivent respecter la disponibilité fonctionnelle ; le moteur n’invente ni syllabes ambiguës ni mots.

Chaque fiche de défi contiendra autant que nécessaire :

1. Identifiant et titre narratif, identifiant de la mécanique réutilisable.
2. Objectif pédagogique principal, objectifs secondaires et prérequis.
3. Présentation visuelle précise : éléments à afficher, disposition, éléments masqués avant la réponse.
4. Consigne exacte à lire par le parent et intervention orale éventuelle.
5. Interaction de l'enfant et déroulement étape par étape.
6. Mode de validation, réponse attendue et conditions de réussite.
7. Correction pédagogique à afficher après réponse correcte ou incorrecte.
8. Nombre indicatif d’itérations, variantes écrites et niveaux de difficulté, conditions de repli autorisées et interdites.
9. Exemples et banques de contenus : mots, images, lettres, syllabes, réponses, distracteurs, prononciation ou découpage si nécessaire.
10. Données à enregistrer, preuve pédagogique apportée par le défi et limites d'interprétation.
11. Décisions d'expérience utilisateur à discuter avec le créateur.

## 10. Recommandations techniques (sans imposer de stack)

Adapter les noms, structures et choix de stockage à l'application existante. Séparer au minimum les entités logiques suivantes :

| Entité | Contenu attendu |
|---|---|
| Compétence | Identifiant stable, intitulé, sous-objectifs, règles de calcul de progression. |
| Notion | Identifiant, type, correspondance ou contenu, prérequis, liens vers compétences. |
| État de maîtrise | Profil, notion ou sous-objectif autre qu’un statut de mot dans la bibliothèque, preuves, dates, prochaine révision. |
| Bibliothèque personnelle des mots | Liste unique des mots ayant fait l’objet d’une activité réussie sur leur totalité, sans statut ni modalité propre ; orthographe et accents conservés. |
| Modèle de mini-jeu | Identifiant, mode d'interaction, règles de validation, paramètres de difficulté. |
| Item de contenu | Cible, choix, réponses valides, métadonnées phonologiques/orthographiques, illustration, prérequis. |
| Mission | Identifiant, scénario, défis, variantes et conditions d'utilisation. |
| Session | Mission(s), planification, progression, dates, reprise. |
| Réponse | Historique détaillé d'un item et de ses tentatives. |

Utiliser des identifiants stables, des contenus versionnés et des paramètres modifiables. Stocker de façon persistante les réponses et les acquis. Le moteur doit être capable d'expliquer pourquoi un item est choisi (révision, consolidation, découverte), au moins dans un écran parent ou un journal de diagnostic. Il n'est pas nécessaire de faire appel à une IA générative en temps réel : un moteur à règles utilisant des contenus validés peut remplir cette fonction.

## 11. Décisions à discuter avec moi, créateur de l'application

Codex doit me consulter, lorsque ces choix ne sont pas déjà définis, sur les animations de validation, la présentation graphique des corrections, les aides interactives, les nouvelles tentatives, la durée de visibilité des corrections, les transitions, les récompenses et la gratification.

Le principe pédagogique de révéler la solution lorsque la fiche le demande, et de conserver le premier résultat, doit être respecté quelle que soit la présentation choisie. Les récompenses ne doivent pas être utilisées pour déduire automatiquement le niveau de lecture.

Les seuils de maîtrise, la méthode de calcul des pourcentages, la planification des révisions et le plafond de nouveautés restent paramétrables ; conserver les choix validés avec Codex et ne pas les présenter comme des normes scientifiques ni les coder de manière irréversible.

## 12. Critères d'acceptation du moteur général

Pour les nouvelles missions et modifications explicitement demandées, vérifier les comportements suivants :

- [ ] Le profil pédagogique et l'historique persistent après fermeture et réouverture de l'application.
- [ ] La reconnaissance visuelle des lettres est distincte de la connaissance de leurs sons.
- [ ] Le tableau de bord affiche les états réels des notions, les graphèmes complexes, les syllabes et les compétences avec leurs indicateurs de progression explicables.
- [ ] Une notion inconnue n'est pas affichée comme échouée et les données fictives ne sont pas enregistrées comme résultats réels.
- [ ] Le moteur peut sélectionner des révisions, consolidations et nouveautés selon la cible 50/30/20, avec les adaptations prévues.
- [ ] Une mission peut reprendre sur plusieurs sessions et ses défis peuvent utiliser des variantes compatibles avec les acquis.
- [ ] Un son de R17 connu avant le jeu (p. ex. P, T, Z) peut être utilisé pour réviser dès les premières missions, même s’il n’a pas été introduit dans une mission ; la déclaration ne crédite aucune maîtrise, aucune réponse ni aucun score.
- [ ] Chaque mission planifie au plus une correspondance nouvelle, avec révision des sons connus ; une cible déjà connue est remplacée uniquement par une alternative validée ou différée. Les correspondances hors R17 sont réservées à l’étape ultérieure.
- [ ] Un défi de lecture contenant une correspondance indisponible est écarté, remplacé par une variante écrite validée ou différé ; aucun repli purement oral/visuel. Aucun défi standard isolé pour introduire une lettre.
- [ ] La bibliothèque de mots respecte le critère de réussite sur le mot entier, sans statut ni distinction, sans perdre l’historique.
- [ ] A/a reste prioritaire et ne change que les lettres de l’exercice, pas son contenu pédagogique ni les autres textes.
- [ ] Les anciens niveaux et leurs résultats ne sont pas réécrits automatiquement.
- [ ] Une réponse automatique correcte ou incorrecte est enregistrée ; une réponse orale peut être validée par le parent ; une découverte n'est pas notée.
- [ ] La correction du jeu de lettre initiale affiche le mot complet en vert ou rouge avec la bonne lettre mise en évidence.
- [ ] La première réponse n'est pas remplacée dans l'historique par une réussite après correction.
- [ ] Les mini-jeux peuvent être réutilisés avec de nouveaux contenus et de nouvelles missions sans duplication inutile de code.
- [ ] Les modalités de gratification déjà validées avec moi restent intactes.

## 13. Demande à Codex à réception de ce document

Utiliser cette V2.1 avec le référentiel V2.1 et les règles permanentes V1.3 ou ultérieures. Examiner l’existant avant toute modification ; signaler les incohérences, préserver le moteur validé, les sauvegardes, les identifiants et les choix ludiques. Les fiches M01–M04 sont historiques : ne pas les réécrire sauf demande explicite de migration ; M03 v1.2 décrit les corrections ciblées, à intégrer lorsque le créateur le demande. Ne pas supprimer l’historique de compétences.

Le document n’est pas une autorisation de développer une nouvelle mission, générer des banques d’exercices ou refondre l’interface. Attendre les fiches détaillées de ChatGPT et les arbitrages du créateur. Quand une règle durable change, mettre à jour le fichier permanent, versionner la modification et signaler les conflits.

**Principe directeur : l'enfant joue pour accomplir une mission ; le moteur pédagogique adapte les défis pour lui apprendre progressivement à lire, sans le confronter en permanence à des notions inconnues.**
