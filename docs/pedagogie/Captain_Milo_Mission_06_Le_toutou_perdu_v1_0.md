# Captain Milo — Mission 06 : Le toutou perdu
Version 1.4 — 25 décembre 2026 — conçue par Claude avec le créateur, qui a validé l'histoire, les six défis et les premières phrases. Banques détaillées à relire. Programmée le 23 décembre 2026 ; précisions de la version 1.1 au §12. Version 1.2, après le premier essai du créateur : les chemins de D1 forment de vrais mots, la consigne de l'adulte reste toujours ouverte, « élimine » remplace « ferme » dans D3 (§13). Version 1.3 : dans D1, l'adulte dit le mot entier (§14). Version 1.4 : le niveau ne monte que si le parent confirme « seul » (§3.2).

## 0. Références et périmètre
Captain Milo uniquement. Règles permanentes v1.6, référentiel et cahier des charges v2.1, fiche M05. Ne modifie ni Wonder Mila, ni les missions, données ou récompenses antérieures. Conçue sans export de résultats : la difficulté réelle est à observer.

Décisions du créateur (23 décembre 2026) :
- le son OU est reporté à la mission suivante ;
- **rien ne doit bloquer le gain du chien** (règles au §3) ;
- histoire, six défis et premières phrases acceptés.

## 1. Scénario
Introduction, lue par le parent (image distincte du puzzle) :

> Le Docteur Panne rêve de trouver le plus gros os de dinosaure du monde.
>
> Il a inventé une machine qui creuse toute seule.
>
> Mais elle s'est emballée et a fait des trous partout dans le parc !
>
> Un petit chien sans maison a suivi l'odeur de l'os. Il est coincé au fond d'un tunnel.
>
> **Aide Captain Milo à retrouver le toutou !**

Fin : « Le petit chien saute dans les bras de Milo ! Milo lui donne un collier avec un éclair. Le Docteur Panne a enfin son os géant… mais il est en plastique ! »

« Toutou » est dit par l'adulte, jamais donné à lire : ce mot contient OU. Dans les phrases à lire, le chien est désigné par IL.

Récompense : le chien compagnon à la place du gadget, puis choix de son nom (`docs/COMPAGNONS.md`). L'écran de fin annonce « Nouveau compagnon ! ». Puzzle à six pièces.

## 2. Contenu pédagogique
- **Aucun son nouveau** si les 17 sons simples sont disponibles. Si l'un d'eux est déclaré inconnu, il devient la nouveauté de la partie, avec la présentation habituelle, un seul par partie.
- **Structure nouvelle : la consonne finale prononcée** (FIL, BUS, MUR). C'est un enchaînement de sons connus, pas une nouvelle correspondance.
- **Premières phrases**, de trois à cinq mots, entièrement déchiffrables.
- 26 mots s'ajoutent aux 11 déjà proposés. Syllabes simples : TUTU, TIPI, TATAMI, PIPI, DODO, BOBO, MIDI, MINI, FINI, SALI, SAFARI, BU, LU, VU, RI. Consonne finale ou IL : FIL, BUS, MUR, TIR, DUR, BAL, MAL, VIS, IL, RADAR, ANIMAL.
- Prononciation : une lettre, un son. S final prononcé dans BUS et VIS seulement, sans en tirer de règle. O fermé dans DODO, BOBO, MILO, LAVABO. DU (/dy/), LA et A sont lisibles avec les sons simples.
- Sens à expliquer hors question si besoin : TIPI, TATAMI, RADAR, SAFARI, TUTU, BAL, VIS.
- Exclus : LE, UN, ET, EST, les mots avec OU, É, CH, E final ou lettre muette, MOTO (O ouvert).

Six défis × 3 questions = 18 questions, sauf reprises. Environ 10 minutes, en une ou plusieurs fois.

| Défi | Action | Compétence principale |
|---|---|---|
| D1 Traverser le trou | écrire un mot entendu en choisissant ses syllabes, de pierre en pierre | WORD_BUILD (et SYL_ENC par syllabe) |
| D2 Dérégler la machine | changer ou ajouter une pièce d'un mot | SYL_MAN.replace_vowel, .replace_consonant, .add |
| D3 Les caisses à indices | écarter des caisses en analysant leurs mots | WORD_CLUES (nouvelle, hors pourcentages) |
| D4 Le sac de secours | lire une liste et prendre les bons objets | WORD_COMP.distinct_images, puis .functional_list |
| D5 Les lampes du tunnel | lire à voix haute | SYL_READ.CV, WORD_READ.*, SENT_READ.short |
| D6 Que s'est-il passé ? | lire une phrase, trouver ou reconstruire la scène | SENT_COMP.action, .role_reversal |

## 3. Règles communes

