# Retour pédagogique : suivi détaillé, observations et export

Ce système complète le suivi existant. Il ne change ni les seuils de maîtrise, ni les récompenses, ni le contenu des missions.

## Où sont les données

| Donnée | Captain Milo (`captain-milo-profile-v1`) | Wonder Mila (`wonder-mila-profile-v1`) |
|---|---|---|
| Réponses (existant, complété) | `history[]`, nouveau champ `trace` | `history.attempts[]`, nouveaux champs `run_id`, `shown_at`, `instruction`, `response_ms`, `presented`, `expected`, `secondary` |
| Nouvel essai après correction | `history[].retry` (réponse, résultat, temps) | essais de `history.attempts[]` |
| Aide signalée par le parent | `help` et `parentHelp` | `parent_help` |
| Observations | `observations[]` | `observations[]` |
| Exercices quittés sans réponse | `interruptions[]` | `interruptions[]` |
| Date du dernier export complet | `lastPedagogicalExportAt` | `lastPedagogicalExportAt` |

Les interruptions sont hors de l'historique, car celui-ci sert à l'adaptation. Une page fermée pendant un exercice est reconnue au lancement suivant ; son heure de fin reste inconnue.

## Aide du parent

Une aide signalée rend l'essai non autonome, avec la règle déjà appliquée aux essais guidés. La réponse, la pièce et les seuils ne changent pas. Chez Mila, la série de montée ou de repli de la partie en cours n'est pas modifiée (M01 à M03) ; à partir de M04, une réussite aidée ne fait pas monter de palier. Les autres motifs n'ont aucun effet.

## « Seul » ou « avec aide » chez Captain Milo

Depuis le 26 décembre 2026, dans toutes les missions et la révision, à chaque problème (auparavant : missions 6 et suivantes, en fin de défi) : après une lecture à voix haute, le parent choisit « Lu seul », « Lu avec aide », « À revoir » ou « Pas interprétable ». Après un autre problème réussi, une ligne facultative demande « seul » ou « avec aide ». Le choix est rangé dans `alone` (true, false, ou absent si le parent n'a rien dit) et exporté dans `aides.confirme_seul`. « Avec aide » équivaut à une aide signalée. Au second essai, le choix est rangé dans `retry.alone`, sans changer la première réponse. La pièce est toujours gagnée. Code : `src/missions/autonomy.mjs`.

## Nouvel essai chez Captain Milo

Depuis le 23 décembre 2026, le second essai est rangé dans `retry` de la première réponse, au lieu de créer une entrée : les calculs de maîtrise, d'adaptation, de syllabes et de mots ne lisent que la première réponse. L'export le présente comme deuxième tentative (`correction_montree_avant_reessai: false` depuis le 26 décembre 2026, car la solution n'est plus montrée au premier raté, sauf question guidée ; `true` avant ;  statut `reussite_plusieurs_tentatives` ou `echec`). Une aide du parent signalée pendant ce second essai est notée sans modifier la première réponse. Une lecture « Pas interprétable » suivie de « Relire » donne deux entrées, la seconde étant un vrai premier essai.

## Code

`src/feedback/` : `item-trace.mjs` (temps, consigne affichée, interruptions), `observations.mjs`, `observation-ui.mjs`, `export-common.mjs` (statuts, filtres, statistiques), `export-milo.mjs`, `export-mila.mjs`, `export-report.mjs` (Markdown écrit depuis le JSON), `export-ui.mjs`.

## Ajouter une mission

- Mila : rien à faire si la mission est dans `MILA_MISSIONS`.
- Milo : ajouter la mission à `MILO_EXPORT_MISSIONS` (`src/main.js`). Un nouveau contrôleur doit appeler `tracker.show`, `tracker.answered`, `tracker.recorded`, `tracker.leave` et `mountObservation`, comme `island-ui.mjs`. Sa partie est sauvegardée dans `mNNProgress`.

Changer la structure des fichiers exportés impose d'augmenter `EXPORT_VERSION`.

## Limites

- Captain Milo n'a ni niveau de difficulté ni version de contenu : l'export les indique indisponibles et donne le nombre de propositions et le motif de sélection.
- Le temps de réponse n'est pas mesuré quand un exercice de Milo est repris après une interruption.
- Tout reste dans `localStorage`, dont la capacité est limitée (environ 5 Mo selon le navigateur). Un item occupe environ 1 à 1,5 Ko.
- `docs/exemples-export/` contient des exports fictifs, produits par un parcours automatisé.

## « Toute seule » ou « avec aide » chez Wonder Mila

Depuis le 1er janvier 2027, dès la mission 9 : après chaque réussite, deux boutons remplacent « Continuer ». « Avec aide » enregistre `parent_help`, donc une réussite avec aide. Le choix est conservé dans `alone` et sort dans l'export (`aides.confirme_seul`). Il vaut `null` pour les missions 1 à 8, où une aide non signalée reste invisible : leurs réussites « autonomes » sont à lire avec prudence.

## Mission de révision de Mila

Un exercice fait pendant « La carotte enchantée » garde sa mission d'origine dans l'export. Il porte en plus `revision: true` et `motif_revision` (difficulté récente, réussi il y a longtemps, exigeant déjà réussi). Sa session a pour mission `mila-revision`. Le rapport Markdown en fait une section à part, déjà comptée dans le bilan des missions.

## Mission de révision de Milo

Mêmes champs pour « L'os enterré » : l'exercice garde sa mission d'origine (5 ou 6), avec `revision: true` et `motif_revision`. Sa session a pour mission `milo-revision`. Dans l'historique : `review: true` et `reviewRole`, sans `runKey`, pour ne pas changer les niveaux de la mission 6.
