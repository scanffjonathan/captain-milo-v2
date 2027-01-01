# Wonder Mila — Mission 08 : Le spectacle des étoiles
Version 1.0 — 25 décembre 2026 — conçue par Claude avec le créateur, programmée et publiée le même jour. Niveaux de départ à régler après la mission 7 (section 10).

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.9, référentiel v1.3, cahier des charges v1.1, fiches M01 à M07. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Demandes du créateur (25 décembre 2026) :
- consolider les suites de couleurs et le tableau à deux entrées ;
- sortir des choix à deux propositions ; donner nettement plus d'objets à distribuer, avec un vrai reste ;
- une histoire différente de celle de Milo, qui garde le train ;
- récompense : un sifflet magique à porter autour du cou.

Les niveaux de départ restent à régler après la mission 7 (section 10).

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Ce soir, les licornes donnent un grand spectacle sous les étoiles. Mais hop ! Un coup de vent a tout mélangé dans les coulisses. Wonder Mila arrive : elle va tout remettre en place avant le lever du rideau. Tu viens l'aider ? »
Fin : « Bravo ! Le rideau se lève, les licornes dansent et tout le monde applaudit. Pour remercier Wonder Mila, elles lui offrent un sifflet magique, à porter autour du cou. »
Personne n'est en danger ; le vent est une petite bêtise, pas une menace.
Six défis × 3 items = 18 items évalués, démonstrations hors score, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon.
Récompense : le **sifflet magique**, doré avec une étoile, au bout d'un long cordon violet. Étagère « cou et corps ». Une seule récompense se porte par endroit du corps (règle du créateur, 25 décembre 2026) : au cou, le sifflet et le collier de perles se remplacent l'un l'autre ; les deux restent dans l'armoire. Il n'est pas porté automatiquement et ne fait aucun son (sons écartés par le créateur) : il brille.

## 2. Objectifs
| Défi | Déjà rencontré | Nouveauté de M08 | Mécanique | Notions |
|---|---|---|---|---|
| D1 Le tapis | continuer une suite, un seul élément (M02, M04, M05) | construire la suite, puis poser plusieurs éléments | `fill_row` (nouvelle) | mot.copy, mot.continue |
| D2 Le goûter des artistes | un objet chacun (M03), constituer (M03 à M07) | plusieurs objets chacun, avec un vrai reste | `distribute` (chaque assiette jugée à part) | num.make, num.one_to_one, lan.instruction.two |
| D3 Les costumes | tableau 2 × 2 et 3 × 3 (M06) | plusieurs costumes de même couleur ou de même sorte | `place_many`, select_one, `place` (R) | tri.two_criteria, tri.category (R) |
| D4 Le défilé | ranger trois tailles (M05) | trouver une place dans un rang déjà formé, 4 ou 5 tailles | `insert` (nouvelle) | gra.size.order |
| D5 Le rideau magique | refaire de mémoire (M06, M07) | se rappeler qui était là | `vanish` (nouvelle) | log.recall (nouvelle) |
| D6 Les lampions | compléter un trou (M05) | deux trous, avec des objets | `fill_row` | mot.complete_gap |

Une seule notion primaire par item. `log.recall` (se rappeler un élément qui a disparu) est ajoutée au référentiel (v1.3). Aucune lecture nécessaire.
D1, D3 et D6 consolident ; D2, D4 et D5 alternent avec eux pour varier l'effort.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M08-`. Aucun item évalué n'est généré pendant le jeu. Réserves et choix sont mélangés à chaque présentation.
- **Montée.** D1, D3, D6 : deux premiers essais autonomes réussis de suite. D2, D4, D5 : une seule réussite suffit (nouveau). Dans tous les défis, deux erreurs de suite mènent au repli, une réussite au repli rouvre le palier et une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise.
- Première erreur : la réponse de l'enfant reste visible, l'écart est dit, puis nouvel essai du même item, compté comme guidé. Seconde erreur : « Ta réponse », puis « La bonne réponse », et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. Pas de pause, de bouton répéter ni de chronomètre.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste modifiable jusqu'à la coche ; aucun retour avant elle.
- Réponses à plusieurs parties (D1, D2, D3, D4 en I3, D5 en V4, D6) : chaque partie est enregistrée séparément. Une partie oubliée n'est pas comptée comme une erreur de la notion.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.

