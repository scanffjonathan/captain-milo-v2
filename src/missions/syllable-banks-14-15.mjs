// Banques des missions 14 et 15 de Milo : consolider OU et É, sans son nouveau, au niveau des missions 12 et 13.
// Même format et même `focus` que la mission 13.
// Fiche : docs/pedagogie/Captain_Milo_Missions_14_15_v1_0.md.
const words = text => text.trim().split(' ').join('\n');
const focus = ['N', 'Z'];

export const M14 = [
  { title: 'Les tam-tams', kind: 'sound', focus, bank: `
LOU | LOU LO LU LÉ | loup
ROU | ROU RO RU RÉ | roue
BOU | BOU BO BU BÉ | bouton
TOU | TOU TO TU TÉ | toutou
LÉ | LÉ LA LI LOU | léopard
TÉ | TÉ TA TI TOU | télé
RÉ | RÉ RA RI ROU | réveil
DÉ | DÉ DA DI DOU | début
NOU | NOU MOU LOU NO | nounours
NÉ | NÉ MÉ LÉ NOU | nez
NU | NU MU LU NOU | nu
ZOU | ZOU SOU VOU ZO | Zoulou
ZÉ | ZÉ SÉ VÉ ZOU | zébu
ZU | ZU SU VU ZOU | zut` },
  { title: 'Le pont de lianes', kind: 'build', focus, bank: `
JOUÉ | JOU É JO ZOU A LI
ROULÉ | ROU LÉ RO LA DÉ MU
LOUPÉ | LOU PÉ LO PA TÉ MI
BOUDÉ | BOU DÉ BO DA TÉ LU
MÉROU | MÉ ROU MA RO NÉ LI
VOULU | VOU LU VO LOU FA MI
NOUNOU | NOU NOU NO MOU NU LÉ
MINOU | MI NOU MÉ NO MOU TA
NOUÉ | NOU É MOU NO A LI
ZÉBU | ZÉ BU SÉ BOU ZO LI
ZÉRO | ZÉ RO SÉ ROU ZA MI
ZOULOU | ZOU LOU SOU LO ZÉ MA` },
  { title: 'Les bananes', kind: 'label', focus, bank: `
MÉROU | MÉROU MÉMÉ MATOU VÉLO
JOUJOU | JOUJOU BIJOU JUDO LOULOU
BOUBOU | BOUBOU BOBO DOUDOU BÉBÉ
TÉLÉ | TÉLÉ VÉLO TATOU TATA
VÉLO | VÉLO VOLÉ TÉLÉ POLO
BIJOU | BIJOU JOUJOU BOBO MIDI
TATOU | TATOU TOUTOU TÉLÉ TUTU
NOUNOU | NOUNOU MINOU LOULOU NOÉ
MINOU | MINOU MINI NOUNOU TATOU
DINO | DINO DODO NINO MINOU
ZÉBU | ZÉBU ZÉRO BÉBÉ BIJOU
ZÉRO | ZÉRO ZÉBU ZOÉ VÉLO` },
  { title: 'Les bonobos', kind: 'names', focus, bank: words('LOUNA LÉNA LILOU MALOU ZOÉ NOÉ LÉO NOUZA* ZÉNU* ZOUNI* NÉZOU* ZÉLI* NOULI* NIMÉ* RÉNOU* ZOUMI* LÉZOU*') },
  { title: 'Les grandes feuilles', kind: 'duo', follows: 1, bank: `
JOUÉ | JOUJOU
ROULÉ | VOULU
LOUPÉ | LOULOU
BOUDÉ | BOUBOU
MÉROU | MÉMÉ
VOULU | VOLÉ
NOUNOU | NOUÉ
MINOU | MINI
NOUÉ | NOÉ
ZÉBU | ZÉRO
ZÉRO | ZOÉ
ZOULOU | LOULOU` },
];

export const M15 = [
  { title: 'Les glaçons', kind: 'pick', focus, bank: `
BIJOU | BIJOU BOUBOU JOUJOU BOBO JUDO
VOLÉ | VOLÉ VOULU VÉLO SALÉ POLO
VÉLO | VÉLO VOLÉ TÉLÉ POLO VOULU
MÉROU | MÉROU MÉMÉ MATOU MOTO ROULÉ
ROULÉ | ROULÉ VOULU BOUDÉ SALÉ LOULOU
DÉFI | DÉFI FILOU MIDI DODU LOUPÉ
NOUÉ | NOUÉ JOUÉ LOUÉ NOÉ NOUNOU
MINOU | MINOU MATOU MINI NOUNOU FILOU
PANÉ | PANÉ PAPA FANÉ SALÉ PUNI
ZOÉ | ZOÉ NOÉ LÉO ZÉRO JOUÉ
ZÉRO | ZÉRO ZÉBU ZOÉ VÉLO NINO
ZOULOU | ZOULOU LOULOU ZÉBU TOUTOU VOULU` },
  { title: 'Le pont-levis', kind: 'missing', focus, bank: `
VÉLO | 1 | VÉ VA VOU LÉ TI
TÉLÉ | 2 | LÉ LA LOU MÉ PI
BOUDÉ | 1 | BOU BO BU DOU LI
ROULÉ | 2 | LÉ LA LOU MÉ FI
LOUPÉ | 1 | LOU LO LU MOU DA
FILOU | 2 | LOU LO LU MOU TA
TATOU | 2 | TOU TO TU DOU LÉ
BIJOU | 2 | JOU JO JU VOU LA
MINOU | 2 | NOU NO NU MOU LÉ
PANÉ | 2 | NÉ NA NOU MÉ LI
NOUÉ | 1 | NOU NO NÉ MOU LI
ZÉRO | 1 | ZÉ ZA ZOU SÉ VI
ZÉBU | 1 | ZÉ ZO ZOU SÉ LI
ZOÉ | 1 | ZO ZOU ZÉ SO LA` },
  { title: 'Le coffre aux trésors', kind: 'match', focus, bank: `
MÉMÉ MÉROU BIJOU | vélo
DOUDOU TÉLÉ ÉPI | tatou
TATOU VÉLO BOUBOU | toutou
MINOU ZÉBU VÉLO | télé
NOUNOU BIJOU TÉLÉ | vélo
MÉROU DINO ZÉRO | zébu
BOUBOU DÉ MINOU | doudou
JOUJOU ZÉBU DOMINO | bijou
TATOU ÉPI NOUNOU | toutou
PÉPÉ POU ZÉRO | puma
DOUDOU NUMÉRO TÉLÉ | domino` },
  { title: 'Les petits dragons', kind: 'read', focus, bank: words('JOUÉ ROULÉ LOUPÉ BIJOU VÉLO DÉFI FILOU MINOU NOUNOU NOUÉ FANÉ DINO ZÉRO ZÉBU ZOÉ ZOULOU') },
  { title: 'Les blasons', kind: 'duo', follows: 1, bank: `
VÉLO | VOLÉ
TÉLÉ | SALÉ
BOUDÉ | DOUDOU
ROULÉ | VOULU
LOUPÉ | LOUÉ
FILOU | FINI
TATOU | TATA
BIJOU | JOUJOU
MINOU | MATOU
PANÉ | PUNI
NOUÉ | NOÉ
ZÉRO | ZÉBU
ZÉBU | ZOULOU
ZOÉ | JOUÉ` },
];
