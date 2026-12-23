// Banque exacte de la mission 6, une ligne par question, dans l'ordre des tableaux de
// docs/pedagogie/Captain_Milo_Mission_06_Le_toutou_perdu_v1_0.md (comparés par
// tests/mission-06.test.mjs). Chaque ligne : numéro, niveau, puis les colonnes.

// D1 : chemin dicté | pierres de chaque étape
const D1=`
01 S | MA MI | MA NA / MI MU
02 S | LI LA | LO LI / LA LU
03 S | PA PI | PA PO / PI PA
04 S | MI MU | MA MI / MU LU
05 S | LU LA | RU LU / RA LA
06 S | TA TI | TA TO / TI DI
07 N1 | LA MI PU | MA LA LI / NI MI MO / PU PO TU
08 N1 | MI LO TA | MU NI MI / LA MO LO / TA TU DA
09 N1 | PI MA LU | BI PO PI / NA MU MA / LA LU MU
10 N1 | TU PA LI | TU TA PU / PA PO TA / RI LI LO
11 N1 | SA RI MO | SA ZA SU / RU RI VI / MO MA LO
12 N1 | DI FU LA | DI DA BI / FO VU FU / LI LA RA
13 N1 | BO NA TI | BO BU PO / NI NA LA / DI TU TI
14 N1 | VA JU MI | VA VI FA / JU JA VU / MI MU LI
15 N1 | RU PI SO | RO RU VU / PU TI PI / SU SO ZO
16 N1 | NO DA BI | NO NI MO / DO BA DA / BI DI BA
17 N2 | MA LI PU | MA LA MU / LO LI MI / PU PO BU
18 N2 | LU TA MI | RU LU LO / TU PA TA / NI MA MI
19 N2 | PI MO LA | PO PI TI / MU NO MO / LU LA MA
20 N2 | TI SA LU | TA TI PI / FA SI SA / LU MU LA
21 N2 | RA MU PO | RA RI LA / MU MI LU / TO PA PO
22 N2 | FI DO NA | FO VI FI / DO BO DU / LA NA NU
23 N2 | BU VI TA | BU PU BI / VI VO FI / TA PA TI
24 N2 | JO RI PA | JA JO VO / RU LI RI / TA PU PA
25 N2 | NU FA DI | NU NO LU / FA FU VA / BI DI DU
26 N2 | ZA TO MI | SA ZI ZA / TO TI PO / MI NI MA
27 N3 | LI MA PU TA | RI LA LI TU / LA MA PU MO / PU PO LA BU / TI MI DA TA
28 N3 | MO TI LA PI | MO NO MA LU / MA TA TI DI / MA LA TO LU / PO PI TA BI
29 N3 | SA RU MI LO | SA PI ZA SO / VU RI LA RU / LI MU TU MI / LO RO MA LU
30 N3 | PA DI NU FO | PA MI PU BA / DI DA PO TI / LU NU NI PO / SO MA FA FO
31 N3 | VI BA TO LU | TA VO VI JI / TU BA DA BU / TO DO LI TU / LA LU MU TI
32 N3 | JU NA PI RO | JA VU JU TO / LA NI MO NA / MU PA TI PI / RO LO RU TA
33 N3 | FA MU DO TI | FU TI SA FA / MU MO LU PI / DO TO DI PA / MU TU TI DI
34 N3 | ZO LI BU SA | ZU JO SA ZO / MO LU LI RI / BI BU LA DU / LO SA ZA SU
`;

