# Wonder Mila — Mission 07 : Le château endormi
Version 1.0 — 24 décembre 2026 — conçue par Claude avec le créateur. Histoire et six défis validés ; banques détaillées à relire. Programmée le 24 décembre 2026.

## 0. Références et périmètre
Wonder Mila uniquement. Règles permanentes v1.7, référentiel v1.1, cahier des charges v1.1, fiches M01 à M06. Esthétique sobre maintenue. Ne modifie ni Captain Milo, ni les missions, données ou récompenses antérieures.
Conçue sans export : les niveaux de départ sont des hypothèses.
Décisions du créateur (24 décembre 2026) :
- écartés : les formes à placer dans un trou, trop simples, puis la silhouette à recomposer, trop difficile ;
- défi 2 : des personnages à replacer aux mêmes fenêtres, à l'identique et non en miroir ;
- défi 5 : un coup de baguette par syllabe, avec des carrés visibles au début, puis de moins en moins.

Précisions apportées en programmant (24 décembre 2026), sans changer les banques :
- défi 1 : Mila qui atteint la porte avant la dernière flèche s'arrête : « trop tôt » ;
- défi 5 : on touche l'image pour donner un coup de baguette, huit coups au plus ;
- défi 6 : au premier essai, un élément juste touché fait dire la règle sans montrer l'erreur ; elle est montrée après le second.

## 1. Scénario
Introduction (lue par le parent, image distincte du puzzle) :
« Oh ! Une poussière de sommeil est tombée sur le château. Le roi ronfle, la reine ronfle, et même le dragon ronfle ! Wonder Mila et sa licorne ne dorment pas. Elles entrent sur la pointe des pieds. Tu viens les aider à réveiller tout le monde ? »
Fin : « Bravo ! Tout le château est réveillé. Le roi danse avec le dragon, et la licorne reçoit un beau collier à grelot doré. Avec lui, plus personne ne s'endormira pendant la fête ! »
Personne n'est en danger : tous dorment paisiblement, avec le sourire.
Six défis × 3 items = 18 items évalués, démonstrations hors score, 5 à 10 minutes, aucune obligation de finir. Une pièce de puzzle par défi terminé, même après correction, sans doublon.
Récompense : le collier à grelot doré de la licorne, premier gadget d'un compagnon, gagné quand les six défis sont terminés. Il n'est pas porté automatiquement : l'enfant l'attache dans le repaire. Si la licorne n'est pas encore gagnée, le collier l'attend dans l'armoire.

## 2. Objectifs
| Défi | Déjà rencontré | Nouveauté de M07 | Mécanique | Notions |
|---|---|---|---|---|
| D1 Le jardin | poser des flèches (M06) | passer d'abord par une étape | `path` (étendue) | esp.path |
| D2 Les fenêtres | ranger dans un tableau (M06) | reproduire des positions, puis de mémoire | `place_many` (étendue) | esp.grid (nouvelle) |
| D3 La cuisine | constituer une quantité (M03, M05, M06) | lire un chiffre écrit | `distribute_kinds` | num.digit.quantity, num.make |
| D4 Les chambres | entre, à côté (M05), croiser des indices (M06) | placer plusieurs personnages selon les indices | `place_many` (étendue) | log.clues |
| D5 Le mot magique | aucun équivalent | découper un mot en syllabes, à l'oral | `taps` (nouvelle) | ecr.syllable.segment |
| D6 La guirlande du bal | continuer, compléter (M04, M05) | trouver l'erreur et la corriger | `fix_pattern` (nouvelle) | mot.find_error (nouvelle) |

Une seule notion primaire par item. `esp.grid` et `mot.find_error` seront ajoutées au référentiel. Aucune lecture de mot nécessaire ; le mot du défi 5 n'est pas affiché.