### 3.1 Le chien n'est jamais bloqué
1. **Aucun défi n'est reporté.** Chaque défi propose toujours trois questions.
2. **Les mots n'attendent pas une preuve de syllabe.** Dans cette mission, un mot est proposé dès que ses sons sont disponibles, sauf après deux échecs récents sur ce mot. À nombre d'emplois égal, passer d'abord ceux dont toutes les syllabes ont été lues. Ces essais ne changent pas les conditions d'ouverture des missions 1 à 5.
3. **Niveau S (secours).** Il sert quand le niveau N1 n'a pas trois questions admissibles, ou après un échec au N1.
4. **S guidé, sans aucune condition.** S'il manque encore des questions, prendre celles du niveau S même si un son n'est pas disponible : l'adulte dit d'abord le son des lettres et montre l'exemple. La réponse est enregistrée comme guidée, sans crédit d'autonomie, mais elle compte pour la pièce.
5. **Tout niveau donne la pièce.** Le chien se gagne avec six pièces, cumulées entre les parties. Réussir au niveau S suffit.
6. **Un défi manqué se rejoue seul, un niveau plus bas**, jusqu'à S, en fin de mission ou depuis l'introduction. La règle générale reste inchangée : une erreur dans un défi ne donne pas sa pièce pour cette fois. Au niveau S, après deux échecs du même défi, passer au S guidé.
7. « Pas interprétable » et une lecture passée ne retirent pas la pièce (règle v1.6).

### 3.2 Niveaux
- Le niveau est propre à chaque défi et conservé d'une partie à l'autre, déduit de l'historique.
- Départ : N1. Pour D1, départ en N2 si au moins quatre des cinq dernières constructions ou reconnaissances autonomes de syllabes sont réussies. Pour D2 à D5, départ en N2 si la bibliothèque contient au moins cinq mots. D6 commence toujours en N1.
- Défi réussi sans erreur et confirmé « seul » par le parent à chaque problème : niveau suivant à la prochaine partie. Réussi avec aide, ou sans confirmation : même niveau. Les niveaux de secours (S guidé, S) remontent sans confirmation. Défi manqué : niveau inférieur. La pièce est gagnée dans tous les cas de réussite.
- Les questions déjà vues passent après les autres. Positions mélangées à chaque présentation.
- **Démonstration de la consonne finale**, une fois, hors score, avant la première question qui en contient une : l'adulte lit SU, ajoute R, lit SUR. SUR n'est dans aucune banque.
- **Démonstration de la phrase**, une fois, hors score, avant D6 en N1 : l'adulte lit « PAPA A RI. » en suivant du doigt.

### 3.3 Écran, erreur, suivi
- Bouton A/a sur les six défis, bouton d'observation, textes rendus par le jeu en police « Lecture Milo ». Le geste est toujours possible en touchant, sans glisser.
- L'adulte ne lit jamais un mot de D3, D4, D5 ou D6 avant la réponse. Il peut nommer toutes les images, sans désigner la bonne, et répéter dictées et indices sans que cela compte comme une aide.
- Les objets à choisir ont le même aspect. Aucun indice par la couleur, la place ou la taille.
- Erreur : partie fausse barrée sans la solution, puis un nouvel essai de la même question ; solution au second raté (règle v1.14). Les phrases de l'adulte indiquées pour chaque défi sont celles du second raté.
- Bibliothèque : seuls les mots isolés réussis en D4 et D5 y entrent. Pas ceux de D2 (un modèle est affiché), D3 (analyse partielle) ou D6 (phrase).
- Chaque ligne des tableaux est une question exacte, identifiant préfixé `M06-`. Rien n'est inventé en cours de jeu. S : secours ; N1 à N3 : niveaux.
- Une question n'est admissible que si tous les sons écrits qu'elle affiche sont disponibles, sauf en S guidé. Les noms des images ne comptent pas.

## 4. D1 — Traverser le trou
But : comprendre que des syllabes mises à la suite forment un mot (demande du créateur). Tous les chemins donnent un mot, ou un petit groupe de deux mots en N3 et pour LA MOTO et MA TATA.

Scène : le parc et un grand trou. Des pierres plates portent des syllabes, une rangée par étape. Milo saute sur la pierre touchée quand le chemin entier est validé.

Phrase pour l'adulte, à tous les niveaux : « Écris le mot TUBA. » (« Écris les mots LA MOTO. » pour deux mots), avec une courte explication si le mot est peu courant. L'enfant découpe lui-même le mot en syllabes. Au niveau S, l'adulte peut le répéter lentement : « pa… pi ».

Après une réussite, ou après le second essai : « TU + BA ➜ TUBA » s'affiche et l'enfant relit ce qu'il a écrit. C'est une construction de mot (WORD_BUILD) : un mot seul, construit sans erreur ni aide, entre dans la bibliothèque, comme dans les missions 1 à 5. Les groupes de deux mots n'y entrent pas. Relire le mot plus tard dans la même partie ne compte pas.

Une rangée est affichée en colonne : le chemin se lit de gauche à droite. Un choix par rangée, modifiable jusqu'à la coche. Chaque rangée est enregistrée séparément : une erreur d'ordre (syllabes justes, mal placées) est distinguée d'une confusion de sons. Dans chaque rangée, un piège change la voyelle et un autre la consonne ; au niveau S, un seul des deux. S : 2 syllabes, 2 pierres par rangée ; N1 : 2 syllabes, 4 pierres ; N2 : 3 syllabes, 3 pierres ; N3 : 4 syllabes, 4 pierres. Les identifiants D1-01 à D1-34 désignaient les chemins sans signification de la version 1.1 et ne sont pas réemployés.