## 4. D1 — Le tapis
Des dalles de couleur mènent à la scène. r rouge, b bleu, j jaune, v vert. La réserve est inépuisable : une couleur peut servir autant de fois qu'on veut.
Phrase de S1 et R : « Regarde le tapis du haut. Fais le même en dessous. » Phrase de S2 à S5 : « Regarde les couleurs du tapis. Continue-le jusqu'à la scène. »
| ID | Niveau | Tapis montré | Dalles proposées | À poser |
|---|---|---|---|---|
| D1-01 | S1 | r b r b r b | j,b,r | r b r b r b |
| D1-02 | S1 | j v j v j v | r,v,j | j v j v j v |
| D1-03 | S1 | b j b j b j | v,b,j | b j b j b j |
| D1-04 | S1 | v r v r v r | r,v,b | v r v r v r |
| D1-05 | S1 | b r b r b r | v,b,r | b r b r b r |
| D1-06 | S1 | r j r j r j | b,r,j | r j r j r j |
| D1-07 | S2 | j b j b | r,j,b | j b |
| D1-08 | S2 | r v r v | j,v,r | r v |
| D1-09 | S2 | v b v b v | b,v,j | b v |
| D1-10 | S2 | j r j r j | r,v,j | r j |
| D1-11 | S2 | b v b v | r,b,v | b v |
| D1-12 | S2 | r b r b r | r,b,j | b r |
| D1-13 | S3 | j v j v | r,b,v,j | j v j v |
| D1-14 | S3 | b r b r b | v,r,b,j | r b r |
| D1-15 | S3 | v j v j | j,r,b,v | v j v j |
| D1-16 | S3 | r j r j r | r,j,b,v | j r j |
| D1-17 | S3 | b j b j | b,j,v,r | b j b j |
| D1-18 | S3 | v r v r v | b,j,v,r | r v r |
| D1-19 | S4 | r r b r r b | j,b,r | r r b |
| D1-20 | S4 | j j v j j v | b,j,v | j j v |
| D1-21 | S4 | b b j b b j | j,r,b | b b j |
| D1-22 | S4 | v r r v r r | v,r,j | v r r |
| D1-23 | S4 | b j j b j j | v,j,b | b j j |
| D1-24 | S4 | r v v r v v | b,v,r | r v v |
| D1-25 | S5 | r b j r b j | b,v,r,j | r b j |
| D1-26 | S5 | v j r v j r | r,j,b,v | v j r |
| D1-27 | S5 | b v r b v r | v,r,b,j | b v r |
| D1-28 | S5 | j b v j b v | j,v,b,r | j b v |
| D1-29 | R | r j r j | j,r | r j r j |
| D1-30 | R | v b v b | b,v | v b v b |
| D1-31 | R | j b j b | b,j | j b j b |
| D1-32 | R | r v r v | v,r | r v r v |

S1 : copier une suite AB de six dalles, modèle visible. S2 : continuer une suite AB, deux dalles à poser. S3 : trois ou quatre dalles, quatre couleurs proposées. S4 : suites AAB et ABB. S5 : suite de trois couleurs. R : copier quatre dalles, seulement les deux couleurs utiles.
Hors R, une couleur proposée au moins n'est pas dans la suite. L'enfant doit donc remarquer que la suite reprend toujours les mêmes couleurs.
Prérequis : S2 après S1 ; S3 après S2 ; S4 et S5 après S3. Repli : S5 → S3 ; S4 → S3 ; S3 → S2 ; S2 → S1 ; S1 → R.
Suivi : S1 et R en mot.copy (copier ne prouve pas que la règle est comprise) ; S2 à S5 en mot.continue, par motif.
Coche active quand toutes les places sont remplies.
Démonstrations : S1, « violet, orange, violet, orange » copié dalle par dalle ; S2, « orange, violet, orange, violet… et après ? orange, violet ».
Correction : l'adulte dit la suite en montrant chaque dalle, « Rouge, bleu. Rouge, bleu. Rouge, bleu. », et chaque groupe s'éclaire à son tour. Une couleur étrangère est nommée : « Il n'y a pas de jaune dans ce tapis. »

