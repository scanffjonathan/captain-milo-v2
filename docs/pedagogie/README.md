# Pédagogie — point d'entrée

Pour Claude Code, Codex et le créateur. État au 1er janvier 2027. Tout ce qui concerne la pédagogie est dans ce dossier : une idée ou une décision née dans une conversation s'écrit ici avant de rendre la main.

## Que lire

| | Captain Milo (lecture, 5 ans) | Wonder Mila (éveil, 3 ans et demi) |
|---|---|---|
| 1. Règles permanentes | `Captain_Milo_Regles_permanentes_v1.md` (version interne 1.17) | `Wonder_Mila_Regles_permanentes_v1.md` (version interne 1.10) |
| 2. Fiche de la mission | `Captain_Milo_Mission_….md` | `Wonder_Mila_Mission_….md` |
| 3. Référentiel : notions, prérequis, seuils | `Captain_Milo_Referentiel_pedagogique_v2.md` (2.1) | `Wonder_Mila_Referentiel_pedagogique_v1.md` (1.4) |
| 4. Cahier des charges : moteur, suivi | `Captain_Milo_Cahier_des_charges_pedagogique_v2.md` (2.1) | `Wonder_Mila_Cahier_des_charges_pedagogique_v1.md` (1.1) |

- **Concevoir une mission :** les quatre documents du héros, plus la fiche de sa mission précédente comme modèle.
- **Modifier une mission :** les règles permanentes et la fiche de cette mission.
- **Comprendre un choix passé :** `CHANGEMENTS_PEDAGOGIQUES.md`, l'historique.

**En cas de contradiction :** les « Décisions » et le « Cadrage prioritaire » de `AGENTS.md`, puis les règles permanentes, puis la fiche, puis le référentiel et le cahier des charges. Signaler la contradiction et corriger le document en retard. Le cahier et le référentiel décrivent aussi des objectifs pas encore réalisés : vérifier le code.

Les règles d'un héros ne s'appliquent jamais à l'autre. Les fiches anciennes parlent de « Codex » ou de relectures par un GPT : lire « l'assistant », ces relectures n'ont plus lieu.

Ne pas renommer ni déplacer les fiches : des tests les lisent et comparent leurs tableaux au jeu.

## Missions

| | Captain Milo | Wonder Mila |
|---|---|---|
| 1 | La ville dans le noir (pas de fiche : le contenu est dans le code) | La chambre sens dessus dessous |
| 2 | L'atelier des robots en panne (pas de fiche : le contenu est dans le code) | Les animaux cachés |
| 3 | Les animaux se sont échappés (fiche historique) | L'anniversaire enchanté |
| 4 | L'île aux trésors (fiche historique) | L'atelier des fées |
| 5 | Le stade en folie | Le collier de la sirène |
| 6 | Le toutou perdu | La licorne timide |
| 7 | Le petit train | Le château endormi |
| 8 | Le restaurant toqué | Le spectacle des étoiles |
| 9 | La fusée farceuse | Le courrier des fées |
| 10 | La fête foraine | La maison de poupées |
| 11 | Le sous-marin zinzin | |
| 12 | Le loup sans voix (son OU) | |
| 13 | La course des zébus (son É) | |
| 14 | La jungle des bonobos (OU et É) | |
| 15 | Le château gelé (OU et É) | |
| Révision | L'os enterré | La carotte enchantée |

Toutes sont publiées. Les missions 7, 8 et 9 de Milo ont une fiche commune, `Captain_Milo_Missions_07_08_09_Consolidation_v1_0.md`. Les missions 10, 11 et 12 aussi, `Captain_Milo_Missions_10_11_12_v1_0.md`. Mission 13 : `Captain_Milo_Mission_13_La_course_des_zebus_v1_0.md`. Missions 14 et 15 : `Captain_Milo_Missions_14_15_v1_0.md`. Les missions 1 à 4 de Milo utilisent aujourd'hui les 17 correspondances simples (R17) : le code et le cadrage de `AGENTS.md` priment sur les fiches 3 et 4.

## Méthode pour une nouvelle mission

1. **Partir des résultats** si le créateur fournit un export pédagogique (espace parent). Sans export, le dire et traiter les niveaux comme des hypothèses. Ne jamais mettre un export ou une sauvegarde réels dans le dépôt : il est public.
2. **Proposer** l'histoire et les défis en quelques lignes, avec les points faibles et les choix à faire. Attendre la validation du créateur.
3. **Écrire la fiche** dans ce dossier, au format des règles permanentes (Milo §9, Mila §6), avec les banques exactes.
4. **Donner les prompts d'images** au créateur. Une fois les images reçues, ranger les prompts dans `docs/archives/`.
5. **Programmer** depuis la fiche, sans inventer de contenu. Si la fiche change, la corriger avant le code. Suite technique : « Ajouter une mission » du `README.md` principal.
6. **Mettre à jour** cette page, `CHANGEMENTS_PEDAGOGIQUES.md`, et les règles ou le référentiel si une règle durable ou une notion a changé.

