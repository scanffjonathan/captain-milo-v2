# Captain Milo — Missions 07, 08 et 09 : consolider la lecture
Version 1.0 — 25 décembre 2026 — conçue par Claude avec le créateur, qui a validé la consolidation, l'histoire du train, le nombre de défis, les prénoms inventés et le jugement « lu seul / lu avec aide ». Il a fourni les images et choisi les récompenses. Banques détaillées à relire. Une seule fiche : les trois missions partagent le niveau, les jeux et le code.

## 0. Décisions du créateur
- Aucun son nouveau dans ces trois missions ; OU vient après la mission 10, consacrée à l'enchaînement des syllabes.
- L'enfant lit lentement et assemble difficilement deux syllabes : c'est l'objectif.
- L'adulte cache les syllabes à la main : pas de cache dans l'application.
- Il ne confond pas les lettres ; c'est la concentration qui baisse par moments. Défis courts et variés, aucun défi consacré à une paire de lettres.
- Même niveau pour les trois missions.
- Récompenses : fusée dorsale pour le chien (7), lasso pour Milo (8), bottes pour le chien (9).

## 1. Histoires
| Mission | Histoire | Fin |
|---|---|---|
| 7 Le petit train | La machine à étiquettes du Docteur Panne mélange les wagons. | Milo conduit la locomotive ; le Docteur Panne est couvert d'étiquettes. |
| 8 Le restaurant toqué | La machine à cuisiner lance les plats et mélange les commandes. | Les monstres se régalent ; le Docteur Panne fait la vaisselle. |
| 9 La fusée farceuse | La fusée se pilote seule et perd ses pièces. | Milo danse sur la lune ; le Docteur Panne flotte la tête en bas. |

Les textes lus par l'adulte sont dans `src/missions/syllable-missions.mjs`.

## 2. Contenu
- Mots de deux syllabes, écrits avec les 17 sons simples. Un seul a une syllabe d'une lettre : BOA (BO + A).
- Cinq défis de trois questions par mission. Un jeu différent à chaque défi, jamais deux fois le même dans une mission, avec son propre décor : billet, signaux, train, quai et fenêtres (7) ; commandes, marmite, clients, nappe et menu (8) ; coque de fusée, planètes, extraterrestres, tableau de bord et décollage (9).
- Nouveaux mots : PITA, DINO, SUMO, SAMU, BOA, DADA, TOTO, TITI, TINA, TINO, LILI, LULU, MIMI, NINA, MILA, RIRI, FIFI, SARA, ZAZA, POLO, SODA…
- **Prénoms inventés :** l'enfant ne peut pas les deviner, il doit les déchiffrer. L'adulte est prévenu à chaque fois. Ils n'entrent ni dans la bibliothèque des mots, ni dans la révision.
- Sens à expliquer si besoin : PITA, SUMO, SAMU, RAVI, BOA, DADA, POLO, SODA. L'adulte en a une définition courte dans sa consigne quand il dit le mot.

| Jeu | Action de l'enfant | Compétence |
|---|---|---|
| Syllabe manquante | choisir la syllabe entendue qui complète le mot | WORD_BUILD.missing_syllable |
| Lecture à voix haute | lire un mot ; l'adulte juge | WORD_READ.2syl |
| Prénoms | lire un vrai prénom, puis deux inventés | WORD_READ.2syl, WORD_READ.invented |
| Assemblage | écrire le mot entendu avec deux syllabes parmi six | WORD_BUILD.2syl |
| Mot et images | lire un mot, choisir parmi cinq images | WORD_COMP.distinct_images |
| Trois mots, quatre images | relier chaque mot à son image | WORD_COMP.distinct_images |
| Mot entendu | choisir parmi cinq mots écrits proches | WORD_RECOG.heard |
| Changer une syllabe | PAPA devient PAPI | SYL_MAN.replace_vowel, .replace_consonant |

## 3. Règles
1. **Un seul niveau.** Un défi manqué revient avec moins de choix, jamais avec une activité sans lecture.
2. **Rien ne bloque.** Chaque défi a toujours trois questions. Si un son n'est pas disponible, la question est guidée : l'adulte dit les sons et montre la réponse. Elle compte pour la pièce, pas comme réussite autonome.
3. **Choix des questions :** jamais vues d'abord, puis les mots les moins employés ; un mot en difficulté récente est mis de côté.
4. **Ouverture des mots des missions 1 à 5 :** tant qu'un mot reste fermé, la première lecture à voix haute est une syllabe utile (règles permanentes v1.5).
5. **Erreur :** partie fausse barrée sans la solution, un nouvel essai, solution au second raté, pas de pièce pour cette fois ; seuls les défis manqués se rejouent (règles v1.14).
6. **Seul ou avec aide :** jugé à chaque lecture à voix haute ; question facultative après chaque autre problème réussi (règles v1.14). Si l'adulte cache une syllabe avec le doigt, choisir « Lu avec aide ». Aucun effet sur la pièce ni sur le niveau de ces missions.
7. **Images :** l'adulte peut les nommer, jamais lire le mot. Les mots apparaissent sous les images après la réponse.
8. **Révision :** les mots de ces missions, une fois rencontrés, reviennent dans « L'os enterré ». Les trois mots à relier n'y sont pas repris : ce jeu ne cible pas un mot précis.