## 5. D2 — Le goûter des artistes
Une grande assiette par licorne et un plateau d'aliments, tous visibles. Un aliment se reprend en le ressortant de l'assiette. Le plateau n'est jamais vide à la fin : il reste au moins trois aliments, deux en R.
| ID | Niveau | Phrase pour l'adulte | Licornes | Plateau | À donner | Reste |
|---|---|---|---|---|---|---|
| D2-01 | G1 | Donne deux petits gâteaux à chaque licorne. | rose, bleue | 8 petits gâteaux | 2 ; 2 | 4 |
| D2-02 | G1 | Donne deux fraises à chaque licorne. | rose, bleue | 7 fraises | 2 ; 2 | 3 |
| D2-03 | G1 | Donne deux biscuits à chaque licorne. | rose, bleue | 9 biscuits | 2 ; 2 | 5 |
| D2-04 | G1 | Donne deux pommes à chaque licorne. | rose, bleue | 8 pommes | 2 ; 2 | 4 |
| D2-05 | G2 | Donne deux petits gâteaux à chaque licorne. | rose, bleue, jaune | 10 petits gâteaux | 2 ; 2 ; 2 | 4 |
| D2-06 | G2 | Donne deux fraises à chaque licorne. | rose, bleue, jaune | 11 fraises | 2 ; 2 ; 2 | 5 |
| D2-07 | G2 | Donne deux biscuits à chaque licorne. | rose, bleue, jaune | 9 biscuits | 2 ; 2 ; 2 | 3 |
| D2-08 | G2 | Donne deux pommes à chaque licorne. | rose, bleue, jaune | 10 pommes | 2 ; 2 ; 2 | 4 |
| D2-09 | G3 | Donne deux fraises à la licorne rose et trois fraises à la licorne bleue. | rose, bleue | 9 fraises | 2 ; 3 | 4 |
| D2-10 | G3 | Donne trois petits gâteaux à la licorne rose et un petit gâteau à la licorne bleue. | rose, bleue | 8 petits gâteaux | 3 ; 1 | 4 |
| D2-11 | G3 | Donne un biscuit à la licorne rose et deux biscuits à la licorne bleue. | rose, bleue | 7 biscuits | 1 ; 2 | 4 |
| D2-12 | G3 | Donne trois pommes à la licorne rose et deux pommes à la licorne bleue. | rose, bleue | 10 pommes | 3 ; 2 | 5 |
| D2-13 | G3 | Donne une fraise à la licorne rose et trois fraises à la licorne bleue. | rose, bleue | 9 fraises | 1 ; 3 | 5 |
| D2-14 | G3 | Donne deux biscuits à la licorne rose et un biscuit à la licorne bleue. | rose, bleue | 8 biscuits | 2 ; 1 | 5 |
| D2-15 | G4 | Donne trois petits gâteaux à chaque licorne. | rose, bleue, jaune | 13 petits gâteaux | 3 ; 3 ; 3 | 4 |
| D2-16 | G4 | Donne trois fraises à chaque licorne. | rose, bleue, jaune | 12 fraises | 3 ; 3 ; 3 | 3 |
| D2-17 | G4 | Donne trois biscuits à chaque licorne. | rose, bleue, jaune | 14 biscuits | 3 ; 3 ; 3 | 5 |
| D2-18 | G5 | Donne une pomme à la licorne rose, deux pommes à la licorne bleue et trois pommes à la licorne jaune. | rose, bleue, jaune | 10 pommes | 1 ; 2 ; 3 | 4 |
| D2-19 | G5 | Donne deux petits gâteaux à la licorne rose, trois petits gâteaux à la licorne bleue et un petit gâteau à la licorne jaune. | rose, bleue, jaune | 11 petits gâteaux | 2 ; 3 ; 1 | 5 |
| D2-20 | G5 | Donne trois fraises à la licorne rose, une fraise à la licorne bleue et deux fraises à la licorne jaune. | rose, bleue, jaune | 10 fraises | 3 ; 1 ; 2 | 4 |
| D2-21 | G5 | Donne deux biscuits à la licorne rose, un biscuit à la licorne bleue et trois biscuits à la licorne jaune. | rose, bleue, jaune | 12 biscuits | 2 ; 1 ; 3 | 6 |
| D2-22 | R | Donne un petit gâteau à chaque licorne. | rose, bleue | 4 petits gâteaux | 1 ; 1 | 2 |
| D2-23 | R | Donne une fraise à chaque licorne. | rose, bleue | 5 fraises | 1 ; 1 | 3 |
| D2-24 | R | Donne un biscuit à chaque licorne. | rose, bleue, jaune | 6 biscuits | 1 ; 1 ; 1 | 3 |

G1 : deux licornes, deux chacune. G2 : trois licornes, deux chacune. G3 : deux licornes, quantités différentes. G4 : trois licornes, trois chacune. G5 : trois licornes, trois quantités différentes. R : un aliment par licorne.
Prérequis : G2 après G1 ; G3 après G2 ; G4 après G3 ; G5 après G3. Repli : G5 → G3 ; G4 → G2 ; G3 → G1 ; G2 → G1 ; G1 → R. Preuve acceptée pour G1 : « constituer deux » réussi en M03 ou M05.
Suivi : G1, G2 et G4 en num.make, avec le nombre par licorne ; G3 et G5 en lan.instruction.two ; R en num.one_to_one.
Coche active dès qu'un aliment est donné. Elle ne signale ni un oubli ni un surplus.
Démonstration : deux licornes, six étoiles, deux étoiles chacune. « Il en reste, et c'est normal. »
Correction : assiette par assiette, « La licorne bleue a trois fraises. Il lui en faut deux. »