## 3. Règles communes
- Chaque ligne des tableaux est un item exact, identifiant stable préfixé `M07-`. Aucun item évalué n'est généré pendant le jeu. Réserves et choix sont mélangés à chaque présentation.
- Un palier s'ouvre après deux premiers essais autonomes réussis de suite sur ses prérequis ; deux erreurs de suite mènent au repli indiqué ; une réussite au repli rouvre le palier ; une erreur isolée ne change rien. La progression continue d'une partie à l'autre. Palier ≠ maîtrise.
- Première erreur : la réponse de l'enfant est montrée, l'écart est dit, puis nouvel essai du même item, compté comme guidé. Seconde erreur : « Ta réponse », puis « La bonne réponse », et l'item est terminé.
- Encadré « Pour l'adulte » : la phrase à dire, rien d'autre. Pas de pause, de bouton répéter ni de chronomètre.
- Glisser, ou toucher l'objet puis sa destination. L'objet glissé garde sa taille. Tout reste modifiable jusqu'à la coche ; aucun retour avant elle.
- Réponses à plusieurs parties (D2, D3, D4, D6) : chaque partie est enregistrée séparément. Une partie oubliée n'est pas comptée comme une erreur de la notion.
- Démonstrations hors score avant la première rencontre d'un palier qui en a une, avec des exemples absents des banques.

## 4. D1 — Le jardin
Quadrillage de M06 : colonnes A à D de gauche à droite, lignes 1 à 3 de haut en bas, jamais affichées. L'enfant remplit les places vides avec des flèches, puis Mila parcourt le trajet. Elle ramasse la clé, puis la fleur, en passant dessus.
Phrases : une étape, « Mila doit d'abord prendre la clé, puis aller à la porte. Pose les flèches. » ; avec flaques, ajouter « Attention aux flaques ! » ; deux étapes, « Mila doit prendre la clé, puis la fleur, puis aller à la porte. Pose les flèches. »
| ID | Niveau | Quadrillage | Mila | À prendre | Porte | Flaques | Trajets justes |
|---|---|---|---|---|---|---|---|
| D1-01 | T3 | 4 × 3 | A3 | clé A1 | B1 | — | ↑ ↑ → |
| D1-02 | T3 | 4 × 3 | C1 | clé C3 | D3 | — | ↓ ↓ → |
| D1-03 | T3 | 4 × 3 | C2 | clé A2 | A1 | — | ← ← ↑ |
| D1-04 | T3 | 4 × 3 | C1 | clé B1 | A2 | — | ← ← ↓ ou ← ↓ ← |
| D1-05 | T3 | 4 × 3 | D1 | clé C2 | C3 | — | ← ↓ ↓ ou ↓ ← ↓ |
| D1-06 | T4 | 4 × 3 | A3 | clé B3 | C1 | B1 | → → ↑ ↑ ou → ↑ → ↑ |
| D1-07 | T4 | 4 × 3 | A1 | clé B2 | C3 | C2 | → ↓ ↓ → ou ↓ → ↓ → |
| D1-08 | T4 | 4 × 3 | A2 | clé B2 | D1 | C2 | → ↑ → → |
| D1-09 | T4 | 4 × 3 | D1 | clé C2 | B3 | C3 | ← ↓ ← ↓ ou ↓ ← ← ↓ |
| D1-10 | T4 | 4 × 3 | B3 | clé C3 | D1 | D3 | → ↑ → ↑ ou → ↑ ↑ → |
| D1-11 | T4 | 4 × 3 | C1 | clé A2 | A3 | A1 | ← ↓ ← ↓ ou ↓ ← ← ↓ |
| D1-12 | T5 | 4 × 3 | B3 | clé D1 | C1 | C3 | ↑ → → ↑ ← |
| D1-13 | T5 | 4 × 3 | D2 | clé C1 | B3 | B1 | ← ↑ ↓ ← ↓ ou ← ↑ ↓ ↓ ← ou ↑ ← ↓ ← ↓ ou ↑ ← ↓ ↓ ← |
| D1-14 | T5 | 4 × 3 | B1 | clé D2 | C3 | C2 | → → ↓ ↓ ← |
| D1-15 | T5 | 4 × 3 | B1 | clé C1 | A3 | C2 | → ← ← ↓ ↓ ou → ← ↓ ← ↓ ou → ← ↓ ↓ ← |
| D1-16 | T5 | 4 × 3 | C3 | clé D3 | A2 | B2 | → ← ← ← ↑ |
| D1-17 | T5 | 4 × 3 | D3 | clé C1 | B2 | D1 | ← ↑ ↑ ← ↓ ou ← ↑ ↑ ↓ ← ou ↑ ← ↑ ← ↓ ou ↑ ← ↑ ↓ ← |
| D1-18 | T6 | 4 × 3 | C3 | clé D3, puis fleur D2 | B1 | — | → ↑ ← ← ↑ ou → ↑ ← ↑ ← ou → ↑ ↑ ← ← |
| D1-19 | T6 | 4 × 3 | A2 | clé A1, puis fleur D1 | D2 | — | ↑ → → → ↓ |
| D1-20 | T6 | 4 × 3 | A2 | clé B3, puis fleur C2 | B2 | — | ↓ → → ↑ ← |
| D1-21 | T6 | 4 × 3 | B2 | clé A2, puis fleur A1 | D1 | — | ← ↑ → → → |
| D1-22 | T6 | 4 × 3 | D2 | clé D3, puis fleur C1 | D1 | — | ↓ ← ↑ ↑ → ou ↓ ↑ ← ↑ → |
| D1-23 | R | 3 × 3 | A1 | clé A2 | B2 | — | ↓ → |
| D1-24 | R | 3 × 3 | C3 | clé C2 | B2 | — | ↑ ← |
| D1-25 | R | 3 × 3 | B3 | clé B2 | A2 | — | ↑ ← |
| D1-26 | R | 3 × 3 | A2 | clé A3 | B3 | — | ↓ → |