## À savoir avant de concevoir la suite

**Captain Milo**

- **Missions 7, 8 et 9 : consolider, sans aucun son nouveau** (décision du créateur, 25 décembre 2026) : lire davantage de syllabes et surtout les enchaîner. Le son OU arrive à la mission 12. Même niveau pour les trois : mots de deux syllabes, cinq défis courts et variés, deux défis de lecture à voix haute, quelques prénoms inventés présentés comme tels. Pas de cache dans l'appli : l'adulte cache les syllabes à la main (refus du créateur). Pas de défi consacré à une paire de lettres : les baisses viennent de l'attention.
- **Missions 10 et 11 : enchaîner les syllabes ; mission 12 : le son OU** (décisions du créateur, 26 décembre 2026, qui remplacent l'attente d'un export après la mission 9). Même niveau que les missions 7 à 9. L'enfant compose un mot, le relit aussitôt, puis le lit plus tard à côté d'un mot proche : seule cette lecture différée renseigne sur la lecture. Fiche : `Captain_Milo_Missions_10_11_12_v1_0.md`.
- **Mission 13 : le son É** (décision du créateur, 1er janvier 2027), avec N et Z dans chaque défi et des questions imposées en minuscules.
- **Missions 14 et 15 : consolidation de OU et É** (décision du créateur, 1er janvier 2027) : même niveau que 12 et 13, majuscules et minuscules mélangées, aucune difficulté en plus pour l'instant.
- **À partir de la mission 13 (demandes du créateur, 1er janvier 2027) :** insister sur N (le reconnaître, savoir son son) et sur Z (le lire) ; mélanger majuscules et minuscules imposées. Ne pas modifier les missions publiées.
- Son complexe (OU, CH, C, G…) : mission dédiée, beaucoup de répétitions, défis faciles intercalés (règles permanentes, section 4).
- Ordre décidé par le créateur : sons sans variante d'abord, comme OU et CH ; puis le E final muet ; puis la lettre C en trois missions : CA/CO/CU, puis CE/CI avec une opposition franche, puis les deux mélangés (même section).
- Indiquer les syllabes à faire lire pour ouvrir chaque nouveau mot.
- Prévoir pour chaque exercice ce que l'enfant voit après une erreur et la phrase à dire par l'adulte. Chez Milo : au premier raté, la partie fausse barrée sans la solution ; la solution au second (règles v1.14, §7.1).
- Quand des syllabes sont enchaînées, elles forment de préférence un vrai mot, que l'adulte dit en entier.
- Ajouter les questions de la mission à la révision « L'os enterré ».
- Ne pas refaire les missions 1 à 4 pour les différencier (décision du créateur). La variété des jeux se fait à partir de la mission 5.

**Wonder Mila**

- Le créateur observe que les exercices simples sont devenus trop faciles (23 décembre 2026).
- Refusés par le créateur pour la mission 7 : formes à placer dans un trou (trop simple), silhouette à recomposer (trop dur).
- **Prochaines missions : continuer l'apprentissage des chiffres écrits** (décision du créateur, 25 décembre 2026). Ils commencent en mission 7, de 1 à 5, seulement dans la recette de la cuisine ; la mission 8 n'en contient pas. Demande confirmée le 1er janvier 2027 : « un peu plus » de chiffres écrits, donc pas une mission entière de chiffres.
- **Mission 9 « Le courrier des fées »** (histoire, défis et bottes de fée validés par le créateur, 1er janvier 2027) : publiée le même jour, fiche `Wonder_Mila_Mission_09_Le_courrier_des_fees_v1_0.md`. **Les chiffres s'arrêtent à 4.** Le 5 viendra plus tard, si le 4 se révèle facile : ne pas l'ajouter sans l'accord du créateur.
- **Aide du parent (créateur, 1er janvier 2027)** : il donne encore beaucoup d'indications à Mila, y compris pour le château (M07) et le tableau (M06, M08). Les réussites des missions 1 à 8 ne prouvent donc pas qu'elle réussit seule : partir de ce qu'il dit, pas des pourcentages de l'export. Depuis la mission 9, « Toute seule / Avec aide » est demandé après chaque réussite.
- **Missions 10 « La maison de poupées » et 11 « Le trésor du petit dragon »** (histoires, défis et récompenses validés par le créateur, 1er janvier 2027) : la 10 est publiée, fiche `Wonder_Mila_Mission_10_La_maison_de_poupees_v1_0.md` ; la 11 a sa fiche et ses images, mais n'est pas encore programmée. Le placement à l'identique repart d'une seule rangée, modèle toujours à gauche et jamais au-dessus (trop facile, demande du créateur), le tableau d'un seul meuble. M10 : selle étoilée de la licorne. M11 : couronne de dragon, qui prend la place du diadème. Départs de M11 à régler avec un export fait après M10.
- Personnages à placer selon des indices : trois places au plus. À quatre lits et deux indices, trop dur (créateur, mission 7, 25 décembre 2026).
- À partir de la mission 8 (demandes du créateur, 25 décembre 2026) : trois propositions au moins, davantage d'objets à distribuer avec un vrai reste, et une histoire différente de celles de Milo.
- Garder l'esthétique sobre jusqu'à demande explicite du créateur.
- Pour les quantités, trois propositions par défaut. La mission 2 en montre encore souvent deux ; elle ne sera corrigée que sur demande.