## 6. D3 — Les costumes
Un portant à cases. Une tache de couleur au début de chaque ligne, le contour gris d'un costume en haut de chaque colonne.
Phrase de T1 à T3 : « Regarde la couleur, puis le costume. Où ranges-tu ces costumes ? » Phrase de T4 : « Regarde bien le portant. Quel costume va dans la case vide ? » Phrase de R : « Range ce costume avec les mêmes costumes. »
| ID | Niveau | Lignes | Colonnes | Costumes proposés | Attendu |
|---|---|---|---|---|---|
| D3-01 | T1 | rouge, bleu | chapeau, cape | chapeau rouge, cape rouge | chapeau rouge : ligne 1, colonne 1 ; cape rouge : ligne 1, colonne 2 |
| D3-02 | T1 | jaune, rouge | cape, chaussons | cape jaune, cape rouge | cape jaune : ligne 1, colonne 1 ; cape rouge : ligne 2, colonne 1 |
| D3-03 | T1 | bleu, jaune | chaussons, chapeau | chapeau bleu, chaussons bleus | chapeau bleu : ligne 1, colonne 2 ; chaussons bleus : ligne 1, colonne 1 |
| D3-04 | T1 | rouge, jaune | chapeau, chaussons | chaussons rouges, chaussons jaunes | chaussons rouges : ligne 1, colonne 2 ; chaussons jaunes : ligne 2, colonne 2 |
| D3-05 | T1 | bleu, rouge | cape, chapeau | cape rouge, chapeau rouge | cape rouge : ligne 2, colonne 1 ; chapeau rouge : ligne 2, colonne 2 |
| D3-06 | T1 | jaune, bleu | chaussons, cape | chaussons bleus, chaussons jaunes | chaussons bleus : ligne 2, colonne 1 ; chaussons jaunes : ligne 1, colonne 1 |
| D3-07 | T2 | rouge, bleu | chapeau, cape, chaussons | cape rouge, chaussons rouges | cape rouge : ligne 1, colonne 2 ; chaussons rouges : ligne 1, colonne 3 |
| D3-08 | T2 | jaune, bleu | cape, chaussons, chapeau | chapeau jaune, cape jaune | chapeau jaune : ligne 1, colonne 3 ; cape jaune : ligne 1, colonne 1 |
| D3-09 | T2 | bleu, rouge | chaussons, chapeau, cape | chaussons bleus, chapeau bleu | chaussons bleus : ligne 1, colonne 1 ; chapeau bleu : ligne 1, colonne 2 |
| D3-10 | T2 | rouge, jaune | cape, chapeau, chaussons | chaussons jaunes, cape jaune | chaussons jaunes : ligne 2, colonne 3 ; cape jaune : ligne 2, colonne 1 |
| D3-11 | T2 | bleu, jaune | chapeau, chaussons, cape | cape bleue, chapeau bleu | cape bleue : ligne 1, colonne 3 ; chapeau bleu : ligne 1, colonne 1 |
| D3-12 | T2 | jaune, rouge | chaussons, cape, chapeau | chapeau rouge, chaussons rouges | chapeau rouge : ligne 2, colonne 3 ; chaussons rouges : ligne 2, colonne 1 |
| D3-13 | T3 | rouge, bleu, jaune | chapeau, cape, chaussons | chapeau bleu, chaussons bleus, chaussons jaunes | chapeau bleu : ligne 2, colonne 1 ; chaussons bleus : ligne 2, colonne 3 ; chaussons jaunes : ligne 3, colonne 3 |
| D3-14 | T3 | jaune, rouge, bleu | cape, chaussons, chapeau | cape rouge, chapeau rouge, cape bleue | cape rouge : ligne 2, colonne 1 ; chapeau rouge : ligne 2, colonne 3 ; cape bleue : ligne 3, colonne 1 |
| D3-15 | T3 | bleu, jaune, rouge | chaussons, chapeau, cape | chapeau jaune, cape jaune, chapeau rouge | chapeau jaune : ligne 2, colonne 2 ; cape jaune : ligne 2, colonne 3 ; chapeau rouge : ligne 3, colonne 2 |
| D3-16 | T3 | rouge, jaune, bleu | cape, chapeau, chaussons | chaussons rouges, cape rouge, chaussons bleus | chaussons rouges : ligne 1, colonne 3 ; cape rouge : ligne 1, colonne 1 ; chaussons bleus : ligne 3, colonne 3 |
| D3-17 | T3 | bleu, rouge, jaune | chapeau, chaussons, cape | cape jaune, chapeau jaune, cape bleue | cape jaune : ligne 3, colonne 3 ; chapeau jaune : ligne 3, colonne 1 ; cape bleue : ligne 1, colonne 3 |
| D3-18 | T3 | jaune, bleu, rouge | chaussons, cape, chapeau | chaussons bleus, chapeau bleu, chaussons rouges | chaussons bleus : ligne 2, colonne 1 ; chapeau bleu : ligne 2, colonne 3 ; chaussons rouges : ligne 3, colonne 1 |
| D3-19 | T4 | rouge, bleu, jaune | chapeau, cape, chaussons | chapeau rouge, chaussons bleus, cape jaune, cape bleue, chapeau bleu, cape rouge | cape bleue (ligne 2, colonne 2) |
| D3-20 | T4 | jaune, rouge, bleu | cape, chaussons, chapeau | chapeau jaune, cape rouge, chapeau bleu, cape jaune, chaussons jaunes, chapeau rouge | chapeau jaune (ligne 1, colonne 3) |
| D3-21 | T4 | bleu, jaune, rouge | chaussons, chapeau, cape | chaussons jaunes, chapeau rouge, chaussons rouges, chaussons bleus, chapeau bleu, cape rouge | chaussons rouges (ligne 3, colonne 1) |
| D3-22 | T4 | rouge, jaune, bleu | cape, chapeau, chaussons | cape rouge, chaussons bleus, chapeau bleu, cape bleue, chapeau rouge, chapeau jaune | chapeau bleu (ligne 3, colonne 2) |
| D3-23 | T4 | bleu, rouge, jaune | chapeau, chaussons, cape | chaussons jaunes, cape jaune, chapeau rouge, chaussons bleus, chapeau jaune, chaussons rouges | chaussons jaunes (ligne 3, colonne 2) |
| D3-24 | T4 | jaune, bleu, rouge | chaussons, cape, chapeau | cape jaune, cape rouge, cape bleue, chaussons rouges, chapeau bleu, chapeau rouge | cape rouge (ligne 3, colonne 2) |
| D3-25 | R | — | chapeau, cape, chaussons | chaussons rouges | colonne 3 |
| D3-26 | R | — | cape, chaussons, chapeau | cape bleue | colonne 1 |
| D3-27 | R | — | chaussons, chapeau, cape | chapeau jaune | colonne 2 |
| D3-28 | R | — | cape, chapeau, chaussons | cape rouge | colonne 1 |