T3 : trois flèches. T4 : quatre flèches et une flaque. T5 : cinq flèches, l'étape oblige à faire un détour. T6 : deux étapes dans l'ordre, cinq flèches. R : deux flèches.
Partout, un trajet qui oublie l'étape peut atteindre la porte : l'étape compte donc vraiment. La porte n'est franchie qu'à la fin.
Prérequis : T4 après T3 ; T5 après T4 ; T6 après T5. Repli : T6 → T5 ; T5 → T4 ; T4 → T3 ; T3 → R. Preuve acceptée pour T3 : flèches à poser réussies en M06 (B3 ou B4).
Démonstration : deux flèches posées, la clé ramassée, puis la porte.
Correction : Mila suit d'abord les flèches de l'enfant. « Mila est arrivée à la porte, mais sans la clé : la porte reste fermée. »

## 5. D2 — Les fenêtres
Deux façades identiques côte à côte : à gauche le modèle, à droite les fenêtres vides. Colonnes A à C de gauche à droite, lignes de haut en bas, jamais affichées. L'enfant place les mêmes personnages **aux mêmes places, à l'identique, sans inverser gauche et droite**.
Phrase de W4 à W9 et R : « Regarde le château de gauche. Mets chacun à la même fenêtre dans l'autre château. »
Phrase de M6 : « Regarde bien qui dort à chaque fenêtre. Quand tu es prête, touche les volets : ils se ferment. Puis remets chacun à sa fenêtre. »
| ID | Niveau | Fenêtres | Modèle | En trop |
|---|---|---|---|---|
| D2-01 | W4 | 2 × 2 | dragon B1, cuisinier A2 | — |
| D2-02 | W4 | 2 × 2 | roi A1, chat B2 | — |
| D2-03 | W4 | 2 × 2 | cuisinier B1, dragon A2, roi B2 | — |
| D2-04 | W4 | 2 × 2 | reine A1, dragon B1, roi B2 | — |
| D2-05 | W6 | 3 × 2 | chat A1, dragon A2, roi C2 | — |
| D2-06 | W6 | 3 × 2 | cuisinier B1, reine C1, chat A2 | — |
| D2-07 | W6 | 3 × 2 | chat B1, dragon C1, lapin B2 | — |
| D2-08 | W6 | 3 × 2 | lapin A1, chat B1, roi B2 | — |
| D2-09 | W6 | 3 × 2 | cuisinier A1, lapin B1, dragon C2 | — |
| D2-10 | W6 | 3 × 2 | roi A1, reine B2, dragon C2 | — |
| D2-11 | W6 | 3 × 2 | cuisinier A1, dragon C1, chat A2 | — |
| D2-12 | W9 | 3 × 3 | cuisinier A2, reine C2, roi C3 | chat |
| D2-13 | W9 | 3 × 3 | dragon B2, reine C2, chat B3 | roi |
| D2-14 | W9 | 3 × 3 | dragon A2, cuisinier B2, chat A3 | lapin |
| D2-15 | W9 | 3 × 3 | dragon A1, lapin A2, chat C3 | cuisinier |
| D2-16 | W9 | 3 × 3 | cuisinier A1, lapin C2, chat A3, dragon C3 | reine |
| D2-17 | W9 | 3 × 3 | dragon A1, chat C1, cuisinier C2, roi B3 | reine |
| D2-18 | W9 | 3 × 3 | lapin A1, chat C1, reine A3, cuisinier B3 | roi |
| D2-19 | W9 | 3 × 3 | dragon C1, cuisinier B2, lapin C2, reine A3 | chat |
| D2-20 | M6 | 3 × 2 | reine A1, chat C2 | — |
| D2-21 | M6 | 3 × 2 | dragon C1, lapin B2 | — |
| D2-22 | M6 | 3 × 2 | chat C1, lapin A2 | — |
| D2-23 | M6 | 3 × 2 | lapin C1, cuisinier A2, roi C2 | — |
| D2-24 | M6 | 3 × 2 | chat A1, dragon C1, reine C2 | — |
| D2-25 | M6 | 3 × 2 | dragon A1, roi B1, cuisinier C2 | — |
| D2-26 | M6 | 3 × 2 | chat A1, lapin C1, roi A2 | — |
| D2-27 | R | 2 × 2 | reine A2 | — |
| D2-28 | R | 2 × 2 | chat A1 | — |
| D2-29 | R | 2 × 2 | cuisinier B1 | — |
| D2-30 | R | 2 × 2 | dragon B2 | — |

