# Captain Milo — consignes de travail

Application web française d'apprentissage de la lecture, conçue pour être utilisée par un enfant accompagné d'un adulte, principalement sur tablette. Lis `README.md` pour les règles détaillées, puis vérifie le code concerné : la documentation décrit aussi des objectifs qui ne sont pas forcément tous implémentés.

## Avant de modifier

- Consulte `git status --short` et les changements existants. Préserve le travail d'autres personnes ou agents ; ne réinitialise pas le dépôt.
- Pour travailler en parallèle avec Codex, préfère une branche et un worktree distincts. Avant de commencer, récupère les dernières modifications du dépôt distant et vérifie l'état de ta branche. Coordonne les modifications touchant les mêmes fichiers avant de les réunir.
- Le dépôt distant est la référence commune : après vérification, enregistre et envoie les changements demandés. Avant d'envoyer sur `main`, vérifie que la branche distante n'a pas avancé ; si nécessaire, intègre ses nouvelles modifications sans écraser celles des autres. Une branche de travail n'est partagée qu'après avoir été envoyée et intégrée à `main`.
- Fais une correction ciblée et conserve les décisions graphiques, ludiques et pédagogiques existantes, sauf demande explicite. Explique toute limite ou contradiction observée.

## Se repérer

- `src/main.js` : écrans, sessions, interactions, récompenses et puzzles. Les missions 1 et 2 ont encore des chemins de code distincts.
- `src/data.js` : exercices, banques de mots et objectifs pédagogiques.
- `src/store.js` : profil et résultats persistés dans le `localStorage` du navigateur. Préserve les données existantes et prévois une migration si leur structure change.
- `src/style.css` : interface ; plusieurs règles successives se surchargent. Vérifie les règles effectives et les points de rupture avant de changer une disposition.
- `public/` : illustrations et personnages. `vite.config.js` configure la publication GitHub Pages.

Commandes : `npm install`, `npm run dev`, `npm run build`. Le dépôt ne définit pas actuellement de commande de tests automatisés.

## Règles du produit

- Tablette en paysage : vérifier notamment 1280 × 800 et 1024 × 768. Pendant un exercice, consigne, réponses et action principale restent visibles sans défilement ; Milo ne doit jamais être recouvert. Contrôler aussi les états d'erreur et de réussite, les cibles tactiles et l'absence de boutons qui se superposent.
- Une pièce est gagnée par défi entièrement réussi, une seule fois même si la mission est rejouée. Une mission a autant de pièces que de défis ; ses contours et fragments doivent correspondre. Le gadget est obtenu lorsque tous les défis ont été réussis, même sur plusieurs tentatives. Un puzzle terminé reste consultable et peut être refait sans effacer la récompense.
- La poursuite avance une fois par exercice entièrement réussi dans la session ; une erreur ne la fait pas avancer. Milo atteint le méchant lorsque tous les exercices de la session sont réussis.
- Pour une recherche parmi des images, le parent doit pouvoir changer le groupe avant de répondre, sans erreur ni essai enregistré et sans changer la compétence visée. Vérifier la disponibilité réelle de cette fonction pour la mécanique concernée.
- Ne pas introduire prématurément de sons inconnus. Distinguer reconnaissance visuelle, connaissance du son, assemblage guidé et lecture autonome ; une réponse après présentation du modèle n'est pas une preuve de maîtrise autonome.

## Vérification et livraison

Lance `npm run build` et teste le parcours réellement affecté dans le navigateur, avant et après réponse, avec les dimensions tablette pertinentes. Pour les puzzles, vérifier le nombre de contours et de pièces, leur placement et la persistance. Signale clairement les vérifications non effectuées. Un envoi sur `main` déclenche le déploiement GitHub Pages : vérifie son résultat après publication.
