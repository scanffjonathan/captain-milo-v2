# Captain Milo — règles partagées

Application française de lecture pour enfant accompagné d'un adulte, prioritairement sur tablette. Consulter `README.md` pour le lancement, l'architecture et les règles détaillées ; vérifier le code, car certains objectifs documentés restent à réaliser.

## Mode de travail

Alternance stricte : un seul assistant à la fois. Toujours partir de `main` à jour, faire un petit lot, vérifier (build et test tablette si concerné), puis commit et push sur `main` avant de rendre la main. Pas de branches parallèles. Avant de modifier, vérifier `git status` et préserver tout travail existant ; ne jamais réinitialiser ou écraser les changements d'autrui. Si `main` a avancé, intégrer ses changements sans les écraser. Mettre à jour « Dernière intervention » à chaque lot et vérifier le déploiement GitHub Pages après publication.

Conserver les choix graphiques, ludiques et pédagogiques existants, sauf demande explicite ; signaler toute contradiction ou vérification non effectuée. Préserver les données de `localStorage` ; prévoir une migration si leur structure change. Attention aux règles CSS successives qui se surchargent et aux chemins distincts des deux missions dans `src/main.js`.

## Décisions

- Tablette en paysage : exercices, réponses et action principale visibles sans défilement, Milo dégagé ; tester 1280 × 800 et 1024 × 768 pour les changements concernés.
- Progression : une avancée par défi entièrement réussi dans la session ; une erreur ne fait pas avancer Milo.
- Récompenses : une pièce par défi réussi, sans doublon ; le gadget est débloqué quand tous les défis ont été réussis, même sur plusieurs tentatives.
- Repaire : un seul gadget par mission terminée ; les gadgets gagnés restent sélectionnables et visibles sur Milo. Chaque mission présente son propre objectif sur la jauge.
- Puzzle : nombre de pièces égal au nombre de défis, image découpée sans déformation ; les puzzles terminés restent consultables et rejouables.
- Images : permettre de changer le groupe avant réponse sans enregistrer d'erreur ni changer la compétence visée ; vérifier que la mécanique concernée le prend réellement en charge.
- Correction des exercices avec images : afficher sous chaque image le mot écrit après validation, pour les missions existantes et futures ; ne pas le dévoiler avant la réponse quand il donne un indice.
- Pédagogie cumulative : mission 1 de découverte A/M, mission 2 introduisant I et révisant MA/MI ; ne pas introduire prématurément de sons inconnus.
- Évaluation : distinguer reconnaissance visuelle, son, assemblage guidé et lecture autonome ; une réussite après modèle ne prouve pas une maîtrise autonome.
- Bibliothèque des mots lus : alimenter uniquement par une lecture du mot entier réussie sans aide ni modèle, jamais à partir d'une image nommée, d'un préfixe ou d'une construction ; conserver les déclarations parentales séparées des observations.
- Syllabes réussies : distinguer lecture, construction et autres activités, et signaler les essais avec modèle ; ne pas cocher une famille entière à partir d'une réussite isolée.
- Dès la mission 3, éviter de répéter une même construction simple sans progression dans une partie ; privilégier transformations et mots lorsque les prérequis sont disponibles. Une syllabe déjà travaillée peut être évaluée sans modèle, sans présumer une maîtrise autonome ; adapter l'accompagnement aux difficultés récentes.
- Dès la mission 3, les recherches d'images par son initial affichent la lettre ou syllabe à déchiffrer ; le parent ne prononce pas la cible et peut nommer les images. Les exercices purement oraux sont réservés aux difficultés phonologiques observées sur la même cible ; préserver les supports images légendées, mixtes et mots seuls, ainsi que la distinction des compétences dans le suivi.
- Validation : empêcher la validation d'une sélection vide et d'une réponse préremplie inchangée ; une sélection retirée entièrement ne peut pas être validée.
- Construction MA → MI (mission 2) : si MA est raté, l'erreur est signalée et un second essai non compté est proposé avant la transformation en MI ; le défi reste raté même si MI est réussi.
- Écarté : imposer une mission parfaite en une seule fois pour obtenir le gadget, car les réussites se cumulent entre tentatives.
- Écarté : compter chaque sous-réponse comme une avancée de poursuite, car un seul défi pourrait faire progresser Milo plusieurs fois.
- Casse : bouton A/a dans l'en-tête des exercices pour forcer majuscules ou minuscules (affichage seul, réponses inchangées, choix noté dans l'historique) ; masqué quand l'exercice mélange volontairement les deux casses ou n'affiche pas de lettres.
- Lisibilité : lettres, mots et consignes lus par l'enfant en police « Lecture Milo » (Andika modifiée et renommée selon la licence OFL, sous-ensemble latin dans `src/fonts` ; I à barres, a d'une seule forme, l minuscule à queue intégré par défaut car l'Andika standard affiche un l en simple barre, confondu avec I) ; titres et interface en Baloo 2. Éviter quand même de proposer un l minuscule à côté de I ou i ; tout nouvel élément affichant des lettres à lire doit utiliser cette police.
- Écarté : dévoiler automatiquement les mots des images avant la réponse aux exercices de sons, car cela change la compétence évaluée.

