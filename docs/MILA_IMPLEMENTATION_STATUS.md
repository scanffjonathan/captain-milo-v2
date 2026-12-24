# Wonder Mila — état de mise en œuvre

Référence : `docs/pedagogie/Wonder_Mila_Cahier_des_charges_pedagogique_v1.md` §7.

## En bref (24 décembre 2026)

Sept missions publiées. M01 à M03 choisissent la difficulté dans la partie en cours ; M04 à M07 relisent la progression d'une partie à l'autre (`mila-ladder.mjs`, à utiliser pour la suite). Mécaniques disponibles : `select_one`, `place`, `distribute`, `place_two`, `order`, et depuis M06 `place_many`, `distribute_kinds`, `path`, `sequence`, et depuis M07 `taps`, `fix_pattern`. Les étapes ci-dessous décrivent l'état à leur date, avec les choix qui restent valables. Les images citées sont désormais en `.webp`.

## Règles permanentes V1.5 (2026-12-21)

Audit V1.5 : les positions sont mélangées sans interdire les répétitions. La difficulté et les séries de réussites ou d'erreurs sont séparées par notion, cible et modalité ; deux erreurs pertinentes déclenchent un repli de la même notion et modalité. Quand la cible exacte n'existe pas dans la banque de repli, une cible disponible est utilisée sans lui attribuer la réussite initiale. La sélection de collections reste enregistrée en reconnaissance, et son libellé parental ne prétend pas observer un comptage. Le niveau et les quantités admissibles sont déterminés par cible ; le suivi de maîtrise reste indépendant du niveau de jeu. L'historique et les récompenses existants sont conservés.

La direction narrative concerne les missions M03 et suivantes, sans réécrire M01 ni M02. M01 garde son histoire. La fiche historique M01 prescrivait une alternance obligatoire ; la règle permanente V1.5 plus récente prévaut. Le 2026-12-21, le créateur a demandé de retirer aussi la démonstration du repli : l'encadré adulte contient seulement la phrase à dire, partout (Claude).

## Étape 1 — socle (2026-12-20, Claude)
- Profil v2 dans `src/mila/mila-profile.mjs`, toujours sous la clé `wonder-mila-profile-v1` (migration v1 → v2 sans perte : récompenses conservées, champs ajoutés). Identifiant stable, parcours `wonder-mila`, prénom facultatif (`child.firstName`), déclarations parentales, historique (`history.sessions`, `history.attempts`).
- Déclarations initiales recopiées du référentiel §1 (`src/mila/mila-notions.mjs`), éditables dans l'écran « Espace parent » de Mila (`mila-parent`), sans aucune observation créée.
- Prénom saisi dans l'espace parent et affiché sur l'accueil de Mila. Il servira aux futurs items `ecr.name.*`.
- Aucune mission fictive : l'accueil affiche toujours « Les missions de Mila arrivent ».

## Étape 2 — moteur minimal (2026-12-20, Claude)
- `src/mila/mila-engine.mjs` : contrat d'item (cahier §4), `validateItem` / `validateBank` (refus des fixtures hors tests), mécanique `select_one` (à l’origine, mélange évitant la position précédente ; corrigé en V1.5 ci-dessus, `fixed_order` possible), voie parentale `parent_oral` (correct / à revoir / non évaluable), déroulé d'item (premier essai, aide révélatrice, essais suivants, abandon) et enregistrement des tentatives.
- Suivi par notion + cible + modalité, recalculé depuis l'historique : non évalué, découverte, en acquisition, acquise, consolidée, et signal de révision ciblée. Seuils du référentiel §4 dans `MILA_MASTERY_DEFAULTS`, paramétrables.
- Fixtures non productives : `tests/fixtures/mila-items.fixture.mjs` (`fixture: true`).

