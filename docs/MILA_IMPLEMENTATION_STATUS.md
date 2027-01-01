# Wonder Mila — état de mise en œuvre

Référence : `docs/pedagogie/Wonder_Mila_Cahier_des_charges_pedagogique_v1.md` §7.

## En bref (1er janvier 2027)

Dix missions publiées. M01 à M03 choisissent la difficulté dans la partie en cours ; M04 à M10 relisent la progression d'une partie à l'autre (`mila-ladder.mjs`, à utiliser pour la suite). Mécaniques disponibles : `select_one`, `place`, `distribute`, `place_two`, `order`, et depuis M06 `place_many`, `distribute_kinds`, `path`, `sequence`, depuis M07 `taps`, `fix_pattern`, et depuis M08 `fill_row`, `insert`, `vanish`. Les étapes ci-dessous décrivent l'état à leur date, avec les choix qui restent valables.

## Socle et missions 1 à 3 — à préserver

Détail et choix d'origine : `docs/archives/MILA_M01_M03_historique.md`, à lire avant de modifier ces missions.

- Profil sous la clé `wonder-mila-profile-v1`. Les déclarations du parent ne créent jamais d'observation. Maîtrise suivie par notion, cible et modalité ; le niveau de jeu est enregistré dans chaque tentative mais n'entre pas dans la maîtrise.
- Positions mélangées, répétitions permises. Séries de montée et de repli comptées par cible, même quand une autre cible s'intercale. Une erreur isolée ne fait pas baisser. Réussite en repli : `fallback`, comptée comme guidée.
- Une mission quittée se recommence ; les pièces restent. Le moteur sait encore reprendre une partie et noter « non évaluable », sans bouton.
- Encadré de l'adulte : seulement la phrase à dire, y compris en repli et en démonstration. Aucun marquage des objets à compter.
- M01 : niveau de départ selon l'observé, puis la déclaration. Quantités 1, 2 et 3 dans chaque partie de D3 (`vary`).
- M02 : animaux dessinés tête à droite, retournés pour l'autre sens. D4 en deux sous-séries (`plan`). Démonstrations selon `demoPolicy: 'notion'`.
- M03 : départ au niveau 1 sans tenir compte des déclarations (`declaredStart: false`). Quantités 4 et 5 en extension (`extensionLevel`), jamais après une erreur. D4 sans dessin d'appariement, retiré à la demande du créateur.
- `distribute` : juste seulement si chaque destination a exactement le nombre attendu ; une seule tentative par validation.

