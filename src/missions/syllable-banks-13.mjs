// Banques de la mission 13 de Milo (son É, avec insistance sur N et Z), au format de `syllable-missions.mjs`.
// `focus` : chaque partie du défi contient au moins une question avec chacune de ces lettres.
// Fiche : docs/pedagogie/Captain_Milo_Mission_13_La_course_des_zebus_v1_0.md.
const words = text => text.trim().split(' ').join('\n');
const focus = ['N', 'Z'];

export const M13 = [
  // syllabe entendue | syllabes écrites | mot que dit l'adulte
  { title: 'La sonnette', kind: 'sound', focus, bank: `
VÉ | VÉ VA VI VO | vélo
TÉ | TÉ TA TI TO | télé
BÉ | BÉ BA BI BO | bébé
DÉ | DÉ DA DI DU | début
MÉ | MÉ MA MI MO | météo
LÉ | LÉ LA LI LO | léopard
NÉ | NÉ MÉ LÉ NA | nez
NI | NI MI LI NÉ | nid
NA | NA MA LA NÉ | navire
NO | NO MO LO NÉ | domino
ZÉ | ZÉ SÉ VÉ ZA | zébu
ZI | ZI SI VI ZÉ | zigzag
ZA | ZA SA VA ZÉ | Zaza
ZO | ZO SO VO ZÉ | zoo` },
  { title: 'Les roues', kind: 'build', focus, bank: `
VÉLO | VÉ LO VA LI TO MU
TÉLÉ | TÉ LÉ TA LI DÉ PO
BÉBÉ | BÉ BÉ BO BA DÉ LI
SALÉ | SA LÉ LI ZA LO TU
RATÉ | RA TÉ RI TA DÉ LO
DÉFI | DÉ FI DO FA TÉ MU
ZÉBU | ZÉ BU SÉ BO ZA LI
ZÉRO | ZÉ RO SÉ RA ZO MI
ZOÉ | ZO É SO A ZI LU
NOÉ | NO É MO A NI LU
PANÉ | PA NÉ TA MÉ NA LI
FANÉ | FA NÉ VA LÉ NI MO` },
  { title: 'Le stand', kind: 'image', focus, bank: `
VÉLO | vélo télé moto bébé judo
TÉLÉ | télé vélo bébé tatami tutu
BÉBÉ | bébé bobo papa zébu télé
DÉ | dé dodo dino dada épi
ÉPI | épi papi tipi pita télé
MÉTÉO | météo télé moto bébé judo
ZÉBU | zébu zéro bébé tuba lama
ZÉRO | zéro zébu vélo judo sumo
DINO | dino domino dodo vélo lama
DOMINO | domino dino dodo moto bonobo
BONOBO | bonobo bobo domino boa lama
NUMÉRO | numéro domino météo puma vélo` },
  { title: 'Les dossards', kind: 'names', focus, bank: words('ZAZA NINA LIZA ZOÉ NOÉ LUNA NINO ZINO* ZUNA* NUMO* LUNO* NALU* NIZO* ZOMU* ZALI* VANU* MUZO*') },
  { title: 'L’arrivée', kind: 'duo', follows: 1, bank: `
VÉLO | VOLÉ
TÉLÉ | VÉLO
BÉBÉ | BOBO
SALÉ | SALI
RATÉ | RAVI
DÉFI | FINI
ZÉBU | ZÉRO
ZÉRO | ZOÉ
ZOÉ | NOÉ
NOÉ | DINO
PANÉ | PUNI
FANÉ | FINI` },
];