## Points ouverts

- Aucun résultat réel d'enfant n'a encore servi à régler la difficulté des missions. L'export pédagogique est la donnée la plus utile à fournir.
- À relire par le créateur : les banques des missions 5 à 10 de Mila et de la mission 6 de Milo (sens de TIPI, TATAMI et RADAR, compréhension de IL pour désigner le chien).
- À observer : dans la mission 6 de Mila, les consignes longues et « ne pas » ; dans la mission 7, les chiffres sans points et le découpage en syllabes des mots dits normalement.
- Mission 8 de Mila : départs examinés avec le créateur le 1er janvier 2027, gardés tels quels. À observer : le tableau couleur et costume, le reste au goûter, la montée après une seule réussite.
- Mission 9 de Mila, à observer : 4 confondu avec un autre chiffre ; chiffre réussi dans « Les colis » mais pas dans « Le numéro entendu » ; durée de « La tournée ». Repère proposé pour ouvrir le 5 : section 10 de sa fiche, à confirmer.
- Mission 10 de Mila, à observer : part de « toute seule » dans « Les poupées » et « Le grand rangement » ; gauche et droite inversées ; « le moins » compris ou non. À lire avant de régler les départs de la mission 11.
- Milo, observation du parent (25 décembre 2026) : composer un mot en choisissant ses syllabes une par une (PA, puis PI) lui paraît plus facile que lire le mot entier (PAPI). Une réussite en construction ne prouve donc pas la lecture du mot. C'est l'objet des missions 10 et 11 (voir plus haut).
- Missions 10 à 12 de Milo : relire les banques ; comparer « lu seul » sur les paires de mots proches et sur les mots composés ; observer les confusions entre OU, O et U.
- Missions 14 et 15 de Milo : relire les banques ; observer OU avec O et U, É avec A et I, et la réussite en minuscules, avant de choisir le son suivant.
- Mission 13 de Milo : relire la banque ; comparer les réponses en minuscules et en majuscules ; observer N avec M et L, Z avec S et V. Si elle est trop dure, alléger d'abord les minuscules.
- Missions 7 à 9 de Milo : relire les banques ; observer les prénoms inventés, PITA, SAMU et RAVI.
- Répartition des révisions (3 difficultés, 2 exigeants, 3 acquis anciens) : estimation à ajuster avec un export.
- Milo : les syllabes de structure VC, CVC et CCV demandent une fiche pour aller plus loin que la mission 6.

- Milo, mission CE/CI : même avec le E final muet, vérifier qu'il y a assez de mots pour de nombreuses répétitions avant de la concevoir.

## Idées à reprendre

- **Milo, suite après OU (proposition de Claude, 26 décembre 2026 ; É choisi par le créateur pour la mission 13, le reste en attente).** Question du créateur : quel son ouvre le plus de mots ? Mesure sur Lexique 3.83 : 5 192 noms, adjectifs et verbes de base courants, trois syllabes au plus, entièrement déchiffrables. Sous-titres de films pour adultes : l'ordre de grandeur compte, pas le chiffre exact.
  - Avec les 17 sons et OU, en syllabes simples : 49 mots. Avec É : 83. Avec la consonne finale prononcée (JOUR, MUR, BUS), sans lettre nouvelle : 126. Les deux : 175. Puis E muet final : 297. Puis C dur : 361.
  - Après É, consonne finale et E muet : AN/EN +45, ON +35, OI +35, CH +30. CH dès maintenant : 4 mots seulement.
  - Ordre proposé : É, consonne finale, E muet, C dur, puis ON, AN, CH. Il déplacerait CH, prévu juste après OU.

Rien n'est décidé ici. Ajouter une ligne par idée, avec sa date ; la retirer quand elle est faite ou refusée.

- Milo, labyrinthe des sons (idée du créateur, 24 décembre 2026) : suivre le chemin des mots qui ont le même son, par exemple [k] : CAR, CARTON…
  - *À régler dans la fiche :* si seuls les mots du bon chemin ont un C, l'enfant suit la lettre sans lire. Le labyrinthe convient donc surtout quand CA/CO/CU et CE/CI s'opposent (missions 2 et 3 de la lettre C). Les mots doivent être déchiffrables : CAR convient, CARTON demande aussi ON.
- Mila : retrouver les places en miroir, après la version à l'identique de la mission 7 (24 décembre 2026).
- Mila : bonus de découverte des chiffres de la mission 3, reporté (21 décembre 2026).
