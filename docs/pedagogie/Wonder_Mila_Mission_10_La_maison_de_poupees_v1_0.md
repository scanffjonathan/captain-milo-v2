# Wonder Mila — Mission 10 : La maison de poupées
Version 1.2 — 1er janvier 2027 — conçue par Claude avec le créateur. Histoire, six défis et récompense validés ; banques à relire. Programmée le 1er janvier 2027, exercices inchangés depuis la v1.0, sauf « Les poupées » : modèle toujours à gauche (v1.2, demande du créateur).

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.10, référentiel v1.4, cahier des charges v1.1, fiches M01 à M09. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Demandes du créateur :
- continuer à renforcer les chiffres écrits, 4 au plus ;
- reprendre les personnages à placer à l'identique (M07) et le tableau couleur et objet (M06), tous deux compliqués pour Mila ;
- garder les mêmes exercices et augmenter la difficulté progressivement ;
- tenir compte de l'aide : il donne encore beaucoup d'indications, donc les bons résultats de l'export ne prouvent pas qu'elle réussit seule.

**Conséquence pour cette mission :** les deux exercices difficiles repartent **plus bas** que dans les missions précédentes, avec des paliers plus rapprochés. L'aide que l'adulte donnait à voix haute est remplacée, quand c'est possible, par un repère visible que Mila peut utiliser seule.

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Oh là là ! Le chat a sauté sur la maison de poupées. Les poupées sont tombées de leur chambre et tous les meubles sont mélangés. D'un coup de baguette, Wonder Mila devient toute petite et entre dans la maison avec sa licorne. Tu viens les aider à ranger ? »
Fin : « Bravo ! Chaque poupée a retrouvé sa chambre. Pour remercier Mila, les poupées ont cousu une jolie selle étoilée pour sa licorne. »
Six défis × 3 items = 18 items évalués, démonstrations hors score, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon.
Récompense validée : la **selle étoilée de la licorne**, rose et dorée, sur son dos (emplacement du dos, encore libre). Elle va dans l'armoire de la licorne. Elle n'est pas portée automatiquement et ne fait aucun son.

## 2. Objectifs
| Défi | Déjà rencontré | Ce qui change en M10 | Mécanique | Notions |
|---|---|---|---|---|
| D1 Les petites chambres | les colis (M09) | le 4 seul avant les deux chambres | `distribute` | num.digit.quantity ; num.make (avec points) |
| D2 Les poupées | les fenêtres (M07) | une seule rangée d'abord, modèle toujours à gauche, repère visible | `place_many` | esp.grid |
| D3 Les étagères | plus et moins à deux groupes (M03) | trois groupes, surtout « le moins » | `select_one` | num.compare.more, num.compare.less, num.compare.equal |
| D4 Le grand rangement | le tableau (M06, M08) | un seul meuble d'abord | `place_many`, `place` (R) | tri.two_criteria ; tri.color (R) |
| D5 L'album photo | histoires en trois images (M05) | quatre images | `order` | tem.order |
| D6 Un de plus, un de moins | ajouter, enlever (M05) | trouver le chiffre du résultat | `select_one` | num.add, num.remove |