Correct : Milo traverse. Erreur : la pierre choisie s'enfonce doucement, sans chute. Adulte : « On veut écrire tuba : tu… ba. Tu as choisi [réponse]. Écoute : [cible]. Quelle lettre change ? »

| ID | Niveau | Chemin | Mot dicté | Pierres de chaque rangée |
|---|---|---|---|---|
| D1-35 | S | PA, PI | PAPI | PA PO ; PI TI |
| D1-36 | S | LA, MA | LAMA | LA LU ; MA NA |
| D1-37 | S | MI, LO | MILO | MI NI ; LO LU |
| D1-38 | S | DO, DO | DODO | DO DA ; DO BO |
| D1-39 | S | TU, TU | TUTU | TU TI ; TU LU |
| D1-40 | S | PA, PA | PAPA | PA TA ; PA PU |
| D1-41 | N1 | TI, PI | TIPI | TI TA DI LU ; PI PU BI MO |
| D1-42 | N1 | TU, BA | TUBA | TU TO PU LI ; BA BO DA MI |
| D1-43 | N1 | PU, MA | PUMA | PU PI BU LO ; MA MU NA TI |
| D1-44 | N1 | JU, DO | JUDO | JU JA VU MI ; DO DI BO LA |
| D1-45 | N1 | MO, TO | MOTO | MO MI NO LU ; TO TA DO PI |
| D1-46 | N1 | LO, TO | LOTO | LO LI RO PA ; TO TU PO MA |
| D1-47 | N1 | FI, NI | FINI | FI FA VI RU ; NI NO MI TA |
| D1-48 | N1 | SA, LI | SALI | SA SO FA TU ; LI LU RI BO |
| D1-49 | N1 | JO, LI | JOLI | JO JI VO TA ; LI LA NI PU |
| D1-50 | N1 | RA, VI | RAVI | RA RU NA TO ; VI VO FI LU |
| D1-51 | N1 | MI, DI | MIDI | MI MU LI SA ; DI DA TI RO |
| D1-52 | N1 | BO, BO | BOBO | BO BA PO LI ; BO BI DO NU |
| D1-53 | N2 | TA, TA, MI | TATAMI | TA TU DA ; TA TI PA ; MI MO NI |
| D1-54 | N2 | SA, LA, MI | SALAMI | SA SU FA ; LA LO NA ; MI MU LI |
| D1-55 | N2 | SA, FA, RI | SAFARI | SA SI ZA ; FA FO VA ; RI RO LI |
| D1-56 | N2 | LA, VA, BO | LAVABO | LA LI RA ; VA VU FA ; BO BI DO |
| D1-57 | N2 | DO, MI, NO | DOMINO | DO DU BO ; MI MA NI ; NO NA MO |
| D1-58 | N2 | BO, NO, BO | BONOBO | BO BI PO ; NO NU LO ; BO BA DO |
| D1-59 | N2 | LA, MO, TO | LA MOTO | LA LU MA ; MO MI NO ; TO TI PO |
| D1-60 | N2 | MA, TA, TA | MA TATA | MA MO NA ; TA TI DA ; TA TO PA |
| D1-61 | N3 | JO, LI, TU, TU | JOLI TUTU | JO JA VO MI ; LI LO RI PA ; TU TA PU NO ; TU TI DU LA |
| D1-62 | N3 | MI, NI, MO, TO | MINI MOTO | MI MA LI PU ; NI NU MI RO ; MO MU NO TA ; TO TI DO LA |
| D1-63 | N3 | LA, MA, DO, DU | LAMA DODU | LA LO RA TI ; MA MO NA PI ; DO DI BO SA ; DU DA TU NI |
| D1-64 | N3 | PU, MA, RA, VI | PUMA RAVI | PU PO BU LI ; MA MI NA TO ; RA RO LA DU ; VI VA FI MO |
| D1-65 | N3 | PA, PI, RI, RA | PAPI RIRA | PA PU TA LO ; PI PO BI MU ; RI RU LI NA ; RA RO LA TI |
| D1-66 | N3 | MI, LO, LI, RA | MILO LIRA | MI MU NI TA ; LO LA RO PI ; LI LU RI BO ; RA RI NA DU |
| D1-67 | N3 | JO, LI, TI, PI | JOLI TIPI | JO JU VO NA ; LI LA NI MU ; TI TO DI RA ; PI PA BI LO |
| D1-68 | N3 | MI, NI, LA, MA | MINI LAMA | MI MO LI TU ; NI NA MI PO ; LA LI RA BU ; MA MU NA DI |

## 5. D2 — Dérégler la machine
Scène : la machine du Docteur Panne affiche un mot sur son panneau, une lettre par emplacement. Changer le mot l'arrête peu à peu.

Phrase pour l'adulte : « Il est écrit [affiché]. Change une pièce pour écrire [demandé]. » Pour un ajout : « Ajoute une pièce pour écrire [demandé]. » En N3 : « Change deux pièces pour écrire [demandé]. » Le mot demandé n'est jamais affiché.

L'enfant touche une pièce puis l'emplacement. Toute pièce posée peut être reprise. Coche active après un changement. Seul le mot demandé est accepté.

Correct : une roue s'arrête, un voyant s'éteint. Erreur : la machine toussote un nuage de fumée. Adulte : « Ici, on lit [réponse]. On veut [demandé]. Écoute le début, le milieu et la fin. »