T1 : quatre cases, deux costumes de même couleur ou de même sorte. T2 : deux lignes et trois colonnes, deux costumes de même couleur. T3 : neuf cases, trois costumes ; une couleur et une sorte reviennent deux fois. T4 : portant rempli, sans repère, une case vide, six choix. R : trois colonnes, sans couleur à regarder.
En M06, les objets à ranger étaient tous de couleur et de sorte différentes. Ici, regarder seulement la couleur ne suffit plus.
Prérequis : T2 après T1 ; T3 après T2 ; T4 après T3. Repli : T4 → T3 ; T3 → T2 ; T2 → T1 ; T1 → R.
Au nouvel essai, toucher un costume éclaire sa ligne, puis sa colonne. Cette aide n'existe pas au premier essai.
Suivi : T1 à T4 en tri.two_criteria ; R en tri.category, car seule la sorte compte.
Une erreur de ligne (couleur) est distinguée d'une erreur de colonne (sorte).
Coche active quand tous les costumes sont rangés ; T4 et R valident au toucher.
Démonstration T1, avec des étoiles et des cœurs verts et violets : « Il est vert : c'est cette ligne. C'est un cœur : c'est cette colonne. Ils se croisent ici. »
Correction : la ligne s'éclaire, puis la colonne, puis la case où elles se croisent.

