# Mission 05 de Milo « Le stade en folie » — état actuel

Au 23 décembre 2026. Fiche : `docs/pedagogie/Captain_Milo_Mission_05_Le_stade_en_folie.md`. Historique : `docs/archives/M05_historique.md`.

## En place

- Mission publiée : introduction, six défis (`M05.D01` à `M05.D06`), reprise, suivi, pièces cumulées, crampons éclair et puzzle à six pièces.
- Code : `mission-05-content.mjs` (banques), `mission-05-plan.mjs` (choix des questions), `mission-05-session.mjs` et `mission-05-engine.mjs` (déroulé), `stadium-game.mjs` (écrans), `stadium-shell.mjs` (puzzle), `stadium-reward.mjs` (gadget).
- Tableau d'affichage : une syllabe et deux mots tant qu'un mot de la banque reste fermé (règles v1.5).
- Erreur : explication, un nouvel essai, défis manqués rejouables seuls (règles v1.6).

## Règles de fonctionnement à préserver

- Une question déjà présentée est conservée à la reprise. Un défi reporté sans question est recalculé si le profil a changé, sans créer de réponse ni de pièce.
- Un défi sans contenu admissible est reporté sans pièce.
- Portiques : une seule ligne de contrastes autorisée ; l'adulte donne le son cible.
- Livraison : un mot CV est essayable si ses sons sont disponibles et si chaque syllabe a été lue, ou reconnue ou construite sans aide au premier essai. Deux échecs récents en lecture d'un bloc empêchent sa proposition. Une reconnaissance ne devient pas une lecture orale.
- Livraison, affichage : l'objet descend sur le chariot après une bonne réponse ; le chariot reste vide après une erreur. Les séries d'images C1 à C9 tournent entre les parties.

## Limites connues

- BUS, FIL et MUR exigent une preuve de lecture CVC : elle s'obtient depuis la mission 6 (défi 5, lecture à voix haute). Avant elle, ils restent fermés. L'extension VC, CVC et CCV demande une fiche pédagogique.
- Si aucune cible illustrée n'est admissible, la livraison reste reportée et sa pièce ne peut pas être gagnée. Un repli écrit reste à définir.
- La banque de mots est épuisée après environ trois tours sans erreur (simulation).
- Les mots demandant une confirmation de vocabulaire restent différés.
- Aucun essai sur tablette physique ni résultat réel d'enfant.