W4 : quatre fenêtres, deux ou trois personnages. W6 : six fenêtres, trois personnages. W9 : neuf fenêtres, trois puis quatre personnages, plus un personnage qui ne sert pas. M6 : six fenêtres, de mémoire, deux puis trois personnages. R : quatre fenêtres, un personnage.
Prérequis : W6 après W4 ; W9 après W6 ; M6 après W6. Repli : W9 → W6 ; W6 → W4 ; M6 → W6 ; W4 → R. La reproduction avec modèle et la mémoire sont suivies séparément.
Coche active dès qu'un personnage est placé.
Démonstration W4 : un personnage en haut à gauche, puis « En haut, ici. En haut, là aussi. » Démonstration M6 : un personnage, volets fermés, puis replacé.
Correction : les deux façades sont montrées ensemble. Un personnage juste mais mal placé est distingué d'un mauvais personnage. Un placement en miroir est enregistré à part (« gauche et droite inversées »).

## 6. D3 — La cuisine
Le cuisinier dort : sa recette est affichée sous forme de chiffres et d'images. L'enfant met les aliments dans une grande marmite. Corbeilles inépuisables, comme en M06.
Phrase, la même partout : « Regarde la recette du cuisinier. Prépare la potion du réveil. » L'adulte ne lit pas les chiffres.
| ID | Niveau | Recette affichée | Points | Autres aliments |
|---|---|---|---|---|
| D3-01 | C1 | 2 fraise | oui | pomme, œuf |
| D3-02 | C1 | 3 pomme | oui | banane, carotte |
| D3-03 | C1 | 1 œuf | oui | fraise, poire |
| D3-04 | C1 | 2 carotte | oui | œuf, banane |
| D3-05 | C1 | 3 poire | oui | pomme, fraise |
| D3-06 | C1 | 1 banane | oui | carotte, poire |
| D3-07 | C2 | 2 pomme | non | fraise, carotte |
| D3-08 | C2 | 3 banane | non | œuf, poire |
| D3-09 | C2 | 1 fraise | non | pomme, banane |
| D3-10 | C2 | 3 œuf | non | carotte, fraise |
| D3-11 | C2 | 2 poire | non | banane, pomme |
| D3-12 | C2 | 1 carotte | non | poire, œuf |
| D3-13 | C3 | 3 carotte ; 2 pomme | non | fraise, œuf |
| D3-14 | C3 | 1 fraise ; 3 banane | non | poire, carotte |
| D3-15 | C3 | 2 œuf ; 1 poire | non | pomme, banane |
| D3-16 | C3 | 3 pomme ; 1 fraise | non | œuf, carotte |
| D3-17 | C3 | 2 banane ; 3 carotte | non | fraise, poire |
| D3-18 | C3 | 1 poire ; 2 œuf | non | banane, pomme |
| D3-19 | C4 | 4 fraise | oui | banane, œuf |
| D3-20 | C4 | 5 œuf | oui | pomme, poire |
| D3-21 | C4 | 4 pomme | oui | carotte, fraise |
| D3-22 | C4 | 5 carotte | oui | poire, banane |
| D3-23 | C5 | 4 fraise ; 2 œuf | non | pomme, carotte |
| D3-24 | C5 | 5 banane ; 1 poire | non | fraise, œuf |
| D3-25 | C5 | 3 pomme ; 4 carotte | non | banane, poire |
| D3-26 | C5 | 5 œuf ; 3 fraise | non | carotte, pomme |
| D3-27 | C5 | 4 poire ; 2 banane | non | œuf, fraise |
| D3-28 | C5 | 2 carotte ; 5 pomme | non | poire, banane |
| D3-29 | R | 1 fraise | oui | œuf |
| D3-30 | R | 2 pomme | oui | banane |
| D3-31 | R | 2 carotte | oui | poire |
| D3-32 | R | 3 œuf | oui | carotte |

