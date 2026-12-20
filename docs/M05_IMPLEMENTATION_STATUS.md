# Mission 05 — suivi d'implémentation

## Lot 01 — partiel (20 décembre 2026)

Audit : main a été mise à jour jusqu'à c9b197c avant intervention. Les banques `mission-05-content.mjs`, le plan `mission-05-plan.mjs` et la session `mission-05-session.mjs` existaient déjà et sont conservés. Le moteur de M04 est lié à ses écrans, son plan R17 et son puzzle M04 ; il ne sait pas jouer les défis M05 incomplets. Aucun mécanisme existant de publication conditionnelle des missions n'a été trouvé : le registre M05 reste donc hors navigation publique jusqu'au lot 11. Aucun résultat ni donnée de profil n'est créé par ce lot.

Correspondance : mission logique `mission.05.stadium`, clé de récompense préparée `m05`, défis logiques D01–D06 = `M05.D01`–`M05.D06` dans cet ordre. Les six références existantes sont réutilisées par `MISSION_05`. `MISSION_INTROS.m05` utilise l'écran narratif partagé ; il n'est pas accessible depuis l'accueil tant que la mission est incomplète.

Illustrations disponibles et distinctes : `public/mission-05-introduction.png` et `public/mission-05-puzzle.png`. Aucune illustration manquante identifiée. Le générateur commun `puzzleShapes` prend le nombre de défis ; l'affichage, la persistance et la reprise du puzzle M05 restent à raccorder sans utiliser les références M04 codées en dur. La reprise M05 et les transitions de jeu restent également à intégrer quand les écrans seront opérationnels. Les fichiers des missions 1 à 4 et leurs données n'ont pas été modifiés.

Fichiers du lot : `src/missions/mission-05.mjs`, `src/main.js` (seulement import et entrée d'introduction), `tests/mission-05-shell.test.mjs`, ce journal et `AGENTS.md` (dernière intervention).

Contrôles : 92 tests réussis (`node --test tests/*.test.mjs`), compilation `npm run build` réussie avec avertissement existant sur `city-blackout.png`. Pas de test tablette ou parcours navigateur : aucune navigation M05 n'est ouverte ; l'accessibilité des anciennes missions n'a pas été vérifiée manuellement. Aucun puzzle M05 jouable ni reprise M05 n'est encore vérifiable.

Prochaine action exacte : au lot 02, examiner ce journal et le contrat de profil demandé, puis comparer les banques et fonctions M05 déjà présentes avant de compléter leurs seuls manques. Ne pas activer M05 avant le lot 11 ; y raccorder et vérifier navigation, reprise et puzzle une fois les défis fonctionnels.
