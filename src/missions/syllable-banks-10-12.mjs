// Banques des missions 10, 11 et 12 de Milo, au format de `syllable-missions.mjs`.
// `follows` : ce défi relit les mots composés plus tôt dans la partie, chacun à côté d'un mot proche.
// Fiche : docs/pedagogie/Captain_Milo_Missions_10_11_12_v1_0.md.
const words = text => text.trim().split(' ').join('\n');

export const M10 = [
  { title: 'Les autos tamponneuses', kind: 'build', bank: `
PAPI | PA PI TA PO BI LU
MOTO | MO TO NO TA LI PU
TUBA | TU BA TA DU BO MI
TIPI | TI PI DI TA BI LO
DODO | DO DO DA TO BO LI
MINI | MI NI MU DI NA LO
LAMA | LA MA LI NA PU TO
JOLI | JO LI JU LA PO MU
SALI | SA LI SO LA FA MU
SUMO | SU MO SA MU TO LI
SODA | SO DA SA FA TO LI
PITA | PI TA TI PA BA LO` },
  { title: 'Les ballons', kind: 'label', bank: `
SOFA | SOFA SODA SALI SAMU
SODA | SODA SOFA DODO SUMO
JUDO | JUDO DODO DODU JOLI
POLO | POLO POLI LOTO PAPA
PAPI | PAPI PAPA PIPI TIPI
PAPA | PAPA PAPI TATA PITA
DINO | DINO DODO TINO MIDI
TUBA | TUBA TUTU TATA PUMA
PUMA | PUMA LAMA SUMO PAPA
LAMA | LAMA PUMA LUNA TATA
SUMO | SUMO SAMU LOTO PUMA
TIPI | TIPI PIPI PITA TITI` },
  { title: 'Les miroirs rigolos', kind: 'duo', follows: 0, bank: `
PAPI | PAPA
MOTO | LOTO
TUBA | TUTU
TIPI | PIPI
DODO | DADA
MINI | MIDI
LAMA | PUMA
JOLI | POLI
SALI | SAMU
SUMO | SAMU
SODA | SOFA
PITA | TATA` },
  { title: 'Le chamboule-tout', kind: 'change', bank: `
PAPI | PIPI | PI TI PO BI
TOTO | LOTO | LO NO LA RO
LOTO | MOTO | MO NO MU BO
PUMA | LAMA | LA NA LI BA
JOLI | POLI | PO BO PA TO
TUTU | TUBA | BA DA BO PA
SAMU | SALI | LI NI LA RI
PITA | PIPI | PI BI PO DI
SODA | SOFA | FA VA FO SA
MINI | MIDI | DI TI DA BI
FINI | PUNI | PU BU PI TU
POLI | POLO | LO NO LA RO` },
  { title: 'Les fantômes', kind: 'names', bank: words('LOLA NORA MALO LINA LUDO BOLU* VUBO* RAFI* BOZI* NIFA* LOVU* MUZA* FUBI* ZODU* DUFO*') },
];

