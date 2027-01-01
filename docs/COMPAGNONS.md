# Compagnons : le chien de Milo et la licorne de Mila

État au 24 décembre 2026 : lots 1 à 5 terminés, et les deux révisions (lot 6) publiées. Décisions du créateur, sauf mention « proposé ».

## Règles

- Mission 6 de Milo : un chien. Mission 6 de Mila : une licorne. L'animal remplace le gadget de cette mission et suit la règle des pièces de son héros (Milo : défi sans erreur ; Mila : défi terminé), par cumul entre tentatives.
- L'enfant choisit le nom au moment du gain ; l'adulte peut le changer dans l'espace parent.
- L'animal accompagne son héros partout : accueils, repaire (où on l'équipe), exercices, fin de mission. Immobile pendant les exercices : choix provisoire, à confirmer par le créateur.
- À partir de la mission 7, un gadget par mission, pour le héros ou pour l'animal. Proposé : commencer par des objets de cou, qui tiennent sur toutes les poses.
- Mission de révision, volontaire et hors parcours, ouverte dès que l'animal est gagné. Elle rapporte un os (Milo) ou une carotte enchantée (Mila), même avec des erreurs, une seule fois par jour. Elle ne donne ni pièce ni gadget.
- L'animal ne régresse jamais, n'est jamais triste ni affamé. Aucun son.

## Données

Dans `rewards.companion` du profil de son héros ; absent tant que l'animal n'est pas gagné. Aucun changement de version de profil.

| Champ | Contenu |
|---|---|
| `id` | `dog` ou `unicorn` |
| `unlockedAt`, `updatedAt` | dates ISO ; `updatedAt` change à chaque nom ou friandise |
| `name` | 14 caractères au plus, `null` tant qu'il n'est pas choisi |
| `equipment`, `equipped` | gadgets de l'animal, gagnés et portés |
| `treats` | `available` (en réserve), `given` (données), `lastEarnedOn` (jour local) |

## Code

- `src/companions/companion.mjs` : règles et données, sans affichage. Toujours passer par ses fonctions.
- `src/companions/companion-ui.mjs`, `companions.css` : choix du nom, section de l'espace parent. Tant que l'animal n'a pas de nom, la question remplace l'accueil des missions, donc aussi après une page fermée trop tôt.
- `src/companions/companion-show.mjs` : les deux chorégraphies validées par le créateur, dessinées sur un `canvas`. `drawShow(ctx, 'dog' | 'unicorn', t, { W, images, clock, reduced })` dessine l'instant `t` en secondes ; `t` négatif = attente. `reduced` = animations réduites. Pas plus de deux éclats lumineux par seconde.
- `src/companions/companion-scene.mjs` : `decorateCompanions`, appelé par `render()` de `main.js` après chaque écran, ajoute l'animal dans les zones `SPOTS` (accueil, exercices, fin de mission, repaire) et au choix du héros. Une nouvelle mission qui garde ces zones n'a rien à ajouter. Sans animal gagné, la page n'est pas touchée.
- Placement (`companions.css`) : l'animal est écarté de son héros, qui se décale ou rapetisse un peu quand l'animal est là, pour que les gadgets de chacun restent visibles (demande du créateur, 1er janvier 2027). Après tout nouveau gadget large, relire les cinq zones en 1024 × 768 et 1280 × 800.
- Friandise : le bouton du repaire n'apparaît que s'il y en a une en réserve. Il joue la scène en plein écran, puis retire la friandise. Fermée avant la fin, la friandise reste en réserve. Le héros y est redessiné avec ses gadgets portés, à partir de la figure du repaire (`paintHero`) : vérifier la scène pour tout nouveau gadget.
- `public/companions/` : six poses par animal, canevas 640 × 640, pieds au point (320, 600). Chien C1 à C6 : assis, yeux énormes, bond, museau levé, mâche, saut. Licorne L1 à L6 : debout, yeux énormes, bond, mâche, vol sans queue, galop. La queue en hélice et la roue des pattes sont dessinées par le code. Les effets sont calés sur ces images : si une pose change, vérifier la scène.
- Tests : `tests/companion.test.mjs`, `tests/backup.test.mjs`.

## Gadgets de l'animal (`companion-gadgets.mjs`)

- Une mission déclare `companionGadget` au lieu de `gadget`. Le gadget est rendu dès que toutes les pièces sont là (`unlockCompanionGadgets`), aussi à la lecture du profil ; si l'animal n'est pas encore gagné, le gadget l'attend.
- Jamais porté automatiquement : il s'attache au repaire, dans l'armoire de l'animal (`companion-closet.mjs`), à côté de celle du héros. Elle est visible dès que l'animal est gagné, même vide.
- `slot` obligatoire (`src/gadget-slots.mjs`) : il choisit l'étagère (tête et cou, dos, pattes) et un seul gadget est porté par endroit. L'armoire lit `name`, `slot` et `closetArt` : aucun bouton à ajouter.
- Le dessin est tracé dans le repère 640 × 640 de chaque pose (`poses`), pour la page (`companionPicture`) et pour les scènes (`paintCompanionGadgets`). Tout nouveau gadget ou toute pose modifiée demande ses tracés. Le chien a une fusée dorsale (`rocketPack`, mission 7 de Milo) des bottes (`dogBoots`, mission 9) et un casque de chevalier ouvert (`knightHelmet`, mission 10), qui laisse voir son visage : ils déclarent `drawn(pose)`, des groupes de tracés qui peuvent passer derrière l'animal (`behind`).
- Afficher l'animal avec `companionPicture`, jamais avec son image seule, sinon ses gadgets disparaissent.

## Suite

| Lot | À faire |
|---|---|
| 5 | Mission 6 de Mila (`mila-m06`) : faite. Mission 6 de Milo (`m06`) : faite. Le chien reste gagnable avec tout profil (fiche, §3.1, vérifié par test) |
| 6 | Révision de Mila : faite (`mila-review.mjs`, étape 9 de `MILA_IMPLEMENTATION_STATUS.md`). Révision de Milo : faite (`src/missions/milo-review.mjs`, `milo-review-ui.mjs`). Choix par mot dans les banques des missions 5 et 6 ; les écrans `park-game` et `stadium-game` sont ouverts avec `review` : en-tête, suite et sortie fournis par la révision, aucune pièce. Partie affichée dans `reviewProgress`, effacée à la fin ou en quittant |
| 8 | Gadgets du chien : fusée dorsale (mission 7 de Milo) bottes (mission 9) et casque de chevalier (mission 10). Faits les 25 et 26 décembre 2026, gagnés par `unlockSyllableGadgets` |
| 7 | Premier gadget d'animal : collier à grelot de la licorne (mission 7 de Mila). Fait le 24 décembre 2026 |
| 9 | Selle étoilée de la licorne, sur le dos (mission 10 de Mila). Faite le 1er janvier 2027. Gadget dessiné (`drawn`), placé pose par pose dans `SADDLE_AT` : toute nouvelle pose de la licorne doit y être ajoutée |

Chez Milo, le chien est gagné par `unlockDog` (`mission-06-engine.mjs`), avec la même règle de cumul.
