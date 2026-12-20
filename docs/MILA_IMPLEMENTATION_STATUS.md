# Wonder Mila — état de mise en œuvre

Référence : `docs/pedagogie/Wonder_Mila_Cahier_des_charges_pedagogique_v1.md` §7.

## Étape 1 — socle (2026-12-20, Claude)
- Profil v2 dans `src/mila/mila-profile.mjs`, toujours sous la clé `wonder-mila-profile-v1` (migration v1 → v2 sans perte : récompenses conservées, champs ajoutés). Identifiant stable, parcours `wonder-mila`, prénom facultatif (`child.firstName`), déclarations parentales, historique (`history.sessions`, `history.attempts`).
- Déclarations initiales recopiées du référentiel §1 (`src/mila/mila-notions.mjs`), éditables dans l'écran « Espace parent » de Mila (`mila-parent`), sans aucune observation créée.
- Prénom saisi dans l'espace parent et affiché sur l'accueil de Mila. Il servira aux futurs items `ecr.name.*`.
- Aucune mission fictive : l'accueil affiche toujours « Les missions de Mila arrivent ».

## Étape 2 — moteur minimal (2026-12-20, Claude)
- `src/mila/mila-engine.mjs` : contrat d'item (cahier §4), `validateItem` / `validateBank` (refus des fixtures hors tests), mécanique `select_one` (mélange évitant la position correcte précédente, `fixed_order` possible), voie parentale `parent_oral` (correct / à revoir / non évaluable), déroulé d'item (premier essai, aide révélatrice, essais suivants, abandon) et enregistrement des tentatives.
- Suivi par notion + cible + modalité, recalculé depuis l'historique : non évalué, découverte, en acquisition, acquise, consolidée, et signal de révision ciblée. Seuils du référentiel §4 dans `MILA_MASTERY_DEFAULTS`, paramétrables.
- Fixtures non productives : `tests/fixtures/mila-items.fixture.mjs` (`fixture: true`).

## Choix techniques à faire valider
- Correspondance libellés déclarés → identifiants (ex. « Formes simples » → `for.recognize` seulement ; « Lettres » → `ecr.letter.recognize` et `ecr.letter.name`).
- Alias : `col.sort` → `tri.color`, `for.sort` → `tri.shape`.
- « En acquisition » démarre au premier succès autonome au premier essai ; un échec autonome seul laisse l'état en « découverte ».
- Modalité par défaut : `recognition` pour `select_one`, `oral` pour `parent_oral`.

## Reste à faire
- Deuxième mécanique requise par M01 : à choisir quand la fiche M01 sera fournie (non implémentée pour éviter une décision arbitraire).
- Écran de jeu des items, reprise de mission, tableau parent des notions, sélection adaptative 50/30/20 et dates de révision : étape 3 (M01).