export const M11 = [
  { title: 'Les bulles', kind: 'pick', bank: `
POLI | POLI POLO JOLI PAPI SALI
DODU | DODU DODO JUDO DADA TUTU
PUNI | PUNI FINI MINI PUMA TINA
MOTO | MOTO LOTO TOTO MIMI SUMO
TUBA | TUBA TUTU PUMA TATA SODA
JUDO | JUDO DODO JOLI DODU LUDO
LOTO | LOTO MOTO TOTO POLO LAMA
SOFA | SOFA SODA SARA SALI SUMO
PAPA | PAPA PAPI TATA PIPI PITA
DINO | DINO TINO DODO MIDI NINA
FINI | FINI PUNI MINI FIFI TINA
SAMU | SAMU SUMO SALI SARA PUMA` },
  { title: 'Les hublots', kind: 'build', bank: `
POLI | PO LI PA LO BO TU
PUNI | PU NI PI TU MI LO
DODU | DO DU DA TU BO LI
PAPA | PA PA TA PI BA LO
LOTO | LO TO LA MO TI NU
JUDO | JU DO JO DA DU TI
SOFA | SO FA SA DA FO LI
MIDI | MI DI MU NI TI LA
TATA | TA TA TU PA DA LI
FINI | FI NI VI NA MI TO
DINO | DI NO TI NU DO LA
SAMU | SA MU SU MO FA LI` },
  { title: 'Le récif', kind: 'match', bank: `
JUDO SOFA PITA | sumo
POLO DINO TUBA | dodo
PAPI SODA BOA | papa
PAPA SUMO LAMA | papi
TIPI POLO MIDI | pita
SOFA SAMU DADA | soda
JUDO PUMA BOBO | dodo
SODA TUTU DINO | tuba
PAPA PITA DODO | polo` },
  { title: 'Les poissons', kind: 'names', bank: words('DORA RITA SAMI MONA NINO BUVO* RIVO* NAZU* SUPI* LOMI* FUZA* MIVU* JABI* ZOLU* RUNO*') },
  { title: 'Les coquillages', kind: 'duo', follows: 1, bank: `
POLI | POLO
PUNI | PUMA
DODU | DODO
PAPA | PAPI
LOTO | MOTO
JUDO | DODO
SOFA | SODA
MIDI | MINI
TATA | TUTU
FINI | MINI
DINO | DODO
SAMU | SUMO` },
];

export const M12 = [
  // syllabe entendue | syllabes écrites | mot que dit l'adulte
  { title: 'Le cri du loup', kind: 'sound', bank: `
LOU | LOU LO LU LA | loup
TOU | TOU TO TU TI | toutou
POU | POU PO PU PA | poupée
DOU | DOU DO DU DA | doudou
MOU | MOU MO MU MI | mouton
NOU | NOU NO NU NI | nounours
BOU | BOU BO BU BA | bouton
ROU | ROU RO RU RA | roue
FOU | FOU FO FU FI | foulard
JOU | JOU JO JU JA | jouet
SOU | SOU SO SU SA | souris
VOU | VOU VO VU VI | vous` },
  { title: 'Les rondins', kind: 'build', bank: `
TOUTOU | TOU TOU TO TU DOU LI
DOUDOU | DOU DOU DO DU TOU LA
MINOU | MI NOU NO MU NU TA
MATOU | MA TOU TO TU NA LI
TATOU | TA TOU TU TO DA MI
BIJOU | BI JOU JU JO DI LA
FILOU | FI LOU LU LO VI TA
NOUNOU | NOU NOU NO NU MOU TI
JOUJOU | JOU JOU JU JO ROU MI
LOULOU | LOU LOU LO LU NOU TA` },
  { title: 'La pause des chouettes', kind: 'label', bank: `
DODO | DODO DADA LAMA
BOBO | BOBO LOTO PAPA
MIDI | MIDI MINI SALI
PITA | PITA PAPI TUTU
SAMU | SAMU SOFA LAMA
DADA | DADA DODO PAPI
TUTU | TUTU TIPI SODA
BOA | BOA BOBO LAMA
PAPI | PAPI TATA MOTO` },
  { title: 'Les cabanes', kind: 'image', bank: `
TOUTOU | toutou tutu doudou minou tuba
DOUDOU | doudou dodo toutou dada bijou
MINOU | minou midi tatou pita toutou
BIJOU | bijou bobo minou doudou judo
TATOU | tatou tatami tutu toutou papa
POU | pou puma polo minou tatou` },
  { title: 'Les traces de pas', kind: 'duo', follows: 1, bank: `
TOUTOU | TUTU
DOUDOU | DODO
LOULOU | LULU
MINOU | MINI
MATOU | MOTO
TATOU | TATA
BIJOU | BOBO
FILOU | FIFI
NOUNOU | NINA
JOUJOU | JUDO` },
];
