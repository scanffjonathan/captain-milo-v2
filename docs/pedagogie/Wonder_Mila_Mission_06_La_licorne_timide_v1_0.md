# Wonder Mila — Mission 06 : La licorne timide
Version 1.0 — 23 décembre 2026 — conçue par Claude avec le créateur, qui a validé l'histoire et les six défis. Banques détaillées à relire. Programmée et publiée le même jour ; les points ajustés pendant la programmation sont signalés « (programmation) ».

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.7, référentiel v1.0, cahier des charges v1.1, fiches M01 à M05. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Conçue sans export, à la demande du créateur. Son retour sert de repère : les exercices simples sont devenus trop faciles pour cette enfant.
Décisions du créateur pour cette mission (23 décembre 2026) :
- consignes à deux actions croisant forme et couleur ; jusqu'à 5 objets par bol, de plusieurs sortes. Pour M06, elles priment sur le démarrage à 1–3 objets et sur le caractère facultatif de 4 et 5 ;
- écartés : associer un objet à son usage, trouver ce qui manque, au-dessus/au-dessous, jugés trop simples ou peu pertinents ;
- chiffres écrits reportés.

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Dans la forêt enchantée vit une petite licorne. Elle aimerait avoir une amie, mais elle est très timide : dès qu'on approche, elle se cache ! Wonder Mila a une idée : elle va avancer tout doucement, lui préparer un goûter et prendre soin d'elle. Tu viens l'aider ? »
Fin : « Bravo ! La petite licorne n'a plus peur. Elle s'envole avec Wonder Mila au-dessus des nuages, puis elle pose sa tête sur son épaule. Elle a trouvé son amie ! »
La licorne n'est ni perdue ni séparée de sa famille : l'histoire explique pourquoi elle reste avec Mila.
Six défis × 3 items = 18 items évalués, démonstrations hors score, 5 à 10 minutes, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon. Récompense : la licorne compagnon, gagnée quand les six défis sont terminés, puis nommée par l'enfant (`docs/COMPAGNONS.md`). L'écran de fin annonce « Nouveau compagnon ! ». Pas de gadget à porter.

## 2. Objectifs
| Défi | Déjà rencontré | Nouveauté de M06 | Mécanique | Notions |
|---|---|---|---|---|
| D1 Le pont | formes et couleurs (M04), « sur », consigne double (M04, M05) | forme et couleur à la fois, pour la pièce et pour sa place | `place_many` (nouvelle, étend `place_two`) | for.recognize, lan.instruction.two |
| D2 Le goûter | constituer une quantité (M03, M05) | plusieurs aliments, deux bols, jusqu'à 5 | `distribute_kinds` (nouvelle, étend `distribute`) | num.make, lan.instruction.two |
| D3 La cachette | derrière (M02), tailles, couleurs | croiser des indices, comprendre « ne pas » | select_one | log.clues (nouvelle) |
| D4 Le chemin | aucun équivalent | suivre puis prévoir un trajet | `path` (nouvelle) | esp.path (nouvelle) |
| D5 La cabane | tri par un critère | tableau à deux entrées | `place_many`, select_one | tri.two_criteria |
| D6 L'arc-en-ciel | suites de couleurs visibles | refaire une suite de mémoire | `sequence` (nouvelle, étend `order`) | mot.copy, cible « mémoire » |

