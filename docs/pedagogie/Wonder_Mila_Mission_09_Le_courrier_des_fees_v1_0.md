# Wonder Mila — Mission 09 : Le courrier des fées
Version 1.1 — 1er janvier 2027 (« Toute seule / Avec aide » après chaque réussite ; D3 commence toujours en F1 ou R). Version 1.0 — 1er janvier 2027 — conçue par Claude avec le créateur. Histoire, six défis, limite à 4 et récompense validés ; banques à relire. Programmée le même jour.

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.9, référentiel v1.3, cahier des charges v1.1, fiches M01 à M08. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Demandes du créateur :
- axer un peu plus les prochaines missions sur les chiffres écrits ;
- s'arrêter à 4 ; le 5 viendra plus tard, si le 4 se révèle facile ;
- récompense : des bottes de fée.

**Aucun 5 dans cette mission**, ni en chiffre, ni dans une collection à compter, ni parmi les mauvais choix. Aucun palier caché ne l'ouvre : le créateur décide, après un export.

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Oh là là ! Le vent a soufflé très fort sur le village des fées. Les lettres se sont envolées et les numéros des maisons sont tout mélangés. Wonder Mila et sa licorne vont distribuer le courrier. Tu viens les aider ? »
Fin : « Bravo ! Chaque fée a reçu son courrier. Pour remercier Wonder Mila, elles lui offrent des bottes de fée, avec de petites ailes. »
Six défis × 3 items = 18 items évalués, démonstrations hors score, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon.
Récompense : les **bottes de fée**, lilas, à petites ailes blanches et étoile dorée. Nouvelle étagère « pieds », en bas de l'armoire ; emplacement des pieds, encore libre chez Mila. Elles ne sont pas portées automatiquement et ne font aucun son.

## 2. Objectifs
| Défi | Déjà rencontré | Nouveauté de M09 | Mécanique | Notions |
|---|---|---|---|---|
| D1 La bonne porte | reconnaître une quantité (M01 à M04) | trouver le chiffre d'une quantité | `select_one` | num.digit.quantity ; num.count (avec points) |
| D2 Les colis | la recette en chiffres (M07) | plusieurs étiquettes, le 4, un vrai reste | `distribute` | num.digit.quantity ; num.make (avec points) |
| D3 La tournée | une étape, flaques (M07) | suivre les maisons 1, 2, 3 dans l'ordre | `path` | esp.path |
| D4 Le numéro entendu | aucun équivalent | reconnaître un chiffre d'après son nom | `select_one`, `place_many` (E3) | num.digit.recognize ; lan.instruction.two (E3) |
| D5 Le ruban | élément mal placé (M07) | consolidation, nouveaux rubans | `fix_pattern` | mot.find_error |
| D6 La rue en désordre | compléter une suite (M05, M08) | ranger les chiffres dans l'ordre | `fill_row` | num.digit.order (nouvelle) |