C1 : un aliment, chiffre de 1 à 3 accompagné d'autant de points. C2 : les mêmes chiffres, sans points. C3 : deux aliments, sans points. C4 : 4 et 5, avec points. C5 : deux aliments, de 1 à 5, sans points. R : un aliment, avec points, un seul autre aliment proposé.
Prérequis : C2 après C1 ; C3 après C2 ; C4 après C3 ; C5 après C4. Repli : C5 → C4 ; C4 → C3 ; C3 → C2 ; C2 → C1 ; C1 → R.
Suivi : avec des points, l'enfant peut compter sans lire le chiffre. C1, C4 et R sont donc enregistrés en num.make. Seuls C2, C3 et C5 prouvent le lien entre chiffre et quantité (num.digit.quantity, par chiffre).
Police « Lecture Milo » pour les chiffres. Marmite vide : coche inactive. Au-delà de 9 aliments, un de plus n'est pas ajouté.
Démonstrations : C1, « Il y a un 2 et deux points : je mets deux bananes. » ; C2, « C'est un 1 : je mets une poire. »
Correction : la recette réapparaît avec ses points à côté du contenu de la marmite, « C'est un 3. Tu as mis deux pommes, il en manque une. »

## 7. D4 — Les chambres
Une rangée de lits. L'enfant couche chaque personnage dans un lit. Un ordre et son inverse sont tous les deux justes : gauche et droite ne sont jamais demandées. « À côté » veut dire le lit voisin.
| ID | Niveau | Lits | Phrase pour l’adulte | Déjà couché | Ordres justes |
|---|---|---|---|---|---|
| D4-01 | B1 | 3 | Le roi dort entre la reine et le cuisinier. | — | reine – roi – cuisinier ou cuisinier – roi – reine |
| D4-02 | B1 | 3 | Le chat dort entre la reine et le dragon. | — | reine – chat – dragon ou dragon – chat – reine |
| D4-03 | B1 | 3 | Le cuisinier dort entre le chat et le dragon. | — | chat – cuisinier – dragon ou dragon – cuisinier – chat |
| D4-04 | B1 | 3 | Le lapin dort entre le chat et le roi. | — | chat – lapin – roi ou roi – lapin – chat |
| D4-05 | B1 | 3 | Le dragon dort entre le lapin et le roi. | — | lapin – dragon – roi ou roi – dragon – lapin |
| D4-06 | B2 | 4 | Le roi dort entre la reine et le cuisinier. Le chat dort à côté du cuisinier. | — | reine – roi – cuisinier – chat ou chat – cuisinier – roi – reine |
| D4-07 | B2 | 4 | Le chat dort entre la reine et le dragon. Le cuisinier dort à côté du dragon. | — | reine – chat – dragon – cuisinier ou cuisinier – dragon – chat – reine |
| D4-08 | B2 | 4 | Le cuisinier dort entre le chat et le dragon. Le lapin dort à côté du dragon. | — | chat – cuisinier – dragon – lapin ou lapin – dragon – cuisinier – chat |
| D4-09 | B2 | 4 | Le lapin dort entre le chat et le roi. Le dragon dort à côté du roi. | — | chat – lapin – roi – dragon ou dragon – roi – lapin – chat |
| D4-10 | B2 | 4 | Le dragon dort entre le lapin et le roi. La reine dort à côté du roi. | — | lapin – dragon – roi – reine ou reine – roi – dragon – lapin |
| D4-11 | B2 | 4 | La reine dort entre le lapin et le cuisinier. Le roi dort à côté du cuisinier. | — | lapin – reine – cuisinier – roi ou roi – cuisinier – reine – lapin |
| D4-12 | N1 | 3 | Le roi ne dort pas à côté de la reine. | — | roi – cuisinier – reine ou reine – cuisinier – roi |
| D4-13 | N1 | 3 | Le chat ne dort pas à côté de la reine. | — | chat – dragon – reine ou reine – dragon – chat |
| D4-14 | N1 | 3 | Le cuisinier ne dort pas à côté du chat. | — | cuisinier – dragon – chat ou chat – dragon – cuisinier |
| D4-15 | N1 | 3 | Le lapin ne dort pas à côté du chat. | — | lapin – roi – chat ou chat – roi – lapin |
| D4-16 | N1 | 3 | Le dragon ne dort pas à côté du lapin. | — | dragon – roi – lapin ou lapin – roi – dragon |
| D4-17 | N2 | 4 | Le roi et la reine dorment dans les lits des deux bouts. Le cuisinier ne dort pas à côté de la reine. | — | roi – cuisinier – chat – reine ou reine – chat – cuisinier – roi |
| D4-18 | N2 | 4 | Le chat et la reine dorment dans les lits des deux bouts. Le dragon ne dort pas à côté de la reine. | — | chat – dragon – cuisinier – reine ou reine – cuisinier – dragon – chat |
| D4-19 | N2 | 4 | Le cuisinier et le chat dorment dans les lits des deux bouts. Le dragon ne dort pas à côté du chat. | — | cuisinier – dragon – lapin – chat ou chat – lapin – dragon – cuisinier |
| D4-20 | N2 | 4 | Le lapin dort entre le chat et le roi. Le dragon ne dort pas à côté du chat. | — | chat – lapin – roi – dragon ou dragon – roi – lapin – chat |
| D4-21 | N2 | 4 | Le dragon dort entre le lapin et le roi. La reine ne dort pas à côté du lapin. | — | lapin – dragon – roi – reine ou reine – roi – dragon – lapin |
| D4-22 | N2 | 4 | La reine dort entre le lapin et le cuisinier. Le roi ne dort pas à côté du lapin. | — | lapin – reine – cuisinier – roi ou roi – cuisinier – reine – lapin |
| D4-23 | R | 3 | Le chat dort à côté du roi. | roi, lit 1 | roi – chat – (vide) |
| D4-24 | R | 3 | Le lapin dort à côté du dragon. | dragon, lit 3 | (vide) – lapin – dragon |
| D4-25 | R | 3 | La reine dort à côté du cuisinier. | cuisinier, lit 1 | cuisinier – reine – (vide) |
| D4-26 | R | 3 | Le dragon dort à côté de la reine. | reine, lit 3 | (vide) – dragon – reine |