Une seule notion primaire par item. `log.clues` et `esp.path` sont ajoutées au référentiel (v1.1) et à `mila-notions.mjs`. (Programmation) D2 : la notion primaire est lan.instruction.two pour G1 à G3, num.make en secondaire ; num.make devient primaire en R. Aucune lecture nécessaire.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M06-`. Aucun item évalué n'est généré. Propositions, réserves et cachettes sont mélangées à chaque présentation ; la répétition de position est permise.
- Un palier s'ouvre après deux premiers essais autonomes réussis de suite sur ses prérequis ; deux erreurs de suite mènent au repli indiqué ; une réussite au repli rouvre le palier ; une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise : seuils du référentiel §4 inchangés.
- Correction en deux temps au pont, au goûter et à la cabane : « Ta réponse », puis « La bonne réponse ». Au chemin, Mila refait d'abord le trajet de l'enfant ; à l'arc-en-ciel, les deux restent côte à côte.
- Première erreur : explication concrète, puis nouvel essai du même item, compté comme guidé. Seconde erreur : la bonne réponse est montrée et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. L'adulte peut la redire. Pas de pause, de bouton répéter, de chronomètre ni de chiffre affiché.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste repositionnable jusqu'à la coche ; aucun retour avant elle.
- Coche inactive tant que la réponse n'est pas interprétable. Elle ne révèle jamais combien d'actions ou d'objets sont attendus : D1 et D2, un élément posé suffit.
- Consignes à plusieurs actions : chaque partie de la réponse est enregistrée séparément, afin de distinguer une erreur de forme, de couleur, de quantité ou de place, et une partie oubliée. Une partie oubliée peut venir de la mémoire : elle n'est pas comptée comme une erreur de la notion correspondante, mais l'item reste non réussi.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.

## 4. D1 — Le pont
De grandes pierres forment le pont, chacune avec sa forme et sa couleur. L'enfant pose de plus petites formes dessus. La scène est vue de face : la forme posée repose sur le haut de la pierre, elle n'est jamais dessinée à l'intérieur (demande du créateur, 23 décembre 2026). Une pierre accepte n'importe quelle pièce, et une seule.
Notation : C carré, O rond, T triangle, L rectangle ; r rouge, b bleu, j jaune, v vert. « Cr » : carré rouge.
Pour chaque pièce et chaque pierre demandée, hors R, il existe toujours une proposition de même forme mais d'une autre couleur, et une autre de même couleur mais d'une autre forme. Carré et rectangle ne sont jamais proposés ensemble dans la même réserve ni sur le même pont. Le rectangle est nettement allongé (2 pour 1).
| ID | Niveau | Phrase pour l'adulte | Formes à poser | Pierres du pont | Attendu |
|---|---|---|---|---|---|
| D1-01 | P1 | Pose le carré rouge sur le triangle vert. | Cr,Cb,Or,Tj | Tv,Tb,Lv | Cr sur Tv |
| D1-02 | P1 | Pose le rond jaune sur le rectangle bleu. | Oj,Or,Cj,Tv | Lb,Lv,Tb | Oj sur Lb |
| D1-03 | P1 | Pose le triangle bleu sur le rond rouge. | Tb,Tv,Cb,Oj | Or,Oj,Tr | Tb sur Or |
| D1-04 | P1 | Pose le rectangle vert sur le carré jaune. | Lv,Lr,Tv,Ob | Cj,Cb,Oj | Lv sur Cj |
| D1-05 | P1 | Pose le rond bleu sur le triangle rouge. | Ob,Ov,Tb,Cj | Tr,Tj,Or | Ob sur Tr |
| D1-06 | P1 | Pose le carré vert sur le rond jaune. | Cv,Cr,Ov,Tb | Oj,Ob,Tj | Cv sur Oj |
| D1-07 | P1 | Pose le triangle jaune sur le rectangle rouge. | Tj,Tb,Oj,Lv | Lr,Lb,Or | Tj sur Lr |
| D1-08 | P1 | Pose le rectangle rouge sur le rond bleu. | Lr,Lj,Or,Tv | Ob,Ov,Tb | Lr sur Ob |
| D1-09 | P2 | Pose le carré rouge sur le triangle vert et le rond jaune sur le rectangle bleu. | Cr,Oj,Cj,Or,Tb,Cv | Tv,Lb,Tb,Lv | Cr sur Tv ; Oj sur Lb |
| D1-10 | P2 | Pose le triangle bleu sur le rond rouge et le carré jaune sur le rectangle vert. | Tb,Cj,Tj,Cb,Or,Tv | Or,Lv,Ov,Lr | Tb sur Or ; Cj sur Lv |
| D1-11 | P2 | Pose le rond vert sur le carré bleu et le triangle rouge sur le rond jaune. | Ov,Tr,Or,Tv,Cb,Oj | Cb,Oj,Cj,Ob | Ov sur Cb ; Tr sur Oj |
| D1-12 | P2 | Pose le rectangle bleu sur le rond jaune et le triangle vert sur le carré rouge. | Lb,Tv,Lv,Tb,Or,Tj | Oj,Cr,Or,Cj | Lb sur Oj ; Tv sur Cr |
| D1-13 | P2 | Pose le carré bleu sur le triangle jaune et le rond rouge sur le rond vert. | Cb,Or,Cr,Ob,Tv,Cj | Tj,Ov,Tv,Oj | Cb sur Tj ; Or sur Ov |
| D1-14 | P2 | Pose le rond jaune sur le triangle rouge et le rectangle vert sur le carré bleu. | Oj,Lv,Ov,Lj,Tb,Or | Tr,Cb,Tb,Cr | Oj sur Tr ; Lv sur Cb |
| D1-15 | P2 | Pose le triangle jaune sur le rectangle bleu et le carré rouge sur le rond rouge. | Tj,Cr,Tr,Cj,Ob,Cv | Lb,Or,Lr,Ob | Tj sur Lb ; Cr sur Or |
| D1-16 | P2 | Pose le rectangle rouge sur le triangle bleu et le rond bleu sur le carré vert. | Lr,Ob,Lb,Or,Tj,Ov | Tb,Cv,Tv,Cb | Lr sur Tb ; Ob sur Cv |
| D1-17 | P3 | Pose un carré rouge sur le triangle vert et un carré rouge sur le rectangle bleu. | Cr,Cr,Cb,Or,Cv,Tj | Tv,Lb,Tb,Lv | Cr sur Tv ; Cr sur Lb |
| D1-18 | P3 | Pose un rond jaune sur le carré bleu et un rond jaune sur le triangle rouge. | Oj,Oj,Or,Cj,Tb,Ov | Cb,Tr,Cr,Tb | Oj sur Cb ; Oj sur Tr |
| D1-19 | P3 | Pose un triangle bleu sur le rond vert et un triangle bleu sur le rectangle jaune. | Tb,Tb,Tv,Cb,Oj,Tr | Ov,Lj,Oj,Lv | Tb sur Ov ; Tb sur Lj |
| D1-20 | P3 | Pose un carré rouge sur le triangle vert et un autre sur le rectangle bleu, puis le rond jaune sur le triangle bleu. | Cr,Cr,Oj,Cj,Or,Cb,Tv | Tv,Lb,Tb,Lv | Cr sur Tv ; Cr sur Lb ; Oj sur Tb |
| D1-21 | P3 | Pose un triangle bleu sur le rond rouge et un autre sur le carré jaune, puis le rond vert sur le carré rouge. | Tb,Tb,Ov,Tv,Ob,Cr,Oj | Or,Cj,Cr,Oj | Tb sur Or ; Tb sur Cj ; Ov sur Cr |
| D1-22 | P3 | Pose un rectangle vert sur le rond bleu et un autre sur le triangle rouge, puis le rond jaune sur le triangle bleu. | Lv,Lv,Oj,Lj,Ov,Tr,Lb | Ob,Tr,Tb,Or | Lv sur Ob ; Lv sur Tr ; Oj sur Tb |
| D1-23 | R | Pose le carré rouge sur le triangle vert. | Cr,Ob | Tv,Lj | Cr sur Tv |
| D1-24 | R | Pose le rond jaune sur le carré bleu. | Oj,Tv | Cb,Tr | Oj sur Cb |
| D1-25 | R | Pose le triangle bleu sur le rond jaune. | Tb,Cr | Oj,Lv | Tb sur Oj |
| D1-26 | R | Pose le rectangle vert sur le rond rouge. | Lv,Tj | Or,Cb | Lv sur Or |

P1 : une action. P2 : deux actions. P3 : la même pièce à deux endroits, puis trois actions. R : une action, propositions qui diffèrent par la forme et par la couleur.
Prérequis : P2 après P1 ; P3 après P2. Repli : P3 → P2 ; P2 → P1 ; P1 → R. Preuve acceptée pour P1 : consigne double réussie en M04 ou M05. L'enfant qui les réussit déjà commence donc en P2, après la démonstration.
Démonstration : « Pose le rond vert sur le carré rouge. » La pièce est posée, puis la coche touchée.
Correction : la partie fausse est nommée, par exemple « Sur le triangle vert, il faut le carré rouge, pas le carré bleu. »

## 5. D2 — Le goûter
Deux bols, un vert et un jaune, et une corbeille par sorte d'aliment. Chaque corbeille est inépuisable : prendre une fraise en laisse toujours autant, donc la réserve ne donne aucun indice sur la quantité. Un aliment se retire du bol en le ressortant. Un bol accepte plus de 5 objets, sans signal ; (programmation) au-delà de 9, un aliment de plus n'est pas ajouté, faute de place. Les aliments restent tous visibles dans le bol.
| ID | Niveau | Phrase pour l'adulte | Aliments proposés | Attendu |
|---|---|---|---|---|
| D2-01 | G1 | Mets deux fraises et une pomme dans le bol vert. | fraise, pomme, banane, œuf | bol vert : 2 fraises, 1 pomme ; bol jaune : vide |
| D2-02 | G1 | Mets deux œufs et une banane dans le bol jaune. | œuf, banane, poire, pomme | bol jaune : 2 œufs, 1 banane ; bol vert : vide |
| D2-03 | G1 | Mets une carotte et deux poires dans le bol vert. | carotte, poire, fraise, banane | bol vert : 1 carotte, 2 poires ; bol jaune : vide |
| D2-04 | G1 | Mets deux pommes et une fraise dans le bol jaune. | pomme, fraise, carotte, œuf | bol jaune : 2 pommes, 1 fraise ; bol vert : vide |
| D2-05 | G1 | Mets deux bananes et un œuf dans le bol vert. | banane, œuf, carotte, poire | bol vert : 2 bananes, 1 œuf ; bol jaune : vide |
| D2-06 | G1 | Mets une poire et deux carottes dans le bol jaune. | poire, carotte, pomme, fraise | bol jaune : 1 poire, 2 carottes ; bol vert : vide |
| D2-07 | G2 | Mets deux fraises et une pomme dans le bol vert, et un œuf dans le bol jaune. | fraise, pomme, œuf, banane | bol vert : 2 fraises, 1 pomme ; bol jaune : 1 œuf |
| D2-08 | G2 | Mets deux carottes et une banane dans le bol jaune, et une poire dans le bol vert. | carotte, banane, poire, fraise | bol jaune : 2 carottes, 1 banane ; bol vert : 1 poire |
| D2-09 | G2 | Mets deux œufs et une poire dans le bol vert, et deux pommes dans le bol jaune. | œuf, poire, pomme, carotte | bol vert : 2 œufs, 1 poire ; bol jaune : 2 pommes |
| D2-10 | G2 | Mets une fraise et deux bananes dans le bol jaune, et deux carottes dans le bol vert. | fraise, banane, carotte, pomme | bol jaune : 1 fraise, 2 bananes ; bol vert : 2 carottes |
| D2-11 | G2 | Mets deux pommes et une carotte dans le bol vert, et deux fraises dans le bol jaune. | pomme, carotte, fraise, œuf | bol vert : 2 pommes, 1 carotte ; bol jaune : 2 fraises |
| D2-12 | G2 | Mets deux poires et un œuf dans le bol jaune, et une banane dans le bol vert. | poire, œuf, banane, fraise | bol jaune : 2 poires, 1 œuf ; bol vert : 1 banane |
| D2-13 | G2 | Mets une banane et deux fraises dans le bol vert, et une banane dans le bol jaune. | banane, fraise, œuf, poire | bol vert : 1 banane, 2 fraises ; bol jaune : 1 banane |
| D2-14 | G2 | Mets une pomme et deux œufs dans le bol jaune, et deux pommes dans le bol vert. | pomme, œuf, carotte, banane | bol jaune : 1 pomme, 2 œufs ; bol vert : 2 pommes |
| D2-15 | G3 | Mets trois fraises et deux bananes dans le bol vert, et deux œufs dans le bol jaune. | fraise, banane, œuf, pomme, poire | bol vert : 3 fraises, 2 bananes ; bol jaune : 2 œufs |
| D2-16 | G3 | Mets quatre carottes et une pomme dans le bol jaune, et deux bananes dans le bol vert. | carotte, pomme, banane, fraise, œuf | bol jaune : 4 carottes, 1 pomme ; bol vert : 2 bananes |
| D2-17 | G3 | Mets trois œufs et une poire dans le bol vert, et trois fraises dans le bol jaune. | œuf, poire, fraise, carotte, banane | bol vert : 3 œufs, 1 poire ; bol jaune : 3 fraises |
| D2-18 | G3 | Mets deux pommes et trois poires dans le bol jaune, et trois carottes dans le bol vert. | pomme, poire, carotte, fraise, banane | bol jaune : 2 pommes, 3 poires ; bol vert : 3 carottes |
| D2-19 | G3 | Mets une banane et quatre fraises dans le bol vert, et deux bananes dans le bol jaune. | banane, fraise, poire, œuf, pomme | bol vert : 1 banane, 4 fraises ; bol jaune : 2 bananes |
| D2-20 | G3 | Mets deux œufs et deux carottes dans le bol jaune, et quatre pommes dans le bol vert. | œuf, carotte, pomme, poire, fraise | bol jaune : 2 œufs, 2 carottes ; bol vert : 4 pommes |
| D2-21 | R | Mets deux fraises dans le bol vert. | fraise, banane | bol vert : 2 fraises ; bol jaune : vide |
| D2-22 | R | Mets trois œufs dans le bol jaune. | œuf, pomme | bol jaune : 3 œufs ; bol vert : vide |
| D2-23 | R | Mets une carotte dans le bol vert. | carotte, poire | bol vert : 1 carotte ; bol jaune : vide |
| D2-24 | R | Mets deux pommes dans le bol jaune. | pomme, carotte | bol jaune : 2 pommes ; bol vert : vide |

G1 : deux sortes dans un bol. G2 : deux sortes dans un bol, une sorte dans l'autre, 1 ou 2 de chaque. G3 : jusqu'à 5 objets par bol. R : une seule sorte, un seul bol.
Prérequis : G2 après G1 ; G3 après G2. Repli : G3 → G2 ; G2 → G1 ; G1 → R. Preuve acceptée pour G1 : « constituer trois » réussi en M03 ou M05. L'enfant qui le réussit déjà commence donc en G2, après la démonstration.
Démonstration : « Mets une poire et une fraise dans le bol jaune. »
Correction : le bon contenu est montré dans chaque bol (ajouts en halo, surplus estompé) et l'écart est dit : « Il manque une banane dans le bol jaune. » À partir de trois écarts, le contenu attendu est redit en entier.

## 6. D3 — La cachette
Scène fixe : des maisons, des arbres et des champignons, chacun rouge ou bleu, grand ou petit (rapport 0,55 et 1). Pour les maisons, la couleur est celle du toit. (Programmation) Toucher une cachette valide aussitôt, sans coche, comme dans tous les choix d'images de Mila ; la licorne en sort si la réponse est juste. Rien ne dépasse avant la réponse.
Dans chaque item hors R, une seule cachette convient et chaque indice est nécessaire.
| ID | Niveau | Phrase pour l'adulte | Cachettes | Réponse |
|---|---|---|---|---|
| D3-01 | Q1 | La licorne se cache derrière une grande maison. Où est-elle ? | grande maison rouge, petite maison bleue, grand arbre rouge, petit champignon bleu | grande maison rouge |
| D3-02 | Q1 | La licorne se cache derrière un arbre bleu. Où est-elle ? | grand arbre bleu, grand arbre rouge, petite maison bleue, petit champignon rouge | grand arbre bleu |
| D3-03 | Q1 | La licorne se cache derrière un petit champignon. Où est-elle ? | petit champignon rouge, grand champignon bleu, petit arbre rouge, grande maison bleue | petit champignon rouge |
| D3-04 | Q1 | La licorne se cache derrière une maison au toit rouge. Où est-elle ? | petite maison rouge, petite maison bleue, grand arbre rouge, grand champignon rouge | petite maison rouge |
| D3-05 | Q1 | La licorne se cache derrière un grand arbre. Où est-elle ? | grand arbre bleu, petit arbre rouge, grande maison rouge, petit champignon bleu | grand arbre bleu |
| D3-06 | Q1 | La licorne se cache derrière un champignon bleu. Où est-elle ? | petit champignon bleu, petit champignon rouge, grande maison bleue, petit arbre rouge | petit champignon bleu |
| D3-07 | Q2 | La licorne se cache derrière une petite maison au toit rouge. Où est-elle ? | petite maison rouge, grande maison rouge, petite maison bleue, petit arbre rouge, grand champignon rouge, grand arbre bleu | petite maison rouge |
| D3-08 | Q2 | La licorne se cache derrière un grand arbre bleu. Où est-elle ? | grand arbre bleu, petit arbre bleu, grand arbre rouge, grande maison bleue, petit champignon rouge, petit champignon bleu | grand arbre bleu |
| D3-09 | Q2 | La licorne se cache derrière un grand champignon rouge. Où est-elle ? | grand champignon rouge, petit champignon rouge, grand champignon bleu, grande maison rouge, petit arbre bleu, petite maison bleue | grand champignon rouge |
| D3-10 | Q2 | La licorne se cache derrière une petite maison au toit bleu. Où est-elle ? | petite maison bleue, grande maison bleue, petite maison rouge, petit champignon bleu, grand arbre rouge, grand champignon rouge | petite maison bleue |
| D3-11 | Q2 | La licorne se cache derrière un petit arbre rouge. Où est-elle ? | petit arbre rouge, grand arbre rouge, petit arbre bleu, petit champignon rouge, grande maison bleue, grand champignon bleu | petit arbre rouge |
| D3-12 | Q2 | La licorne se cache derrière un grand champignon bleu. Où est-elle ? | grand champignon bleu, petit champignon bleu, grand champignon rouge, grand arbre bleu, petite maison rouge, petit arbre rouge | grand champignon bleu |
| D3-13 | Q3 | La licorne n'est pas derrière une maison. Sa cachette est grande. Où est-elle ? | grande maison rouge, grand arbre bleu, petit champignon rouge, petite maison bleue | grand arbre bleu |
| D3-14 | Q3 | La cachette de la licorne n'est pas rouge. Sa cachette est petite. Où est-elle ? | petite maison bleue, petit champignon rouge, grand arbre bleu, petit arbre rouge | petite maison bleue |
| D3-15 | Q3 | La licorne n'est pas derrière un arbre. Sa cachette est bleue. Où est-elle ? | grand arbre bleu, petite maison bleue, grand champignon rouge, petit arbre rouge | petite maison bleue |
| D3-16 | Q3 | La cachette de la licorne n'est pas bleue. La licorne est derrière un champignon. Où est-elle ? | grand champignon rouge, petit champignon bleu, grande maison rouge, petite maison bleue | grand champignon rouge |
| D3-17 | Q3 | La licorne n'est pas derrière un champignon. Sa cachette est rouge. Où est-elle ? | petit champignon rouge, grand arbre rouge, grande maison bleue, grand champignon bleu | grand arbre rouge |
| D3-18 | Q3 | La cachette de la licorne n'est pas bleue. Sa cachette est grande. Où est-elle ? | grande maison rouge, grande maison bleue, petit arbre rouge, petit champignon bleu | grande maison rouge |
| D3-19 | Q4 | La licorne n'est pas derrière une maison. Sa cachette est grande. Sa cachette n'est pas rouge. Où est-elle ? | grande maison bleue, grand arbre rouge, grand arbre bleu, petit champignon bleu, petit champignon rouge, grande maison rouge | grand arbre bleu |
| D3-20 | Q4 | La licorne n'est pas derrière un arbre. Sa cachette n'est pas bleue. Sa cachette est petite. Où est-elle ? | petite maison rouge, petit arbre rouge, grand champignon rouge, petit champignon bleu, grande maison rouge, petit arbre bleu | petite maison rouge |
| D3-21 | Q4 | La licorne n'est pas derrière un champignon. La licorne n'est pas derrière un arbre. Sa cachette est rouge. Où est-elle ? | grande maison rouge, grande maison bleue, petit champignon rouge, grand arbre rouge, grand champignon bleu, petit arbre bleu | grande maison rouge |
| D3-22 | Q4 | La licorne n'est pas derrière une maison. La licorne n'est pas derrière un champignon. Sa cachette est bleue. Où est-elle ? | petit arbre bleu, petit champignon bleu, grande maison bleue, grand arbre rouge, petit champignon rouge, petite maison rouge | petit arbre bleu |
| D3-23 | Q4 | La licorne n'est pas derrière un arbre. Sa cachette est grande. Sa cachette n'est pas bleue. Où est-elle ? | grand champignon rouge, grand arbre rouge, grand champignon bleu, grande maison bleue, petite maison rouge, petit arbre bleu | grand champignon rouge |
| D3-24 | Q4 | La licorne n'est pas derrière un champignon. Sa cachette est petite. Sa cachette n'est pas rouge. Où est-elle ? | petite maison bleue, petit champignon bleu, petite maison rouge, grande maison bleue, petit champignon rouge, petit arbre rouge | petite maison bleue |
| D3-25 | R | La licorne se cache derrière une maison. Où est-elle ? | grande maison rouge, grand arbre bleu, grand champignon bleu | grande maison rouge |
| D3-26 | R | La licorne se cache derrière un arbre. Où est-elle ? | petit arbre rouge, petite maison bleue, petit champignon bleu | petit arbre rouge |
| D3-27 | R | La cachette de la licorne est grande. Où est-elle ? | grand champignon rouge, petit champignon rouge | grand champignon rouge |
| D3-28 | R | La cachette de la licorne est bleue. Où est-elle ? | grande maison bleue, grande maison rouge | grande maison bleue |

Q1 : deux informations, quatre cachettes. Q2 : trois informations, six cachettes. Q3 : une information et une exclusion. Q4 : trois indices, dont au moins une exclusion. R : une information.
Prérequis : Q2 et Q3 après Q1 ; Q4 après Q2 et Q3. Repli : Q4 → Q3 ; Q3 → Q1 ; Q2 → Q1 ; Q1 → R. Q1, Q2 et Q3/Q4 sont suivis séparément : réussir une description ne prouve pas la compréhension de « ne pas ».
Démonstrations : Q1, « Elle se cache derrière un petit arbre bleu », après avoir montré ce que veulent dire rouge et bleu pour les maisons ; Q3, avec un arbre et une maison, « Elle n'est pas derrière l'arbre. Alors elle est derrière la maison. »
Correction : les indices sont repris un par un et les cachettes exclues s'estompent.

## 7. D4 — Le chemin
Quadrillage de grandes cases d'herbe. Colonnes A, B, C, D de gauche à droite, lignes 1, 2, 3 de haut en bas ; ces repères servent à la fiche et ne sont jamais affichés. Déplacements d'une case, jamais en diagonale.
C : l'enfant touche les cases une à une à partir de Mila ; seule une case voisine répond, toucher la case précédente annule le dernier pas. Les flaques peuvent être touchées : l'erreur reste possible. Coche active quand la licorne est atteinte.
F : les flèches sont données. L'enfant fait avancer Mila case par case, puis touche la coche ; les flèches déjà suivies pâlissent. Toute case voisine répond, donc l'erreur reste possible, et il faut suivre toutes les flèches dans l'ordre. (Remplace, le 23 décembre 2026, le choix direct de la case d'arrivée : toucher la première case du trajet comptait comme une erreur.)
B : l'enfant remplit les places vides avec des flèches. Coche active quand toutes les places sont remplies ; Mila parcourt alors le trajet pas à pas. Toute suite qui arrive à la licorne sans flaque ni sortie est juste.
| ID | Niveau | Quadrillage | Phrase pour l'adulte | Mila | Licorne | Flaques | Flèches données | Attendu |
|---|---|---|---|---|---|---|---|---|
| D4-01 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | A2 | D2 | B2, C2, B1 | — | tout chemin sans flaque (5 cases au plus court) |
| D4-02 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | A1 | D1 | B1, C2 | — | tout chemin sans flaque (7 cases au plus court) |
| D4-03 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | A3 | D3 | C3, B2 | — | tout chemin sans flaque (7 cases au plus court) |
| D4-04 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | B1 | B3 | B2, A2 | — | tout chemin sans flaque (4 cases au plus court) |
| D4-05 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | D1 | A1 | C1, B2 | — | tout chemin sans flaque (7 cases au plus court) |
| D4-06 | C1 | 4 × 3 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | C3 | C1 | C2, D2 | — | tout chemin sans flaque (4 cases au plus court) |
| D4-07 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | A1 | — | — | → → ↓ | C2 |
| D4-08 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | D3 | — | — | ← ↑ ← | B2 |
| D4-09 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | B3 | — | — | ↑ ↑ → | C1 |
| D4-10 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | C1 | — | — | ↓ ← ↓ | B3 |
| D4-11 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | A3 | — | — | ↑ → → | C2 |
| D4-12 | F3 | 4 × 3 | Fais avancer Mila en suivant les flèches. | D1 | — | — | ↓ ↓ ← | C3 |
| D4-13 | B3 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | A1 | D1 | — | — | → → → |
| D4-14 | B3 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | A3 | B1 | — | — | → ↑ ↑ ou ↑ → ↑ ou ↑ ↑ → |
| D4-15 | B3 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | D1 | C3 | — | — | ← ↓ ↓ ou ↓ ← ↓ ou ↓ ↓ ← |
| D4-16 | B3 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | B2 | D3 | — | — | → → ↓ ou → ↓ → ou ↓ → → |
| D4-17 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | A1 | C3 | B2, A3 | — | → → ↓ ↓ |
| D4-18 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | D3 | B1 | C2, D1 | — | ← ← ↑ ↑ |
| D4-19 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | A3 | C1 | B3, B2 | — | ↑ ↑ → → |
| D4-20 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | D1 | B3 | C1, C2 | — | ↓ ↓ ← ← |
| D4-21 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | A2 | C2 | B2, A1 | — | ↓ → → ↑ |
| D4-22 | B4 | 4 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. Attention aux flaques ! | B1 | D1 | C1 | — | ↓ → → ↑ |
| D4-23 | RC | 3 × 2 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | A1 | C1 | B1 | — | tout chemin sans flaque (4 cases au plus court) |
| D4-24 | RC | 3 × 2 | Emmène Mila jusqu'à la licorne, sans marcher dans les flaques. | A2 | C2 | B2 | — | tout chemin sans flaque (4 cases au plus court) |
| D4-25 | RF | 3 × 3 | Fais avancer Mila en suivant les flèches. | A1 | — | — | → → | C1 |
| D4-26 | RF | 3 × 3 | Fais avancer Mila en suivant les flèches. | C3 | — | — | ↑ ← | B2 |
| D4-27 | RF | 3 × 3 | Fais avancer Mila en suivant les flèches. | B1 | — | — | ↓ ↓ | B3 |
| D4-28 | RF | 3 × 3 | Fais avancer Mila en suivant les flèches. | A3 | — | — | → ↑ | B2 |
| D4-29 | RB | 3 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | A1 | B2 | — | — | → ↓ ou ↓ → |
| D4-30 | RB | 3 × 3 | Pose les flèches pour que Mila arrive jusqu'à la licorne. | C3 | A3 | — | — | ← ← |

Prérequis : F3 après C1 ; B3 après F3 ; B4 après B3. Repli : C1 → RC ; F3 → RF ; B3 → RB ; B4 → B3.
Démonstrations : C1 (trois cases, une flaque) ; F3, « Cette flèche va par là : Mila avance d'une case » ; B3, deux flèches posées puis suivies.
Les flèches sont toujours vues du dessus et ne tournent pas avec Mila : « vers la droite » désigne la droite de l'écran. Les mots gauche et droite ne sont pas demandés.
Correction : Mila suit le bon trajet, une case à la fois. Avec des flèches à poser, elle suit d'abord celles de l'enfant, puis le bon trajet (programmation).

## 8. D5 — La cabane
K1, K2 : étagère vide. Une tache de couleur au début de chaque ligne, le contour gris d'un objet en haut de chaque colonne. K3 : étagère remplie, sans repère, avec une seule case vide à la place de la bonne réponse. R : deux rangées de couleur sur l'étagère, un seul critère.
| ID | Niveau | Couleurs des lignes | Objets des colonnes | Phrase pour l'adulte | Objets proposés | Attendu |
|---|---|---|---|---|---|---|
| D5-01 | K1 | rouge, bleu | ruban, brosse | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | ruban bleu, brosse rouge | ruban bleu : ligne 2, colonne 1 ; brosse rouge : ligne 1, colonne 2 |
| D5-02 | K1 | jaune, rouge | couverture, brosse | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | couverture jaune, brosse rouge | couverture jaune : ligne 1, colonne 1 ; brosse rouge : ligne 2, colonne 2 |
| D5-03 | K1 | bleu, jaune | ruban, couverture | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | ruban bleu, couverture jaune | ruban bleu : ligne 1, colonne 1 ; couverture jaune : ligne 2, colonne 2 |
| D5-04 | K1 | rouge, jaune | brosse, couverture | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | brosse jaune, couverture rouge | brosse jaune : ligne 2, colonne 1 ; couverture rouge : ligne 1, colonne 2 |
| D5-05 | K1 | bleu, rouge | couverture, ruban | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | ruban rouge, couverture bleue | ruban rouge : ligne 2, colonne 2 ; couverture bleue : ligne 1, colonne 1 |
| D5-06 | K1 | jaune, bleu | brosse, ruban | Regarde les couleurs et les objets. Où ranges-tu ces deux objets ? | brosse bleue, ruban jaune | brosse bleue : ligne 2, colonne 1 ; ruban jaune : ligne 1, colonne 2 |
| D5-07 | K2 | rouge, bleu, jaune | ruban, brosse, couverture | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | ruban bleu, couverture jaune, brosse rouge | ruban bleu : ligne 2, colonne 1 ; couverture jaune : ligne 3, colonne 3 ; brosse rouge : ligne 1, colonne 2 |
| D5-08 | K2 | jaune, rouge, bleu | couverture, ruban, brosse | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | brosse jaune, ruban rouge, couverture bleue | brosse jaune : ligne 1, colonne 3 ; ruban rouge : ligne 2, colonne 2 ; couverture bleue : ligne 3, colonne 1 |
| D5-09 | K2 | bleu, jaune, rouge | brosse, couverture, ruban | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | couverture rouge, brosse bleue, ruban jaune | couverture rouge : ligne 3, colonne 2 ; brosse bleue : ligne 1, colonne 1 ; ruban jaune : ligne 2, colonne 3 |
| D5-10 | K2 | rouge, jaune, bleu | ruban, couverture, brosse | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | ruban jaune, brosse bleue, couverture rouge | ruban jaune : ligne 2, colonne 1 ; brosse bleue : ligne 3, colonne 3 ; couverture rouge : ligne 1, colonne 2 |
| D5-11 | K2 | bleu, rouge, jaune | couverture, brosse, ruban | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | brosse jaune, couverture bleue, ruban rouge | brosse jaune : ligne 3, colonne 2 ; couverture bleue : ligne 1, colonne 1 ; ruban rouge : ligne 2, colonne 3 |
| D5-12 | K2 | jaune, bleu, rouge | brosse, ruban, couverture | Regarde les couleurs et les objets. Où ranges-tu ces trois objets ? | ruban bleu, couverture rouge, brosse jaune | ruban bleu : ligne 2, colonne 2 ; couverture rouge : ligne 3, colonne 3 ; brosse jaune : ligne 1, colonne 1 |
| D5-13 | K3 | rouge, bleu, jaune | ruban, brosse, couverture | Regarde bien l'étagère. Quel objet va dans la case vide ? | brosse bleue, brosse rouge, ruban bleu, couverture jaune, brosse jaune, couverture bleue | brosse bleue |
| D5-14 | K3 | jaune, rouge, bleu | couverture, ruban, brosse | Regarde bien l'étagère. Quel objet va dans la case vide ? | ruban jaune, ruban bleu, couverture jaune, brosse rouge, brosse jaune, ruban rouge | ruban jaune |
| D5-15 | K3 | bleu, jaune, rouge | brosse, couverture, ruban | Regarde bien l'étagère. Quel objet va dans la case vide ? | couverture rouge, couverture bleue, ruban rouge, brosse jaune, brosse rouge, couverture jaune | couverture rouge |
| D5-16 | K3 | rouge, jaune, bleu | ruban, couverture, brosse | Regarde bien l'étagère. Quel objet va dans la case vide ? | ruban bleu, ruban jaune, couverture bleue, brosse rouge, brosse bleue, ruban rouge | ruban bleu |
| D5-17 | K3 | bleu, rouge, jaune | couverture, brosse, ruban | Regarde bien l'étagère. Quel objet va dans la case vide ? | couverture jaune, couverture rouge, brosse jaune, ruban bleu, ruban jaune, couverture bleue | couverture jaune |
| D5-18 | K3 | jaune, bleu, rouge | brosse, ruban, couverture | Regarde bien l'étagère. Quel objet va dans la case vide ? | brosse rouge, brosse jaune, couverture rouge, ruban bleu, ruban rouge, brosse bleue | brosse rouge |
| D5-19 | R | rouge, bleu | — | Range cet objet avec les objets de la même couleur. | ruban rouge | ligne 1 |
| D5-20 | R | bleu, jaune | — | Range cet objet avec les objets de la même couleur. | brosse jaune | ligne 2 |
| D5-21 | R | jaune, rouge | — | Range cet objet avec les objets de la même couleur. | couverture jaune | ligne 1 |
| D5-22 | R | bleu, rouge | — | Range cet objet avec les objets de la même couleur. | ruban bleu | ligne 1 |

Prérequis : K2 après K1 ; K3 après K2. Repli : K3 → K2 ; K2 → K1 ; K1 → R.
K3 : les objets proposés comprennent toujours au moins un autre objet de la bonne couleur et un autre du bon type.
Démonstration K1, avec des étoiles et des cœurs verts et jaunes : « Ici, tout est vert. Là, il n'y a que des cœurs. Le cœur vert va ici. » Démonstration K3 sur la même étagère.
Correction : l'objet est montré dans sa bonne case, « Il est bleu, et c'est un ruban. »

## 9. D6 — L'arc-en-ciel
Phrase pour l'adulte, la même partout : « Regarde bien l'arc-en-ciel magique. Quand tu es prête, touche-le : il disparaît. Puis refais-le. »
L'enfant regarde aussi longtemps qu'elle veut. Les bandes vides restent en place et se remplissent dans l'ordre de son choix. Les couleurs de la réserve sont mélangées, jamais présentées dans l'ordre du modèle. Coche active quand toutes les bandes sont remplies. Au nouvel essai, l'arc-en-ciel est montré de nouveau.
| ID | Niveau | Arc-en-ciel, de haut en bas | Couleurs en trop |
|---|---|---|---|
| D6-01 | A3 | rouge, bleu, jaune | vert |
| D6-02 | A3 | jaune, vert, rouge | bleu |
| D6-03 | A3 | bleu, jaune, vert | rouge |
| D6-04 | A3 | vert, rouge, bleu | jaune |
| D6-05 | A3 | jaune, rouge, bleu | violet |
| D6-06 | A3 | vert, violet, jaune | rouge |
| D6-07 | A4 | bleu, jaune, rouge, vert | orange, violet |
| D6-08 | A4 | rouge, vert, jaune, bleu | violet, orange |
| D6-09 | A4 | jaune, bleu, vert, rouge | orange, violet |
| D6-10 | A4 | violet, vert, rouge, jaune | orange, bleu |
| D6-11 | A4 | vert, rouge, orange, violet | jaune, bleu |
| D6-12 | A4 | orange, bleu, jaune, rouge | vert, violet |
| D6-13 | A5 | rouge, jaune, bleu, vert, orange | violet |
| D6-14 | A5 | bleu, violet, rouge, jaune, vert | orange |
| D6-15 | A5 | jaune, vert, orange, rouge, bleu | violet |
| D6-16 | A5 | vert, violet, bleu, orange, jaune | rouge |
| D6-17 | A5 | orange, bleu, jaune, vert, violet | rouge |
| D6-18 | R | rouge, bleu | jaune |
| D6-19 | R | jaune, vert | rouge |
| D6-20 | R | bleu, rouge | vert |
| D6-21 | R | vert, jaune | bleu |

Prérequis : A4 après A3 ; A5 après A4. Repli : A5 → A4 ; A4 → A3 ; A3 → R.
« Magique » est voulu : ses couleurs ne suivent jamais l'ordre d'un vrai arc-en-ciel, que l'enfant pourrait déjà connaître.
Démonstration : deux bandes, violet et orange.
Correction : le modèle réapparaît à côté de la réponse, bande par bande.
Après le dernier item, la chorégraphie de fin commune est jouée, puis l'écran de fin.

## 10. Images
Prompt unique : `docs/archives/M06_MILA_PROMPTS_ILLUSTRATIONS.md` (introduction, puzzle, cachettes, œuf-carotte-bols, affaires de la licorne). Réutilisés : fraise, pomme, banane et poire de M04, licorne compagnon. Dessinés par le jeu : formes et pierres du pont, corbeilles, quadrillage, flaques, flèches, étagère, arc-en-ciel.

## 11. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, licorne gagnée une fois les six défis terminés ; données de Milo et de M01 à M05 inchangées.
- Banques identiques aux tableaux (151 items, vérifié par test).
- Tests : D1, distracteurs de forme et de couleur ; D3, une seule réponse et indices tous nécessaires ; D4, trajets recalculés ; D5, une seule case juste ; D6, aucun ordre réel d'arc-en-ciel.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier P3, G3 et K2 ; captures pendant le glissé.
- À observer lors des premières parties : longueur des consignes P3 et G3, exclusions Q3 et Q4, flèches F3 et B3.