## 4. Après une erreur
| Jeu | Ce que voit l'enfant | Phrase de l'adulte |
|---|---|---|
| Lecture, prénoms | le mot coupé en deux syllabes | « Lis chaque morceau, puis tout ensemble. » Puis l'enfant relit seul. |
| Syllabe manquante, assemblage, changement, mot entendu | sa réponse à côté de la bonne | « Ici, on lit… On veut… Quelle syllabe change ? » |
| Mot et images | le mot de l'image choisie à côté du mot lu | « Relis le mot. Tu as choisi… » |
| Trois mots, quatre images | les mots à relire | « Relis ce mot morceau par morceau. » |

## 5. À observer
- Temps pour lire un mot, et part de « lu seul » entre les missions 7 et 9.
- Les prénoms inventés sont-ils nettement plus difficiles que les vrais mots ? Si oui, l'enfant s'appuie encore sur la mémoire ou le sens.
- Mots mal connus : PITA, SAMU, RAVI.

## 6. Banques exactes
`tests/missions-07-09.test.mjs` compare ces tableaux au jeu : corriger les deux ensemble.

### Mission 7, défi 1 : Le billet déchiré

| Exercice | Mot | Place | Réponse | Syllabes proposées |
|---|---|---|---|---|
| M07-D1-01 | TIPI | 1 | TI | TI PI TA LI TU |
| M07-D1-02 | TUBA | 2 | BA | BA DA BO PA MI |
| M07-D1-03 | PAPI | 2 | PI | PI TI PO BI LU |
| M07-D1-04 | PITA | 1 | PI | PI TI PA BI MU |
| M07-D1-05 | DINO | 1 | DI | DI TI DU BI LA |
| M07-D1-06 | LAMA | 2 | MA | MA NA MI LA TO |
| M07-D1-07 | PUMA | 1 | PU | PU TU PA BU LI |
| M07-D1-08 | MIDI | 2 | DI | DI TI DA BI NO |
| M07-D1-09 | MOTO | 1 | MO | MO NO MA LO PI |
| M07-D1-10 | JUDO | 2 | DO | DO TO DI BO LA |
| M07-D1-11 | SALI | 1 | SA | SA ZA SI FA TU |
| M07-D1-12 | RAVI | 2 | VI | VI FI VA LI DO |

### Mission 7, défi 2 : Les panneaux de la gare

| Exercice | À lire |
|---|---|
| M07-D2-01 | TIPI |
| M07-D2-02 | TUBA |
| M07-D2-03 | PAPI |
| M07-D2-04 | PITA |
| M07-D2-05 | LAMA |
| M07-D2-06 | DINO |
| M07-D2-07 | PUMA |
| M07-D2-08 | TUTU |
| M07-D2-09 | MIDI |
| M07-D2-10 | TATA |
| M07-D2-11 | JUDO |
| M07-D2-12 | SALI |

### Mission 7, défi 3 : Accrocher les wagons

| Exercice | Mot | Syllabes proposées |
|---|---|---|
| M07-D3-01 | PITA | PI TA TI PA LU MO |
| M07-D3-02 | MOTO | MO TO TA MI PO LA |
| M07-D3-03 | DINO | DI NO DU NA TI LO |
| M07-D3-04 | JOLI | JO LI LA JU MI TO |
| M07-D3-05 | RAVI | RA VI RI VA LO TU |
| M07-D3-06 | MINI | MI NI NA MU LI PO |
| M07-D3-07 | SUMO | SU MO SA MI TU LO |
| M07-D3-08 | LAMA | LA MA MI LO NA TU |
| M07-D3-09 | TUBA | TU BA TA BU PU DI |
| M07-D3-10 | LOTO | LO TO LA TI MO PU |
| M07-D3-11 | TIPI | TI PI PA TU BI LO |
| M07-D3-12 | POLO | PO LO PA LI TO MU |

### Mission 7, défi 4 : Le bon quai