## 7. D4 — Le défilé
Un rang d'animaux identiques, rangés par taille. Les numéros vont du plus petit (1) au plus grand ; ils ne sont jamais affichés. L'enfant glisse le retardataire avant, entre ou après les autres : tous les intervalles sont possibles et aucun trou n'indique la place.
| ID | Niveau | Animal | Phrase pour l'adulte | Défilé déjà en place | En retard | Ordre final |
|---|---|---|---|---|---|---|
| D4-01 | I1 | licorne | La licorne est en retard. Mets-la à sa place dans le défilé, de la plus petite à la plus grande. | 1 3 4 | 2 | 1 2 3 4 |
| D4-02 | I1 | lapin | Le lapin est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 4 | 3 | 1 2 3 4 |
| D4-03 | I1 | chien | Le chien est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 2 3 4 | 1 | 1 2 3 4 |
| D4-04 | I1 | poney | Le poney est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 3 | 4 | 1 2 3 4 |
| D4-05 | I1 | chat | Le chat est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 3 4 | 2 | 1 2 3 4 |
| D4-06 | I1 | canard | Le canard est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 4 | 3 | 1 2 3 4 |
| D4-07 | I2 | poney | Le poney est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 4 5 | 3 | 1 2 3 4 5 |
| D4-08 | I2 | licorne | La licorne est en retard. Mets-la à sa place dans le défilé, de la plus petite à la plus grande. | 1 2 3 5 | 4 | 1 2 3 4 5 |
| D4-09 | I2 | chat | Le chat est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 3 4 5 | 2 | 1 2 3 4 5 |
| D4-10 | I2 | lapin | Le lapin est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 3 4 | 5 | 1 2 3 4 5 |
| D4-11 | I2 | canard | Le canard est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 2 4 5 | 3 | 1 2 3 4 5 |
| D4-12 | I2 | chien | Le chien est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 2 3 4 5 | 1 | 1 2 3 4 5 |
| D4-13 | I3 | chien | Deux chiens sont en retard. Mets-les à leur place dans le défilé, du plus petit au plus grand. | 1 3 5 | 2, 4 | 1 2 3 4 5 |
| D4-14 | I3 | canard | Deux canards sont en retard. Mets-les à leur place dans le défilé, du plus petit au plus grand. | 2 4 5 | 1, 3 | 1 2 3 4 5 |
| D4-15 | I3 | licorne | Deux licornes sont en retard. Mets-les à leur place dans le défilé, de la plus petite à la plus grande. | 1 2 4 | 3, 5 | 1 2 3 4 5 |
| D4-16 | I3 | poney | Deux poneys sont en retard. Mets-les à leur place dans le défilé, du plus petit au plus grand. | 1 4 5 | 2, 3 | 1 2 3 4 5 |
| D4-17 | I3 | lapin | Deux lapins sont en retard. Mets-les à leur place dans le défilé, du plus petit au plus grand. | 1 2 5 | 3, 4 | 1 2 3 4 5 |
| D4-18 | I4 | chat | Le chat est en retard. Mets-le à sa place dans le défilé, du plus grand au plus petit. | 5 4 3 1 | 2 | 5 4 3 2 1 |
| D4-19 | I4 | licorne | La licorne est en retard. Mets-la à sa place dans le défilé, de la plus grande à la plus petite. | 5 4 2 1 | 3 | 5 4 3 2 1 |
| D4-20 | I4 | chien | Le chien est en retard. Mets-le à sa place dans le défilé, du plus grand au plus petit. | 5 3 2 1 | 4 | 5 4 3 2 1 |
| D4-21 | I4 | poney | Le poney est en retard. Mets-le à sa place dans le défilé, du plus grand au plus petit. | 5 4 2 1 | 3 | 5 4 3 2 1 |
| D4-22 | R | lapin | Le lapin est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 3 | 2 | 1 2 3 |
| D4-23 | R | licorne | La licorne est en retard. Mets-la à sa place dans le défilé, de la plus petite à la plus grande. | 1 2 | 3 | 1 2 3 |
| D4-24 | R | canard | Le canard est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 2 3 | 1 | 1 2 3 |
| D4-25 | R | chien | Le chien est en retard. Mets-le à sa place dans le défilé, du plus petit au plus grand. | 1 3 | 2 | 1 2 3 |

I1 : trois animaux en place, un à placer. I2 : quatre en place, un à placer. I3 : trois en place, deux à placer. I4 : du plus grand au plus petit. R : deux en place, un à placer.
Tailles : 0,40 / 0,54 / 0,74 / 1,00 à quatre ; 0,40 / 0,50 / 0,63 / 0,80 / 1,00 à cinq ; 0,40 / 0,65 / 1,00 à trois. Tous les pieds sont sur la même ligne. À vérifier à l'écran pour cinq tailles.
Prérequis : I2 après I1 ; I3 et I4 après I2. Repli : I4 → I2 ; I3 → I2 ; I2 → I1 ; I1 → R. Preuve acceptée pour I1 : trois tailles rangées en M05.
Coche active quand tous les retardataires sont dans le rang ; ils restent déplaçables avant elle.
Démonstration : deux cœurs en place, un cœur moyen à glisser entre les deux.
Correction : le retardataire se compare à son voisin, « Il est plus grand que celui-ci, et plus petit que celui-là. »