## Étape 6 — Mission 04 « L'atelier des fées » (2026-12-22, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_04_L_atelier_des_fees_v1_0.md` (v1.0, fournie par le créateur) et règles permanentes v1.7.
- Données : `m04-data.mjs` recopie les 117 items (identifiants `M04-Dx-nn`) ; `tests/mila-m04.test.mjs` relit les tableaux de la fiche et compare ordre, niveaux, choix, réponses et consignes. Démonstrations hors score : celles de la fiche ; les deux démonstrations de motifs en formes et celles de D5 suivent le principe donné, avec des exemples absents de la banque.
- Réutilisé : `select_one`, `place`, écrans, puzzle, récompenses, observations du parent, export. Ajouté : `place_two` (moteur et écran), `mila-ladder.mjs`, gadget `fairyBracelet`.
- Notions : D1 `for.recognize` et `tri.two_criteria` ; D2 `mot.continue` (cible = motif + support) ; D3 `log.intruder` (cible = catégorie ou fonction) ; D4 `num.count` en reconnaissance (cible n, complexité Q dans `level_code`) ; D5 `esp.*` puis `lan.instruction.two` (cible = relations + repère fixe ou mobile) ; D6 `gra.size.recognize` et `gra.size.order` en reconnaissance.
- Paliers (`mila-ladder.mjs`) : chaque niveau d'une cible est un palier. Il s'ouvre après deux premiers essais autonomes réussis de suite sur ses prérequis, se ferme après deux erreurs de suite (repli de la fiche) et se rouvre après une réussite au repli. Tout est relu dans l'historique : la progression continue d'une partie à l'autre. Après une erreur, l'item suivant vise le même palier. Le premier item d'un défi est une révision quand un palier est déjà réussi. Une aide signalée par le parent empêche la montée.
- Essais d'autres missions acceptés comme preuve, à cible et modalité identiques : formes (M03), suite AB de couleurs (M02), petit/grand (M01), placements sur, sous, devant, derrière (M01, M02). Pas pour les niveaux Q de D4, suivis par quantité et niveau.
- L'item D2-01 est identique à la démonstration AB de la fiche : il n'est pas évalué dans une partie où elle est montrée.
- D5 : table et lapin fixe ont une ligne de sol commune. E4 : cinq places sur une même ligne (trois sur le tapis, une de chaque côté) ; devant/derrière est recalculé depuis les positions finales et le sens du repère. Pas de place « au fond » en E4 : placer l'animal plus loin dans la profondeur pourrait se comprendre comme « derrière ». Pour le lapin fixe, la position non alignée est « posé dessus ».
- D3 : après deux erreurs en N1, la démonstration est remontrée puis un N1 inédit est proposé si possible (la fiche ne donne pas d'item R).
- Illustrations : introduction, puzzle recadré 1448 × 1086 → 1448 × 804, 34 images découpées (12 pierres, 16 objets, 4 animaux, table, tapis). Aucun asset manquant ; le bracelet est dessiné en SVG.
- Bracelet validé par le créateur (2026-12-22).
- Retours du créateur (2026-12-22) : l'animal glissé en consigne simple s'affichait à la taille du fichier image ; la copie déplacée prend maintenant les dimensions de l'objet d'origine dans toutes les missions Mila (`dragGhost`). Tailles de D6 portées à 0,40 / 0,65 / 1,00.
- Vérifié : 199 tests (dont 12 M04), build, toutes les cartes et scènes sur planche, parcours complets à 1024 × 768 et 1280 × 800 à plusieurs niveaux de progression. Pas d'essai sur tablette réelle.

## Étape 7 — Mission 05 « Le collier de la sirène » (2026-12-22, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_05_Le_collier_de_la_sirene_v1_0.md` (v1.0, conçue par Claude à la demande du créateur, à relire).
- Données : `m05-data.mjs`, 126 items (`M05-Dx-nn`) comparés à la fiche par `tests/mila-m05.test.mjs`. Paliers `mila-ladder.mjs`, comme M04 ; un palier peut accepter plusieurs preuves venues d'autres missions.
- Mécanique `order` : trois cartes à ranger dans trois places, première carte parfois fixée ; la coche ne s'active que lorsque tout est rangé ; jamais présentées déjà dans le bon ordre. Correction : bon ordre montré, cartes mal placées entourées.
- `distribute` accepte `initial` (objets déjà dans le coffre) : validation impossible tant que rien n'a changé. `place_two` accepte des zones justes données par la fiche et la relation « entre ».
- Notions ajoutées au suivi et à l'export : longueur, hauteur, ajouter, enlever, entre, suite avec trou, ordre d'une histoire.
- Gadget `pearlNecklace` (collier de perles étoilé), dessiné en SVG : confirmé par le créateur (2026-12-22).
- Illustrations fournies le 2026-12-22 : introduction, puzzle recadré 1672 × 941 → 1672 × 929, trois planches découpées en 25 images. Chaque série d'histoire garde une échelle et un sol communs. Dans le récif, les colonnes des repères sont un peu plus larges que les places libres. Rubans, tours, algues et mâts restent dessinés par le jeu.
- Vérifié : 211 tests (dont 12 M05), build, parcours complets à 1024 × 768, 1280 × 800 et 1882 × 845, M01 à M04 rejouées. Pas d'essai sur tablette réelle.

## Étape 8 — Mission 06 « La licorne timide » (2026-12-23, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_06_La_licorne_timide_v1_0.md` (v1.0, conçue avec le créateur, banques à relire).
- Données : `m06-data.mjs`, 151 items (`M06-Dx-nn`) et 10 démonstrations, comparés à la fiche par `tests/mila-m06.test.mjs`, qui recalcule aussi les trajets et vérifie que chaque indice est nécessaire.
- Mécaniques dans `mila-mechanics-m06.mjs`, réutilisables. Chacune fournit `presented`, `validate`, `evaluate`.
  - `place_many` : pièces à poser sur des places (pont, étagère) ; `complete` exige de tout poser. Des pièces identiques sont interchangeables.
  - `distribute_kinds` : plusieurs aliments, corbeilles inépuisables, plusieurs bols.
  - `path` : `walk` (parcourir), `follow` (suivre des flèches, case par case), `build` (poser les flèches). Toute solution valable est acceptée.
  - `sequence` : modèle montré, caché par l'enfant, puis refait.
- Consigne à plusieurs parties : chaque partie est enregistrée dans `first_relations` avec son `error` (forme, couleur, place, quantité, autre bol, en trop, oubli). Un oubli vaut `correct: null`, pas `false`. L'export les donne dans `details_selection.parties_premier_essai`.
- `mila-ladder.mjs` accepte `ownDemo` : la démonstration reste montrée même si une preuve d'une autre mission fait partir plus haut.
- Récompense : pas de gadget. La mission déclare `companion: 'wonder-mila'` au lieu de `gadget` ; `victoryHtml` accepte `rewardText` pour annoncer « Nouveau compagnon ! ». Le nom est demandé au retour aux missions.
- Retours du créateur (2026-12-23) : pont vu de face, formes posées sur les pierres (`standingSvg`). Bonne réponse jugée comptée fausse au pont et au goûter : non reproduite (plus de 260 bonnes réponses rejouées à la souris et au toucher) ; l'écran de correction ne montrait que la bonne réponse, sans celle de l'enfant. Désormais « Ta réponse » puis « La bonne réponse » (`twoSteps`), et la phrase nomme l'écart. Flèches à suivre : la première case touchée validait ; l'enfant avance maintenant case par case, puis touche la coche (`content_version` 2 pour ces items).
- Illustrations fournies par le créateur : introduction, puzzle recadré à 1672 × 929, trois planches découpées en 19 images (`public/mila/m06/`).
- Vérifié : 279 tests (dont 12 M06), build ; mission jouée en entier sur la version construite à 1024 × 768 et 1280 × 800, avec de vrais glissés et des erreurs, nom de la licorne, accueil, puzzle ouvert et nouvelle partie. Pas d'essai sur tablette réelle ni par l'enfant.

## Étape 9 — Mission de révision « La carotte enchantée » (2026-12-24, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_revision_La_carotte_enchantee_v1_0.md`.
- `src/mila/mila-review.mjs` : choix des 8 exercices (`selectReview`) et partie (`startReview`, `completeReviewItem`), sans affichage. Une nouvelle mission y entre seule : les groupes viennent de `skills` ou, pour M01 à M03, de `level_code`.
- `src/mila/mila-review-view.mjs` : bouton de l'accueil, introduction, carotte qui pousse, récolte. Les exercices gardent la vue et la classe CSS de leur mission : dans `mila-mission-ui.mjs`, `mission` devient la mission d'origine de l'exercice affiché et `review` signale la révision.
- État dans `progress['mila-revision']`, effacé à la fin ou en quittant. Tentatives : `mission_id` d'origine, plus `review: true` et `review_role`. Session : `missionId: 'mila-revision'`. Aucune migration.
- Export : `revision` et `motif_revision` sur chaque exercice, section « Mission de révision » du rapport.
- Correction au passage : à la fin des missions, sur écran étroit, la couronne et la baguette se décrochaient de Mila (figure écrasée en largeur). Réglé pour toutes les missions dans `style.css`.
- Vérifié : 304 tests (dont 7 révision), build ; révision jouée deux fois de suite à 1024 × 768, 1280 × 800 et 1880 × 850, avec erreurs, carotte donnée, seconde partie sans carotte et partie quittée. Pas d'essai sur tablette réelle ni par l'enfant.

## Étape 10 — Mission 07 « Le château endormi » (2026-12-24, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_07_Le_chateau_endormi_v1_0.md` (v1.0, conçue avec le créateur, banques à relire).
- Données : `m07-data.mjs`, 159 items (`M07-Dx-nn`), plus 12 retirés le 2026-12-25 (D4 à quatre lits, liste `retired`, lue seulement par l'export), et 9 démonstrations, comparés à la fiche par `tests/mila-m07.test.mjs`, qui recalcule trajets, ordres des lits et corrections de guirlande.
- `mila-mechanics-m07.mjs` : mécaniques `taps` (nombre de coups) et `fix_pattern` (`{ place, choice }`, place et remplacement jugés à part). Variantes des mécaniques de M06, choisies par l'item (`variantOf`) : `path` avec `stops` (étapes dans l'ordre), `place_many` avec `scene: 'windows'` (même place que le modèle, miroir noté à part) ou `scene: 'beds'` (indices ; un ordre et son inverse sont justes).
- Item `guided` (D5, S1) : l'écran donne la réponse. La réussite fait avancer le palier, mais la tentative est enregistrée `guided`, jamais autonome.
- `view.instruction` (facultatif) remplace la phrase de l'adulte selon l'étape de l'exercice (D6).
- Récompense : `companionGadget: 'bell'` au lieu de `gadget`. Voir `docs/COMPAGNONS.md`.
- Illustrations du créateur : introduction, puzzle recadré à 1344 × 747, trois planches découpées en 18 images (`public/mila/m07/`). Le reste est dessiné dans `m07-art.mjs`.
- L'accueil a une troisième rangée de cartes : il faut faire défiler pour voir la mission 7 en entier.
- Vérifié : 326 tests (dont 14 M07), build ; mission jouée en entier sur la version construite à 1024 × 768, 1280 × 800 et 1880 × 850, à plusieurs niveaux, avec de vrais glissés et des erreurs ; repaire, scène de la carotte avec le collier, puzzle et révision ouverts. Pas d'essai sur tablette réelle ni par l'enfant.

## Étape 11 — Mission 08 « Le spectacle des étoiles » (2026-12-25, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_08_Le_spectacle_des_etoiles_v1_0.md` (v1.0, banques à relire par le créateur).
- Données : `m08-data.mjs`, 159 items (`M08-Dx-nn`) et leurs démonstrations, vérifiés par `tests/mila-m08.test.mjs`.
- `mila-mechanics-m08.mjs` : `fill_row` (places vides d'une suite, cartes inépuisables ; l'erreur distingue un élément absent de la suite d'un autre élément de la suite), `insert` (glisser un objet à sa place dans un rang), `vanish` (regarder, fermer le rideau, dire qui a disparu). Variante `wardrobe` de `place_many` : tableau couleur × costume, erreur de couleur ou de sorte notée à part. Gestes dans `mila-gestures-m08.mjs`, glisser ou toucher.
- `climbAfter` (champ facultatif du défi, lu par `mila-ladder.mjs`) : nombre de réussites pour monter. Vaut 1 pour D2, D4 et D5 ; les autres défis et missions gardent 2.
- Niveaux de départ : à ajuster avec un export fait après la mission 7 (section 10 de la fiche).
- Récompense : gadget `magicWhistle`, étagère du corps, emplacement du cou. Il remplace le collier de perles. Aucun son.
- Illustrations du créateur : introduction, puzzle et planches découpées en 14 images (`public/mila/m08/`). Le reste est dessiné dans `m08-art.mjs`.
- Vérifié : tests et build ; mission jouée en entier à 1024 × 768 et 1280 × 800, niveaux bas et hauts, avec de vrais glissés et des erreurs ; repaire, échange avec le collier, carotte, puzzle et ouverture d'une révision avec des exercices de M08 à 1024 × 768. Pas d'essai sur tablette réelle ni par l'enfant.

## Étape 12 — Mission 09 « Le courrier des fées » (2027-01-01, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_09_Le_courrier_des_fees_v1_0.md` (v1.0, banques à relire par le créateur).
- Données : `m09-data.mjs`, 141 items (`M09-Dx-nn`) et leurs démonstrations, vérifiés par `tests/mila-m09.test.mjs`. Aucun 5.
- Aucune mécanique entièrement nouvelle, seulement des variantes : portes numérotées (`select_one`, et `place_many` avec `scene: 'doors'` dans `mila-mechanics-m09.mjs`), colis étiquetés (`distribute` avec `parts`), tournée (`path` avec étapes dans l'ordre et flèches déjà posées, `given`), ruban (`fix_pattern`), rue (`fill_row` avec `scene: 'street'`, qui distingue un numéro en double d'un numéro mal placé).
- `unsorted` (champ de l'item) : les portes ne sont jamais affichées dans l'ordre des nombres.
- D1 et D4 : glisser la lettre ou toucher la porte. `climbAfter: 1` pour D2, D3 et D6.
- D3 : commence en F1. Les trajets réussis au château ne sont plus une preuve (aide non notée).
- `asksAlone` (champ de la mission) : « Toute seule / Avec aide » remplace « Continuer » (`confirmAlone`).
- D4 et D6 : la démonstration montre une réponse ; `reveals` empêche de l'évaluer dans la même partie.
- Suivi : avec des points, l'essai est noté en `num.count` ou `num.make`, jamais en `num.digit.*`. Nouvelle notion `num.digit.order`.
- Récompense : gadget `fairyBoots`, emplacement et étagère des pieds (nouvelle étagère dans l'armoire de Mila).
- Illustrations du créateur : introduction, puzzle et planche découpée (`public/mila/m09/`) ; lettres rouge et bleue teintées à partir de la lettre blanche. Le reste est dessiné dans `m09-art.mjs`.
- Vérifié : tests et build ; mission jouée en entier à 1024 × 768 (sans et avec erreurs, niveaux bas et hauts) et à 1280 × 800 (sans erreur, niveaux hauts), avec de vrais glissés ; bottes seules et avec les autres gadgets à l'accueil, au repaire et dans la chorégraphie à 1024 × 768. Carotte, ouverture du puzzle et d'une révision avec des exercices de M09 à 1024 × 768. Pas d'essai sur tablette réelle ni par l'enfant.

## Étape 13 — Mission 10 « La maison de poupées » (2027-01-01, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_10_La_maison_de_poupees_v1_0.md` (v1.1, banques à relire par le créateur).
- Données : `m10-data.mjs`, 153 items (`M10-Dx-nn`) et leurs démonstrations, comparés à la fiche ligne par ligne par `tests/mila-m10.test.mjs`. Aucun chiffre ni résultat au-delà de 4.
- Variantes de mécaniques existantes. D2 : `place_many` avec la scène de `mila-mechanics-m10.mjs`, qui note à part « gauche et droite inversées », « place voisine » et « haut et bas inversés ». D5 : `order` accepte une image en trop (`extra`) et note chaque place (`parts`). D6 : `select_one` avec `change` ; l'enfant touche d'abord la main de la poupée, les chiffres sont inactifs avant.
- D4 : `tableView` de `m08-view.mjs`, partagé avec la mission 8. Avec un seul meuble (`instant`), la réponse est jugée dès qu'il est posé, sans coche.
- Départs : tout en bas. Seuls les colis de M09 réussis « toute seule » comptent pour D1 (`when` dans `mila-ladder.mjs`).
- Récompense : `companionGadget: 'starSaddle'`, selle tracée pour les six poses de la licorne (`companion-gadgets.mjs`), emplacement `back`.
- Illustrations du créateur : introduction, puzzle, poupées et histoires (`public/mila/m10/`). **Les neuf meubles sont dessinés par le jeu** (`furnitureTag` de `m10-art.mjs`), car leur planche n'a pas été reçue : elle pourra les remplacer sans toucher aux exercices.
- Vérifié : tests et build ; mission jouée en entier par un robot dans Chromium, niveaux bas et hauts, avec et sans erreurs, à 1024 × 768 ; avec erreurs, niveaux bas et hauts, à 1280 × 800. Repaire, selle, puzzle et ouverture d'une révision aux deux tailles. Pas d'essai sur tablette réelle ni par l'enfant.

## Choix techniques à faire valider
- Correspondance libellés déclarés → identifiants (ex. « Formes simples » → `for.recognize` seulement ; « Lettres » → `ecr.letter.recognize` et `ecr.letter.name`).
- Alias : `col.sort` → `tri.color`, `for.sort` → `tri.shape`.
- « En acquisition » démarre au premier succès autonome au premier essai ; un échec autonome seul laisse l'état en « découverte ».
- Modalité par défaut : `recognition` pour `select_one`, `oral` pour `parent_oral`.

## Reste à faire
- M02 propose encore souvent deux réponses pour les quantités, alors que la règle v1.7 en prévoit trois : correction seulement sur demande du créateur.
- Dates de révision, filtres du tableau parent, sélection adaptative 50/30/20 entre missions.