// D2 : mot affiché, mot demandé | pièces proposées
const D2=`
01 S | MA MI | O T I
02 S | LA LI | O M I
03 S | PA PI | I T O
04 S | LI MI | M T N
05 S | TA PA | M I P
06 S | MU LU | P L A
07 N1 | PAPA PAPI | L I M O
08 N1 | PIPI PAPI | U T A O
09 N1 | TIPI PIPI | A M L P
10 N1 | PIPI TIPI | T L M A
11 N1 | MINI MIDI | P D A T
12 N1 | MIDI MINI | T A L N
13 N1 | MINI FINI | U L F V
14 N1 | BU LU | A I L T
15 N1 | LU VU | V F M T
16 N1 | VU BU | P B A T
17 N2 | FI FIL | L T P M U
18 N2 | MU MUR | T P I R L
19 N2 | BU BUS | T L M A S
20 N2 | TI TIR | V A L R M
21 N2 | VI VIS | A S M T F
22 N2 | MA MAL | U P L T R
23 N2 | MUR DUR | T P L D A
24 N2 | BAL MAL | P I U M T
25 N2 | MAL BAL | U T I B P
26 N2 | DUR MUR | P T I N M
27 N3 | MUR TIR | I L O D P T
28 N3 | TIR DUR | D A O L M U
29 N3 | FIL MAL | P A O U T M
30 N3 | BAL FIL | U T O P F I
31 N3 | VIS BUS | O P B A U M
32 N3 | BUS VIS | O I L V M P
33 N3 | MAL FIL | F P S I T O
34 N3 | DUR TIR | T P I L M A
35 N3 | TATA TUTU | U U M L I O
36 N3 | TIR MUR | M O A P U L
`;

// D3 : caisses | indices | réponse. + on entend, - on n’entend pas, ^ commence par, $ finit par, ! ne … pas
const D3=`
01 S | LI MA LA | +a !^m | LA
02 S | MI MA LI | +m -a | MI
03 S | PI MI PA | +i !^m | PI
04 S | LU LA MU | +l !$a | LU
05 S | PA TA TI | +a -p | TA
06 S | MA MU LA | +m !$u | MA
07 N1 | PAPA TIPI PUMA PAPI | +i -t | PAPI
08 N1 | PUMA TUBA TUTU TIPI | +u !$a | TUTU
09 N1 | DODO MIDI TIPI MINI | +d -o | MIDI
10 N1 | MILO LAMA PUMA SALAMI | +l -i | LAMA
11 N1 | MINI TUTU FINI SALI | +n !^m | FINI
12 N1 | BOBO TUBA DODO MIDI | +b !$a | BOBO
13 N1 | SALI SALAMI LAVABO FINI | +s -m | SALI
14 N1 | TUBA TUTU LAVABO PUMA | +b -l | TUBA
15 N1 | TIPI PIPI TUTU MIDI | +t -u | TIPI
16 N1 | SALAMI TATAMI LAMA TATA | +i -l | TATAMI
17 N2 | BUS DUR TIR MUR PUMA | +r !^t -d | MUR
18 N2 | MAL SALI MILO FIL ANIMAL | +i !^a $l | FIL
19 N2 | VIS BUS TUBA MUR DUR | +u -r !^t | BUS
20 N2 | TIPI TIR SAFARI DUR FIL | +i -f +r | TIR
21 N2 | LAMA MUR BAL FIL MAL | +a $l -b | MAL
22 N2 | ANIMAL SALI BUS VIS MINI | +i -l -m | VIS
23 N2 | DODO DUR TIR RADAR MUR | +d -a -o | DUR
24 N2 | BAL MAL FIL BUS TUBA | +a -t +b | BAL
25 N2 | TIR TATA RADAR LAMA DUR | +a -t -l | RADAR
26 N2 | MINI MAL FIL ANIMAL LAMA | +i -f !^m | ANIMAL
27 N3 | DUR TIR PUMA MUR MAL BUS | +u -p +m | MUR
28 N3 | RADAR TIR MILO MIDI TIPI DUR | +i -p -m | TIR
29 N3 | FIL TIR VIS FINI BAL MAL | +l !^b !^m | FIL
30 N3 | BUS VIS DUR TUBA MUR BAL | +u !$a !$r | BUS
31 N3 | BUS DUR RADAR MUR DODO TIR | +d !^r -o | DUR
32 N3 | FIL SALAMI BUS SAFARI MINI VIS | +s -b !$i | VIS
33 N3 | BAL LAMA MUR FIL ANIMAL MAL | +m $l !^a | MAL
34 N3 | RADAR BAL DUR TIR SAFARI MUR | +a -f !^b | RADAR
`;