## 8. D5 — Le rideau magique
Les artistes sont alignés sur la scène. L'enfant les regarde aussi longtemps qu'elle veut, puis touche le rideau : il se ferme et se rouvre. Un artiste a disparu.
Phrase de V1 à V3 et R : « Regarde bien les artistes. Quand tu es prête, touche le rideau. » puis « Qui a disparu ? » Phrase de V4 : la même, puis « Deux artistes ont disparu. Lesquels ? »
| ID | Niveau | Artistes sur la scène | Disparu | Choix |
|---|---|---|---|---|
| D5-01 | V1 | poussin, éléphant, lapin, canard | lapin | chien, tortue, lapin |
| D5-02 | V1 | hérisson, éléphant, tortue, lapin | éléphant | chat, éléphant, canard |
| D5-03 | V1 | éléphant, poussin, chat, lapin | chat | chat, kangourou, canard |
| D5-04 | V1 | chat, poussin, canard, kangourou | canard | poney, canard, chien |
| D5-05 | V1 | lapin, chien, tortue, poussin | chien | chien, hérisson, kangourou |
| D5-06 | V1 | poney, chien, tortue, hérisson | hérisson | canard, hérisson, kangourou |
| D5-07 | V2 | poussin, kangourou, tortue, chien, chat | chat | poney, hérisson, chat, éléphant |
| D5-08 | V2 | canard, lapin, hérisson, kangourou, chat | canard | canard, poney, tortue, éléphant |
| D5-09 | V2 | poney, canard, poussin, tortue, éléphant | poney | lapin, kangourou, poney, hérisson |
| D5-10 | V2 | éléphant, kangourou, poney, tortue, hérisson | éléphant | chat, éléphant, poussin, chien |
| D5-11 | V2 | chien, éléphant, chat, kangourou, lapin | kangourou | tortue, kangourou, canard, poney |
| D5-12 | V2 | chien, canard, chat, tortue, lapin | lapin | hérisson, lapin, poney, éléphant |
| D5-13 | V3 | poney, kangourou, chat, poussin, canard, hérisson | hérisson | tortue, éléphant, chien, hérisson |
| D5-14 | V3 | chien, poney, canard, lapin, kangourou, poussin | canard | tortue, canard, hérisson, éléphant |
| D5-15 | V3 | éléphant, poney, chat, hérisson, chien, poussin | chat | canard, lapin, chat, kangourou |
| D5-16 | V3 | lapin, poussin, hérisson, chien, chat, kangourou | poussin | poney, poussin, éléphant, tortue |
| D5-17 | V3 | éléphant, tortue, poney, canard, kangourou, poussin | kangourou | chien, hérisson, lapin, kangourou |
| D5-18 | V3 | chat, chien, canard, lapin, éléphant, poney | poney | kangourou, poussin, poney, tortue |
| D5-19 | V4 | lapin, hérisson, tortue, chien, chat | tortue et hérisson | poussin, hérisson, canard, éléphant, tortue |
| D5-20 | V4 | canard, chat, tortue, lapin, éléphant | tortue et éléphant | éléphant, kangourou, chien, tortue, poney |
| D5-21 | V4 | poney, tortue, éléphant, chien, lapin | chien et éléphant | poussin, chien, kangourou, éléphant, canard |
| D5-22 | V4 | chien, poussin, hérisson, chat, poney | poney et chien | lapin, éléphant, kangourou, poney, chien |
| D5-23 | R | tortue, chien, kangourou | chien | lapin, chien, canard |
| D5-24 | R | chien, poney, tortue | poney | poussin, poney, chat |
| D5-25 | R | lapin, kangourou, poussin | lapin | lapin, canard, hérisson |
| D5-26 | R | poney, chat, éléphant | chat | kangourou, chat, lapin |

V1 : quatre artistes, trois choix, les autres gardent leur place. V2 : cinq artistes, quatre choix. V3 : six artistes, quatre choix, et les autres changent de place. V4 : cinq artistes, deux disparus, cinq choix. R : trois artistes, trois choix.
Les mauvais choix ne sont jamais montés sur scène : l'enfant ne peut pas répondre en éliminant ceux qu'elle voit encore.
Prérequis : V2 après V1 ; V3 et V4 après V2. Repli : V4 → V2 ; V3 → V2 ; V2 → V1 ; V1 → R.
V1 à V3 et R valident au toucher ; V4 a une coche, active avec deux artistes choisis.
Démonstration : trois objets (ballon, étoile, cœur) ; l'étoile disparaît.
Conseil au parent (écran de fin, « à la maison ») : nommer les objets ensemble aide à s'en souvenir.
Les choix ne sont montrés qu'après le rideau. Le rideau se ferme en touchant l'un de ses deux pans, pas la scène : l'enfant peut montrer les artistes du doigt.
Correction : la scène de départ revient, et le disparu est entouré. Au nouvel essai, la scène est montrée de nouveau.