D1 et D6 portent sur les chiffres, D2 et D4 sur les deux exercices à consolider, D3 et D5 font respirer. Une seule notion primaire par item. Aucune lecture de mot nécessaire.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M10-`. Aucun item évalué n'est généré pendant le jeu. Réserves et choix sont mélangés à chaque présentation ; les lignes, colonnes et modèles ne le sont pas.
- **« Toute seule » ou « avec aide »** après chaque réussite. Une réussite aidée donne la pièce, mais ne fait pas monter le palier.
- **Montée : deux réussites « toute seule » de suite**, dans tous les défis. Une mission compte trois items par défi : Mila monte donc d'un palier au plus par partie. C'est voulu.
- **Aucun palier n'est ouvert ou sauté grâce aux missions 1 à 8.** En D1, les réussites « toute seule » des colis de M09 comptent : une étiquette de 1 à 3 pour N1, une étiquette 4 sans points pour N3.
- Deux erreurs de suite mènent au repli ; une réussite au repli rouvre le palier ; une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise.
- **Chiffres et points.** « Points » veut dire qu'autant de points que le chiffre sont dessinés dessous. Une réussite avec points n'est jamais une preuve de lecture du chiffre. L'adulte ne lit pas les chiffres à voix haute.
- Première erreur : la réponse de Mila reste visible, l'écart est dit, puis nouvel essai du même item, compté comme guidé. Seconde erreur : « Ta réponse », puis « La bonne réponse », et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. Pas de pause, de bouton répéter ni de chronomètre.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste modifiable jusqu'à la coche ; aucun retour avant elle.
- Réponses à plusieurs parties (D1, D2, D4, D5) : chaque partie est enregistrée séparément. Une partie oubliée n'est pas comptée comme une erreur de la notion.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.

## 4. D1 — Les petites chambres
Chaque chambre de la maison a un chiffre sur sa porte. L'enfant y met autant d'objets. La réserve est entièrement visible et il en reste toujours au moins trois.
Phrase avec une chambre : « Regarde le chiffre. Mets ce qu'il faut dans la chambre. » Avec plusieurs : « Regarde les chiffres. Mets ce qu'il faut dans chaque chambre. »
| ID | Niveau | Étiquettes des pièces | Points sous les chiffres | Réserve | Reste |
|---|---|---|---|---|---|
| D1-01 | N1 | 2 | non | 6 tasses | 4 |
| D1-02 | N1 | 3 | non | 7 livres | 4 |
| D1-03 | N1 | 1 | non | 5 ballons | 4 |
| D1-04 | N1 | 3 | non | 6 assiettes | 3 |
| D1-05 | N1 | 2 | non | 7 oursons | 5 |
| D1-06 | N2 | 4 | oui | 8 livres | 4 |
| D1-07 | N2 | 4 | oui | 7 tasses | 3 |
| D1-08 | N2 | 4 | oui | 9 oursons | 5 |
| D1-09 | N3 | 4 | non | 9 assiettes | 5 |
| D1-10 | N3 | 3 | non | 8 ballons | 5 |
| D1-11 | N3 | 4 | non | 8 tasses | 4 |
| D1-12 | N3 | 2 | non | 7 livres | 5 |
| D1-13 | N3 | 4 | non | 8 oursons | 4 |
| D1-14 | N4 | 1 ; 3 | non | 8 tasses | 4 |
| D1-15 | N4 | 3 ; 2 | non | 9 oursons | 4 |
| D1-16 | N4 | 4 ; 1 | non | 9 ballons | 4 |
| D1-17 | N4 | 2 ; 4 | non | 10 assiettes | 4 |
| D1-18 | N4 | 4 ; 3 | non | 11 livres | 4 |
| D1-19 | N4 | 3 ; 4 | non | 10 tasses | 3 |
| D1-20 | N5 | 2 ; 1 ; 3 | non | 10 livres | 4 |
| D1-21 | N5 | 4 ; 2 ; 1 | non | 11 ballons | 4 |
| D1-22 | N5 | 3 ; 1 ; 4 | non | 12 assiettes | 4 |
| D1-23 | N5 | 2 ; 4 ; 3 | non | 12 oursons | 3 |
| D1-24 | R | 2 | oui | 5 ballons | 3 |
| D1-25 | R | 1 | oui | 4 livres | 3 |
| D1-26 | R | 3 | oui | 6 assiettes | 3 |

N1 : une chambre, de 1 à 3. N2 : le 4, avec points. N3 : une chambre, de 2 à 4, surtout le 4, sans points. N4 : deux chambres. N5 : trois chambres. R : une chambre, avec points.
Prérequis : chaque palier après le précédent. Repli : N5 → N4 ; N4 → N3 ; N3 → N2 ; N2 → N1 ; N1 → R.
Suivi : N1, N3, N4 et N5 en num.digit.quantity, chambre par chambre ; N2 et R en num.make.
Coche active dès qu'un objet est posé. Elle ne signale ni un oubli ni un surplus.
Démonstration : chiffre 2, cinq étoiles dans la réserve : « C'est un 2 : je mets deux étoiles. Il en reste, et c'est normal. »
Correction : des points apparaissent sous le chiffre, à côté du contenu : « C'est un 3. Tu as mis deux livres, il en manque un. »

## 5. D2 — Les poupées
Deux maisons identiques : le modèle et la maison vide. L'enfant met les mêmes poupées **aux mêmes places, à l'identique, sans inverser gauche et droite**. Colonnes A à C de gauche à droite, lignes de haut en bas, jamais affichées.
**Le modèle est toujours à gauche et la maison à remplir à droite** (demande du créateur, 1er janvier 2027) : l'un au-dessus de l'autre, il suffisait de copier tout droit. Le palier P1, qui ne servait qu'à cela, est supprimé ; ses cinq modèles passent en P2 sous de nouveaux numéros (D2-34 à D2-38), et D2-01 à D2-05 ne sont pas réutilisés.
Phrase : « Regarde la première maison. Mets chaque poupée à la même place dans l'autre maison. » En R : « Mets la poupée… »
**Repère visible :** une grande plante en pot est dessinée contre le mur de gauche des deux maisons, à tous les paliers. Mila peut s'en servir seule : « le pirate est à côté de la plante ».
| ID | Niveau | Pièces | Place du modèle | Modèle | En trop |
|---|---|---|---|---|---|
| D2-06 | P2 | 3 × 1 | à gauche | danseuse A1, jardinier B1 | — |
| D2-07 | P2 | 3 × 1 | à gauche | jardinier A1, princesse C1 | — |
| D2-08 | P2 | 3 × 1 | à gauche | pirate B1, princesse C1 | — |
| D2-09 | P2 | 3 × 1 | à gauche | jardinier A1, astronaute C1 | — |
| D2-10 | P2 | 3 × 1 | à gauche | princesse B1, pirate C1 | — |
| D2-11 | P3 | 3 × 1 | à gauche | pirate A1, princesse B1, danseuse C1 | — |
| D2-12 | P3 | 3 × 1 | à gauche | danseuse A1, jardinier B1, astronaute C1 | — |
| D2-13 | P3 | 3 × 1 | à gauche | pirate A1, jardinier B1, princesse C1 | — |
| D2-14 | P3 | 3 × 1 | à gauche | astronaute A1, pirate B1, princesse C1 | — |
| D2-15 | P3 | 3 × 1 | à gauche | astronaute A1, jardinier B1, danseuse C1 | — |
| D2-16 | P4 | 2 × 2 | à gauche | danseuse A1, pirate B2 | — |
| D2-17 | P4 | 2 × 2 | à gauche | astronaute A2, pirate B2 | — |
| D2-18 | P4 | 2 × 2 | à gauche | jardinier A1, princesse B1 | — |
| D2-19 | P4 | 2 × 2 | à gauche | danseuse B1, princesse A2 | — |
| D2-20 | P4 | 2 × 2 | à gauche | danseuse A1, astronaute B2 | — |
| D2-21 | P5 | 2 × 2 | à gauche | jardinier A1, astronaute B1, pirate A2 | — |
| D2-22 | P5 | 2 × 2 | à gauche | pirate A1, jardinier A2, astronaute B2 | — |
| D2-23 | P5 | 2 × 2 | à gauche | princesse B1, jardinier A2, danseuse B2 | — |
| D2-24 | P5 | 2 × 2 | à gauche | astronaute A1, jardinier B1, pirate B2 | — |
| D2-25 | P6 | 3 × 2 | à gauche | astronaute B1, princesse C1, danseuse B2 | — |
| D2-26 | P6 | 3 × 2 | à gauche | princesse A2, danseuse B2, jardinier C2 | — |
| D2-27 | P6 | 3 × 2 | à gauche | pirate B1, danseuse B2, jardinier C2 | — |
| D2-28 | P6 | 3 × 2 | à gauche | astronaute B1, princesse C1, jardinier C2 | — |
| D2-29 | P6 | 3 × 2 | à gauche | danseuse A1, princesse B1, jardinier B2 | — |
| D2-30 | P6 | 3 × 2 | à gauche | danseuse B1, princesse A2, pirate B2 | — |
| D2-31 | R | 3 × 1 | à gauche | pirate C1 | — |
| D2-32 | R | 3 × 1 | à gauche | astronaute B1 | — |
| D2-33 | R | 3 × 1 | à gauche | princesse A1 | — |
| D2-34 | P2 | 3 × 1 | à gauche | danseuse A1, pirate C1 | — |
| D2-35 | P2 | 3 × 1 | à gauche | astronaute A1, princesse B1 | — |
| D2-36 | P2 | 3 × 1 | à gauche | danseuse B1, astronaute C1 | — |
| D2-37 | P2 | 3 × 1 | à gauche | astronaute B1, princesse C1 | — |
| D2-38 | P2 | 3 × 1 | à gauche | princesse A1, danseuse B1 | — |

P2, premier palier : une rangée de trois, deux poupées. P3 : trois poupées en rangée. P4 : deux étages de deux, deux poupées. P5 : deux étages de deux, trois poupées. P6 : deux étages de trois, trois poupées. R : une rangée, une poupée.
Dès le départ, il faut vraiment repérer gauche et droite. Haut et bas n'arrivent qu'en P4.
Prérequis : chaque palier après le précédent. Repli : P6 → P5 ; P5 → P4 ; P4 → P3 ; P3 → P2 ; P2 → R. Les réussites obtenues avec l'ancien P1 ne comptent pour aucun palier. Les façades de M07 ne dispensent d'aucun palier.
Coche active quand toutes les poupées sont placées.
Une inversion de gauche et droite est enregistrée à part, distincte d'une erreur de haut et bas.
Démonstration P2 : « La danseuse est à côté de la plante. Je la mets à côté de la plante. »
Correction : les deux plantes s'éclairent, puis la place juste dans les deux maisons : « Il est à côté de la plante. Ici aussi. » ou « Il est au milieu. Ici aussi. »
Au nouvel essai, toucher une poupée éclaire sa place dans le modèle. Cette aide n'existe pas au premier essai.

## 6. D3 — Les étagères
Trois étagères portent chacune un groupe d'objets identiques. L'enfant touche celle où il y a le plus, le moins, ou autant que sur le modèle.
| ID | Niveau | Phrase pour l'adulte | Modèle | Étagères | Espacement trompeur | Bonne étagère |
|---|---|---|---|---|---|---|
| D3-01 | C1 | Montre-moi l'étagère où il y a le plus de tasses. | — | 1, 2, 4 | non | 4 |
| D3-02 | C1 | Montre-moi l'étagère où il y a le plus de livres. | — | 3, 1, 2 | non | 3 |
| D3-03 | C1 | Montre-moi l'étagère où il y a le plus d'oursons. | — | 1, 4, 3 | non | 4 |
| D3-04 | C1 | Montre-moi l'étagère où il y a le plus d'assiettes. | — | 2, 4, 1 | non | 4 |
| D3-05 | C2 | Montre-moi l'étagère où il y a le moins de livres. | — | 4, 1, 2 | non | 1 |
| D3-06 | C2 | Montre-moi l'étagère où il y a le moins de tasses. | — | 3, 1, 4 | non | 1 |
| D3-07 | C2 | Montre-moi l'étagère où il y a le moins d'assiettes. | — | 2, 4, 1 | non | 1 |
| D3-08 | C2 | Montre-moi l'étagère où il y a le moins de ballons. | — | 1, 3, 2 | non | 1 |
| D3-09 | C2 | Montre-moi l'étagère où il y a le moins d'oursons. | — | 4, 1, 3 | non | 1 |
| D3-10 | C3 | Montre-moi l'étagère où il y a le moins de tasses. | — | 2, 3, 4 | oui | 2 |
| D3-11 | C3 | Montre-moi l'étagère où il y a le plus de ballons. | — | 3, 4, 2 | oui | 4 |
| D3-12 | C3 | Montre-moi l'étagère où il y a le moins de livres. | — | 4, 2, 3 | oui | 2 |
| D3-13 | C3 | Montre-moi l'étagère où il y a le plus d'assiettes. | — | 4, 2, 3 | oui | 4 |
| D3-14 | C3 | Montre-moi l'étagère où il y a le moins d'oursons. | — | 3, 4, 2 | oui | 2 |
| D3-15 | C3 | Montre-moi l'étagère où il y a le moins de ballons. | — | 4, 3, 2 | oui | 2 |
| D3-16 | C4 | Regarde l'étagère du haut. Montre-moi l'étagère où il y a autant de tasses. | 2 | 1, 2, 3 | non | 2 |
| D3-17 | C4 | Regarde l'étagère du haut. Montre-moi l'étagère où il y a autant de livres. | 3 | 2, 3, 4 | non | 3 |
| D3-18 | C4 | Regarde l'étagère du haut. Montre-moi l'étagère où il y a autant de ballons. | 1 | 1, 3, 2 | non | 1 |
| D3-19 | C4 | Regarde l'étagère du haut. Montre-moi l'étagère où il y a autant d'oursons. | 4 | 4, 2, 3 | non | 4 |
| D3-20 | C4 | Regarde l'étagère du haut. Montre-moi l'étagère où il y a autant d'assiettes. | 3 | 2, 4, 3 | non | 3 |
| D3-21 | R | Montre-moi l'étagère où il y a le moins de ballons. | — | 1, 3 | non | 1 |
| D3-22 | R | Montre-moi l'étagère où il y a le moins de tasses. | — | 1, 4 | non | 1 |
| D3-23 | R | Montre-moi l'étagère où il y a le plus de livres. | — | 1, 3 | non | 3 |

C1 : le plus. C2 : le moins. C3 : quantités proches, de 2 à 4 ; le petit groupe est plus étalé que le grand. C4 : autant que sur l'étagère du haut. R : deux étagères très différentes.
Prérequis : C2 après C1 ; C3 après C2 ; C4 après C2. Repli : C4 → C2 ; C3 → C2 ; C2 → R ; C1 → R.
« Le moins » est le mot le plus difficile : il est proposé plus souvent que « le plus ».
Suivi séparé : num.compare.more, num.compare.less, num.compare.equal. Validation au toucher.
R garde deux étagères : c'est un repli (exception prévue en règles §7.1). Une réussite en R n'est pas une preuve.
Démonstration C2 : 1, 3 et 4 étoiles : « Ici, il y en a beaucoup. Là aussi. Ici, il n'y en a qu'une : c'est là qu'il y en a le moins. » Démonstration C4 : modèle de 2 : « Une ici, une là. Deux et deux, il y en a autant. »
Correction : les groupes sont rangés face à face, un objet sous l'autre ; ce qui dépasse s'éclaire.

## 7. D4 — Le grand rangement
Une grande armoire à cases. Une tache de couleur au début de chaque ligne, le contour gris d'un meuble en haut de chaque colonne.
Phrase de A1 : « Regarde la couleur, puis le meuble. Où le ranges-tu ? » Phrase de A2 à A5 : « Regarde la couleur, puis le meuble. Où ranges-tu ces meubles ? » Phrase de R : « Range ce meuble sur la ligne de sa couleur. »
| ID | Niveau | Lignes | Colonnes | Meubles à ranger | Attendu |
|---|---|---|---|---|---|
| D4-01 | A1 | jaune, bleu | coussin, lampe | lampe jaune | lampe jaune : ligne 1, colonne 2 |
| D4-02 | A1 | jaune, rouge | lampe, coussin | coussin rouge | coussin rouge : ligne 2, colonne 2 |
| D4-03 | A1 | jaune, bleu | chaise, lampe | chaise bleue | chaise bleue : ligne 2, colonne 1 |
| D4-04 | A1 | jaune, bleu | coussin, chaise | coussin jaune | coussin jaune : ligne 1, colonne 1 |
| D4-05 | A1 | bleu, rouge | lampe, coussin | lampe rouge | lampe rouge : ligne 2, colonne 1 |
| D4-06 | A2 | jaune, bleu | lampe, chaise | lampe jaune, chaise jaune | lampe jaune : ligne 1, colonne 1 ; chaise jaune : ligne 1, colonne 2 |
| D4-07 | A2 | rouge, bleu | coussin, lampe | coussin rouge, coussin bleu | coussin rouge : ligne 1, colonne 1 ; coussin bleu : ligne 2, colonne 1 |
| D4-08 | A2 | jaune, rouge | coussin, chaise | chaise rouge, coussin rouge | chaise rouge : ligne 2, colonne 2 ; coussin rouge : ligne 2, colonne 1 |
| D4-09 | A2 | bleu, rouge | chaise, lampe | lampe bleue, lampe rouge | lampe bleue : ligne 1, colonne 2 ; lampe rouge : ligne 2, colonne 2 |
| D4-10 | A2 | rouge, jaune | coussin, lampe | coussin jaune, lampe jaune | coussin jaune : ligne 2, colonne 1 ; lampe jaune : ligne 2, colonne 2 |
| D4-11 | A2 | rouge, bleu | lampe, chaise | chaise rouge, chaise bleue | chaise rouge : ligne 1, colonne 2 ; chaise bleue : ligne 2, colonne 2 |
| D4-12 | A3 | bleu, jaune | chaise, lampe, coussin | chaise bleue, lampe bleue | chaise bleue : ligne 1, colonne 1 ; lampe bleue : ligne 1, colonne 2 |
| D4-13 | A3 | bleu, rouge | coussin, lampe, chaise | coussin rouge, chaise rouge | coussin rouge : ligne 2, colonne 1 ; chaise rouge : ligne 2, colonne 3 |
| D4-14 | A3 | bleu, jaune | chaise, coussin, lampe | lampe bleue, coussin bleu | lampe bleue : ligne 1, colonne 3 ; coussin bleu : ligne 1, colonne 2 |
| D4-15 | A3 | rouge, jaune | lampe, coussin, chaise | coussin jaune, chaise jaune | coussin jaune : ligne 2, colonne 2 ; chaise jaune : ligne 2, colonne 3 |
| D4-16 | A3 | rouge, bleu | chaise, coussin, lampe | coussin bleu, chaise bleue | coussin bleu : ligne 2, colonne 2 ; chaise bleue : ligne 2, colonne 1 |
| D4-17 | A4 | rouge, bleu, jaune | chaise, lampe, coussin | chaise jaune, lampe jaune | chaise jaune : ligne 3, colonne 1 ; lampe jaune : ligne 3, colonne 2 |
| D4-18 | A4 | bleu, rouge, jaune | coussin, chaise, lampe | chaise jaune, chaise bleue | chaise jaune : ligne 3, colonne 2 ; chaise bleue : ligne 1, colonne 2 |
| D4-19 | A4 | jaune, rouge, bleu | lampe, coussin, chaise | coussin jaune, lampe jaune | coussin jaune : ligne 1, colonne 2 ; lampe jaune : ligne 1, colonne 1 |
| D4-20 | A4 | jaune, bleu, rouge | coussin, chaise, lampe | coussin jaune, coussin rouge | coussin jaune : ligne 1, colonne 1 ; coussin rouge : ligne 3, colonne 1 |
| D4-21 | A4 | rouge, bleu, jaune | chaise, lampe, coussin | lampe bleue, chaise bleue | lampe bleue : ligne 2, colonne 2 ; chaise bleue : ligne 2, colonne 1 |
| D4-22 | A4 | bleu, jaune, rouge | coussin, lampe, chaise | lampe jaune, lampe rouge | lampe jaune : ligne 2, colonne 2 ; lampe rouge : ligne 3, colonne 2 |
| D4-23 | A5 | rouge, bleu, jaune | lampe, coussin, chaise | chaise jaune, lampe jaune, chaise bleue | chaise jaune : ligne 3, colonne 3 ; lampe jaune : ligne 3, colonne 1 ; chaise bleue : ligne 2, colonne 3 |
| D4-24 | A5 | jaune, rouge, bleu | chaise, coussin, lampe | lampe bleue, lampe jaune, chaise bleue | lampe bleue : ligne 3, colonne 3 ; lampe jaune : ligne 1, colonne 3 ; chaise bleue : ligne 3, colonne 1 |
| D4-25 | A5 | rouge, jaune, bleu | coussin, chaise, lampe | chaise jaune, lampe jaune, lampe bleue | chaise jaune : ligne 2, colonne 2 ; lampe jaune : ligne 2, colonne 3 ; lampe bleue : ligne 3, colonne 3 |
| D4-26 | A5 | jaune, rouge, bleu | chaise, lampe, coussin | chaise jaune, chaise bleue, coussin jaune | chaise jaune : ligne 1, colonne 1 ; chaise bleue : ligne 3, colonne 1 ; coussin jaune : ligne 1, colonne 3 |
| D4-27 | A5 | rouge, bleu, jaune | chaise, coussin, lampe | lampe bleue, lampe rouge, chaise rouge | lampe bleue : ligne 2, colonne 3 ; lampe rouge : ligne 1, colonne 3 ; chaise rouge : ligne 1, colonne 1 |
| D4-28 | A5 | jaune, bleu, rouge | coussin, chaise, lampe | lampe jaune, lampe rouge, chaise rouge | lampe jaune : ligne 1, colonne 3 ; lampe rouge : ligne 3, colonne 3 ; chaise rouge : ligne 3, colonne 2 |
| D4-29 | R | jaune, bleu, rouge | — | lampe jaune | lampe jaune : ligne 1 |
| D4-30 | R | bleu, rouge, jaune | — | coussin rouge | coussin rouge : ligne 2 |
| D4-31 | R | rouge, jaune, bleu | — | chaise bleue | chaise bleue : ligne 3 |

A1 : quatre cases, un meuble. A2 : quatre cases, deux meubles de même couleur ou de même sorte. A3 : deux lignes et trois colonnes, deux meubles de même couleur. A4 : neuf cases, deux meubles. A5 : neuf cases, trois meubles ; une couleur et une sorte reviennent. R : trois lignes de couleur, sans colonnes.
Avec un seul meuble, Mila cherche une seule case : elle peut apprendre à croiser la ligne et la colonne avant d'avoir plusieurs choses à retenir.
Prérequis : chaque palier après le précédent. Repli : A5 → A4 ; A4 → A3 ; A3 → A2 ; A2 → A1 ; A1 → R. Les tableaux de M06 et M08 ne dispensent d'aucun palier.
A1 et R valident dès que le meuble est posé. A2 à A5 : coche active quand tous les meubles sont rangés.
Suivi : A1 à A5 en tri.two_criteria ; R en tri.color. Une erreur de ligne (couleur) est distinguée d'une erreur de colonne (sorte).
Démonstration A1, avec des étoiles et des cœurs verts et violets : « Il est vert : je pose un doigt sur la ligne verte. C'est un cœur : un doigt sur la colonne des cœurs. Mes doigts se rejoignent ici. »
Correction : la ligne s'éclaire, puis la colonne, puis la case où elles se croisent.
Au nouvel essai, toucher un meuble éclaire sa ligne, puis sa colonne. Cette aide n'existe pas au premier essai.

## 8. D5 — L'album photo
Les photos des poupées se sont décollées. L'enfant remet l'histoire dans l'ordre, de gauche à droite. 1 à 4 désignent l'ordre des images dans la fiche, jamais affiché.
| Histoire | Image 1 | Image 2 | Image 3 | Image 4 |
|---|---|---|---|---|
| gâteau | un saladier de pâte | la pâte dans un moule | le gâteau cuit, sans décor | le gâteau décoré de crème et de fraises |
| papillon | un œuf sur une feuille | une chenille | un cocon | un papillon |
| bonhomme de neige | une boule de neige | deux boules | trois boules, sans visage | le bonhomme avec visage, écharpe et chapeau |
| ID | Niveau | Histoire | Phrase pour l'adulte | Images | Première déjà posée | Image en trop | Ordre juste |
|---|---|---|---|---|---|---|---|
| D5-01 | S1 | gâteau | On fait un gâteau. Mets les images dans l'ordre. | 1, 2, 4 | non | — | 1-2-4 |
| D5-02 | S1 | papillon | La petite chenille grandit. Mets les images dans l'ordre. | 1, 2, 4 | non | — | 1-2-4 |
| D5-03 | S1 | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. | 1, 3, 4 | non | — | 1-3-4 |
| D5-04 | S1 | gâteau | On fait un gâteau. Mets les images dans l'ordre. | 1, 3, 4 | non | — | 1-3-4 |
| D5-05 | S1 | papillon | La petite chenille grandit. Mets les images dans l'ordre. | 1, 3, 4 | non | — | 1-3-4 |
| D5-06 | S1 | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. | 1, 2, 4 | non | — | 1-2-4 |
| D5-07 | S2 | gâteau | On fait un gâteau. Mets les images dans l'ordre. La première est déjà là. | 1, 2, 3, 4 | oui | — | 1-2-3-4 |
| D5-08 | S2 | papillon | La petite chenille grandit. Mets les images dans l'ordre. La première est déjà là. | 1, 2, 3, 4 | oui | — | 1-2-3-4 |
| D5-09 | S2 | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. La première est déjà là. | 1, 2, 3, 4 | oui | — | 1-2-3-4 |
| D5-10 | S3 | gâteau | On fait un gâteau. Mets les images dans l'ordre. | 1, 2, 3, 4 | non | — | 1-2-3-4 |
| D5-11 | S3 | papillon | La petite chenille grandit. Mets les images dans l'ordre. | 1, 2, 3, 4 | non | — | 1-2-3-4 |
| D5-12 | S3 | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. | 1, 2, 3, 4 | non | — | 1-2-3-4 |
| D5-13 | S4 | gâteau | On fait un gâteau. Mets les images dans l'ordre. Attention, il y a une image en trop. | 1, 2, 3, 4 | non | papillon 2 | 1-2-3-4 |
| D5-14 | S4 | papillon | La petite chenille grandit. Mets les images dans l'ordre. Attention, il y a une image en trop. | 1, 2, 3, 4 | non | bonhomme de neige 1 | 1-2-3-4 |
| D5-15 | S4 | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. Attention, il y a une image en trop. | 1, 2, 3, 4 | non | gâteau 4 | 1-2-3-4 |
| D5-16 | R | gâteau | On fait un gâteau. Mets les images dans l'ordre. La première est déjà là. | 1, 2, 4 | oui | — | 1-2-4 |
| D5-17 | R | papillon | La petite chenille grandit. Mets les images dans l'ordre. La première est déjà là. | 1, 3, 4 | oui | — | 1-3-4 |
| D5-18 | R | bonhomme de neige | On fait un bonhomme de neige. Mets les images dans l'ordre. La première est déjà là. | 1, 2, 4 | oui | — | 1-2-4 |

S1 : trois images, toutes à placer. S2 : quatre images, la première est posée. S3 : quatre images à placer. S4 : quatre images et une image d'une autre histoire, qui ne sert pas. R : trois images, la première est posée.
Prérequis : chaque palier après le précédent. Repli : S4 → S3 ; S3 → S2 ; S2 → S1 ; S1 → R.
Coche active quand toutes les places sont remplies.
Démonstration : un ballon plat, à moitié gonflé, gonflé, avec une ficelle : « D'abord il est tout plat, puis il grossit… »
Correction : l'histoire est racontée dans l'ordre, images remises en place.

## 9. D6 — Un de plus, un de moins
Des objets sont posés sur la table des poupées. L'enfant touche la main de la poupée : un objet arrive, ou s'en va. Puis elle touche le chiffre qui dit combien il y en a maintenant. Les objets restent visibles : elle peut les compter.
| ID | Niveau | Au départ | Changement | Phrase pour l'adulte | Chiffres proposés | Points sous les chiffres | Bon chiffre |
|---|---|---|---|---|---|---|---|
| D6-01 | U1 | 1 tasse | un de plus | On ajoute une tasse. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 2 |
| D6-02 | U1 | 2 livres | un de plus | On ajoute un livre. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 3 |
| D6-03 | U1 | 1 ballon | un de plus | On ajoute un ballon. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 2 |
| D6-04 | U1 | 2 assiettes | un de plus | On ajoute une assiette. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 3 |
| D6-05 | U2 | 3 oursons | un de moins | On enlève un ourson. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 2 |
| D6-06 | U2 | 2 tasses | un de moins | On enlève une tasse. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 1 |
| D6-07 | U2 | 3 livres | un de moins | On enlève un livre. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 2 |
| D6-08 | U2 | 2 ballons | un de moins | On enlève un ballon. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | non | 1 |
| D6-09 | U3 | 3 assiettes | un de plus | On ajoute une assiette. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 4 |
| D6-10 | U3 | 2 oursons | un de plus | On ajoute un ourson. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 3 |
| D6-11 | U3 | 3 tasses | un de plus | On ajoute une tasse. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 4 |
| D6-12 | U3 | 1 livre | un de plus | On ajoute un livre. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 2 |
| D6-13 | U3 | 3 ballons | un de plus | On ajoute un ballon. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 4 |
| D6-14 | U4 | 4 livres | un de moins | On enlève un livre. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 3 |
| D6-15 | U4 | 3 oursons | un de plus | On ajoute un ourson. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 4 |
| D6-16 | U4 | 3 assiettes | un de moins | On enlève une assiette. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 2 |
| D6-17 | U4 | 4 ballons | un de moins | On enlève un ballon. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 3 |
| D6-18 | U4 | 2 tasses | un de plus | On ajoute une tasse. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 3 |
| D6-19 | U4 | 2 oursons | un de moins | On enlève un ourson. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3, 4 | non | 1 |
| D6-20 | R | 1 ballon | un de plus | On ajoute un ballon. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | oui | 2 |
| D6-21 | R | 2 assiettes | un de plus | On ajoute une assiette. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | oui | 3 |
| D6-22 | R | 3 tasses | un de moins | On enlève une tasse. Combien y en a-t-il maintenant ? Touche le bon chiffre. | 1, 2, 3 | oui | 2 |

U1 : un de plus, jusqu'à 3. U2 : un de moins, à partir de 3. U3 : un de plus, jusqu'à 4. U4 : plus et moins mélangés, à partir de 4. R : avec des points sous les chiffres.
Prérequis : chaque palier après le précédent. Repli : U4 → U3 ; U3 → U1 ; U2 → U1 ; U1 → R.
Suivi : num.add ou num.remove, avec le nombre de départ. R en num.count. Choisir le nombre de départ est noté « n'a pas tenu compte du changement ».
Un échec peut venir du chiffre et non du calcul : comparer avec D1 et avec R avant de conclure.
Validation au toucher. Les chiffres proposés ne sont jamais rangés dans l'ordre.
Démonstrations : « Il y a une étoile. J'en ajoute une. Une, deux : je touche le 2. » et « Il y a deux étoiles. J'en enlève une. Il en reste une : je touche le 1. »
Correction : les objets sont comptés un par un, puis le chiffre s'éclaire.

## 10. Images
Cinq images à fournir (prompt séparé) : introduction, puzzle, planche des poupées et de la plante, planche des meubles, planche des histoires. Réutilisés : assiette (M03), ballon (M03), tasse (M04), livre et ourson (M09), licorne compagnon. Dessinés par le jeu : maisons, chambres, chiffres, points, armoire, étagères, main de la poupée, selle.

## 11. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, selle gagnée une fois ; données de Milo et de M01 à M09 inchangées ; anciennes sauvegardes toujours valables.
- Banques identiques aux tableaux (153 items, vérifié par test).
- Tests : aucun chiffre ni collection au-delà de 4, sauf les réserves de D1 ; reste de trois au moins en D1 ; aucun modèle en double en D2 ; une seule case juste par meuble en D4 ; une réussite « avec aide » ne fait monter aucun palier ; aucune réussite de M01 à M08 n'ouvre un palier.
- Inversion gauche-droite enregistrée à part en D2, erreur de couleur et erreur de sorte distinguées en D4.
- Selle visible sur la licorne dans ses six poses, avec le collier à grelot ; armoire de la licorne à jour.
- La mission de révision reprend les items de M10. Mission fermée tant que la mission 9 n'est pas terminée.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier N5, P2, P6, A5, S4 ; captures pendant le glissé.
- À observer : part de « toute seule » en D2 et D4, usage spontané de la plante, « le moins » compris ou non.