| Exercice | Mot | Images |
|---|---|---|
| M07-D4-01 | PITA | pita tipi piano pirate puma |
| M07-D4-02 | TIPI | tipi tuba tutu pita tatami |
| M07-D4-03 | TUBA | tuba tutu tipi piano bus |
| M07-D4-04 | DINO | dino dada dodo lama limace |
| M07-D4-05 | PUMA | puma pita lama tuba piano |
| M07-D4-06 | TUTU | tutu tuba tipi bus lit |
| M07-D4-07 | LAMA | lama lapin puma limace lampe |
| M07-D4-08 | MIDI | midi micro dino moto dodo |
| M07-D4-09 | DODO | dodo dada bobo dino lit |

### Mission 7, défi 5 : Les voyageurs

| Exercice | Prénom | Inventé |
|---|---|---|
| M07-D5-01 | TOTO | non |
| M07-D5-02 | TINA | non |
| M07-D5-03 | LILI | non |
| M07-D5-04 | TITI | non |
| M07-D5-05 | TOPI | oui |
| M07-D5-06 | PATU | oui |
| M07-D5-07 | TIPO | oui |
| M07-D5-08 | LUPA | oui |
| M07-D5-09 | TAPO | oui |
| M07-D5-10 | PILU | oui |
| M07-D5-11 | TUMI | oui |
| M07-D5-12 | POTI | oui |
| M07-D5-13 | PIMO | oui |
| M07-D5-14 | TALU | oui |

### Mission 8, défi 1 : La bonne commande

| Exercice | Mot | Mots proposés |
|---|---|---|
| M08-D1-01 | PAPI | PAPI PAPA PIPI TATA TIPI |
| M08-D1-02 | TIPI | TIPI PIPI TITI TUTU PITA |
| M08-D1-03 | DODO | DODO BOBO DADA JUDO TOTO |
| M08-D1-04 | MINI | MINI MIDI FINI MIMI NINA |
| M08-D1-05 | LAMA | LAMA PUMA LUNA MILA TATA |
| M08-D1-06 | SALI | SALI JOLI SAMU LILI SARA |
| M08-D1-07 | MIDI | MIDI MINI MIMI DADA TITI |
| M08-D1-08 | TATA | TATA PAPA TUTU TOTO TITI |
| M08-D1-09 | RAVI | RAVI RIRI SARA SALI JOLI |
| M08-D1-10 | SUMO | SUMO SAMU PUMA MOTO JUDO |
| M08-D1-11 | PITA | PITA TIPI PAPI TINA PIPI |
| M08-D1-12 | BOBO | BOBO DODO TOTO LOTO DADA |

### Mission 8, défi 2 : La marmite

| Exercice | Affiché | Demandé | Syllabes proposées |
|---|---|---|---|
| M08-D2-01 | PAPA | PAPI | PI TI PO BI |
| M08-D2-02 | TIPI | PIPI | PI TA BI LI |
| M08-D2-03 | MIDI | MINI | NI TI MU LI |
| M08-D2-04 | MINI | FINI | FI VI FA TI |
| M08-D2-05 | TUBA | TUTU | TU PU DU TO |
| M08-D2-06 | SALI | JOLI | JO JU VO SO |
| M08-D2-07 | LAMA | PUMA | PU TU PI BU |
| M08-D2-08 | MOTO | LOTO | LO LA NO PO |
| M08-D2-09 | MILA | MILO | LO NO LU RO |

### Mission 8, défi 3 : Les clients monstres

| Exercice | Prénom | Inventé |
|---|---|---|
| M08-D3-01 | RIRI | non |
| M08-D3-02 | FIFI | non |
| M08-D3-03 | MIMI | non |
| M08-D3-04 | ZAZA | non |
| M08-D3-05 | SARA | non |
| M08-D3-06 | BADU | oui |
| M08-D3-07 | BIDO | oui |
| M08-D3-08 | DABO | oui |
| M08-D3-09 | RUBA | oui |
| M08-D3-10 | ZADI | oui |
| M08-D3-11 | BUMI | oui |
| M08-D3-12 | DUBA | oui |
| M08-D3-13 | FODI | oui |
| M08-D3-14 | NABU | oui |
| M08-D3-15 | DIBO | oui |

### Mission 8, défi 4 : Les trois plats

| Exercice | Mots | Images |
|---|---|---|
| M08-D4-01 | PITA DINO BOBO | pita dino bobo tutu |
| M08-D4-02 | SUMO TUBA DODO | sumo tuba dodo puma |
| M08-D4-03 | LAMA MIDI SAMU | lama midi samu dada |
| M08-D4-04 | BOA TIPI PITA | boa tipi pita lama |
| M08-D4-05 | DADA PUMA TUTU | dada puma tutu dodo |
| M08-D4-06 | SAMU DINO TUBA | samu dino tuba sumo |
| M08-D4-07 | MIDI BOBO LAMA | midi bobo lama tipi |
| M08-D4-08 | DODO BOA PUMA | dodo boa puma pita |
| M08-D4-09 | TIPI SUMO DADA | tipi sumo dada boa |

