# Mission 05 de Milo — historique d'implémentation (20 et 21 décembre 2026)

Conservé pour mémoire. Plusieurs passages sont dépassés (mission masquée, reprise absente, puzzle non raccordé). État actuel : `docs/M05_IMPLEMENTATION_STATUS.md`.

## Chariot et crampons (21 décembre 2026)

La livraison montre le chariot fourni ; après une réponse correcte, l'objet demandé descend sur son plateau. Le chariot reste vide en cas d'erreur, les légendes de correction et les règles de récompense sont conservées. Les crampons sont redessinés en paire symétrique et replacés aux pieds de Milo au repaire, à l'accueil et sur ses poses de jeu. Contrôles sur profil fictif : bonne et mauvaise livraison, attribution de la pièce et écrans du repaire et de la livraison à 1024 × 768 et 1280 × 800 ; pas de tablette physique.

## Livraison et syllabes reconnues (21 décembre 2026)

Les mots CV de la banque de livraison deviennent essayables lorsque leurs correspondances sont disponibles et que chaque syllabe a été lue ou reconnue/construite sans aide au premier essai, sans déclaration de famille artificielle. Deux échecs récents en lecture d'un bloc empêchent sa proposition ; les prérequis CVC restent inchangés. Une reconnaissance de syllabe ne devient pas une lecture orale, et la pièce reste conditionnée à la réussite du défi. Le plan différé sans question est recalculé à la reprise. La capture parentale ne permet pas de vérifier les sons disponibles ni d'éventuelles difficultés récentes du profil réel.

## Reprise d'une livraison reportée (21 décembre 2026)

Un défi reporté sans question est recalculé à la reprise si le profil a changé ; aucune réponse ou récompense n'est créée et une question déjà présentée n'est pas remplacée. La bibliothèque parentale recense les mots entiers réussis mais ne rend pas directement disponibles les cibles de la livraison : PAPA et PAPI ne figurent pas dans sa banque illustrée. Si aucune cible de cette banque ne satisfait ses prérequis, le défi reste reporté et sa pièce ne peut pas être obtenue. Il reste à définir un repli pédagogique écrit pour éviter ce blocage sans attribuer une réussite fictive.

## Corrections visuelles et libellé MOT (21 décembre 2026)

Le décor du premier défi utilise le but fourni ; les portiques sélectionnés portent une coche bien visible et le bon casier révèle un ballon après réussite. La mention « jamais MOTO imposé » était un commentaire de la fiche incorporé par erreur à la chaîne MOT : elle ne fait plus partie de la banque affichée. Les questions et sélections déjà sauvegardées contenant cette chaîne sont corrigées à la reprise sans changer les identifiants, les réponses enregistrées ou les récompenses.


## Illustrations des livraisons (21 décembre 2026)

Les deux planches fournies couvrent les objets attendus. Le micro existait déjà dans l’imagier M02, le vélo et le piano dans celui de M04 : ces trois images et celles déjà présentes du zoo et du stade sont réutilisées ; les autres nouveaux objets viennent des deux planches fournies. Les séries C1 à C9 sont raccordées, les séries admissibles tournent entre les visites et une partie en cours garde ses questions et ses récompenses en actualisant le catalogue d'images. LAVABO, TUBA et SALAMI peuvent désormais être proposés si leurs graphèmes et syllabes sont admissibles.

BUS, FIL et MUR exigent en outre une preuve autonome préalable de lecture CVC du mot entier (ou le statut acquis correspondant). La présente application ne propose pas encore l'extension d'enseignement et d'évaluation VC/CVC qui permettrait de produire ces preuves dans un nouveau profil : ces trois séries resteront donc indisponibles pour un tel profil jusqu'à cette extension. Cette limitation pédagogique n'est pas un manque d'illustrations. Les activités CCV et le vocabulaire à confirmer restent aussi différés.

Contrôles en profil fictif distinct : affichage de LAVABO à 1024 × 768 et des séries SALAMI, TUBA, BUS, MUR et FIL à 1280 × 800 ; renouvellement avec maintien du piège LAPIN, erreur et correction légendée, réussite, et sélection retirée impossible à valider. Aucun test sur tablette physique. Les tests de planification couvrent les prérequis, toutes les séries, la rotation et la reprise ; build vérifié.


## Intégration de la mission (20 décembre 2026)

La mission est reliée à l'accueil et propose ses six défis, l'introduction, la reprise, l'historique, les pièces cumulées, les crampons éclair équipables et le puzzle à six pièces. Les questions déjà présentées sont conservées à la reprise ; si une déclaration parentale rend les questions restantes indisponibles, le défi est différé sans pièce. Les sons et mots disponibles tournent entre les sessions ; une difficulté récente réduit les choix. Les portiques utilisent une seule ligne de contrastes autorisée et le son cible est donné par l'adulte.

Contrôles : parcours complet avec profil fictif, six pièces, puzzle, rejeu et équipement vérifiés dans l'aperçu à 1024 × 768 ; correction d'une erreur et écrans de lecture et livraison contrôlés à 1280 × 800. Carte, introduction et premier défi ont été ouverts dans le build de production local ; introductions M01–M04 et accueil Mila vérifiés après fusion. Les interactions ont été simulées en navigateur, sans matériel tactile réel.

Limites : les structures VC/CVC/CCV de l'extension facultative et les mots nécessitant une confirmation préalable de vocabulaire sont reportés. À cette date, seules les séries LAMA, PUMA et MILO étaient raccordées ; voir la mise à jour des illustrations ci-dessus. Les retours visuels sont courts, sans simulation physique du ballon. La proportion 50/30/20 reste un objectif général du projet.

## Aperçu de partie — partiel (20 décembre 2026)