FI, MU, TI, VI, MA sont des syllabes de départ, pas des mots.

| ID | Niveau | Affiché | Demandé | Changement attendu | Pièces proposées |
|---|---|---|---|---|---|
| D2-01 | S | MA | MI | 2e pièce : A devient I | O T I |
| D2-02 | S | LA | LI | 2e pièce : A devient I | O M I |
| D2-03 | S | PA | PI | 2e pièce : A devient I | I T O |
| D2-04 | S | LI | MI | 1re pièce : L devient M | M T N |
| D2-05 | S | TA | PA | 1re pièce : T devient P | M I P |
| D2-06 | S | MU | LU | 1re pièce : M devient L | P L A |
| D2-07 | N1 | PAPA | PAPI | 4e pièce : A devient I | L I M O |
| D2-08 | N1 | PIPI | PAPI | 2e pièce : I devient A | U T A O |
| D2-09 | N1 | TIPI | PIPI | 1re pièce : T devient P | A M L P |
| D2-10 | N1 | PIPI | TIPI | 1re pièce : P devient T | T L M A |
| D2-11 | N1 | MINI | MIDI | 3e pièce : N devient D | P D A T |
| D2-12 | N1 | MIDI | MINI | 3e pièce : D devient N | T A L N |
| D2-13 | N1 | MINI | FINI | 1re pièce : M devient F | U L F V |
| D2-14 | N1 | BU | LU | 1re pièce : B devient L | A I L T |
| D2-15 | N1 | LU | VU | 1re pièce : L devient V | V F M T |
| D2-16 | N1 | VU | BU | 1re pièce : V devient B | P B A T |
| D2-17 | N2 | FI | FIL | ajouter L à la fin | L T P M U |
| D2-18 | N2 | MU | MUR | ajouter R à la fin | T P I R L |
| D2-19 | N2 | BU | BUS | ajouter S à la fin | T L M A S |
| D2-20 | N2 | TI | TIR | ajouter R à la fin | V A L R M |
| D2-21 | N2 | VI | VIS | ajouter S à la fin | A S M T F |
| D2-22 | N2 | MA | MAL | ajouter L à la fin | U P L T R |
| D2-23 | N2 | MUR | DUR | 1re pièce : M devient D | T P L D A |
| D2-24 | N2 | BAL | MAL | 1re pièce : B devient M | P I U M T |
| D2-25 | N2 | MAL | BAL | 1re pièce : M devient B | U T I B P |
| D2-26 | N2 | DUR | MUR | 1re pièce : D devient M | P T I N M |
| D2-27 | N3 | MUR | TIR | 1re pièce : M devient T ; 2e pièce : U devient I | I L O D P T |
| D2-28 | N3 | TIR | DUR | 1re pièce : T devient D ; 2e pièce : I devient U | D A O L M U |
| D2-29 | N3 | FIL | MAL | 1re pièce : F devient M ; 2e pièce : I devient A | P A O U T M |
| D2-30 | N3 | BAL | FIL | 1re pièce : B devient F ; 2e pièce : A devient I | U T O P F I |
| D2-31 | N3 | VIS | BUS | 1re pièce : V devient B ; 2e pièce : I devient U | O P B A U M |
| D2-32 | N3 | BUS | VIS | 1re pièce : B devient V ; 2e pièce : U devient I | O I L V M P |
| D2-33 | N3 | MAL | FIL | 1re pièce : M devient F ; 2e pièce : A devient I | F P S I T O |
| D2-34 | N3 | DUR | TIR | 1re pièce : D devient T ; 2e pièce : U devient I | T P I L M A |
| D2-35 | N3 | TATA | TUTU | 2e pièce : A devient U ; 4e pièce : A devient U | U U M L I O |
| D2-36 | N3 | TIR | MUR | 1re pièce : T devient M ; 2e pièce : I devient U | M O A P U L |

## 6. D3 — Les caisses à indices
Scène : le bord du tunnel et des caisses identiques, chacune avec une étiquette. Une seule cache la corde qui servira à descendre.

Phrase pour l'adulte : « La corde est dans une caisse. Écoute l'indice et élimine les caisses impossibles. » Donner un indice, laisser l'enfant agir, puis donner le suivant. Les sons sont prononcés, jamais le nom des lettres.

Toucher une caisse l'écarte ou la remet. Coche active quand il en reste une seule et que tous les indices ont été donnés. Aucun retour pendant les indices. L'étape où la bonne caisse a été écartée est enregistrée.

Correct : la caisse s'ouvre et la corde apparaît. Erreur : l'indice qui exclut la caisse choisie est montré avec son mot, la lettre utile soulignée quand elle y figure. Adulte : « Relisons cette étiquette. Est-ce qu'on entend [son] ? »

Vérifié par calcul : une seule réponse par question, et chaque indice est nécessaire.