// D4 : liste écrite | objets proposés | objets attendus
const D4=`
01 S | LA | lama puma vis | lama
02 S | PU | lama puma fil | puma
03 S | TU | salami mur tuba | tuba
04 S | SA | tuba salami lit | salami
05 S | MU | fil lama mur | mur
06 S | TI | tipi lapin puma | tipi
07 N1 | LAMA | lapin lama puma lavabo | lama
08 N1 | PUMA | puma lama tuba loup | puma
09 N1 | TUBA | tipi puma tutu tuba | tuba
10 N1 | TUTU | lit tipi tutu tuba | tutu
11 N1 | TIPI | lit tipi pirate tutu | tipi
12 N1 | SALAMI | tatami lama salami avocat | salami
13 N1 | LAVABO | salami lavabo lama lapin | lavabo
14 N1 | TATAMI | salami tuba lit tatami | tatami
15 N2 | FIL TUBA | fil tutu tuba vis puma mur | fil tuba
16 N2 | BUS TIPI | mur bus pirate fil tipi tutu | bus tipi
17 N2 | MUR LAMA | vis bus puma lama mur lapin | mur lama
18 N2 | VIS TUTU | tipi fil tuba vis bus tutu | vis tutu
19 N2 | RADAR PUMA | avion tuba puma radis lama radar | radar puma
20 N2 | BUS SALAMI | mur avocat salami tuba bus lama | bus salami
21 N2 | FIL LAVABO | lama lampe lavabo vis lit fil | fil lavabo
22 N2 | MUR TATAMI | tatami radis salami tutu bus mur | mur tatami
23 N3 | BUS FIL TIPI | tutu tipi vis mur bus tuba lit fil | bus fil tipi
24 N3 | MUR VIS PUMA | vis puma lama lion bus mur tuba fil | mur vis puma
25 N3 | RADAR FIL TUTU | radis fil avion tutu vis radar tipi tuba | radar fil tutu
26 N3 | VIS BUS LAMA | lama fil puma vis lapin lavabo mur bus | vis bus lama
27 N3 | MUR RADAR SALAMI | tatami salami avion radar mur radis lama bus | mur radar salami
28 N3 | FIL MUR TUBA | mur vis puma fil tipi tuba tutu bus | fil mur tuba
`;

// D5 : texte à lire
const D5=`
01 S syllable | MA
02 S syllable | MI
03 S syllable | LA
04 S syllable | LI
05 S syllable | PA
06 S syllable | PI
07 S syllable | TA
08 S syllable | TU
09 N1 syllable | TU
10 N1 syllable | TI
11 N1 syllable | PI
12 N1 syllable | DO
13 N1 syllable | BO
14 N1 syllable | MI
15 N1 syllable | DI
16 N1 syllable | NI
17 N1 syllable | FI
18 N1 syllable | SA
19 N1 syllable | LI
20 N1 syllable | TA
21 N1 syllable | MU
22 N1 syllable | BA
23 N1 word | PAPI
24 N1 word | TIPI
25 N1 word | TUTU
26 N1 word | PIPI
27 N1 word | DODO
28 N1 word | BOBO
29 N1 word | MIDI
30 N1 word | MINI
31 N1 word | FINI
32 N1 word | SALI
33 N1 word | BU
34 N1 word | LU
35 N1 word | VU
36 N1 word | RI
37 N1 word | TATAMI
38 N1 word | SAFARI
39 N2 word | FIL
40 N2 word | BUS
41 N2 word | MUR
42 N2 word | TIR
43 N2 word | DUR
44 N2 word | BAL
45 N2 word | MAL
46 N2 word | VIS
47 N2 word | IL
48 N2 word | RADAR
49 N2 word | ANIMAL
50 N3 sentence | MILO A VU PAPI.
51 N3 sentence | PAPI A DU SALAMI.
52 N3 sentence | IL A MAL.
53 N3 sentence | MILO A FINI.
54 N3 sentence | IL A DU FIL.
55 N3 sentence | PAPI A VU LA VIS.
56 N3 sentence | IL A VU MILO.
57 N3 sentence | PAPI A RI.
`;

