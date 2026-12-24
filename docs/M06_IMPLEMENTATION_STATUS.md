# Mission 06 de Milo « Le toutou perdu » — état actuel

Au 24 décembre 2026 : publiée. Fiche : `docs/pedagogie/Captain_Milo_Mission_06_Le_toutou_perdu_v1_0.md` (version interne 1.3).

## En place

- Introduction, six défis (`M06.D01` à `M06.D06`), 218 exercices, reprise à la même question, suivi, export, puzzle à six pièces, chien gagné à la sixième pièce puis nommé.
- Code, dans `src/missions/` : `mission-06-data.mjs` (banque exacte, comparée à la fiche par `tests/mission-06.test.mjs`), `mission-06-plan.mjs` (niveaux et choix des questions), `mission-06-engine.mjs` (déroulé, pièces, chien), `park-view.mjs` (dessin des défis), `park-help.mjs` (phrases de l'adulte, explications), `park-game.mjs` (écran et suivi), `park.css`. Le puzzle réutilise `stadium-shell.mjs` avec `config`.
- Images : `public/mission-06/`. Les objets et éléments ont un fond transparent, les scènes restent sur fond blanc comme des photos.

## Règles de fonctionnement à préserver

- **Le chien n'est jamais bloqué** : `planM06Challenge` renvoie toujours trois questions. Ordre : niveau prévu, niveaux inférieurs, secours S, puis secours guidé SG sans condition. Les tests couvrent profil vierge, aucun son connu, un seul son, deux échecs sur chaque mot, échecs répétés.
- Le niveau n'est pas stocké : il est déduit de l'historique grâce à `level` et `runKey` de chaque réponse. Ne pas retirer ces champs.
- Un mot manqué deux fois de suite est laissé de côté tant que ces échecs font partie des trois dernières parties, toutes missions comprises.
- Défi 4 : `readingEvidence.kind = 'word_list'` fait entrer dans la bibliothèque chaque mot dont l'objet a été choisi, sauf s'il y a un objet en trop. `wordResults` garde le résultat mot par mot.
- `itemDetails` : détails propres à un défi (pierre manquée, ordre inversé, indice où la bonne caisse a été fermée, personnages inversés), exportés dans `precisions`.
- Démonstrations faites : `profile.m06Demos`. Partie en cours : `profile.m06Progress`.
- L'encadré de l'adulte est toujours ouvert, dans tous les défis (demande du créateur) : ne plus le replier, même s'il contient la réponse.
- Défi 1 : l'adulte dit le mot entier (`word`), l'enfant choisit ses syllabes ; objectif WORD_BUILD, preuve `word_build` pour un mot seul. Le mot écrit est montré par `.park-found` une fois la question réussie ou le second essai passé, jamais avant. Ce mot est ajouté à `modelled` : le relire dans la même partie n'entre pas dans la bibliothèque. Les identifiants D1-01 à D1-34 sont retirés ; une partie enregistrée avec eux se termine normalement si le défi est commencé, sinon elle reçoit de nouvelles questions (`resume`).

## Limites connues

- Aucun essai sur tablette physique ni par l'enfant.
- La lecture réussie de FIL, BUS ou MUR au défi 5 ouvre ces mots dans la livraison de la mission 5 (condition inchangée, enfin atteignable).