### Mission 8, défi 5 : Le menu des monstres

| Exercice | À lire |
|---|---|
| M08-D5-01 | SUMO |
| M08-D5-02 | SAMU |
| M08-D5-03 | DODO |
| M08-D5-04 | BOBO |
| M08-D5-05 | DADA |
| M08-D5-06 | MINI |
| M08-D5-07 | RAVI |
| M08-D5-08 | FINI |
| M08-D5-09 | BOA |
| M08-D5-10 | LAMA |
| M08-D5-11 | PITA |
| M08-D5-12 | TUBA |

### Mission 9, défi 1 : Réparer la fusée

| Exercice | Mot | Syllabes proposées |
|---|---|---|
| M09-D1-01 | SUMO | SU MO SA MA TU NO |
| M09-D1-02 | DODO | DO DO DA BO TO LI |
| M09-D1-03 | MIDI | MI DI NI TI MU DA |
| M09-D1-04 | BOBO | BO BO DO PO BA LI |
| M09-D1-05 | SOFA | SO FA SA VA FO TU |
| M09-D1-06 | SAMU | SA MU MA SU NU LI |
| M09-D1-07 | FINI | FI NI VI MI FA NO |
| M09-D1-08 | JUDO | JU DO JO DU TO VA |
| M09-D1-09 | LUNA | LU NA LA NU RU MO |
| M09-D1-10 | SODA | SO DA DO SA ZO TI |
| M09-D1-11 | TOTO | TO TO PO TA DO MI |
| M09-D1-12 | DADA | DA DA TA DO BA NU |

### Mission 9, défi 2 : Les planètes

| Exercice | Mots | Images |
|---|---|---|
| M09-D2-01 | TUTU TUBA PITA | tutu tuba pita tipi |
| M09-D2-02 | DODO DADA DINO | dodo dada dino bobo |
| M09-D2-03 | SUMO SAMU MIDI | sumo samu midi puma |
| M09-D2-04 | LAMA PUMA BOA | lama puma boa dada |
| M09-D2-05 | TIPI TUTU BOBO | tipi tutu bobo tuba |
| M09-D2-06 | DINO MIDI PITA | dino midi pita sumo |
| M09-D2-07 | BOA SAMU DODO | boa samu dodo lama |
| M09-D2-08 | PUMA DADA TUBA | puma dada tuba dino |
| M09-D2-09 | BOBO SUMO LAMA | bobo sumo lama samu |

### Mission 9, défi 3 : Les extraterrestres

| Exercice | Prénom | Inventé |
|---|---|---|
| M09-D3-01 | TINO | non |
| M09-D3-02 | NINA | non |
| M09-D3-03 | MILA | non |
| M09-D3-04 | LUNA | non |
| M09-D3-05 | LULU | non |
| M09-D3-06 | ZULI | oui |
| M09-D3-07 | ZIMA | oui |
| M09-D3-08 | VUZI | oui |
| M09-D3-09 | JIRO | oui |
| M09-D3-10 | RIZU | oui |
| M09-D3-11 | ZAVI | oui |
| M09-D3-12 | FIZO | oui |
| M09-D3-13 | JUVA | oui |
| M09-D3-14 | LUZO | oui |
| M09-D3-15 | MIZU | oui |

### Mission 9, défi 4 : Les boutons de la fusée

| Exercice | Affiché | Demandé | Syllabes proposées |
|---|---|---|---|
| M09-D4-01 | TITI | TIPI | PI BI TA DI |
| M09-D4-02 | PIPI | PAPI | PA TA BA PO |
| M09-D4-03 | NINA | TINA | TI PI DI TA |
| M09-D4-04 | DINO | TINO | TI PI TU FI |
| M09-D4-05 | LUNA | LULU | LU RU NU LO |
| M09-D4-06 | TOTO | MOTO | MO NO MA PO |
| M09-D4-07 | JUDO | DODO | DO TO BO DU |
| M09-D4-08 | FINI | MINI | MI NI MU LI |
| M09-D4-09 | SARA | SALI | LI RI LA NI |

### Mission 9, défi 5 : Le grand départ

| Exercice | À lire |
|---|---|
| M09-D5-01 | JUDO |
| M09-D5-02 | MINI |
| M09-D5-03 | DINO |
| M09-D5-04 | RAVI |
| M09-D5-05 | BOBO |
| M09-D5-06 | TIPI |
| M09-D5-07 | SALI |
| M09-D5-08 | SAMU |
| M09-D5-09 | MIMI |
| M09-D5-10 | DADA |
| M09-D5-11 | PITA |
| M09-D5-12 | SUMO |