## Étape 3 — Mission 01 « La chambre sens dessus dessous » (2026-12-20, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_01_La_chambre_sens_dessus_dessous_v1_0.md` (v1.0 du 21 décembre 2026).
- Données : `src/mila/missions/m01-data.mjs` recopie exactement les banques D1–D6 (68 items + 3 démonstrations), validées par `validateBank`. Mission déclarée dans `src/mila/missions/m01.mjs` et `MILA_MISSIONS`.
- Mécanique `place` (`mila-engine.mjs`) : un objet, zones larges ; toucher la zone (objet présélectionné) ou glisser-déposer au doigt (pointer events). Dépôt hors zone : l'objet revient, rien n'est enregistré. Modalité `manipulation`.
- Déroulé (`mila-mission-session.mjs`) : ordre D1 → D6, 3 items évalués par défi, démonstration non créditée la première fois que le profil rencontre `select_one` (D1) et `place` (D4) ; niveau de départ selon l'état observé puis la déclaration ; montée après 2 réussites autonomes consécutives ; erreur → correction, second essai aidé ; 2 erreurs consécutives → repli R ; « non évaluable » remplace l'item sans erreur ; équilibre des cibles ; tirage sans remise ; partie courante dans `profile.progress['mila-m01']`, effacée quand la mission est quittée ou terminée (la fonction de reprise reste testée mais n'est plus utilisée par l'écran).
- Les réussites en repli sont marquées `fallback` et comptées comme guidées dans le suivi (référentiel §4).
- Récompenses : une pièce par défi terminé (règles Mila v1.2), puzzle à 6 pièces, diadème étoilé débloqué sans être porté : l'enfant équipe elle-même ses gadgets dans le repaire (créateur, 2026-12-21, toutes missions).
- Écrans : introduction (texte adulte), jeu (voir ajustements ci-dessous), fin avec suggestions de manipulations réelles. Espace parent : tableau des observations par domaine (déclaré, état, autonome / guidé, non évaluable), « Non évalué » explicite.
- Vérifié : 129 tests, build, parcours complets avec erreurs dans Chromium à 1024 × 768 et 1280 × 800 sans défilement, reprise après rechargement. Pas d'essai sur tablette réelle.

### Ajustements du créateur (2026-12-20, règles Mila v1.3)
- Écran de jeu au gabarit de Captain Milo : compteur de défi (1/6), compteur de pièces, course de Mila vers l'objectif, Wonder Mila à gauche qui saute de joie (réussite) ou se penche avec un « ? » (essai), retour ⌂ et espace parent en haut à droite. La pièce apparaît en grand puis rejoint le compteur dès que le dernier item du défi est résolu (`src/piece-award.mjs`). Fin de mission commune avec Milo depuis le 2026-12-23 (`src/victory.mjs`).
- Plus de pause ni de reprise : quitter une mission l'abandonne, la suivante repart du début ; les pièces gagnées restent. Plus de boutons « Répéter la consigne », « Non évaluable » ni « Passer la démonstration » (le moteur sait encore enregistrer un item non évaluable, sans bouton).
- Espace parent : bouton « Réinitialiser le profil de Wonder Mila » (confirmation), qui efface tout le profil Mila sans toucher à Milo.

### Retours du créateur (2026-12-20, règles Mila v1.4)
- Poses de Mila comme Milo : `public/wonder-mila-success.webp` (saute, bras levé, bouche ouverte) et `public/wonder-mila-try.webp` (regard baissé, bouche gênée, bras tombants). Obtenues en retouchant `wonder-mila-standing.webp` (bras redessinés) et validées par le créateur le 2026-12-20 : pas d'autre illustration prévue.
- Gadgets équipés visibles partout : portail, accueil, course en haut de l'écran de jeu, Mila à gauche (toutes poses, baguette suivant la main), fin de mission, repaire.
- Encadré « Pour l'adulte » : uniquement la phrase à dire ; les indications de repli (`parent_hint`) et les phrases de transition ne sont plus affichées.
- D3 : plus de marquage des balles au toucher (remplace le choix §9.6 de la fiche).

### Illustrations M01
Introduction et puzzle définitifs fournis par le créateur le 2026-12-21 : `public/mila/m01/introduction.webp` et `public/mila/m01/puzzle.webp` (1672 × 941), branchés dans `M01_ASSET_FILES` ; plus d'étiquette « Image provisoire ». Les objets, meubles, coffres, boîtes et chaussettes restent dessinés en SVG recolorable, ancrages fixés par meuble ; une planche illustrée pourra les remplacer plus tard, en revérifiant chaque scène D2/D4.

### Corrections M01 v1.0 (2026-12-21, Claude, après l'audit V1.5 de Codex)
- Déjà conformes et conservés : mélange uniforme des positions (répétitions permises), adaptation par notion/cible/modalité, repli après deux erreurs (D5 compris), pas de baisse après une erreur isolée, libellé « Reconnaître une quantité ».
- Ajoutés : D3 utilise une règle d'équilibre `vary` (chaque item vise de préférence une quantité différente, donc 1, 2 et 3 dans chaque défi) ; les séries de montée et de repli sont comptées par cible même quand une autre cible s'intercale (avant, toute alternance sur/sous remettait la série à zéro et rendait la montée presque impossible) ; note du tableau parent sur la reconnaissance de quantité sans preuve de comptage.
- Suivi de maîtrise par notion/cible/modalité, niveau enregistré dans chaque tentative mais hors de la clé de maîtrise (V1.5 : ne pas assimiler changement de difficulté et maîtrise).
- Accueil sans animation depuis le 23 décembre 2026 : la chorégraphie de Mila est jouée en fin de mission (`docs/VICTOIRES.md`).