| ID | Niveau | Caisses | Indices, dans l'ordre | Réponse |
|---|---|---|---|---|
| D3-01 | S | LI, MA, LA | On entend « aaa ». Le mot ne commence pas par « mmmm ». | LA |
| D3-02 | S | MI, MA, LI | On entend « mmmm ». On n'entend pas « aaa ». | MI |
| D3-03 | S | PI, MI, PA | On entend « iii ». Le mot ne commence pas par « mmmm ». | PI |
| D3-04 | S | LU, LA, MU | On entend « llll ». Le mot ne finit pas par « aaa ». | LU |
| D3-05 | S | PA, TA, TI | On entend « aaa ». On n'entend pas « p ». | TA |
| D3-06 | S | MA, MU, LA | On entend « mmmm ». Le mot ne finit pas par « uuu ». | MA |
| D3-07 | N1 | PAPA, TIPI, PUMA, PAPI | On entend « iii ». On n'entend pas « t ». | PAPI |
| D3-08 | N1 | PUMA, TUBA, TUTU, TIPI | On entend « uuu ». Le mot ne finit pas par « aaa ». | TUTU |
| D3-09 | N1 | DODO, MIDI, TIPI, MINI | On entend « d ». On n'entend pas « ooo ». | MIDI |
| D3-10 | N1 | MILO, LAMA, PUMA, SALAMI | On entend « llll ». On n'entend pas « iii ». | LAMA |
| D3-11 | N1 | MINI, TUTU, FINI, SALI | On entend « nnnn ». Le mot ne commence pas par « mmmm ». | FINI |
| D3-12 | N1 | BOBO, TUBA, DODO, MIDI | On entend « b ». Le mot ne finit pas par « aaa ». | BOBO |
| D3-13 | N1 | SALI, SALAMI, LAVABO, FINI | On entend « ssss ». On n'entend pas « mmmm ». | SALI |
| D3-14 | N1 | TUBA, TUTU, LAVABO, PUMA | On entend « b ». On n'entend pas « llll ». | TUBA |
| D3-15 | N1 | TIPI, PIPI, TUTU, MIDI | On entend « t ». On n'entend pas « uuu ». | TIPI |
| D3-16 | N1 | SALAMI, TATAMI, LAMA, TATA | On entend « iii ». On n'entend pas « llll ». | TATAMI |
| D3-17 | N2 | BUS, DUR, TIR, MUR, PUMA | On entend « rrrr ». Le mot ne commence pas par « t ». On n'entend pas « d ». | MUR |
| D3-18 | N2 | MAL, SALI, MILO, FIL, ANIMAL | On entend « iii ». Le mot ne commence pas par « aaa ». Le mot finit par « llll ». | FIL |
| D3-19 | N2 | VIS, BUS, TUBA, MUR, DUR | On entend « uuu ». On n'entend pas « rrrr ». Le mot ne commence pas par « t ». | BUS |
| D3-20 | N2 | TIPI, TIR, SAFARI, DUR, FIL | On entend « iii ». On n'entend pas « ffff ». On entend « rrrr ». | TIR |
| D3-21 | N2 | LAMA, MUR, BAL, FIL, MAL | On entend « aaa ». Le mot finit par « llll ». On n'entend pas « b ». | MAL |
| D3-22 | N2 | ANIMAL, SALI, BUS, VIS, MINI | On entend « iii ». On n'entend pas « llll ». On n'entend pas « mmmm ». | VIS |
| D3-23 | N2 | DODO, DUR, TIR, RADAR, MUR | On entend « d ». On n'entend pas « aaa ». On n'entend pas « ooo ». | DUR |
| D3-24 | N2 | BAL, MAL, FIL, BUS, TUBA | On entend « aaa ». On n'entend pas « t ». On entend « b ». | BAL |
| D3-25 | N2 | TIR, TATA, RADAR, LAMA, DUR | On entend « aaa ». On n'entend pas « t ». On n'entend pas « llll ». | RADAR |
| D3-26 | N2 | MINI, MAL, FIL, ANIMAL, LAMA | On entend « iii ». On n'entend pas « ffff ». Le mot ne commence pas par « mmmm ». | ANIMAL |
| D3-27 | N3 | DUR, TIR, PUMA, MUR, MAL, BUS | On entend « uuu ». On n'entend pas « p ». On entend « mmmm ». | MUR |
| D3-28 | N3 | RADAR, TIR, MILO, MIDI, TIPI, DUR | On entend « iii ». On n'entend pas « p ». On n'entend pas « mmmm ». | TIR |
| D3-29 | N3 | FIL, TIR, VIS, FINI, BAL, MAL | On entend « llll ». Le mot ne commence pas par « b ». Le mot ne commence pas par « mmmm ». | FIL |
| D3-30 | N3 | BUS, VIS, DUR, TUBA, MUR, BAL | On entend « uuu ». Le mot ne finit pas par « aaa ». Le mot ne finit pas par « rrrr ». | BUS |
| D3-31 | N3 | BUS, DUR, RADAR, MUR, DODO, TIR | On entend « d ». Le mot ne commence pas par « rrrr ». On n'entend pas « ooo ». | DUR |
| D3-32 | N3 | FIL, SALAMI, BUS, SAFARI, MINI, VIS | On entend « ssss ». On n'entend pas « b ». Le mot ne finit pas par « iii ». | VIS |
| D3-33 | N3 | BAL, LAMA, MUR, FIL, ANIMAL, MAL | On entend « mmmm ». Le mot finit par « llll ». Le mot ne commence pas par « aaa ». | MAL |
| D3-34 | N3 | RADAR, BAL, DUR, TIR, SAFARI, MUR | On entend « aaa ». On n'entend pas « ffff ». Le mot ne commence pas par « b ». | RADAR |

