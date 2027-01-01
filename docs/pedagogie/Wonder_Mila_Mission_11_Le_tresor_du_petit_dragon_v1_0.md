# Wonder Mila — Mission 11 : Le trésor du petit dragon
Version 1.0 — 1er janvier 2027 — conçue par Claude avec le créateur. Histoire, six défis et récompense validés ; banques à relire. Images attendues, pas encore programmée.

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.10, référentiel v1.4, cahier des charges v1.1, fiches M01 à M10. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Suite de la mission 10 : mêmes trois priorités du créateur (chiffres, placement à l'identique, tableau couleur et forme), un cran plus loin.
**À régler avant la programmation :** les paliers de départ dépendent de ce que Mila réussit **toute seule** en M09 et M10. Un export fait après M10 est nécessaire ; sans lui, chaque défi commence à son premier palier.
Aucun chiffre au-delà de 4. Le 5 reste une décision du créateur (fiche M09, §10) ; l'ouvrir ici demanderait une nouvelle banque.

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Dans sa grotte, le petit dragon a éternué si fort que tout son trésor s'est envolé ! Les pièces, les bagues et les pierres brillantes ont roulé partout. Wonder Mila et sa licorne vont l'aider à tout ranger. Tu viens ? »
Fin : « Bravo ! Le trésor est bien rangé. Le petit dragon est si content qu'il offre à Wonder Mila une couronne de dragon. »
Six défis × 3 items = 18 items évalués, démonstrations hors score, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon.
Récompense validée : la **couronne de dragon**, dorée, à petites cornes vertes et pierre rouge. Étagère « tête », emplacement de la tête : la porter range le diadème étoilé, sans le perdre. Elle n'est pas portée automatiquement et ne fait aucun son.

## 2. Objectifs
| Défi | Déjà rencontré | Ce qui change en M11 | Mécanique | Notions |
|---|---|---|---|---|
| D1 Les coffres numérotés | la bonne porte (M09) | plusieurs quantités à relier à leur chiffre | `place_many` | num.digit.quantity ; num.count (avec points) |
| D2 La mosaïque | les poupées (M10) | deux dimensions d'emblée, puis sans repère, puis de mémoire | `place_many` | esp.grid |
| D3 Le coffre du dragon | un de plus, un de moins (M10) | le coffre se ferme : il faut se souvenir | `select_one` | num.add, num.remove |
| D4 Les pierres magiques | le grand rangement (M10) | neuf cases d'emblée, puis pierre manquante, puis pierre mal rangée | `place_many`, `select_one`, `fix_cell` (nouvelle) | tri.two_criteria |
| D5 La rivière | la rue en désordre (M09) | choisir le chiffre suivant, puis compter à l'envers | `hops` (nouvelle) | num.digit.order |
| D6 Les cachettes | le rideau magique (M08) | se souvenir d'une place | `vanish`, variante coffres | log.recall |

D1, D3 et D5 portent sur les chiffres, D2 et D4 sur les deux exercices à consolider. Une seule notion primaire par item. Aucune lecture de mot nécessaire.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M11-`. Aucun item évalué n'est généré pendant le jeu. Réserves et choix sont mélangés à chaque présentation ; les lignes, colonnes, modèles et pierres de la rivière ne le sont pas.
- **« Toute seule » ou « avec aide »** après chaque réussite. Une réussite aidée donne la pièce, mais ne fait pas monter le palier.
- **Montée : deux réussites « toute seule » de suite**, dans tous les défis. Une réussite des missions 1 à 8 n'ouvre aucun palier. Une réussite « toute seule » en M09 ou M10 ne compte que si l'export relu avec le créateur le confirme.
- Deux erreurs de suite mènent au repli ; une réussite au repli rouvre le palier ; une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise.
- **Chiffres et points.** Une réussite avec des points sous le chiffre n'est jamais une preuve de lecture. Les coffres et les chiffres proposés ne sont jamais rangés dans l'ordre. L'adulte ne lit pas les chiffres, sauf celui de départ en D5.
- Première erreur : la réponse de Mila reste visible, l'écart est dit, puis nouvel essai du même item, compté comme guidé. Seconde erreur : « Ta réponse », puis « La bonne réponse », et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. Pas de pause, de bouton répéter ni de chronomètre.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste modifiable jusqu'à la coche ; aucun retour avant elle.
- Réponses à plusieurs parties : chaque partie est enregistrée séparément. Une partie oubliée n'est pas comptée comme une erreur de la notion.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.

## 4. D1 — Les coffres numérotés
Des bourses transparentes contiennent des pièces d'or. L'enfant les compte et met chaque bourse dans le coffre qui a le bon chiffre.
Phrase de S1 et R : « Compte les pièces. Mets la bourse dans le bon coffre. » Phrase de S2 et S3 : « Compte les pièces. Mets chaque bourse dans le bon coffre. » Phrase de S4 : la même, puis « Attention, il y a une bourse en trop. »
| ID | Niveau | Pièces dans les bourses | Chiffres des coffres | Points sous les chiffres | Attendu | Bourse en trop |
|---|---|---|---|---|---|---|
| D1-01 | S1 | 3 | 1, 2, 3 | non | 3 pièces : coffre 3 | — |
| D1-02 | S1 | 1 | 1, 2, 3 | non | 1 pièce : coffre 1 | — |
| D1-03 | S1 | 2 | 1, 2, 3 | non | 2 pièces : coffre 2 | — |
| D1-04 | S1 | 4 | 1, 2, 3, 4 | non | 4 pièces : coffre 4 | — |
| D1-05 | S1 | 3 | 1, 2, 3, 4 | non | 3 pièces : coffre 3 | — |
| D1-06 | S1 | 2 | 1, 2, 3, 4 | non | 2 pièces : coffre 2 | — |
| D1-07 | S2 | 2, 3 | 1, 2, 3, 4 | non | 2 pièces : coffre 2 ; 3 pièces : coffre 3 | — |
| D1-08 | S2 | 4, 1 | 1, 2, 3, 4 | non | 4 pièces : coffre 4 ; 1 pièce : coffre 1 | — |
| D1-09 | S2 | 3, 4 | 1, 2, 3, 4 | non | 3 pièces : coffre 3 ; 4 pièces : coffre 4 | — |
| D1-10 | S2 | 1, 2 | 1, 2, 3, 4 | non | 1 pièce : coffre 1 ; 2 pièces : coffre 2 | — |
| D1-11 | S2 | 4, 2 | 1, 2, 3, 4 | non | 4 pièces : coffre 4 ; 2 pièces : coffre 2 | — |
| D1-12 | S2 | 3, 1 | 1, 2, 3, 4 | non | 3 pièces : coffre 3 ; 1 pièce : coffre 1 | — |
| D1-13 | S3 | 1, 2, 4 | 1, 2, 3, 4 | non | 1 pièce : coffre 1 ; 2 pièces : coffre 2 ; 4 pièces : coffre 4 | — |
| D1-14 | S3 | 3, 1, 4 | 1, 2, 3, 4 | non | 3 pièces : coffre 3 ; 1 pièce : coffre 1 ; 4 pièces : coffre 4 | — |
| D1-15 | S3 | 4, 2, 3 | 1, 2, 3, 4 | non | 4 pièces : coffre 4 ; 2 pièces : coffre 2 ; 3 pièces : coffre 3 | — |
| D1-16 | S3 | 2, 1, 3 | 1, 2, 3, 4 | non | 2 pièces : coffre 2 ; 1 pièce : coffre 1 ; 3 pièces : coffre 3 | — |
| D1-17 | S4 | 1, 2, 3, 4 | 1, 3, 4 | non | 1 pièce : coffre 1 ; 3 pièces : coffre 3 ; 4 pièces : coffre 4 | 2 |
| D1-18 | S4 | 4, 1, 3, 2 | 2, 3, 4 | non | 4 pièces : coffre 4 ; 3 pièces : coffre 3 ; 2 pièces : coffre 2 | 1 |
| D1-19 | S4 | 2, 4, 1, 3 | 1, 2, 4 | non | 2 pièces : coffre 2 ; 4 pièces : coffre 4 ; 1 pièce : coffre 1 | 3 |
| D1-20 | S4 | 3, 2, 4, 1 | 1, 2, 3 | non | 3 pièces : coffre 3 ; 2 pièces : coffre 2 ; 1 pièce : coffre 1 | 4 |
| D1-21 | R | 2 | 1, 2, 3 | oui | 2 pièces : coffre 2 | — |
| D1-22 | R | 1 | 1, 2, 3 | oui | 1 pièce : coffre 1 | — |
| D1-23 | R | 3 | 1, 2, 3 | oui | 3 pièces : coffre 3 | — |

S1 : une bourse, trois puis quatre coffres. S2 : deux bourses. S3 : trois bourses, un coffre reste vide. S4 : quatre bourses et trois coffres. R : une bourse, avec points.
Il n'y a jamais autant de bourses que de coffres : la dernière ne se place pas toute seule.
Prérequis : chaque palier après le précédent. Repli : S4 → S3 ; S3 → S2 ; S2 → S1 ; S1 → R.
Suivi : S1 à S4 en num.digit.quantity, bourse par bourse ; R en num.count.
S1 et R valident dès que la bourse est posée. S2 et S3 : coche active quand toutes les bourses sont posées. S4 : quand tous les coffres sont remplis.
Démonstration S1, deux bagues : « Une, deux. Je cherche le 2 : c'est ce coffre. »
Correction : les pièces s'éclairent une par une, puis le coffre : « Un, deux, trois. Le 3, c'est ce coffre. »

## 5. D2 — La mosaïque
Deux dalles identiques : le modèle à gauche, la dalle vide à droite. L'enfant pose les mêmes pierres **aux mêmes places, à l'identique**. Chaque pierre a son dessin et sa couleur. Colonnes A à C de gauche à droite, lignes de haut en bas, jamais affichées.
Phrase de M1 à M5 et R : « Regarde la première mosaïque. Mets chaque pierre à la même place dans l'autre. » Phrase de M6 : « Regarde bien les pierres. Quand tu es prête, touche la mosaïque : elle se cache. Puis remets chaque pierre à sa place. »
Repère : une tête de dragon sculptée, contre le bord gauche des deux dalles. Il disparaît à partir de M3.
| ID | Niveau | Cases | Repère | Modèle | En trop |
|---|---|---|---|---|---|
| D2-01 | M1 | 2 × 2 | oui | goutte A2, cœur B2 | — |
| D2-02 | M1 | 2 × 2 | oui | goutte B1, étoile A2 | — |
| D2-03 | M1 | 2 × 2 | oui | étoile A1, fleur B1 | — |
| D2-04 | M1 | 2 × 2 | oui | lune A1, étoile B2 | — |
| D2-05 | M1 | 2 × 2 | oui | cœur A1, lune B2 | — |
| D2-06 | M2 | 3 × 2 | oui | goutte A1, feuille B2 | — |
| D2-07 | M2 | 3 × 2 | oui | lune B1, cœur A2 | — |
| D2-08 | M2 | 3 × 2 | oui | étoile C1, lune B2 | — |
| D2-09 | M2 | 3 × 2 | oui | fleur B1, feuille C1 | — |
| D2-10 | M2 | 3 × 2 | oui | fleur A2, cœur B2 | — |
| D2-11 | M3 | 3 × 2 | non | feuille A1, goutte A2, fleur C2 | — |
| D2-12 | M3 | 3 × 2 | non | fleur B1, lune B2, cœur C2 | — |
| D2-13 | M3 | 3 × 2 | non | goutte A1, lune C1, cœur B2 | — |
| D2-14 | M3 | 3 × 2 | non | fleur A1, feuille C1, étoile C2 | — |
| D2-15 | M3 | 3 × 2 | non | feuille A1, lune B1, goutte B2 | — |
| D2-16 | M3 | 3 × 2 | non | goutte A2, feuille B2, cœur C2 | — |
| D2-17 | M4 | 3 × 3 | non | goutte C1, étoile A3, fleur B3 | — |
| D2-18 | M4 | 3 × 3 | non | goutte A1, feuille B2, fleur C3 | — |
| D2-19 | M4 | 3 × 3 | non | étoile C1, cœur C2, feuille A3 | — |
| D2-20 | M4 | 3 × 3 | non | fleur A1, cœur B1, lune A2 | — |
| D2-21 | M4 | 3 × 3 | non | goutte C1, étoile A2, cœur B3 | — |
| D2-22 | M4 | 3 × 3 | non | étoile A1, fleur B1, goutte C1 | — |
| D2-23 | M5 | 3 × 3 | non | lune A1, cœur B1, fleur C2, feuille B3 | étoile |
| D2-24 | M5 | 3 × 3 | non | lune A1, cœur B1, goutte A2, feuille B3 | étoile |
| D2-25 | M5 | 3 × 3 | non | feuille A2, cœur C2, goutte A3, fleur B3 | étoile |
| D2-26 | M5 | 3 × 3 | non | cœur A1, fleur B1, feuille A3, étoile C3 | lune |
| D2-27 | M5 | 3 × 3 | non | cœur A1, étoile B1, fleur B2, goutte C2 | lune |
| D2-28 | M6 | 3 × 2 | non | feuille B2, fleur C2 | — |
| D2-29 | M6 | 3 × 2 | non | étoile B1, goutte C2 | — |
| D2-30 | M6 | 3 × 2 | non | feuille B1, lune A2 | — |
| D2-31 | M6 | 3 × 2 | non | fleur A1, étoile B1 | — |
| D2-32 | M6 | 3 × 2 | non | lune A1, goutte C1 | — |
| D2-33 | R | 3 × 1 | oui | fleur B1 | — |
| D2-34 | R | 3 × 1 | oui | goutte A1 | — |
| D2-35 | R | 3 × 1 | oui | goutte C1 | — |

M1 : deux lignes de deux, deux pierres. M2 : deux lignes de trois, deux pierres. M3 : trois pierres, sans repère. M4 : trois lignes de trois, trois pierres. M5 : quatre pierres, et une pierre qui ne sert pas. M6 : de mémoire, deux pierres. R : une rangée, une pierre.
Prérequis : M2 après M1 ; M3 après M2 ; M4 après M3 ; M5 après M4 ; M6 après M3. Repli : M6 → M3 ; M5 → M4 ; M4 → M3 ; M3 → M2 ; M2 → M1 ; M1 → R. Reproduction avec modèle et mémoire sont suivies séparément.
Si P3 de la mission 10 n'est pas réussi toute seule, ne pas commencer en M1 : reprendre d'abord la rangée de trois poupées.
Coche active quand toutes les pierres demandées sont posées. Une inversion de gauche et droite est enregistrée à part.
Démonstration M1 : « L'étoile est en haut, à côté du dragon. Ici aussi. » Démonstration M6 : une pierre, mosaïque cachée, puis replacée.
Correction : la place juste s'éclaire sur les deux dalles, pierre par pierre.
Au nouvel essai, toucher une pierre éclaire sa place dans le modèle, sauf en M6. Cette aide n'existe pas au premier essai.

## 6. D3 — Le coffre du dragon
L'enfant voit le trésor dans le coffre. Elle touche le dragon : il ajoute ou enlève quelque chose. Elle touche ensuite le chiffre qui dit combien il y en a.
| ID | Niveau | Au départ | Changement | Phrase pour l'adulte | Coffre | Chiffres proposés | Points sous les chiffres | Bon chiffre |
|---|---|---|---|---|---|---|---|---|
| D3-01 | X1 | 2 pièces | + 1 | Le dragon ajoute une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 3 |
| D3-02 | X1 | 4 pièces | − 1 | Le dragon enlève une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 3 |
| D3-03 | X1 | 3 bagues | + 1 | Le dragon ajoute une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 4 |
| D3-04 | X1 | 3 pièces | − 1 | Le dragon enlève une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 2 |
| D3-05 | X1 | 1 clé | + 1 | Le dragon ajoute une clé. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 2 |
| D3-06 | X1 | 2 bagues | − 1 | Le dragon enlève une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3, 4 | non | 1 |
| D3-07 | X2 | 1 pièce | + 1 | Le dragon ajoute une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 2 |
| D3-08 | X2 | 2 clés | + 1 | Le dragon ajoute une clé. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 3 |
| D3-09 | X2 | 3 pièces | + 1 | Le dragon ajoute une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 4 |
| D3-10 | X2 | 2 bagues | + 1 | Le dragon ajoute une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 3 |
| D3-11 | X3 | 2 pièces | − 1 | Le dragon enlève une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 1 |
| D3-12 | X3 | 3 bagues | − 1 | Le dragon enlève une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 2 |
| D3-13 | X3 | 4 pièces | − 1 | Le dragon enlève une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 3 |
| D3-14 | X3 | 3 clés | − 1 | Le dragon enlève une clé. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 2 |
| D3-15 | X4 | 1 pièce | + 2 | Le dragon ajoute deux pièces. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 3 |
| D3-16 | X4 | 4 pièces | − 2 | Le dragon enlève deux pièces. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 2 |
| D3-17 | X4 | 2 clés | + 2 | Le dragon ajoute deux clés. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 4 |
| D3-18 | X4 | 3 pièces | − 2 | Le dragon enlève deux pièces. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 1 |
| D3-19 | X4 | 3 bagues | + 1 | Le dragon ajoute une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 4 |
| D3-20 | X4 | 4 clés | − 1 | Le dragon enlève une clé. Combien y en a-t-il maintenant ? Touche le bon chiffre. | fermé | 1, 2, 3, 4 | non | 3 |
| D3-21 | R | 1 pièce | + 1 | Le dragon ajoute une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3 | oui | 2 |
| D3-22 | R | 2 bagues | + 1 | Le dragon ajoute une bague. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3 | oui | 3 |
| D3-23 | R | 3 pièces | − 1 | Le dragon enlève une pièce. Combien y en a-t-il maintenant ? Touche le bon chiffre. | ouvert | 1, 2, 3 | oui | 2 |

X1 : coffre ouvert, plus ou moins un. X2 : coffre fermé après le premier regard, un de plus. X3 : coffre fermé, un de moins. X4 : coffre fermé, parfois deux d'un coup. R : coffre ouvert, points sous les chiffres.
Coffre fermé : Mila voit ce qui entre ou ce qui sort, mais plus le contenu. Elle peut s'aider de ses doigts.
Prérequis : chaque palier après le précédent. Repli : X4 → X3 ; X3 → X2 ; X2 → X1 ; X1 → R.
Suivi : num.add ou num.remove, avec le départ et « visible » ou « caché » ; R en num.count. Choisir le nombre de départ est noté « n'a pas tenu compte du changement ».
Validation au toucher.
Démonstration X1 : un coquillage, puis un autre : « Un, deux : je touche le 2. » Démonstration X2 : « Il y en a un dans le coffre. Un autre entre. Ça fait deux. »
Correction : le coffre s'ouvre, les objets sont comptés un par un, puis le chiffre s'éclaire.

## 7. D4 — Les pierres magiques
Un coffret à cases. Une tache de couleur au début de chaque ligne, le contour gris d'une forme en haut de chaque colonne.
Phrase de T1 et R : « Regarde la couleur, puis la forme. Où ranges-tu cette pierre ? » Phrase de T2 et T3 : « Regarde la couleur, puis la forme. Où ranges-tu ces pierres ? » Phrase de T4 : « Regarde bien le coffret. Quelle pierre va dans la case vide ? » Phrases de T5 : « Une pierre s'est trompée de case. Touche-la. » puis « Où faut-il la ranger ? »
En T5, « 2-3 » désigne la ligne 2 et la colonne 3.
| ID | Niveau | Lignes | Colonnes | Pierres | Attendu |
|---|---|---|---|---|---|
| D4-01 | T1 | bleu, rouge, vert | carré, cœur, rond | cœur bleu | cœur bleu : ligne 1, colonne 2 |
| D4-02 | T1 | jaune, vert, bleu | rond, cœur, étoile | rond bleu | rond bleu : ligne 3, colonne 1 |
| D4-03 | T1 | jaune, bleu, rouge | carré, cœur, rond | carré bleu | carré bleu : ligne 2, colonne 1 |
| D4-04 | T1 | rouge, jaune, bleu | rond, étoile, carré | étoile jaune | étoile jaune : ligne 2, colonne 2 |
| D4-05 | T1 | jaune, vert, bleu | cœur, étoile, carré | carré vert | carré vert : ligne 2, colonne 3 |
| D4-06 | T1 | vert, jaune, rouge | étoile, carré, rond | carré rouge | carré rouge : ligne 3, colonne 2 |
| D4-07 | T2 | bleu, rouge, vert | cœur, carré, étoile | étoile verte, carré vert | étoile verte : ligne 3, colonne 3 ; carré vert : ligne 3, colonne 2 |
| D4-08 | T2 | vert, jaune, bleu | étoile, cœur, carré | étoile verte, étoile jaune | étoile verte : ligne 1, colonne 1 ; étoile jaune : ligne 2, colonne 1 |
| D4-09 | T2 | bleu, rouge, vert | rond, étoile, carré | rond bleu, étoile bleue | rond bleu : ligne 1, colonne 1 ; étoile bleue : ligne 1, colonne 2 |
| D4-10 | T2 | jaune, vert, rouge | rond, étoile, cœur | étoile rouge, étoile verte | étoile rouge : ligne 3, colonne 2 ; étoile verte : ligne 2, colonne 2 |
| D4-11 | T2 | rouge, jaune, vert | cœur, étoile, carré | étoile rouge, carré rouge | étoile rouge : ligne 1, colonne 2 ; carré rouge : ligne 1, colonne 3 |
| D4-12 | T2 | rouge, jaune, bleu | cœur, rond, étoile | étoile bleue, étoile rouge | étoile bleue : ligne 3, colonne 3 ; étoile rouge : ligne 1, colonne 3 |
| D4-13 | T3 | vert, bleu, jaune | cœur, étoile, carré | étoile bleue, étoile jaune, carré bleu | étoile bleue : ligne 2, colonne 2 ; étoile jaune : ligne 3, colonne 2 ; carré bleu : ligne 2, colonne 3 |
| D4-14 | T3 | rouge, bleu, vert | cœur, étoile, rond | rond bleu, étoile rouge, rond rouge | rond bleu : ligne 2, colonne 3 ; étoile rouge : ligne 1, colonne 2 ; rond rouge : ligne 1, colonne 3 |
| D4-15 | T3 | vert, rouge, jaune | carré, rond, cœur | carré vert, carré rouge, cœur vert | carré vert : ligne 1, colonne 1 ; carré rouge : ligne 2, colonne 1 ; cœur vert : ligne 1, colonne 3 |
| D4-16 | T3 | rouge, jaune, vert | carré, rond, cœur | rond rouge, rond jaune, cœur rouge | rond rouge : ligne 1, colonne 2 ; rond jaune : ligne 2, colonne 2 ; cœur rouge : ligne 1, colonne 3 |
| D4-17 | T3 | rouge, vert, bleu | rond, cœur, étoile | étoile verte, étoile bleue, cœur vert | étoile verte : ligne 2, colonne 3 ; étoile bleue : ligne 3, colonne 3 ; cœur vert : ligne 2, colonne 2 |
| D4-18 | T3 | vert, rouge, bleu | rond, carré, étoile | étoile rouge, rond rouge, rond vert | étoile rouge : ligne 2, colonne 3 ; rond rouge : ligne 2, colonne 1 ; rond vert : ligne 1, colonne 1 |
| D4-19 | T4 | bleu, jaune, vert | carré, étoile, cœur | cœur jaune, étoile bleue, étoile jaune, étoile verte, carré bleu, cœur bleu | étoile bleue (ligne 1, colonne 2) |
| D4-20 | T4 | bleu, rouge, vert | étoile, cœur, carré | cœur rouge, carré vert, carré rouge, carré bleu, étoile bleue, étoile rouge | carré rouge (ligne 2, colonne 3) |
| D4-21 | T4 | rouge, jaune, vert | étoile, carré, rond | carré vert, rond vert, étoile jaune, étoile verte, étoile rouge, carré jaune | étoile verte (ligne 3, colonne 1) |
| D4-22 | T4 | vert, rouge, jaune | étoile, carré, rond | rond rouge, carré vert, étoile jaune, carré rouge, carré jaune, étoile rouge | carré rouge (ligne 2, colonne 2) |
| D4-23 | T4 | jaune, rouge, vert | cœur, carré, rond | rond jaune, rond vert, cœur jaune, carré jaune, rond rouge, cœur vert | rond jaune (ligne 1, colonne 3) |
| D4-24 | T4 | rouge, bleu, jaune | étoile, rond, cœur | cœur jaune, cœur rouge, étoile jaune, cœur bleu, rond jaune, rond rouge | cœur jaune (ligne 3, colonne 3) |
| D4-25 | T5 | vert, rouge, jaune | carré, cœur, rond | cœur vert en 1-2, carré rouge en 2-1, cœur rouge en 2-2, cœur jaune en 3-2, rond vert en 3-3 | rond vert : de 3-3 à 1-3 |
| D4-26 | T5 | vert, rouge, bleu | cœur, carré, étoile | cœur vert en 1-1, étoile verte en 1-3, carré rouge en 2-2, étoile rouge en 2-3, étoile bleue en 3-1 | étoile bleue : de 3-1 à 3-3 |
| D4-27 | T5 | rouge, vert, jaune | étoile, rond, cœur | étoile rouge en 1-1, rond vert en 2-2, cœur vert en 2-3, étoile jaune en 3-1, rond rouge en 3-2 | rond rouge : de 3-2 à 1-2 |
| D4-28 | T5 | bleu, vert, jaune | étoile, carré, cœur | étoile bleue en 1-1, cœur bleu en 1-3, carré vert en 2-2, étoile verte en 2-3, cœur jaune en 3-3 | étoile verte : de 2-3 à 2-1 |
| D4-29 | T5 | vert, rouge, bleu | étoile, carré, rond | carré rouge en 1-2, rond vert en 1-3, rond rouge en 2-3, étoile bleue en 3-1, rond bleu en 3-3 | carré rouge : de 1-2 à 2-2 |
| D4-30 | T5 | vert, jaune, rouge | cœur, étoile, carré | cœur vert en 1-1, étoile jaune en 2-3, cœur rouge en 3-1, étoile rouge en 3-2, carré rouge en 3-3 | étoile jaune : de 2-3 à 2-2 |
| D4-31 | R | bleu, vert | étoile, carré | étoile verte | étoile verte : ligne 2, colonne 1 |
| D4-32 | R | rouge, jaune | carré, rond | rond rouge | rond rouge : ligne 1, colonne 2 |
| D4-33 | R | vert, jaune | cœur, carré | cœur jaune | cœur jaune : ligne 2, colonne 1 |
| D4-34 | R | jaune, bleu | étoile, carré | carré bleu | carré bleu : ligne 2, colonne 2 |

T1 : neuf cases, une pierre. T2 : neuf cases, deux pierres de même couleur ou de même forme. T3 : neuf cases, trois pierres ; une couleur et une forme reviennent. T4 : coffret rempli, sans repère, une case vide, six choix. T5 : cinq pierres déjà rangées, une seule dans la mauvaise case. R : quatre cases, une pierre.
Prérequis : T2 après T1 ; T3 après T2 ; T4 après T3 ; T5 après T3. Repli : T5 → T3 ; T4 → T3 ; T3 → T2 ; T2 → T1 ; T1 → R.
Si A3 de la mission 10 n'est pas réussi toute seule, commencer en R.
T5 : l'erreur porte une fois sur la couleur, une fois sur la forme. Trouver la pierre et la ranger sont enregistrés séparément. Toutes les autres pierres sont justes et la bonne case est libre.
T1, T4 et R valident dès la réponse ; T2 et T3 ont une coche ; T5 valide après le rangement.
Suivi : tri.two_criteria, avec le palier. Une erreur de ligne (couleur) est distinguée d'une erreur de colonne (forme).
Démonstration T1, avec des lunes et des fleurs violettes et orange : « Elle est violette : cette ligne. C'est une lune : cette colonne. Elles se croisent ici. »
Correction : la ligne s'éclaire, puis la colonne, puis la case où elles se croisent.
Au nouvel essai de T1 à T3, toucher une pierre éclaire sa ligne, puis sa colonne. Cette aide n'existe pas au premier essai.

## 8. D5 — La rivière
Mila traverse la rivière en sautant. À chaque saut, trois pierres portent un chiffre : l'enfant touche celle qui vient après. Dans le tableau, les sauts sont séparés par « / » et les pierres sont données de haut en bas.
| ID | Niveau | Phrase pour l'adulte | Pierres à chaque saut | Points sous les chiffres | Bon chemin |
|---|---|---|---|---|---|
| D5-01 | G1 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 3 1 / 3 1 2 / 2 3 1 | non | 1 puis 2 puis 3 |
| D5-02 | G1 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 3 1 / 1 2 3 / 2 3 1 | non | 1 puis 2 puis 3 |
| D5-03 | G1 | Aide Mila à traverser en comptant. Elle commence par le un. | 1 2 3 / 3 1 2 / 2 1 3 | non | 1 puis 2 puis 3 |
| D5-04 | G1 | Aide Mila à traverser en comptant. Elle commence par le un. | 1 3 2 / 1 2 3 / 1 2 3 | non | 1 puis 2 puis 3 |
| D5-05 | G1 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 3 1 / 2 1 3 / 3 1 2 | non | 1 puis 2 puis 3 |
| D5-06 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 1 2 4 / 3 2 1 / 3 2 4 / 4 3 2 | non | 1 puis 2 puis 3 puis 4 |
| D5-07 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 1 3 4 / 4 2 1 / 3 2 4 / 3 1 4 | non | 1 puis 2 puis 3 puis 4 |
| D5-08 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 4 1 / 4 2 1 / 3 4 1 / 1 3 4 | non | 1 puis 2 puis 3 puis 4 |
| D5-09 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 1 3 / 1 2 4 / 3 4 1 / 1 4 2 | non | 1 puis 2 puis 3 puis 4 |
| D5-10 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 4 3 1 / 1 3 2 / 1 3 4 / 4 3 1 | non | 1 puis 2 puis 3 puis 4 |
| D5-11 | G2 | Aide Mila à traverser en comptant. Elle commence par le un. | 2 4 1 / 2 1 4 / 3 1 2 / 2 3 4 | non | 1 puis 2 puis 3 puis 4 |
| D5-12 | G3 | Mila revient en comptant à l'envers. Elle commence par le trois. | 2 3 1 / 2 1 3 / 2 1 3 | non | 3 puis 2 puis 1 |
| D5-13 | G3 | Mila revient en comptant à l'envers. Elle commence par le trois. | 1 2 3 / 3 2 1 / 3 2 1 | non | 3 puis 2 puis 1 |
| D5-14 | G3 | Mila revient en comptant à l'envers. Elle commence par le trois. | 3 1 2 / 3 1 2 / 3 1 2 | non | 3 puis 2 puis 1 |
| D5-15 | G3 | Mila revient en comptant à l'envers. Elle commence par le trois. | 1 2 3 / 2 1 3 / 1 3 2 | non | 3 puis 2 puis 1 |
| D5-16 | G4 | Mila revient en comptant à l'envers. Elle commence par le quatre. | 1 4 2 / 2 3 4 / 4 3 2 / 3 4 1 | non | 4 puis 3 puis 2 puis 1 |
| D5-17 | G4 | Mila revient en comptant à l'envers. Elle commence par le quatre. | 4 1 3 / 3 1 4 / 2 4 1 / 4 2 1 | non | 4 puis 3 puis 2 puis 1 |
| D5-18 | G4 | Mila revient en comptant à l'envers. Elle commence par le quatre. | 1 3 4 / 1 3 4 / 3 2 4 / 1 4 2 | non | 4 puis 3 puis 2 puis 1 |
| D5-19 | G4 | Mila revient en comptant à l'envers. Elle commence par le quatre. | 3 4 1 / 1 2 3 / 1 2 4 / 1 3 4 | non | 4 puis 3 puis 2 puis 1 |
| D5-20 | G4 | Mila revient en comptant à l'envers. Elle commence par le quatre. | 4 1 3 / 4 2 3 / 3 2 1 / 2 4 1 | non | 4 puis 3 puis 2 puis 1 |
| D5-21 | R | Aide Mila à traverser en comptant. Elle commence par le un. | 2 1 3 / 2 3 1 / 1 3 2 | oui | 1 puis 2 puis 3 |
| D5-22 | R | Aide Mila à traverser en comptant. Elle commence par le un. | 1 2 3 / 3 1 2 / 3 1 2 | oui | 1 puis 2 puis 3 |
| D5-23 | R | Aide Mila à traverser en comptant. Elle commence par le un. | 2 3 1 / 2 3 1 / 3 2 1 | oui | 1 puis 2 puis 3 |

G1 : de 1 à 3. G2 : de 1 à 4. G3 : à l'envers, de 3 à 1. G4 : à l'envers, de 4 à 1. R : de 1 à 3, avec points.
Prérequis : chaque palier après le précédent. Repli : G4 → G3 ; G3 → G2 ; G2 → G1 ; G1 → R.
Compter à l'envers est difficile à cet âge : G3 et G4 sont une extension. Y rester bloquée n'est pas un retard.
Suivi : num.digit.order, avec le sens ; R en num.count. Chaque saut est enregistré séparément.
Une pierre choisie par saut, modifiable ; coche active quand tous les sauts sont choisis. Puis Mila saute.
Démonstration G1, sur deux sauts : « Un… puis deux. Je touche le 1, puis le 2. » Démonstration G3 : « Deux… puis un. »
Correction : Mila refait le chemin de l'enfant et s'arrête au premier écart : « Après le un, c'est le deux. » Puis le bon chemin.

## 9. D6 — Les cachettes
Des coffres ouverts montrent leur trésor. L'enfant regarde aussi longtemps qu'elle veut, puis touche le dragon : les coffres se ferment. Elle retrouve le trésor demandé.
Phrase de départ : « Regarde bien où sont les trésors. Quand tu es prête, touche le dragon. » La question de la ligne n'est posée qu'après la fermeture.
| ID | Niveau | Coffres, de gauche à droite | Question | Attendu |
|---|---|---|---|---|
| D6-01 | Z1 | bague, miroir, coquillage | Où est la bague ? | bague : coffre 1 |
| D6-02 | Z1 | coupe, miroir, bague | Où est le miroir ? | miroir : coffre 2 |
| D6-03 | Z1 | clé, coquillage, coupe | Où est la coupe ? | coupe : coffre 3 |
| D6-04 | Z1 | couronne, coquillage, plume | Où est la plume ? | plume : coffre 3 |
| D6-05 | Z1 | couronne, plume, miroir | Où est la couronne ? | couronne : coffre 1 |
| D6-06 | Z2 | plume, couronne, miroir, clé | Où est la plume ? | plume : coffre 1 |
| D6-07 | Z2 | couronne, clé, coquillage, coupe | Où est la coupe ? | coupe : coffre 4 |
| D6-08 | Z2 | miroir, clé, coquillage, coupe | Où est la clé ? | clé : coffre 2 |
| D6-09 | Z2 | clé, miroir, couronne, coupe | Où est la couronne ? | couronne : coffre 3 |
| D6-10 | Z2 | plume, coquillage, bague, couronne | Où est la bague ? | bague : coffre 3 |
| D6-11 | Z2 | coupe, miroir, couronne, coquillage | Où est le miroir ? | miroir : coffre 2 |
| D6-12 | Z3 | couronne, coupe, coquillage, miroir | Où sont la couronne et le miroir ? | couronne : coffre 1 ; miroir : coffre 4 |
| D6-13 | Z3 | clé, miroir, couronne, coupe | Où sont le miroir et la couronne ? | miroir : coffre 2 ; couronne : coffre 3 |
| D6-14 | Z3 | coupe, plume, bague, miroir | Où sont la plume et le miroir ? | plume : coffre 2 ; miroir : coffre 4 |
| D6-15 | Z3 | coupe, miroir, bague, coquillage | Où sont le coquillage et la bague ? | coquillage : coffre 4 ; bague : coffre 3 |
| D6-16 | Z3 | plume, clé, miroir, coupe | Où sont la plume et la coupe ? | plume : coffre 1 ; coupe : coffre 4 |
| D6-17 | R | miroir, vide, vide | Où est le miroir ? | miroir : coffre 1 |
| D6-18 | R | vide, vide, coupe | Où est la coupe ? | coupe : coffre 3 |
| D6-19 | R | vide, couronne, vide | Où est la couronne ? | couronne : coffre 2 |

Z1 : trois coffres. Z2 : quatre coffres. Z3 : quatre coffres, deux trésors à retrouver. R : trois coffres, un seul trésor.
Les coffres ne bougent jamais. Les places sont comptées de gauche à droite.
Prérequis : chaque palier après le précédent. Repli : Z3 → Z2 ; Z2 → Z1 ; Z1 → R.
Suivi : log.recall, avec la cible « place » et le nombre de coffres, distincte de « qui a disparu » (M08).
Z1, Z2 et R valident au toucher. Z3 : coche active quand deux coffres sont choisis ; les deux trésors sont demandés ensemble, l'ordre ne compte pas.
Démonstration : trois coffres, un cœur au milieu : « Le cœur est au milieu. Je ferme. Il est toujours au milieu. »
Correction : le coffre choisi s'ouvre, puis le bon : « Ici, c'est la clé. La bague est là. »

## 10. Images
Trois images à fournir (prompt séparé, le même que pour M10) : introduction, puzzle, planche de six trésors. Réutilisés : petit dragon (M07), coffre ouvert et fermé, coquillage (M05), couronne (M03), licorne compagnon. Dessinés par le jeu : bourses, pierres, dalles, coffret, chiffres, points, rivière, couronne de dragon à porter.
La couronne à retrouver en D6 est celle de M03 ; la couronne de dragon, récompense, n'apparaît qu'à la fin.

## 11. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, couronne gagnée une fois ; données de Milo et de M01 à M10 inchangées ; anciennes sauvegardes toujours valables.
- Banques identiques aux tableaux (157 items, vérifié par test).
- Tests : aucun chiffre ni collection au-delà de 4 ; jamais autant de bourses que de coffres en D1 ; aucun modèle en double en D2 ; une seule case juste par pierre et une seule pierre mal rangée en D4 ; chaque saut contient le bon chiffre une seule fois en D5 ; une réussite « avec aide » ne fait monter aucun palier.
- Couronne visible dans les trois poses de Mila, au repaire et dans la chorégraphie (`src/hero-show.mjs`) ; jamais portée en même temps que le diadème.
- La mission de révision reprend les items de M11. Mission fermée tant que la mission 10 n'est pas terminée.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier S4, M5, T5 et G2 ; captures pendant le glissé.
- À observer : part de « toute seule » en D2 et D4, chiffre confondu, coffre fermé trop difficile.