Quatre défis sur six portent sur les chiffres ; D3 et D5 alternent avec eux et consolident. Une seule notion primaire par item.
Trois savoirs sont distingués et suivis à part : relier un chiffre à une quantité (D1, D2), reconnaître un chiffre qu'on entend (D4), connaître l'ordre des chiffres (D6). Réussir l'un ne prouve pas les autres.
`num.digit.order` sera ajoutée au référentiel. Aucune lecture de mot nécessaire.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M09-`. Aucun item évalué n'est généré pendant le jeu. Réserves, portes et choix sont mélangés à chaque présentation.
- **Chiffres et points.** « Points » veut dire qu'autant de points que le chiffre sont dessinés dessous : l'enfant peut alors compter sans lire. Une réussite avec points n'est donc jamais une preuve de lecture du chiffre. Le 4 apparaît d'abord avec des points.
- **Aucun indice de couleur.** Toutes les portes et toutes les étiquettes sont identiques, et les portes ne sont pas rangées dans l'ordre (sauf en D6, où l'ordre est la question) : seul le chiffre permet de choisir.
- L'adulte ne lit jamais un chiffre à voix haute, sauf en D3, pour annoncer la tournée, et en D4, où c'est la question.
- **Montée.** D2, D3, D6, où l'enfant construit sa réponse : une réussite autonome au premier essai suffit. D1, D4, D5, où elle choisit et peut tomber juste par hasard : deux de suite. Deux erreurs de suite mènent au repli, une réussite au repli rouvre le palier et une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise.
- Après chaque réussite, l'adulte touche « Toute seule » ou « Avec aide ». Une réussite aidée donne la pièce, sans faire monter le palier.
- Première erreur : la réponse de l'enfant reste visible, l'écart est dit, puis nouvel essai du même item, compté comme guidé. Seconde erreur : « Ta réponse », puis « La bonne réponse », et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. Pas de pause, de bouton répéter ni de chronomètre.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste modifiable jusqu'à la coche ; aucun retour avant elle.
- Réponses à plusieurs parties (D2, D4 en E3, D5, D6) : chaque partie est enregistrée séparément. Une partie oubliée n'est pas comptée comme une erreur de la notion.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.
- Chiffres en police « Lecture Milo ».

## 4. D1 — La bonne porte
Une lettre porte des dessins. L'enfant les compte et touche la porte qui a le bon numéro.
| ID | Niveau | Lettre | Phrase pour l'adulte | Portes | Points sous les chiffres | Bonne porte |
|---|---|---|---|---|---|---|
| D1-01 | P1 | 3 étoiles | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 3 |
| D1-02 | P1 | 2 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 2 |
| D1-03 | P1 | 1 fleur | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 1 |
| D1-04 | P1 | 3 lunes | Combien y a-t-il de lunes sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 3 |
| D1-05 | P1 | 2 étoiles | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 2 |
| D1-06 | P1 | 1 cœur | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | non | 1 |
| D1-07 | P2 | 4 fleurs | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | oui | 4 |
| D1-08 | P2 | 4 étoiles | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | oui | 4 |
| D1-09 | P2 | 2 lunes | Combien y a-t-il de lunes sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | oui | 2 |
| D1-10 | P2 | 4 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | oui | 4 |
| D1-11 | P2 | 3 fleurs | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | oui | 3 |
| D1-12 | P3 | 4 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D1-13 | P3 | 4 lunes | Combien y a-t-il de lunes sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D1-14 | P3 | 2 fleurs | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 2 |
| D1-15 | P3 | 4 étoiles | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D1-16 | P3 | 3 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 3 |
| D1-17 | P3 | 1 étoile | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 1 |
| D1-18 | P4 | 2 cœurs et 3 étoiles | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 3 |
| D1-19 | P4 | 4 fleurs et 2 lunes | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D1-20 | P4 | 4 étoiles et 2 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 2 |
| D1-21 | P4 | 4 lunes et 3 fleurs | Combien y a-t-il de lunes sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D1-22 | P4 | 1 étoile et 3 lunes | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 1 |
| D1-23 | P4 | 3 cœurs et 4 fleurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 3 |
| D1-24 | R | 1 lune | Combien y a-t-il de lunes sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | oui | 1 |
| D1-25 | R | 2 fleurs | Combien y a-t-il de fleurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | oui | 2 |
| D1-26 | R | 3 cœurs | Combien y a-t-il de cœurs sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | oui | 3 |
| D1-27 | R | 1 étoile | Combien y a-t-il d'étoiles sur la lettre ? Porte-la à la bonne porte. | 1, 2, 3 | oui | 1 |

P1 : trois portes, de 1 à 3. P2 : quatre portes, avec points. P3 : quatre portes, sans points. P4 : deux sortes de dessins, une seule à compter. R : trois portes, avec points.
Prérequis : P2 après P1 ; P3 après P2 ; P4 après P3. Repli : P4 → P3 ; P3 → P2 ; P2 → P1 ; P1 → R.
Suivi : P1, P3 et P4 en num.digit.quantity, par chiffre ; P2 et R en num.count, car deux collections peuvent se comparer sans lire.
En P4, la porte de l'autre quantité est toujours proposée : la choisir est noté « autre dessin compté ».
Validation au toucher. Les dessins de la lettre ne suivent pas toujours la même disposition.
Démonstrations : P1, deux soleils : « Un, deux. Il y a deux soleils : c'est la porte 2. » ; P2, quatre soleils : « Un, deux, trois, quatre. Voici le 4. »
Correction : les dessins s'éclairent un par un, puis la porte : « Un, deux, trois. Trois étoiles : c'est cette porte. »

## 5. D2 — Les colis
Un chiffre est écrit sur l'étiquette de chaque colis. L'enfant y met autant d'objets. La réserve est entièrement visible et il en reste toujours au moins trois.
Phrase, la même partout : « Regarde l'étiquette. Mets ce qu'il faut dans le colis. » Avec plusieurs colis : « Regarde les étiquettes. Mets ce qu'il faut dans chaque colis. »
| ID | Niveau | Étiquettes des colis | Points sous les chiffres | Réserve | Reste |
|---|---|---|---|---|---|
| D2-01 | C1 | 2 | non | 6 biscuits | 4 |
| D2-02 | C1 | 3 | non | 7 ballons | 4 |
| D2-03 | C1 | 1 | non | 5 oursons | 4 |
| D2-04 | C1 | 3 | non | 6 livres | 3 |
| D2-05 | C1 | 2 | non | 7 toupies | 5 |
| D2-06 | C2 | 1 ; 3 | non | 8 ballons | 4 |
| D2-07 | C2 | 3 ; 2 | non | 9 biscuits | 4 |
| D2-08 | C2 | 2 ; 1 | non | 7 livres | 4 |
| D2-09 | C2 | 2 ; 3 | non | 9 oursons | 4 |
| D2-10 | C2 | 3 ; 1 | non | 8 toupies | 4 |
| D2-11 | C3 | 4 | oui | 8 oursons | 4 |
| D2-12 | C3 | 4 | oui | 7 biscuits | 3 |
| D2-13 | C3 | 4 | oui | 9 toupies | 5 |
| D2-14 | C3 | 4 | oui | 8 livres | 4 |
| D2-15 | C4 | 4 ; 2 | non | 10 biscuits | 4 |
| D2-16 | C4 | 1 ; 4 | non | 9 livres | 4 |
| D2-17 | C4 | 4 ; 3 | non | 11 ballons | 4 |
| D2-18 | C4 | 2 ; 4 | non | 9 toupies | 3 |
| D2-19 | C4 | 3 ; 4 | non | 10 oursons | 3 |
| D2-20 | C5 | 2 ; 4 ; 1 | non | 11 ballons | 4 |
| D2-21 | C5 | 3 ; 1 ; 4 | non | 12 oursons | 4 |
| D2-22 | C5 | 1 ; 2 ; 3 | non | 10 biscuits | 4 |
| D2-23 | C5 | 4 ; 3 ; 2 | non | 12 livres | 3 |
| D2-24 | R | 1 | oui | 4 ballons | 3 |
| D2-25 | R | 2 | oui | 5 livres | 3 |
| D2-26 | R | 3 | oui | 6 biscuits | 3 |

C1 : un colis, de 1 à 3, sans points. C2 : deux colis, de 1 à 3. C3 : un colis, le 4, avec points. C4 : deux colis, dont un 4, sans points. C5 : trois colis. R : un colis, avec points.
Prérequis : C2 après C1 ; C3 après C2 ; C4 après C3 ; C5 après C4. Repli : C5 → C4 ; C4 → C3 ; C3 → C1 ; C2 → C1 ; C1 → R.
Suivi : C1, C2, C4 et C5 en num.digit.quantity, colis par colis ; C3 et R en num.make.
Coche active dès qu'un objet est posé. Elle ne signale ni un oubli ni un surplus.
Démonstration : étiquette 2, cinq étoiles dans la réserve : « C'est un 2 : je mets deux étoiles. Il en reste, et c'est normal. »
Correction : des points apparaissent sous le chiffre, à côté du contenu : « C'est un 3. Tu as mis deux ballons, il en manque un. »

## 6. D3 — La tournée
Quadrillage de M06 et M07 : colonnes A à D de gauche à droite, lignes 1 à 3 de haut en bas, jamais affichées. L'enfant remplit les places vides avec des flèches, puis Mila parcourt le trajet.
Phrase de F1, F2 et R : « Mila doit d'abord prendre la lettre, puis aller à la maison. Pose les flèches. » Phrase de F3 et F4 : « Mila apporte le courrier à la maison 1, puis à la 2, puis à la 3. Pose les flèches. » Avec une flaque, ajouter : « Attention à la flaque ! »
| ID | Niveau | Quadrillage | Mila | Où aller | Flaques | Trajets justes |
|---|---|---|---|---|---|---|
| D3-01 | F1 | 4 × 3 | B3 | lettre C2, maison C1 | — | → ↑ ↑ ou ↑ → ↑ |
| D3-02 | F1 | 4 × 3 | A3 | lettre A2, maison C2 | — | ↑ → → |
| D3-03 | F1 | 4 × 3 | A2 | lettre B2, maison A1 | — | → ← ↑ ou → ↑ ← |
| D3-04 | F1 | 4 × 3 | C3 | lettre D3, maison B3 | — | → ← ← |
| D3-05 | F1 | 4 × 3 | C3 | lettre B3, maison A2 | — | ← ← ↑ ou ← ↑ ← |
| D3-06 | F2 | 4 × 3 | C3 | lettre B3, maison C1 | B1 | ← → ↑ ↑ ou ← ↑ → ↑ |
| D3-07 | F2 | 4 × 3 | B2 | lettre C2, maison A3 | C3 | → ← ← ↓ ou → ← ↓ ← |
| D3-08 | F2 | 4 × 3 | C3 | lettre C1, maison D2 | D1 | ↑ ↑ ↓ → |
| D3-09 | F2 | 4 × 3 | B3 | lettre C2, maison B1 | C3 | ↑ → ← ↑ ou ↑ → ↑ ← |
| D3-10 | F2 | 4 × 3 | A2 | lettre C2, maison B1 | C1 | → → ← ↑ |
| D3-11 | F3 | 4 × 3 | B3 | 1 en B2, 2 en D2, 3 en D3 | — | ↑ → → ↓ |
| D3-12 | F3 | 4 × 3 | B2 | 1 en A2, 2 en C2, 3 en D2 | — | ← → → → |
| D3-13 | F3 | 4 × 3 | A3 | 1 en C3, 2 en C2, 3 en C1 | — | → → ↑ ↑ |
| D3-14 | F3 | 4 × 3 | B1 | 1 en C1, 2 en B2, 3 en A2 | — | → ← ↓ ← ou → ↓ ← ← |
| D3-15 | F3 | 4 × 3 | B1 | 1 en B2, 2 en D2, 3 en D1 | — | ↓ → → ↑ |
| D3-16 | F3 | 4 × 3 | D3 | 1 en D2, 2 en C3, 3 en B3 | — | ↑ ← ↓ ← ou ↑ ↓ ← ← |
| D3-17 | F4 | 4 × 3 | D1 | 1 en D2, 2 en C2, 3 en A3 | C3 | ↓ ← ← ← ↓ ou ↓ ← ← ↓ ← |
| D3-18 | F4 | 4 × 3 | D2 | 1 en C2, 2 en A1, 3 en A2 | B2 | ← ↑ ← ← ↓ |
| D3-19 | F4 | 4 × 3 | B1 | 1 en C2, 2 en D3, 3 en D2 | C1 | ↓ → ↓ → ↑ |
| D3-20 | F4 | 4 × 3 | C1 | 1 en D2, 2 en C2, 3 en A2 | D1 | ↓ → ← ← ← |
| D3-21 | F4 | 4 × 3 | B2 | 1 en A2, 2 en A3, 3 en C2 | B3 | ← ↓ ↑ → → |
| D3-22 | F4 | 4 × 3 | B3 | 1 en D2, 2 en C2, 3 en C1 | B2 | → → ↑ ← ↑ ou → ↑ → ← ↑ |
| D3-23 | R | 3 × 3 | C2 | lettre B2, maison B3 | — | ← ↓ |
| D3-24 | R | 3 × 3 | C2 | lettre B2, maison B1 | — | ← ↑ |
| D3-25 | R | 3 × 3 | B2 | lettre B3, maison C3 | — | ↓ → |
| D3-26 | R | 3 × 3 | B2 | lettre B3, maison A3 | — | ↓ ← |

F1 : une étape. F2 : une étape et une flaque. F3 : trois maisons dans l'ordre des numéros. F4 : trois maisons et une flaque. R : quadrillage 3 × 3, deux flèches.
Tous les trajets justes sont acceptés, trois au plus. Les trajets plus courts n'existent pas et l'étape change toujours le chemin.
Prérequis : F2 après F1 ; F3 après F2 ; F4 après F3. Repli : F4 → F3 ; F3 → F2 ; F2 → F1 ; F1 → R. Les trajets réussis en M07 ne comptent pas : ils ont été faits avec beaucoup d'aide.
Coche active quand toutes les places sont remplies.
Démonstration F3 : maisons 1, 2 et 3 sur une même ligne, avec une flèche de départ : « D'abord la 1, puis la 2, puis la 3. »
Correction : Mila refait le trajet de l'enfant et s'arrête à l'écart : « Elle arrive à la 3 avant la 2. » Puis le bon trajet.
Point de vigilance : en M07, ces trajets étaient justes mais longs. Si trois trajets durent trop, l'enfant peut quitter le défi sans que cela compte comme un échec.

## 7. D4 — Le numéro entendu
L'adulte dit un numéro, l'enfant trouve la porte. Rien à compter : seul le chiffre écrit aide.
| ID | Niveau | Phrase pour l'adulte | Portes | Points sous les chiffres | Bonne porte |
|---|---|---|---|---|---|
| D4-01 | E1 | Cette lettre est pour le trois. Porte-la à la bonne porte. | 1, 2, 3 | non | 3 |
| D4-02 | E1 | Cette lettre est pour le un. Porte-la à la bonne porte. | 1, 2, 3 | non | 1 |
| D4-03 | E1 | Cette lettre est pour le deux. Porte-la à la bonne porte. | 1, 2, 3 | non | 2 |
| D4-04 | E2 | Cette lettre est pour le quatre. Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 4 |
| D4-05 | E2 | Cette lettre est pour le deux. Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 2 |
| D4-06 | E2 | Cette lettre est pour le trois. Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 3 |
| D4-07 | E2 | Cette lettre est pour le un. Porte-la à la bonne porte. | 1, 2, 3, 4 | non | 1 |
| D4-08 | E3 | La lettre rouge est pour le quatre. La lettre bleue est pour le un. | 1, 2, 3, 4 | non | rouge 4, bleue 1 |
| D4-09 | E3 | La lettre rouge est pour le deux. La lettre bleue est pour le trois. | 1, 2, 3, 4 | non | rouge 2, bleue 3 |
| D4-10 | E3 | La lettre rouge est pour le trois. La lettre bleue est pour le quatre. | 1, 2, 3, 4 | non | rouge 3, bleue 4 |
| D4-11 | E3 | La lettre rouge est pour le un. La lettre bleue est pour le deux. | 1, 2, 3, 4 | non | rouge 1, bleue 2 |
| D4-12 | E3 | La lettre rouge est pour le quatre. La lettre bleue est pour le deux. | 1, 2, 3, 4 | non | rouge 4, bleue 2 |
| D4-13 | E3 | La lettre rouge est pour le un. La lettre bleue est pour le trois. | 1, 2, 3, 4 | non | rouge 1, bleue 3 |
| D4-14 | R | Cette lettre est pour le deux. Porte-la à la bonne porte. | 1, 2, 3 | oui | 2 |
| D4-15 | R | Cette lettre est pour le trois. Porte-la à la bonne porte. | 1, 2, 3 | oui | 3 |
| D4-16 | R | Cette lettre est pour le un. Porte-la à la bonne porte. | 1, 2, 3 | oui | 1 |

E1 : trois portes, de 1 à 3. E2 : quatre portes, de 1 à 4. E3 : deux lettres de couleurs différentes, deux portes. R : trois portes, avec points.
Prérequis : E2 après E1 ; E3 après E2. Repli : E3 → E2 ; E2 → E1 ; E1 → R.
Suivi : E1 et E2 en num.digit.recognize, par chiffre ; E3 en lan.instruction.two ; R en num.count.
E1, E2 et R valident au toucher ; E3 a une coche, active quand les deux lettres sont posées.
Démonstration E2, le chiffre est présenté : « Voici le 4. Cette lettre est pour le quatre : je touche le 4. »
Correction : « Ça, c'est le 2. Le trois, c'est celui-ci. » Aucun point n'est ajouté.

## 8. D5 — Le ruban
Le ruban d'un paquet suit une règle, mais un élément s'est trompé de place. L'enfant le touche, puis choisit celui qu'il faut mettre à la place.
Phrases, l'une après l'autre : « Regarde le ruban. Il y en a un qui s'est trompé de place. Touche-le. » puis « Lequel faut-il mettre à la place ? »
Couleurs : r rouge, b bleu, j jaune, v vert. Objets : E étoile, C cœur, F fleur, L lune.
| ID | Niveau | Motif | Ruban | Place fausse | À mettre | Choix |
|---|---|---|---|---|---|---|
| D5-01 | K1 | AB | b j b b b j b | 4 | j | b, j, r |
| D5-02 | K1 | AB | C F F F C F C | 3 | C | E, F, C |
| D5-03 | K1 | AB | v r v r r r v | 5 | v | j, r, v |
| D5-04 | K1 | AB | L E L L L E L | 4 | E | E, L, C |
| D5-05 | K1 | AB | j r r r j r j | 3 | j | j, b, r |
| D5-06 | K2 | AB | v b v b v v v b | 6 | b | j, b, v |
| D5-07 | K2 | AB | E C C C E C E C | 3 | E | C, F, E |
| D5-08 | K2 | AB | b v b v b v v v | 7 | b | r, b, v |
| D5-09 | K2 | AB | F F F E F E F E | 2 | E | E, L, F |
| D5-10 | K2 | AB | r v r r r v r v | 4 | v | r, b, v |
| D5-11 | K2 | AB | C L C L L L C L | 5 | C | L, C, E |
| D5-12 | K3 | AAB | r r v r r r r r v | 6 | v | r, v, j |
| D5-13 | K3 | ABB | F C C C C C F C C | 4 | F | L, C, F |
| D5-14 | K3 | AAB | b b r b r r b b r | 5 | b | v, b, r |
| D5-15 | K3 | ABB | E L L E L L L L L | 7 | E | E, L, F |
| D5-16 | K4 | ABC | r j b r b b r j b | 5 | j | j, r, b |
| D5-17 | K4 | ABC | L F E L F F L F E | 6 | E | F, E, L |
| D5-18 | K4 | ABC | b v j j v j b v j | 4 | b | v, j, b |
| D5-19 | K4 | ABC | C L F C L F C F F | 8 | L | C, L, F |
| D5-20 | R | AB | b j b r b j | 4 | j | r, b, j |
| D5-21 | R | AB | F L C L F L | 3 | F | C, F, L |
| D5-22 | R | AB | j v j v b v | 5 | j | b, v, j |

K1 : suite AB de sept éléments, un élément de la suite au mauvais endroit. K2 : la même chose avec huit éléments. K3 : suites AAB et ABB. K4 : suite de trois éléments. R : six éléments, l'erreur est étrangère à la suite.
Une seule correction est possible dans chaque ruban, pour une règle de deux ou trois éléments. Aucun ruban ne reprend une guirlande de M07.
Prérequis : K2 après K1 ; K3 et K4 après K2. Repli : K4 → K2 ; K3 → K2 ; K2 → K1 ; K1 → R.
La place et le remplacement sont enregistrés séparément.
Démonstration : étoile, lune, étoile, étoile, étoile, lune : « Étoile, lune, étoile… et là, il fallait une lune. »
Correction : le ruban est dit en entier, groupe par groupe, et l'élément est remplacé.

## 9. D6 — La rue en désordre
Une rangée de maisons. Des numéros sont tombés ; l'enfant les remet. Les numéros vont de gauche à droite, en commençant par 1. Un numéro proposé peut servir plusieurs fois : en mettre deux pareils est donc possible, et c'est une erreur observable.
Phrase de O1, O3 et R : « Les maisons sont rangées dans l'ordre. Quel numéro est tombé ? » Phrase de O2, O4 et O5 : « Les numéros sont tombés. Remets-les dans l'ordre, en commençant ici. » L'adulte montre la première maison.
| ID | Niveau | Rue | Numéros proposés | Points sous les chiffres | À poser, de gauche à droite |
|---|---|---|---|---|---|
| D6-01 | O1 | 1 _ 3 | 1, 2, 3 | non | 2 |
| D6-02 | O1 | 1 2 _ | 1, 2, 3 | non | 3 |
| D6-03 | O1 | _ 2 3 | 1, 2, 3 | non | 1 |
| D6-04 | O2 | 1 _ _ | 1, 2, 3 | non | 2 puis 3 |
| D6-05 | O2 | _ 2 _ | 1, 2, 3 | non | 1 puis 3 |
| D6-06 | O2 | _ _ 3 | 1, 2, 3 | non | 1 puis 2 |
| D6-07 | O2 | _ _ _ | 1, 2, 3 | non | 1 puis 2 puis 3 |
| D6-08 | O3 | 1 2 3 _ | 1, 2, 3, 4 | non | 4 |
| D6-09 | O3 | 1 2 _ 4 | 1, 2, 3, 4 | non | 3 |
| D6-10 | O3 | 1 _ 3 4 | 1, 2, 3, 4 | non | 2 |
| D6-11 | O3 | _ 2 3 4 | 1, 2, 3, 4 | non | 1 |
| D6-12 | O4 | 1 2 _ _ | 1, 2, 3, 4 | non | 3 puis 4 |
| D6-13 | O4 | 1 _ _ 4 | 1, 2, 3, 4 | non | 2 puis 3 |
| D6-14 | O4 | 1 _ 3 _ | 1, 2, 3, 4 | non | 2 puis 4 |
| D6-15 | O4 | _ 2 3 _ | 1, 2, 3, 4 | non | 1 puis 4 |
| D6-16 | O4 | _ 2 _ 4 | 1, 2, 3, 4 | non | 1 puis 3 |
| D6-17 | O4 | _ _ 3 4 | 1, 2, 3, 4 | non | 1 puis 2 |
| D6-18 | O5 | _ _ _ _ | 1, 2, 3, 4 | non | 1 puis 2 puis 3 puis 4 |
| D6-19 | O5 | 1 _ _ _ | 1, 2, 3, 4 | non | 2 puis 3 puis 4 |
| D6-20 | O5 | _ _ 3 _ | 1, 2, 3, 4 | non | 1 puis 2 puis 4 |
| D6-21 | O5 | _ 2 _ _ | 1, 2, 3, 4 | non | 1 puis 3 puis 4 |
| D6-22 | O5 | _ _ _ 4 | 1, 2, 3, 4 | non | 1 puis 2 puis 3 |
| D6-23 | R | 1 2 _ | 1, 2, 3 | oui | 3 |
| D6-24 | R | 1 _ 3 | 1, 2, 3 | oui | 2 |

O1 : trois maisons, un numéro tombé. O2 : trois maisons, deux ou trois numéros tombés. O3 : quatre maisons, un numéro tombé. O4 : quatre maisons, deux numéros tombés. O5 : quatre maisons, trois ou quatre numéros tombés. R : trois maisons, avec points.
Prérequis : O2 après O1 ; O3 après O2 ; O4 après O3 ; O5 après O4. Repli : O5 → O4 ; O4 → O3 ; O3 → O1 ; O2 → O1 ; O1 → R.
Suivi : O1 à O5 en num.digit.order ; R en num.count.
Prérequis à vérifier par l'adulte : dire « un, deux, trois, quatre » à voix haute. Sans cela, le défi descend en O1, puis en R.
Coche active quand toutes les maisons ont un numéro.
Démonstration : les maisons 1, 2, 3, avec le 2 déjà dans la main : « Un… deux… trois. Le 2 va ici. »
Correction : les maisons s'éclairent de gauche à droite pendant que l'adulte compte : « Un, deux, trois, quatre. »

## 10. Et le 5 ?
Le 5 sera proposé au créateur si l'export montre, sans points et au premier essai : le 4 réussi au moins deux fois en D1 ou D2, reconnu au moins une fois en D4, et une rue de quatre maisons réussie en D6. Ce repère est un choix de Claude, à confirmer. L'ouvrir demandera une nouvelle banque.

## 11. Images
Trois images fournies par le créateur (prompt : `docs/archives/M09_MILA_PROMPTS_ILLUSTRATIONS.md`) : introduction, puzzle, planche de six objets (maison de fée à plaque vide, colis ouvert à étiquette vide, lettre, ourson, livre, toupie). Réutilisés : biscuit et ballon de M03, licorne compagnon. Dessinés par le jeu : chiffres, points, dessins des lettres, quadrillage, flèches, flaque, ruban, bottes. Les lettres rouge et bleue de E3 sont teintées par le jeu.

## 12. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, bottes gagnées une fois ; données de Milo et de M01 à M08 inchangées ; anciennes sauvegardes toujours valables.
- Banques identiques aux tableaux (141 items, vérifié par test).
- Tests : aucun 5 ; points présents seulement aux paliers prévus ; reste de trois au moins en D2 ; trajets recalculés en D3 ; correction unique en D5 ; portes toujours mélangées en D1 et D4.
- Une réussite avec points n'est jamais enregistrée en num.digit.quantity ni en num.digit.recognize.
- Bottes visibles dans les trois poses de Mila, sous la cape, au repaire et dans la chorégraphie (`src/hero-show.mjs`).
- La mission de révision reprend les items de M09. Mission fermée tant que la mission 8 n'est pas terminée.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier C5, E3 et O5 ; captures pendant le glissé.
- À observer : 4 confondu avec un autre chiffre, chiffre réussi en D2 mais pas en D4, durée de D3.