B1 : trois lits, un indice « entre ». B2 : quatre lits, deux indices. N1 : trois lits, un indice « ne… pas » : le troisième dort donc au milieu. N2 : quatre lits, deux indices dont un « ne… pas ». R : deux lits libres, un seul personnage à coucher.
Hors R, l'ordre est unique à l'inversion près, et chaque indice est nécessaire.
Prérequis : B2 après B1 ; N1 après B1 ; N2 après B2 et N1. Repli : N2 → N1 ; N1 → B1 ; B2 → B1 ; B1 → R. « Ne pas » est suivi à part.
Coche active quand tout le monde est couché.
Démonstrations : B1, « Le lapin dort entre la reine et le dragon. » ; N1, « Le roi ne dort pas à côté du dragon. Alors on met le chat au milieu. »
Correction : les indices sont repris un par un ; celui qui n'est pas respecté est nommé et ses lits sont entourés.

## 8. D5 — Le mot magique
Une image, et la baguette de Mila. L'enfant donne un coup de baguette par syllabe. Le mot écrit n'est pas affiché.
Phrase de S1 : « Dis avec moi : papillon. Donne un coup de baguette pour chaque morceau du mot. »
Phrase de S2 à S4 : « Le mot magique est : papillon. Donne un coup de baguette pour chaque morceau du mot. » L'adulte dit le mot normalement, sans le découper.
| ID | Niveau | Mot | Découpage | Coups |
|---|---|---|---|---|
| D5-01 | S1 | chien | chien | 1 |
| D5-02 | S1 | lapin | la-pin | 2 |
| D5-03 | S1 | papillon | pa-pi-llon | 3 |
| D5-04 | S1 | fleur | fleur | 1 |
| D5-05 | S1 | cadeau | ca-deau | 2 |
| D5-06 | S1 | champignon | cham-pi-gnon | 3 |
| D5-07 | S2 | chat | chat | 1 |
| D5-08 | S2 | ballon | ba-llon | 2 |
| D5-09 | S2 | éléphant | é-lé-phant | 3 |
| D5-10 | S2 | cœur | cœur | 1 |
| D5-11 | S2 | gâteau | gâ-teau | 2 |
| D5-12 | S2 | escargot | es-car-got | 3 |
| D5-13 | S2 | canard | ca-nard | 2 |
| D5-14 | S2 | cuisinier | cui-si-nier | 3 |
| D5-15 | S3 | roi | roi | 1 |
| D5-16 | S3 | dragon | dra-gon | 2 |
| D5-17 | S3 | kangourou | kan-gou-rou | 3 |
| D5-18 | S3 | œuf | œuf | 1 |
| D5-19 | S3 | château | châ-teau | 2 |
| D5-20 | S3 | pantalon | pan-ta-lon | 3 |
| D5-21 | S3 | poisson | poi-sson | 2 |
| D5-22 | S3 | hérisson | hé-ri-sson | 3 |
| D5-23 | S3 | chapeau | cha-peau | 2 |
| D5-24 | S3 | pyjama | py-ja-ma | 3 |
| D5-25 | S4 | rhinocéros | rhi-no-cé-ros | 4 |
| D5-26 | S4 | macaroni | ma-ca-ro-ni | 4 |
| D5-27 | S4 | accordéon | a-ccor-dé-on | 4 |
| D5-28 | S4 | caméléon | ca-mé-lé-on | 4 |