// D6 : texte écrit | propositions | attendu. « milo-bu » : Milo a bu ; « papi-milo » : Papi salit Milo.
// « order » : étiquettes à ranger, puis scène montrée
const D6=`
01 S scene | MILO | milo-bu chien-bu papi-bu | milo-bu
02 S scene | MILO | papi-lu milo-lu chien-lu | milo-lu
03 S scene | MILO | milo-ri chien-ri papi-ri | milo-ri
04 S scene | PAPI | papi-bu chien-bu milo-bu | papi-bu
05 S scene | PAPI | milo-lu papi-lu chien-lu | papi-lu
06 S scene | PAPI | chien-ri papi-ri milo-ri | papi-ri
07 N1 scene | MILO A BU. | milo-bu milo-lu papi-bu milo-ri | milo-bu
08 N1 scene | MILO A LU. | milo-bu milo-lu papi-lu milo-ri | milo-lu
09 N1 scene | MILO A RI. | papi-ri milo-bu milo-lu milo-ri | milo-ri
10 N1 scene | PAPI A BU. | papi-bu papi-lu papi-ri milo-bu | papi-bu
11 N1 scene | PAPI A LU. | papi-bu papi-lu milo-lu papi-ri | papi-lu
12 N1 scene | PAPI A RI. | papi-lu papi-ri papi-bu milo-ri | papi-ri
13 N2 scene | IL A BU. | chien-lu chien-bu chien-ri | chien-bu
14 N2 scene | IL A LU. | chien-ri chien-bu chien-lu | chien-lu
15 N2 scene | IL A RI. | chien-lu chien-ri chien-bu | chien-ri
16 N2 scene | MILO A SALI PAPI. | milo-papi chien-papi milo-chien papi-milo | milo-papi
17 N2 scene | PAPI A SALI MILO. | chien-milo papi-milo papi-chien milo-papi | papi-milo
18 N2 scene | IL A SALI MILO. | chien-milo papi-chien chien-papi milo-chien | chien-milo
19 N2 scene | IL A SALI PAPI. | papi-chien chien-papi milo-chien chien-milo | chien-papi
20 N3 order | MILO A SALI PAPI. | MILO A PAPI BU RI SALI | milo-papi
21 N3 order | PAPI A SALI MILO. | LU MILO PAPI A BU SALI | papi-milo
22 N3 order | IL A SALI MILO. | LU MILO RI A IL SALI | chien-milo
23 N3 order | IL A SALI PAPI. | IL A SALI LU PAPI BU | chien-papi
24 N3 pair | MILO A BU. PAPI A LU. | chien-bu milo-bu milo-lu papi-bu papi-lu | milo-bu papi-lu
25 N3 pair | PAPI A LU. MILO A RI. | chien-lu papi-lu papi-ri milo-ri milo-lu | papi-lu milo-ri
26 N3 pair | MILO A RI. PAPI A BU. | milo-bu papi-ri papi-bu milo-ri chien-ri | milo-ri papi-bu
27 N3 pair | PAPI A BU. MILO A RI. | milo-ri chien-bu papi-bu papi-ri milo-bu | papi-bu milo-ri
28 N3 pair | MILO A LU. PAPI A BU. | milo-lu milo-bu papi-lu papi-bu chien-lu | milo-lu papi-bu
29 N3 pair | PAPI A RI. MILO A LU. | chien-ri milo-lu papi-lu milo-ri papi-ri | papi-ri milo-lu
`;

const list=text=>text.split(' ');
const rows=(challenge,text,read)=>Object.freeze(text.trim().split('\n').map(line=>{
 const [head,...columns]=line.split(' | '),[number,level,kind]=list(head);
 return Object.freeze({id:`M06-${challenge}-${number}`,level,...(kind?{kind}:{}),...read(columns,kind)});
}));
const clue=code=>{const [,not,place,letter]=/^(!?)([-+^$])(.)$/.exec(code);return {place:place==='-'||place==='+'?'in':place==='^'?'start':'end',not:!!not||place==='-',letter};};

export const M06_BANK=Object.freeze([
 rows('D1',D1,([path,stones])=>({path:list(path),stones:stones.split(' / ').map(list)})),
 rows('D2',D2,([words,tiles])=>({from:list(words)[0],target:list(words)[1],tiles:list(tiles)})),
 rows('D3',D3,([words,clues,answer])=>({words:list(words),clues:list(clues).map(clue),answer})),
 rows('D4',D4,([words,images,answers])=>({words:list(words),images:list(images),answers:list(answers)})),
 rows('D5',D5,([text])=>({text})),
 rows('D6',D6,([text,options,answers])=>({text,options:list(options),answers:list(answers)})),
]);