L'aperçu de développement `?m05-preview` lance maintenant une première version des écrans raccordée au profil local du navigateur utilisé : il peut donc enregistrer des réponses et des pièces. Utiliser un profil de test séparé. La production ne propose toujours pas la mission. Les questions sont mélangées et la partie reprend après rechargement ; les défis sans contenu admissible sont différés. Une première pièce a été vérifiée sur trois réponses correctes dans Chrome sur un serveur local de test.

Cette interface est un prototype : les six parcours complets, le geste tactile aux deux tailles, les corrections détaillées, les illustrations de toutes les séries, le gadget, l'accès public et la galerie de puzzle restent à terminer ou vérifier. Ne pas considérer M05 comme livrée. L'aperçu utilise actuellement uniquement les séries de livraison dont les images sont disponibles dans l'application. Les vérifications d'une session complète et des anciennes missions restent à faire.

## Reprise du lot 01 — partiel (20 décembre 2026)

Un aperçu isolé est accessible uniquement sur le serveur Vite de développement avec `?m05-preview` : carte, introduction partagée exacte, retour à l'accueil et écran indiquant que les défis ne sont pas disponibles. Il ne crée ni session, ni résultat, ni pièce. La version de production ne rend pas cet aperçu accessible.

Le puzzle M05 réutilise `puzzleShapes`, les classes et les interactions du puzzle existant : six pièces, sélection ou glisser-déposer, sauvegarde de la complétion et rejeu. Il est verrouillé sans les six identifiants `M05.D01` à `M05.D06`. Les tests du contrôleur utilisent exclusivement un profil fictif en mémoire ; aucune récompense fictive n'est inscrite dans le profil réel. Les images d'introduction et de puzzle restent distinctes.

**Limite de reprise :** l'aperçu conserve intact un éventuel `m05Progress`, mais ne sait pas reprendre un défi : aucun écran de défi M05 n'est encore raccordé. Le contrôleur M04 ne peut pas être utilisé tel quel, car il exécute son propre plan et contient des références au puzzle M04. Ne pas considérer la reprise jouable comme validée avant l'intégration des défis. Aucune modification du schéma de sauvegarde n'a été effectuée.

Fichiers supplémentaires : `src/missions/stadium-shell.mjs`, `tests/stadium-shell.test.mjs`, `src/main.js` et une règle propre au puzzle M05 dans `src/style.css`. Les missions 1 à 4 n'ont pas été modifiées.

Vérifications : 94 tests réussis, notamment retour, absence de création de résultats, verrouillage, six pièces, complétion et rejeu sur profil fictif ; build réussi avec l'avertissement existant `city-blackout.png`. Le navigateur intégré ne parvient pas à joindre le serveur local (délai de connexion dépassé) : parcours visuels M01–M04, navigation réelle M05, puzzle tactile et formats 1280 × 800 / 1024 × 768 non vérifiés. Les tests existants passent mais ne remplacent pas ces contrôles. Prochaine action pour terminer la validation du lot : accéder à un navigateur pouvant joindre le serveur local et effectuer ces vérifications ; la reprise d'un défi devra être raccordée et vérifiée quand un vrai défi sera disponible, sans créer de faux résultats.

## Lot 01 — partiel (20 décembre 2026)

Audit : main a été mise à jour jusqu'à c9b197c avant intervention. Les banques `mission-05-content.mjs`, le plan `mission-05-plan.mjs` et la session `mission-05-session.mjs` existaient déjà et sont conservés. Le moteur de M04 est lié à ses écrans, son plan R17 et son puzzle M04 ; il ne sait pas jouer les défis M05 incomplets. Aucun mécanisme existant de publication conditionnelle des missions n'a été trouvé : le registre M05 reste donc hors navigation publique jusqu'au lot 11. Aucun résultat ni donnée de profil n'est créé par ce lot.

Correspondance : mission logique `mission.05.stadium`, clé de récompense préparée `m05`, défis logiques D01–D06 = `M05.D01`–`M05.D06` dans cet ordre. Les six références existantes sont réutilisées par `MISSION_05`. `MISSION_INTROS.m05` utilise l'écran narratif partagé ; il n'est pas accessible depuis l'accueil tant que la mission est incomplète.

Illustrations disponibles et distinctes : `public/mission-05-introduction.png` et `public/mission-05-puzzle.png`. Aucune illustration manquante identifiée. Le générateur commun `puzzleShapes` prend le nombre de défis ; l'affichage, la persistance et la reprise du puzzle M05 restent à raccorder sans utiliser les références M04 codées en dur. La reprise M05 et les transitions de jeu restent également à intégrer quand les écrans seront opérationnels. Les fichiers des missions 1 à 4 et leurs données n'ont pas été modifiés.

Fichiers du lot : `src/missions/mission-05.mjs`, `src/main.js` (seulement import et entrée d'introduction), `tests/mission-05-shell.test.mjs`, ce journal et `AGENTS.md` (dernière intervention).

Contrôles : 92 tests réussis (`node --test tests/*.test.mjs`), compilation `npm run build` réussie avec avertissement existant sur `city-blackout.png`. Pas de test tablette ou parcours navigateur : aucune navigation M05 n'est ouverte ; l'accessibilité des anciennes missions n'a pas été vérifiée manuellement. Aucun puzzle M05 jouable ni reprise M05 n'est encore vérifiable.

Prochaine action exacte : au lot 02, examiner ce journal et le contrat de profil demandé, puis comparer les banques et fonctions M05 déjà présentes avant de compléter leurs seuls manques. Ne pas activer M05 avant le lot 11 ; y raccorder et vérifier navigation, reprise et puzzle une fois les défis fonctionnels.