S1, découverte : les carrés sont déjà affichés, un par syllabe ; chaque coup en allume un. S2 : aucun carré au départ, un carré apparaît à chaque coup. S3 : pas de carré, seulement une étincelle à chaque coup. S4 : quatre syllabes, sans carré, au plus un item par partie, pour que le nombre ne se devine pas.
Prérequis : S2 après S1 ; S3 après S2 ; S4 après S3. Repli : S4 → S3 ; S3 → S2 ; S2 → S1.
S1 donne la réponse : il ouvre S2 mais reste compté comme guidé, jamais comme une réussite autonome.
Un bouton efface les coups pour recommencer avant la coche. Coche inactive sans aucun coup.
Mots choisis sans « e » final prononcé différemment selon les régions : pas de « princesse », « licorne » ni « couronne ».
Démonstration : « panier », deux carrés, deux coups.
Correction : les carrés réapparaissent avec les coups de l'enfant au-dessus, et la phrase pour l'adulte découpe le mot, « É-lé-phant : trois morceaux. »

## 9. D6 — La guirlande du bal
Une guirlande suit une règle, mais un élément s'est trompé de place. L'enfant le touche, puis choisit celui qu'il faut mettre à la place.
Phrases, l'une après l'autre : « Regarde la guirlande. Il y en a un qui s'est trompé de place. Touche-le. » puis « Lequel faut-il mettre à la place ? »
Couleurs de fanions : r rouge, b bleu, j jaune, v vert. Objets : E étoile, C cœur, F fleur, L lune.
| ID | Niveau | Motif | Guirlande | Place fausse | À mettre | Choix |
|---|---|---|---|---|---|---|
| D6-01 | G1 | AB | v r v j v r | 4 | r | j, r, v |
| D6-02 | G1 | AB | E F E F E C | 6 | F | F, E, C |
| D6-03 | G1 | AB | r v b v r v | 3 | r | v, b, r |
| D6-04 | G1 | AB | E C E C F C | 5 | E | C, F, E |
| D6-05 | G1 | AB | b j b r b r | 2 | r | j, r, b |
| D6-06 | G1 | AB | F E F E F L | 6 | E | F, E, L |
| D6-07 | G2 | AB | j j j v j v j v | 2 | v | r, v, j |
| D6-08 | G2 | AB | L F L F F F L F | 5 | L | L, E, F |
| D6-09 | G2 | AB | r j r j r r r j | 6 | j | j, b, r |
| D6-10 | G2 | AB | L E L E E E L E | 5 | L | C, L, E |
| D6-11 | G2 | AB | r b r r r b r b | 4 | b | r, j, b |
| D6-12 | G2 | AB | L E L E L L L E | 6 | E | L, E, C |
| D6-13 | G2 | AB | v v v r v r v r | 2 | r | r, v, b |
| D6-14 | G3 | AAB | j j b j j j j j b | 6 | b | r, b, j |
| D6-15 | G3 | ABB | C E E E E E C E E | 4 | C | F, E, C |
| D6-16 | G3 | AAB | j j b j j b j j j | 9 | b | j, r, b |
| D6-17 | G3 | ABB | E E L E L L E L L | 2 | L | E, L, C |
| D6-18 | G3 | AAB | j j b b j b j j b | 4 | j | r, j, b |
| D6-19 | G3 | ABB | L E L L E E L E E | 3 | E | E, L, C |
| D6-20 | G4 | ABC | v v r v b r v b r | 2 | b | v, r, b |
| D6-21 | G4 | ABC | C E E C F E C F E | 2 | F | F, C, E |
| D6-22 | G4 | ABC | b r j r r j b r j | 4 | b | b, r, j |
| D6-23 | G4 | ABC | F E C E E C F E C | 4 | F | E, C, F |
| D6-24 | G4 | ABC | v j r v j j v j r | 6 | r | j, v, r |
| D6-25 | G4 | ABC | C L F C L F C L C | 9 | F | F, L, C |
| D6-26 | R | AB | v b j b v | 3 | v | b, j, v |
| D6-27 | R | AB | v j v j r | 5 | v | j, r, v |
| D6-28 | R | AB | r b r b j | 5 | r | b, j, r |
| D6-29 | R | AB | v b r b v | 3 | v | b, v, r |

