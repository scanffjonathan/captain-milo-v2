# Chorégraphies de fin de mission

Validées par le créateur le 23 décembre 2026. Aucun son, aucune image : Milo et Mila sont dessinés par le code.

| Héros | Étapes | Durée |
|---|---|---|
| Milo | grand sourire ; bras vers le ciel, poings fermés ; envol vertical en tournant ; salto ; descente ; roulade ; se relève ; pouce en avant | 8,6 s |
| Mila | sourire ; deux bras en avant ; jambes croisées, gauche devant, puis gauche derrière ; envol en tourbillon, bras à l'horizontale ; descente verticale ; grand écart ; se relève ; bras droit en avant, pouce levé | 10,2 s |

## Quand

Juste après le dernier exercice, avant le bilan. À chaque fin de mission, même avec des erreurs et sans pièce gagnée (choix du créateur) : `victoryHtml` pose toujours `data-celebrate`. Les confettis du bilan dépendent, eux, des pièces gagnées. `render()` de `main.js` ne lance la scène que si l'écran précédent était un exercice (`.game-shell`) : une nouvelle mission qui utilise ces deux éléments n'a rien à ajouter. Le bilan reste caché (`.victory-waiting`) pour que ses confettis partent à son apparition. Un toucher passe la scène, sauf pendant la première demi-seconde environ. Avec les animations réduites : trois poses fixes, 5 s.

## Code

- `src/hero-show.mjs` : `VICTORIES[hero].keys` contient les poses clés (temps, angles en degrés, accélération) ; chaque clé ne déplace que ce qu'elle nomme. `r…` = côté droit du héros, à gauche quand il nous regarde. `drawHero` dessine le pantin, `drawVictory` ajoute les effets.
- `src/victory-show.mjs` : gadgets portés et lancement. `src/stage.mjs` : plein écran animé, aussi utilisé par la friandise des compagnons.
- Nouveau gadget de héros : le dessiner dans `drawHero`, attaché à l'articulation voulue. `tests/hero-show.test.mjs` échoue pour un gadget de Mila oublié ; pour Milo, ajouter son identifiant à la liste du test.
- Les jumelles sont à la ceinture pendant la scène, pour libérer les mains.