## 7. D4 — Le sac de secours
Scène : le sac magique de Milo, ouvert, une liste accrochée dessus, des objets posés dans l'herbe. Même un mur ou un lama y entre : c'est magique.

Phrase pour l'adulte : « Lis la liste et mets dans le sac ce qui est écrit. » Au niveau S : « Lis ce morceau. Quel objet commence comme cela ? »

L'enfant pose et retire librement jusqu'à la coche, active dès qu'un objet est posé. Elle ne dit pas s'il en manque. Oublis et objets en trop sont enregistrés séparément. L'ordre ne compte pas.

Correct : le sac se ferme et rebondit. Erreur : chaque mot de la liste est relié à son objet, avec le nom écrit sous les images. Adulte : « Relis ce mot morceau par morceau. »

Un oubli peut venir de l'attention : la question reste non réussie, mais le mot oublié n'est pas compté comme mal lu. Seuls les mots dont l'objet a été choisi entrent dans la bibliothèque, et seulement sans objet en trop : tout prendre ne prouve pas une lecture.

| ID | Niveau | Liste affichée | Objets proposés | Attendu |
|---|---|---|---|---|
| D4-01 | S | LA | lama, puma, vis | lama |
| D4-02 | S | PU | lama, puma, fil | puma |
| D4-03 | S | TU | salami, mur, tuba | tuba |
| D4-04 | S | SA | tuba, salami, lit | salami |
| D4-05 | S | MU | fil, lama, mur | mur |
| D4-06 | S | TI | tipi, lapin, puma | tipi |
| D4-07 | N1 | LAMA | lapin, lama, puma, lavabo | lama |
| D4-08 | N1 | PUMA | puma, lama, tuba, loup | puma |
| D4-09 | N1 | TUBA | tipi, puma, tutu, tuba | tuba |
| D4-10 | N1 | TUTU | lit, tipi, tutu, tuba | tutu |
| D4-11 | N1 | TIPI | lit, tipi, pirate, tutu | tipi |
| D4-12 | N1 | SALAMI | tatami, lama, salami, avocat | salami |
| D4-13 | N1 | LAVABO | salami, lavabo, lama, lapin | lavabo |
| D4-14 | N1 | TATAMI | salami, tuba, lit, tatami | tatami |
| D4-15 | N2 | FIL, TUBA | fil, tutu, tuba, vis, puma, mur | fil, tuba |
| D4-16 | N2 | BUS, TIPI | mur, bus, pirate, fil, tipi, tutu | bus, tipi |
| D4-17 | N2 | MUR, LAMA | vis, bus, puma, lama, mur, lapin | mur, lama |
| D4-18 | N2 | VIS, TUTU | tipi, fil, tuba, vis, bus, tutu | vis, tutu |
| D4-19 | N2 | RADAR, PUMA | avion, tuba, puma, radis, lama, radar | radar, puma |
| D4-20 | N2 | BUS, SALAMI | mur, avocat, salami, tuba, bus, lama | bus, salami |
| D4-21 | N2 | FIL, LAVABO | lama, lampe, lavabo, vis, lit, fil | fil, lavabo |
| D4-22 | N2 | MUR, TATAMI | tatami, radis, salami, tutu, bus, mur | mur, tatami |
| D4-23 | N3 | BUS, FIL, TIPI | tutu, tipi, vis, mur, bus, tuba, lit, fil | bus, fil, tipi |
| D4-24 | N3 | MUR, VIS, PUMA | vis, puma, lama, lion, bus, mur, tuba, fil | mur, vis, puma |
| D4-25 | N3 | RADAR, FIL, TUTU | radis, fil, avion, tutu, vis, radar, tipi, tuba | radar, fil, tutu |
| D4-26 | N3 | VIS, BUS, LAMA | lama, fil, puma, vis, lapin, lavabo, mur, bus | vis, bus, lama |
| D4-27 | N3 | MUR, RADAR, SALAMI | tatami, salami, avion, radar, mur, radis, lama, bus | mur, radar, salami |
| D4-28 | N3 | FIL, MUR, TUBA | mur, vis, puma, fil, tipi, tuba, tutu, bus | fil, mur, tuba |

## 8. D5 — Les lampes du tunnel
Scène : le tunnel sombre, trois lampes éteintes, la silhouette du chien au bout. L'écrit est sur une grande pancarte.

Phrase pour l'adulte : « Lis ce qui est écrit. » Il valide : correct, à revoir, pas interprétable.

Chaque partie prend trois lectures. S : trois syllabes. N1 : une syllabe puis deux mots. N2 : deux mots à consonne finale, puis un mot de N1. N3 : deux mots de N2 et une phrase. La syllabe de N1 est choisie d'abord parmi celles qui ouvrent un mot des missions 1 à 5.

Correct : une lampe s'allume et Milo avance. À revoir : le mot est découpé en morceaux, la lampe reste éteinte jusqu'au nouvel essai. Une phrase est correcte quand tous ses mots sont lus, même lentement. Adulte : « Lis chaque morceau, puis tout ensemble. »