G1 : l'erreur est un élément étranger à la suite. G2 : l'erreur est un élément de la suite, au mauvais endroit. G3 : suites AAB et ABB. G4 : suite de trois éléments. R : cinq éléments ; le bon élément se met tout seul une fois l'erreur trouvée.
Une seule correction est possible dans chaque guirlande, pour une règle de deux ou trois éléments.
Prérequis : G2 après G1 ; G3 après G2 ; G4 après G2. Repli : G4 → G2 ; G3 → G2 ; G2 → G1 ; G1 → R.
Si l'enfant touche un élément juste : la règle est dite à voix haute, puis nouvel essai. La place et le remplacement sont enregistrés séparément.
Démonstration : bleu, vert, bleu, rouge, bleu, vert.
Correction : la guirlande est dite en entier et l'élément est remplacé.
Après le dernier item, la chorégraphie de fin commune est jouée, puis l'écran de fin.

## 10. Images
Cinq images à fournir, prompt remis avec cette fiche : introduction, puzzle, personnages endormis, deux planches de mots. Réutilisés : aliments de M04 et M06, objets déjà fournis de M02 à M06, licorne compagnon. Dessinés par le jeu : quadrillage, flèches, clé, porte, façades et volets, marmite, recettes, lits, fanions, lune, carrés, collier à grelot.

## 11. Critères d'acceptation
- Six défis × 3 items, six pièces sans doublon, collier gagné une fois ; données de Milo et de M01 à M06 inchangées ; anciennes sauvegardes toujours valables.
- Banques identiques aux tableaux (171 items, vérifié par test).
- Tests : D1, trajets recalculés et étape toujours utile ; D2, aucun modèle en double dans un niveau ; D4, ordre unique à l'inversion près et indices nécessaires ; D5, S1 jamais compté comme autonome ; D6, correction unique.
- Collier visible sur la licorne dans ses six poses, à l'accueil, au repaire, en exercice et en fin de mission.
- La mission de révision reprend les items de M07.
- Glisser et toucher-toucher équivalents ; écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier W9, B2 et G3 ; captures pendant le glissé.
- À observer lors des premières parties : passage de C1 à C2, « ne pas » en N1, mots dits sans découpage en S2.