## 9. D6 — Les lampions
Une guirlande de lampions suit une règle, mais certains sont tombés. E étoile, C cœur, F fleur, L lune. Tous les lampions ont la même couleur : seule la forme compte.
Phrase de L1 et R : « Un lampion est tombé. Remets celui qui manque. » Phrase de L2 à L4 : « Deux lampions sont tombés. Remets ceux qui manquent. »
| ID | Niveau | Motif | Guirlande | Lampions proposés | À poser, de gauche à droite |
|---|---|---|---|---|---|
| D6-01 | L1 | AB | E C E _ E C | E,C,F | C |
| D6-02 | L1 | AB | F L _ L F L | L,F,E | F |
| D6-03 | L1 | AB | C F C F C _ C | F,C,L | F |
| D6-04 | L1 | AB | L E L E _ E | C,L,E | L |
| D6-05 | L1 | AB | C L C _ C L C | L,C,F | L |
| D6-06 | L2 | AB | F E F _ F E _ E | C,F,E | E puis F |
| D6-07 | L2 | AB | L C _ C L _ L C | L,C,E | L puis C |
| D6-08 | L2 | AB | E F E F _ _ E F | E,L,F | E puis F |
| D6-09 | L2 | AB | C E C _ _ E C E | E,C,L | E puis C |
| D6-10 | L2 | AB | F L _ L F L F _ | F,C,L | F puis L |
| D6-11 | L2 | AB | L E L E L _ _ E | L,F,E | E puis L |
| D6-12 | L3 | AAB | E E F E E _ _ E F | C,E,F | F puis E |
| D6-13 | L3 | ABB | C L L _ L L C _ L | L,C,F | C puis L |
| D6-14 | L3 | AAB | F F C F _ C F F _ | F,L,C | F puis C |
| D6-15 | L3 | ABB | L E E L _ E _ E E | E,C,L | E puis L |
| D6-16 | L3 | AAB | C C L _ C _ C C L | E,L,C | C puis L |
| D6-17 | L4 | ABC | E F C E _ C _ F C | C,F,L,E | F puis E |
| D6-18 | L4 | ABC | L C E _ C E L C _ | E,C,L,F | L puis E |
| D6-19 | L4 | ABC | F L C F L _ F _ C | F,C,L,E | C puis L |
| D6-20 | L4 | ABC | C E L C _ _ C E L | E,F,L,C | E puis L |
| D6-21 | R | AB | C E C _ C E | E,C | E |
| D6-22 | R | AB | L F L F _ F | F,L | L |
| D6-23 | R | AB | E L E _ E L | E,L | L |
| D6-24 | R | AB | F C F C _ C | F,C | F |

L1 : suite AB, un trou. L2 : suite AB, deux trous. L3 : suites AAB et ABB, deux trous. L4 : suite de trois objets, deux trous. R : suite AB, un trou, deux choix.
Chaque guirlande n'a qu'une solution pour une règle de un à trois éléments, et montre au moins une fois le motif entier.
Prérequis : L2 après L1 ; L3 et L4 après L2. Repli : L4 → L2 ; L3 → L2 ; L2 → L1 ; L1 → R. Aucune réussite de D1 n'ouvre un palier de D6 : couleurs et objets sont suivis séparément.
Coche active quand tous les trous sont remplis.
Démonstration : fleur, étoile, fleur, un trou, fleur, étoile.
Correction : la guirlande est dite en entier et les groupes s'éclairent, comme au tapis.
Après le dernier item, la chorégraphie de fin commune est jouée, puis l'écran de fin.

## 10. Départ à régler après la mission 7
| Défi | Départ prévu | À confirmer avec |
|---|---|---|
| D1 | S1 | M07, défi 6 : si la guirlande est réussie en G2, départ en S2 |
| D2 | G2, sans repasser par G1, si « constituer deux » est déjà réussi | M07, défi 3 |
| D3 | T1 | M07, défi 2 : s'il est réussi avec neuf fenêtres, départ en T2 |
| D4 | I1 | essai de cette mission |
| D5 | V1 | M07, défi 2 de mémoire |
| D6 | L1 | M07, défi 6 |

Changer un départ ne change pas les banques.
Examiné le 1er janvier 2027 : départs gardés ; la difficulté continue de monter d'une partie à l'autre.

## 11. Images
Quatre images à fournir (prompt séparé) : introduction, puzzle, planche des neuf costumes, planche des trois licornes. Réutilisés : animaux de M02, M04, M05 et M07, aliments de M03 et pomme de M04, licorne de M03 pour le défilé. Dessinés par le jeu : dalles, plateau, assiettes, portant, rideau, lampions, sifflet.

## 12. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, sifflet gagné une fois ; données de Milo et de M01 à M07 inchangées ; anciennes sauvegardes toujours valables.
- Banques identiques aux tableaux (159 items, vérifié par test).
- Tests : D1, motif vu deux fois en S2 à S5 et couleur étrangère présente hors R ; D2, reste minimal respecté ; D3, couleur ou sorte répétée en T1 à T3 ; D5, aucun mauvais choix vu sur scène ; D6, solution unique.
- Montée après une réussite limitée à D2, D4 et D5, sans effet sur M04 à M07.
- Équiper le sifflet retire le collier de perles, et inversement, sans perdre ni l'un ni l'autre. Sifflet visible dans toutes les poses, au repaire et dans la chorégraphie (`src/hero-show.mjs`).
- La mission de révision reprend les items de M08.
- Mission fermée tant que la mission 7 n'est pas terminée.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier G4, T3, I2 et V3 ; captures pendant le glissé.
- À observer : durée totale, erreurs de ligne ou de colonne en D3, choix d'une couleur étrangère en D1.