| Niveau | Exercices |
|---|---|
| S | D5-01 MA · D5-02 MI · D5-03 LA · D5-04 LI · D5-05 PA · D5-06 PI · D5-07 TA · D5-08 TU |
| N1 syllabe | D5-09 TU · D5-10 TI · D5-11 PI · D5-12 DO · D5-13 BO · D5-14 MI · D5-15 DI · D5-16 NI · D5-17 FI · D5-18 SA · D5-19 LI · D5-20 TA · D5-21 MU · D5-22 BA |
| N1 mot | D5-23 PAPI · D5-24 TIPI · D5-25 TUTU · D5-26 PIPI · D5-27 DODO · D5-28 BOBO · D5-29 MIDI · D5-30 MINI · D5-31 FINI · D5-32 SALI · D5-33 BU · D5-34 LU · D5-35 VU · D5-36 RI · D5-37 TATAMI · D5-38 SAFARI |
| N2 mot | D5-39 FIL · D5-40 BUS · D5-41 MUR · D5-42 TIR · D5-43 DUR · D5-44 BAL · D5-45 MAL · D5-46 VIS · D5-47 IL · D5-48 RADAR · D5-49 ANIMAL |
| N3 phrase | D5-50 MILO A VU PAPI. · D5-51 PAPI A DU SALAMI. · D5-52 IL A MAL. · D5-53 MILO A FINI. · D5-54 IL A DU FIL. · D5-55 PAPI A VU LA VIS. · D5-56 IL A VU MILO. · D5-57 PAPI A RI. |

## 9. D6 — Que s'est-il passé ?
Scène : le chien est retrouvé. L'album du parc montre ce que chacun a fait. Personnages : Milo, Papi et le petit chien.

Phrase pour l'adulte : « Lis la phrase. Quelle image raconte la même chose ? » Avant toute phrase avec IL : « Il, c'est le petit chien. » Au niveau S : « Lis ce nom. Qui est-ce ? » En N3 : « Regarde l'image. Remets les mots dans l'ordre. » ou « Lis les deux phrases et mets les images dans l'ordre. »

« Papi salit Milo » décrit l'image ; l'enfant lit PAPI A SALI MILO. Dans les scènes de salissure, celui qui salit est propre et tient un pinceau, l'autre est couvert de peinture. Avec IL, aucune image proposée ne montre Papi ou Milo faire la même action, sinon il y aurait deux bonnes réponses.

Correct : la photo se colle dans l'album. Erreur : la phrase et l'image choisie sont comparées, « Qui ? » puis « Qu'est-ce qu'il a fait ? ». Une inversion des personnages est enregistrée comme telle.

| ID | Niveau | Écrit affiché | Scènes proposées | Attendu |
|---|---|---|---|---|
| D6-01 | S | MILO | Milo a bu, chien a bu, Papi a bu | Milo a bu |
| D6-02 | S | MILO | Papi a lu, Milo a lu, chien a lu | Milo a lu |
| D6-03 | S | MILO | Milo a ri, chien a ri, Papi a ri | Milo a ri |
| D6-04 | S | PAPI | Papi a bu, chien a bu, Milo a bu | Papi a bu |
| D6-05 | S | PAPI | Milo a lu, Papi a lu, chien a lu | Papi a lu |
| D6-06 | S | PAPI | chien a ri, Papi a ri, Milo a ri | Papi a ri |
| D6-07 | N1 | MILO A BU. | Milo a bu, Milo a lu, Papi a bu, Milo a ri | Milo a bu |
| D6-08 | N1 | MILO A LU. | Milo a bu, Milo a lu, Papi a lu, Milo a ri | Milo a lu |
| D6-09 | N1 | MILO A RI. | Papi a ri, Milo a bu, Milo a lu, Milo a ri | Milo a ri |
| D6-10 | N1 | PAPI A BU. | Papi a bu, Papi a lu, Papi a ri, Milo a bu | Papi a bu |
| D6-11 | N1 | PAPI A LU. | Papi a bu, Papi a lu, Milo a lu, Papi a ri | Papi a lu |
| D6-12 | N1 | PAPI A RI. | Papi a lu, Papi a ri, Papi a bu, Milo a ri | Papi a ri |
| D6-13 | N2 | IL A BU. | chien a lu, chien a bu, chien a ri | chien a bu |
| D6-14 | N2 | IL A LU. | chien a ri, chien a bu, chien a lu | chien a lu |
| D6-15 | N2 | IL A RI. | chien a lu, chien a ri, chien a bu | chien a ri |
| D6-16 | N2 | MILO A SALI PAPI. | Milo salit Papi, chien salit Papi, Milo salit chien, Papi salit Milo | Milo salit Papi |
| D6-17 | N2 | PAPI A SALI MILO. | chien salit Milo, Papi salit Milo, Papi salit chien, Milo salit Papi | Papi salit Milo |
| D6-18 | N2 | IL A SALI MILO. | chien salit Milo, Papi salit chien, chien salit Papi, Milo salit chien | chien salit Milo |
| D6-19 | N2 | IL A SALI PAPI. | Papi salit chien, chien salit Papi, Milo salit chien, chien salit Milo | chien salit Papi |

**N3, remettre la phrase en ordre.** La scène est montrée, sans texte.

