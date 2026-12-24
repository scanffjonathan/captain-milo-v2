# Wonder Mila — Cahier des charges pédagogique et fonctionnel
Version 1.1 — 20 décembre 2026
Commun à Claude Code et à Codex. À appliquer avec le référentiel et les règles permanentes Wonder Mila.

## 1. Objectif et périmètre du développement
Ajouter un parcours Wonder Mila indépendant, pour un enfant de 3 ans et demi en petite section, au site qui contient Captain Milo. Il ne s'agit pas de réécrire le jeu existant ni de reproduire son cursus de lecture.
Option B validée : éveil général, avec découverte progressive et secondaire de l'écrit (prénom, quelques lettres familières, syllabes orales, jeux sonores). Aucun objectif de lecture autonome, aucun prérequis de lecture pour jouer.
Réutiliser les composants communs (navigation, profils, sauvegarde, progression, validation, mini-jeux, récompenses) lorsqu'ils sont réellement compatibles. Examiner l'architecture existante avant de choisir la solution. Conserver intégralement le fonctionnement, les contenus, le suivi et les sauvegardes Captain Milo. Un composant partagé ne doit pas rendre obligatoire l'écrit dans Wonder Mila.

## 2. Parcours utilisateur
- Accès depuis une sélection de parcours/profil distinct (Captain Milo et Wonder Mila), avec identité propre et accès aux missions Wonder Mila.
- Écran d'introduction par mission : courte histoire lue par l'adulte, illustration, bouton de démarrage. Utiliser le modèle graphique Wonder Mila fourni par le créateur (vérifier le fichier dans le dépôt, ne pas inventer son apparence).
- Défis enchaînés, une consigne orale à la fois (texte lisible par parent, non requis côté enfant). Montrer clairement les objets manipulables.
- Feedback immédiat simple et bienveillant après validation ; reprise sans sanction. Aide/rejeu/arrêt accessibles. En cas de sélection multiple, ne corriger qu'après une validation globale pour ne pas révéler chaque choix.
- Durée indicative 5–10 min, interruption/reprise en cours de mission, aucun chronomètre. Possibilité de rejouer des défis et missions.
- Fin de mission et gratification adaptées au fonctionnement choisi par le créateur. Puzzle éventuel indépendant de la maîtrise ; nombre de pièces adapté à l'enfant.
- Tableau parent : état des notions et niveaux/cibles, historique, filtres par domaine, profil déclaré éditable, statut non évalué explicite. L'enfant n'a pas besoin de lire ce tableau.

## 3. Mini-jeux : huit moteurs proposés
Concevoir les mécaniques comme des composants pilotés par des données validées, sans exiger leur implémentation simultanée. Pour chaque composant, fournir une interaction tactile simple et une option sans glisser-déposer si applicable.

| ID logique | Mécanique | Réponse et contraintes |
|---|---|---|
| select_one | Sélection simple | Un choix parmi options mélangées ; bonne réponse unique ou équivalences documentées. |
| select_many | Sélection multiple | Ensemble de choix, confirmation tactile ; distinguer intrus et omissions sans indice anticipé. |
| sort | Tri | Assigner des objets à des catégories ; plusieurs objets par catégorie ; correction après soumission ou après geste selon fiche. |
| match | Appariement | Associer objets et images, accepter toutes les paires légitimes prévues par la fiche. |
| place | Placement spatial | Objet puis zone cible ; zones assez larges, aucun test de précision ; chevauchements évités. |
| distribute | Distribution/quantité | Transférer des objets vers un ou plusieurs bénéficiaires ; pouvoir retirer/corriger avant confirmation ; aucun double comptage. |
| order | Mise en ordre | Réorganiser des objets ou scènes en emplacements ; alternative à glisser-déposer ; accepter les ordres équivalents explicitement définis. |
| complete | Complétion | Choisir un élément manquant (motif, forme, détail) puis l'insérer, sans fournir la réponse par surbrillance anticipée. |

Réponse orale : voie de validation parentale commune (correct, à revoir, non évaluable), non un moteur de reconnaissance vocale. Pour activités sonores, le parent prononce les modèles et les consignes. N'enregistrer aucun micro ni n'exiger de service externe ; audio numérique non requis.

## 4. Données et contrat de contenu
Les noms de champs sont indicatifs, à mapper sur le modèle existant sans migration destructive.
- Par profil : identifiant, parcours, déclarations parentales séparées, prénom configurable (optionnel), progression des missions, historique des items/réponses, maîtrise par notion/niveau/modalité, dates de révision.
- Par mission : identifiant stable (espace Wonder Mila), version, titre, scénario et illustration d'introduction, objectifs nouveaux/prioritaires, révisions, liste de défis, variantes admises, éventuelles ressources de résolution.
- Par défi : mécanique, consigne exacte, nombre indicatif d'itérations, banque d'items, progression et replis, modalités de correction, assets.
- Par item : item_id unique, version du contenu, mechanic_id, primary_objective, target (ex. quantité 3), niveau, mode (discovery / independent_action / parent_oral), secondary_notions, prérequis, consigne parent, éléments disponibles et positions/relations, cibles/destinations, réponses acceptées, distracteurs, feedback de correction, assets, éventuelles variantes autorisées.
- Par tentative : session_id, parcours et profil, mission/défi/item/version, notion/cible/modalité, date, première réponse évaluable, aide révélatrice ou non, statut autonome/guidé, résultat final, tentatives suivantes, abandon/non évaluable. Enregistrer l'ordre des options si nécessaire au diagnostic de bugs. Ne pas créditer une correction copiée comme autonomie.