## Dernière intervention

- 2026-12-19 — Claude : mission 3, zone de dépôt des constructions agrandie, lettre ou syllabe cible agrandie et centrée au-dessus de la consigne ; police des lettres remplacée par « Lecture Milo » (Andika avec l minuscule à queue, renommée selon la licence OFL) pour toute l'appli, paquet @fontsource retiré. Build et tests réussis ; vérifié en simulation tactile à 1280 × 800 et 1024 × 768 sans défilement.
- 2026-12-19 — Codex : planification du zoo sans construction simple répétée, transformations distinctes priorisées pour MA/MI déjà travaillées, et accompagnement tenant compte des exercices précédents sans créer de maîtrise. Build, tests et simulations tactiles aux deux formats tablette réussis.
- 2026-12-19 — Codex : cibles écrites dans les recherches d'images et de mots du zoo, progression des supports conservée, révisions orales limitées aux difficultés phonologiques établies et compétences suivies séparément. Build, tests et simulations tactiles aux deux formats tablette réussis.
- 2026-12-19 — Codex : suivi automatique des syllabes réussies dans l'espace parent, distinct des familles déclarées et précisant les activités et l'aide ; lecture M02 après modèle exclue des preuves autonomes M03. Build, tests et simulations tactiles aux deux formats tablette réussis.
- 2026-12-19 — Codex : bibliothèque parentale des mots lus, reconstruite à partir des réponses autonomes exploitables et extensible aux futurs exercices de lecture. Build et tests réussis ; lecture, ancien historique et persistance vérifiés en simulation tactile aux deux formats tablette.
- 2026-12-19 — Codex : premier défi du zoo plus élaboré, déclarations parentales de sons de lettres et de familles de syllabes persistantes et prises en compte sans créer de preuves observées ; I de la mission 2 visible dans le suivi. Build, tests unitaires et simulations tactiles aux deux formats tablette réussis.
- 2026-12-19 — Codex : cartes des missions espacées, petit personnage retiré de l'accueil et premier défi du zoo adapté à la maîtrise séparée des correspondances lettre-son. Build, tests unitaires et simulations tactiles à 1280 × 800 et 1024 × 768 réussis.
- 2026-12-19 — Codex : mission 3 du zoo intégrée avec l'imagier fourni, prérequis adaptatifs, sept défis, suivi distinct, puzzle et jumelles cumulatives. Build et tests unitaires réussis ; parcours débutant/avancé, correction, reprise, puzzle et simulations tactiles vérifiés à 1280 × 800 et 1024 × 768. Les anciennes données et les premiers défis des missions 1/2 ont été vérifiés.
- 2026-12-19 — Codex : préparation non activée de la mission 3 : illustrations d'introduction et de puzzle fournies, banques partielles, modèles de cartes et de prérequis, tests unitaires. Les sept défis, la navigation et les récompenses ne sont pas encore intégrés ; illustrations isolées demandées à l'utilisateur. Build et tests de données réussis ; pas de test tablette pour cette préparation non visible.
- 2026-12-19 — Codex : intégration des deux illustrations originales fournies pour les introductions des missions 1 et 2. Affichage et lancement vérifiés en simulation tactile à 1280 × 800 et 1024 × 768 ; build réussi.
- 2026-12-19 — Codex : introductions narratives réutilisables avant les défis des missions 1 et 2, en attente des deux illustrations originales demandées à l'utilisateur ; Milo est affiché temporairement. Build et lancement des deux missions vérifiés en simulation tactile aux formats 1280 × 800 et 1024 × 768.
- 2026-12-19 — Claude : expression de Milo dans la construction MA → MI, mauvaise tête sur MA raté, bonne tête si MI est juste, même quand le défi reste non compté (ni pièce ni avancée). Build réussi ; vérifié en simulation tactile à 1280 × 800 et 1024 × 768.
- 2026-12-19 — Claude : construction MA ratée, la réponse fausse reste affichée barrée en rouge ; bouton « Réessayer » pour le second essai, puis « Continuer » vers MI si ce second essai est aussi faux. Build réussi ; vérifié en simulation tactile à 1280 × 800 et 1024 × 768 sans défilement.
- 2026-12-19 — Claude : construction MA (mission 2), une erreur est signalée et un second essai non compté est proposé, puis passage à la transformation en MI ; le défi n'est réussi que si MA était juste du premier coup. Consigne adulte : « Transforme mmmaaa en mmmiii. » Build réussi ; parcours erreur et réussite vérifiés en simulation tactile à 1280 × 800 et 1024 × 768.
- 2026-12-18 — Codex : bouclier repositionné, puzzle terminé de la mission 2 ajouté au repaire, validations vides et transformation inchangée bloquées. Build réussi ; vérifications en simulation tactile aux deux formats tablette.
- 2026-12-18 — Codex : liste des images pour le parent, repaire et gadgets corrigés, objectif robot en mission 2, puzzles redécoupés et pièces disposées autour du plateau. Build réussi ; exercices et puzzles vérifiés en navigateur aux formats 1280 × 800 et 1024 × 768.
- 2026-12-18 — Codex : glisser-déposer tactile pour construire MA puis remplacer A par I ; consigne clarifiée. Build réussi ; parcours, erreur et affichage vérifiés en simulation tactile à 1280 × 800 et 1024 × 768.
- 2026-12-18 — Codex : mots affichés sous les images en correction et règle générale documentée. Build réussi ; tests tablette non effectués.
- 2026-12-18 — Codex : consigne orale clarifiée et lettre indice retirée du capteur de sons de la mission 2. Build réussi ; test tablette non effectué.
- 2026-12-18 — Claude : bouton A/a majuscules/minuscules dans les exercices des deux missions (sauf radars à casse mélangée, comptage de syllabes, chasse sans lettres). Build réussi ; testé en 1024 × 768 et 1280 × 800 sans défilement.
- 2026-12-18 — Claude : correctif, le mode A/a choisi ne s'applique plus aux exercices où le bouton est masqué (radar mission 2 affiché à tort en minuscules). Build réussi ; vérifié en 1024 × 768.
- 2026-12-18 — Claude : radar M02-RAD6, distracteurs l minuscules (identiques à I) remplacés par L et t. Build réussi ; vérifié en 1024 × 768.
- 2026-12-18 — Claude : police Andika pour les lettres, mots et consignes des exercices. Build réussi ; testé en 1024 × 768 et 1280 × 800 sans défilement, accents vérifiés.
- Points fragiles : vérifier les comportements réels avant de s'appuyer sur le README ; les missions ne partagent pas encore toutes leurs mécaniques et le renouvellement des images n'est pas forcément disponible partout.