| ID | Scène montrée | Étiquettes proposées | Attendu |
|---|---|---|---|
| D6-20 | Milo salit Papi | MILO, A, PAPI, BU, RI, SALI | MILO A SALI PAPI. |
| D6-21 | Papi salit Milo | LU, MILO, PAPI, A, BU, SALI | PAPI A SALI MILO. |
| D6-22 | chien salit Milo | LU, MILO, RI, A, IL, SALI | IL A SALI MILO. |
| D6-23 | chien salit Papi | IL, A, SALI, LU, PAPI, BU | IL A SALI PAPI. |

**N3, deux phrases.** L'enfant choisit deux scènes, dans l'ordre des phrases.

| ID | Écrit affiché | Scènes proposées | Attendu, dans l'ordre |
|---|---|---|---|
| D6-24 | MILO A BU. PAPI A LU. | chien a bu, Milo a bu, Milo a lu, Papi a bu, Papi a lu | Milo a bu puis Papi a lu |
| D6-25 | PAPI A LU. MILO A RI. | chien a lu, Papi a lu, Papi a ri, Milo a ri, Milo a lu | Papi a lu puis Milo a ri |
| D6-26 | MILO A RI. PAPI A BU. | Milo a bu, Papi a ri, Papi a bu, Milo a ri, chien a ri | Milo a ri puis Papi a bu |
| D6-27 | PAPI A BU. MILO A RI. | Milo a ri, chien a bu, Papi a bu, Papi a ri, Milo a bu | Papi a bu puis Milo a ri |
| D6-28 | MILO A LU. PAPI A BU. | Milo a lu, Milo a bu, Papi a lu, Papi a bu, chien a lu | Milo a lu puis Papi a bu |
| D6-29 | PAPI A RI. MILO A LU. | chien a ri, Milo a lu, Papi a lu, Milo a ri, Papi a ri | Papi a ri puis Milo a lu |

## 10. Images
Prompt unique : `docs/archives/M06_PROMPTS_ILLUSTRATIONS.md`. Nouvelles : introduction, puzzle, fond du parc, fond du tunnel, éléments de jeu, machine, six objets, scènes. Déjà présentes : lama, lapin, puma, tuba, salami, lavabo, bus, fil, mur, lit, lion, loup, lampe, avocat, avion, pirate. Dessinés par le jeu : panneau et pièces de la machine, liste, pancarte, album, corde, silhouette du chien, voyants. Compagnon : `public/companions/dog/`.

Le petit chien n'a pas de collier avant la fin : Milo le lui donne. Les images du compagnon, avec collier, n'apparaissent qu'une fois l'animal gagné.

## 11. Critères d'acceptation
- Banques identiques aux tableaux (218 exercices, vérifié par test).
- **Chien toujours gagnable.** Tests : profil vierge, tous les sons déclarés inconnus, un seul son connu, deux échecs récents sur chaque mot. Dans tous les cas, trois questions par défi, puis le chien gagné après réussite. Une suite d'échecs suivie de réussites au niveau S doit aussi le donner.
- Six pièces sans doublon ; chien donné une seule fois, nommé, présent après rechargement et dans la sauvegarde. Un profil qui a déjà les six pièces le reçoit à l'ouverture.
- Aucune donnée, mission ou condition d'ouverture antérieure modifiée. Une partie interrompue reprend à la même question.
- D3 : réponse unique et indices tous nécessaires. D4 : une seule liste possible. D6 : une seule scène juste.
- Écrans sans défilement à 1024 × 768 et 1280 × 800, en particulier D1 en N3 (16 pierres), D3 en N3 (6 caisses), D4 en N3 (8 objets) et D6 en N3.
- Erreur, nouvel essai, reprise des défis manqués, export et observations conformes aux règles v1.6.
- À observer lors des premières parties : découpage des mots en N2 et N3, longueur des indices de D3, sens de TIPI et TATAMI, compréhension de IL.

## 12. Précisions de la version 1.1 (programmation)
- « Échecs récents » sur un mot : les deux dernières réponses autonomes sur ce mot, si elles datent des trois dernières parties. Un mot n'est donc jamais écarté pour toujours.
- Dans un défi, pas deux fois la même cible ni une transformation et son inverse ; en D6, les types de phrases sont mélangés dans la même partie.
- D5 : le mot ou la phrase découpés apparaissent après « À revoir » ; la lampe s'allume si le nouvel essai réussit, sans rendre la pièce.

## 13. Version 1.2 (retours du créateur après essai)
- L'encadré de l'adulte est ouvert dans les six défis, à tout moment. Dans D1 et D2, il contient la réponse écrite en petit : l'adulte cache le texte si l'enfant commence à le recopier.
- D1 : 34 chemins remplacés par de vrais mots (§4).
- D3 : « élimine les caisses impossibles ». Les caisses restent fermées jusqu'à la réponse ; seule la dernière s'ouvre.

## 14. Version 1.3 (demande du créateur)
D1 : « Écris le mot TUBA » remplace la dictée des syllabes une par une. L'exercice devient plus difficile, car l'enfant doit découper le mot, et plus proche de l'écriture réelle. Banque inchangée. À observer : le découpage des mots de trois syllabes et des groupes de quatre.