Ne pas fabriquer une banque de contenus évalués par génération arbitraire. Mélanger seulement les options et configurations explicitement permises. Éviter une position correcte constante. Ne pas générer une scène géométriquement ambiguë au hasard. Ne pas créer de scores fictifs à partir du profil déclaré. Un item peut comporter plusieurs manipulations mais elles ne deviennent pas autant de preuves indépendantes du même objectif.

## 5. Adaptation et correction
Appliquer le référentiel Wonder Mila. Les seuils proposés sont configurables, indépendants du parcours Milo. Autoriser les notions déclarées connues à difficulté adaptée ; entamer les partielles par une tâche accessible ; les indéterminées par exploration guidée ou vérification non stressante. Aucun bilan initial exhaustif obligatoire. Ne pas confondre difficulté d'interface et difficulté pédagogique.
Échantillonner révisions, acquisition et nouveautés dans les banques de la mission ; si une notion est trop difficile, utiliser un repli documenté ou la reporter. Si répétition trop facile, varier le contexte ou monter d'un niveau si prérequis satisfaits. Si aucun item admissible, passer à un défi pertinent ou interrompre la série sans pénalité. Respecter les déclarations, les preuves observées et la durée réelle ; pas de quotas artificiels.
Le feedback correct/incorrect doit être explicite, illustré et compréhensible sans texte, doublé d'une consigne utile pour le parent. Le rouge/vert seul ne suffit pas. Après erreur, permettre un nouvel essai aidé en conservant la trace du premier. Parent : marquer non évaluable sans pénalité. Progrès dans l'histoire indépendant des seuils de maîtrise.

## 6. Identité graphique et accessibilité
M01–M04 : écran visible et sobre, grands objets, peu de distracteurs, fonds simples, gestes constants, introduction distincte de l'illustration finale. L'imagier peut réutiliser les assets génériques compatibles de Milo, après vérification ; aucune obligation de nouveaux décors complets. Une couleur de l'interface ne trahit pas la réponse.
À partir de M05 : les actions pédagogiques agissent sur les objets de véritables scènes illustrées (portes, coffres, collier, assiettes, pont, enclos, etc.). Les scènes et composants sont réutilisables ; décor, objet et réponse doivent être configurables indépendamment, chiffres/lettres variables non incrustés. Prévoir états avant, succès, correction, reprise et animations courtes. L'esthétique ne doit pas compliquer la manipulation, ni augmenter la durée de production inutilement.
Utiliser grandes zones tactiles espacées, contrastes lisibles, sélection puis destination, pas de gestes obligatoirement précis, pas de mini-jeu de vitesse. Aucun compte à rebours. Le niveau d'un enfant ne doit pas dépendre de sa maîtrise de la souris/tablette.

## 7. Plan de mise en œuvre
Faire un état des lieux du dépôt, composants et assets. Ne pas créer les missions complètes tant que leurs fiches ne sont pas écrites et validées. Les étapes ci-dessous décrivent un ordre logique, pas un découpage obligatoire des demandes. Une mission peut être implémentée intégralement à partir de sa fiche, en une seule demande. Le découpage en lots est facultatif en cas de difficulté ou de complexité particulière. Vérifier l’intégration et les tests à la fin de chaque tâche.
1. Socle : accès Wonder Mila, isolement des profils et de la sauvegarde, identité et navigation, écran sans mission fictive ; tests de non-régression Milo.
2. Moteur minimal : format des items, validation, suivi d'une notion, select_one et une mécanique requise par la future M01, tests sur fixtures explicitement non productives.
3. M01 : intégrer les défis, données et assets validés de sa future fiche ; tester les replis, la reprise et le tableau parent.
4. M02 à M04 : une mission à la fois, étendre les composants uniquement selon ses besoins documentés.
5. M05 et suivantes : enrichissement graphique, composants interactifs réutilisables ; pas de refonte automatique du parcours initial.

## 8. Critères d'acceptation
- [ ] Accès distinct à Wonder Mila ; aucune donnée de progression mélangée, ni migration destructrice du parcours existant.
- [ ] Déclarations initiales exactes du référentiel sans réussite fictive.
- [ ] Aucun exercice n'exige de lire pour jouer ; découverte de l'écrit conforme à l'option B.
- [ ] Seules banques documentées et variantes autorisées sont proposées.
- [ ] Réponses, distracteurs, zones et relations spatiales non ambiguës ; alternative au glisser-déposer.
- [ ] Premier essai, aides, correction, reprise, abandon et statut non évaluable distincts.
- [ ] Difficulté adaptée aux notions indépendamment de la mission ; progression ludique indépendante de la maîtrise.
- [ ] Interruption et reprise sans perte de résultats, rejouabilité.
- [ ] Tableau parent distingue déclarations, preuves autonomes et guidées, couverture et réussite.
- [ ] Missions 1–4 sobres ; enrichissement des objets/décors dès M05, sans changement rétroactif.
- [ ] Tests unitaires de validation, suivi, adaptation et isolation ; essai manuel sur interface tactile ou émulation ; tests existants de Milo toujours passants.
- [ ] Fonctionnalités demandées terminées et testées ; difficultés ou informations absentes signalées au créateur, sans décision pédagogique arbitraire.