### Choix techniques M01 (validés par le créateur le 2026-12-20)
- Sortie du repli : après une réussite autonome au premier essai en R, retour au N1 du défi.
- Second essai encore faux : la bonne réponse est montrée, puis « Continuer » ; l'item compte comme terminé (pas de troisième essai).
- Démonstration « première fois » : déduite de l'historique (aucune tentative avec la mécanique) ; le parent peut la passer.
- Défis à deux notions (D2, D4) : niveau de départ le plus accessible des deux.
- Équilibre D5 « 3 jouets différents » : interprété comme 3 types d'objets différents quand la banque le permet.
- Pas de filtre par domaine ni de dates de révision dans le tableau parent (le tableau est groupé par domaine) ; sélection 50/30/20 sans objet pour une mission à ordre fixe.

## Étape 4 — Mission 02 « Les animaux cachés » (2026-12-21, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_02_Les_animaux_caches_v1_0.md` (v1.0 du 21 décembre 2026, fournie par le créateur).
- Données : `src/mila/missions/m02-data.mjs` recopie les banques D1–D6 (72 items, identifiants `M02-Dx-nn` de la fiche) et 6 démonstrations ; rendu `m02-view.mjs`, géométrie `m02-art.mjs`, déclaration `m02.mjs`. Gadget : baguette d'étoiles (`wand`, libre jusqu'ici).
- Illustrations fournies : introduction (`public/mila/m02/introduction.webp`), puzzle recadré de 1448 × 1086 en 1448 × 804 pour le plateau 720 × 400 sans déformation (le haut des fanions et du ciel est coupé), et deux planches découpées en 11 images à fond transparent (chien, poney, canard, lapin, caneton, chat, banc, table, enclos rond et rectangulaire, panier). Le fanion est redessiné en SVG à la même forme pour être recoloré.
- Animaux tous dessinés tête à droite : l'orientation G est obtenue en retournant l'image (aucun texte ni symbole). Pour « dans », l'avant de l'enclos ou du panier est redessiné par-dessus l'animal.
- D4 : 4 items en deux sous-séries (règle d'équilibre `plan` : devant/derrière puis dedans/dehors, une relation par item). Les autres défis : 3 items, chaque relation au moins une fois (D1, D2, D5), quantités 1, 2 et 3 (D3).
- Démonstrations (`demoPolicy: 'notion'`) : montrées seulement si chaque relation de la démonstration n'a encore aucune réussite autonome observée dans sa modalité ; jamais pour la mécanique seule. La seconde démonstration de D4 (dedans/dehors) arrive juste avant sa sous-série (`before_index`).
- D3 « T » (disposition triangle/diagonale) : proposé avec les items N2 d'une quantité devenue fonctionnelle (niveau N2 de cette cible), jamais avec trois choix.
- D1 : préférence pour un sens du repère différent de l'item précédent (`varyBy`), sans règle imposée ; correction = tête ou queue entourée sur la bonne carte. D2 : limite de l'enclos entourée en correction. D6 : paires encadrées puis fanion inséré.
- Le moteur commun accepte désormais un nombre d'items par défi (`items`) et des rendus propres à chaque mission (`mission.view`) ; M01 garde exactement son affichage (`m01-view.mjs`).
- Vérifié : 151 tests (dont 9 M02), build ; parcours complets avec erreurs à 1024 × 768 et sans erreur à 1280 × 800, sans défilement ; toutes les configurations de cartes et de scènes contrôlées sur planche de captures ; M01 rejouée sans régression. Pas d'essai sur tablette réelle.

## Étape 5 — Mission 03 « L'anniversaire enchanté » (2026-12-21, Claude)
Référence : `docs/pedagogie/Wonder_Mila_Mission_03_L_anniversaire_enchante_v1_0.md` (v1.0 du 21 décembre 2026, fournie par le créateur).
- Données : `src/mila/missions/m03-data.mjs` recopie les banques D1–D6 (79 items, identifiants `M03-Dx-nn`) et 7 démonstrations ; rendu `m03-view.mjs`, images `m03-art.mjs`, déclaration `m03.mjs`. Gadget : cape des étoiles (`starCape`). Le créateur a confirmé que la baguette reste le gadget de M02.
- Illustrations fournies : introduction (1672 × 941), puzzle recadré de 1448 × 1086 en 1448 × 804 (haut des tours et ballons coupés), cinq planches découpées en 25 images à fond transparent (étoile, cœur, fleur, ballon, couronne, quatre formes, petit gâteau, fraise, biscuit, panier, assiette, licorne, et les deux états du ballon, du cadeau, du gâteau, du coffre et de la boîte). Le lapin de la démonstration D3 vient de M02.
- Mécanique `distribute` (moteur) : réserve d'objets identiques, une ou plusieurs destinations sans limite ni case, réponse = nombre par destination validé par la coche (même à vide). Juste seulement si chaque destination a exactement le nombre attendu (même total mal réparti = erreur). Une réponse impossible n'est pas évaluable. Une seule tentative par validation.
- Interface : une destination → toucher un objet le dépose ; plusieurs → objet puis assiette, ou glisser. Toucher un objet placé le rend à la réserve ; dépôt hors zone annulé sans erreur. Correction : bonne répartition montrée sur la réponse de l'enfant (objets à ajouter en halo, à retirer estompés), phrase d'après la réponse réelle, puis nouvel essai depuis la réserve pleine.
- Départ N1 pour tous les défis (`declaredStart: false`) : une déclaration parentale ne fait plus partir en N2 ; M01/M02 inchangées.
- Extensions E4/E5 (`extensionLevel`) : seulement si 1, 2 et 3 sont fonctionnels dans la modalité (réussite autonome, sans révision signalée) ; E5 si 4 l'est aussi. Au plus un item, toujours le troisième, jamais après une erreur dans le défi.
- D4 : plus et moins d'abord ; « autant » (et sa démonstration) seulement si une comparaison autonome est réussie dans le défi ou avant, sinon troisième item de révision plus/moins. Aucun dessin d'appariement (retiré le 2026-12-21 à la demande du créateur) : la correction montre la bonne carte et la phrase à dire.
- D5 : couronne neutre, la pierre s'y pose après une bonne réponse ; rectangle allongé (N2) jamais proposé tant que sa cible n'est pas en N2, faute de démonstration dédiée. D6 : images remises dans l'ordre avant → après en correction.
- Retour du créateur (2026-12-21) : D4 jugé incompréhensible. Les démonstrations M03 n'ont plus de script dans l'encadré adulte (phrase à dire seulement) ; celle de D4 a d'abord affiché l'appariement un à un, puis le créateur a demandé de retirer ce dessin partout (démonstration et correction).
- Reporté : bonus de découverte des chiffres (§9), faute de bonus facultatif dans l'interface (la fiche l'autorise).
- Vérifié : 160 tests (dont 9 M03), build ; parcours complets avec erreurs à 1024 × 768 et 1280 × 800, sans défilement des écrans de jeu ; glisser-déposer, retrait et sur-quantité joués en navigateur. La liste des missions Mila défile désormais verticalement (trois missions). Pas d'essai sur tablette réelle.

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
- Données : `m07-data.mjs`, 171 items (`M07-Dx-nn`) et 9 démonstrations, comparés à la fiche par `tests/mila-m07.test.mjs`, qui recalcule trajets, ordres des lits et corrections de guirlande.
- `mila-mechanics-m07.mjs` : mécaniques `taps` (nombre de coups) et `fix_pattern` (`{ place, choice }`, place et remplacement jugés à part). Variantes des mécaniques de M06, choisies par l'item (`variantOf`) : `path` avec `stops` (étapes dans l'ordre), `place_many` avec `scene: 'windows'` (même place que le modèle, miroir noté à part) ou `scene: 'beds'` (indices ; un ordre et son inverse sont justes).
- Item `guided` (D5, S1) : l'écran donne la réponse. La réussite fait avancer le palier, mais la tentative est enregistrée `guided`, jamais autonome.
- `view.instruction` (facultatif) remplace la phrase de l'adulte selon l'étape de l'exercice (D6).
- Récompense : `companionGadget: 'bell'` au lieu de `gadget`. Voir `docs/COMPAGNONS.md`.
- Illustrations du créateur : introduction, puzzle recadré à 1344 × 747, trois planches découpées en 18 images (`public/mila/m07/`). Le reste est dessiné dans `m07-art.mjs`.
- L'accueil a une troisième rangée de cartes : il faut faire défiler pour voir la mission 7 en entier.
- Vérifié : 326 tests (dont 14 M07), build ; mission jouée en entier sur la version construite à 1024 × 768, 1280 × 800 et 1880 × 850, à plusieurs niveaux, avec de vrais glissés et des erreurs ; repaire, scène de la carotte avec le collier, puzzle et révision ouverts. Pas d'essai sur tablette réelle ni par l'enfant.

## Choix techniques à faire valider
- Correspondance libellés déclarés → identifiants (ex. « Formes simples » → `for.recognize` seulement ; « Lettres » → `ecr.letter.recognize` et `ecr.letter.name`).
- Alias : `col.sort` → `tri.color`, `for.sort` → `tri.shape`.
- « En acquisition » démarre au premier succès autonome au premier essai ; un échec autonome seul laisse l'état en « découverte ».
- Modalité par défaut : `recognition` pour `select_one`, `oral` pour `parent_oral`.

## Reste à faire
- M02 propose encore souvent deux réponses pour les quantités, alors que la règle v1.7 en prévoit trois : correction seulement sur demande du créateur.
- Dates de révision, filtres du tableau parent, sélection adaptative 50/30/20 entre missions.
