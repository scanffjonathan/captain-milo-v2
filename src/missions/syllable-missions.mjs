// Missions 7, 8 et 9 : consolider la lecture des mots de deux syllabes, sans son nouveau.
// Banque exacte, une ligne par question, comparée à la fiche commune
// docs/pedagogie/Captain_Milo_Missions_07_08_09_Consolidation_v1_0.md par tests/missions-07-09.test.mjs.
// Un prénom inventé est marqué d'une étoile : il n'est jamais présenté comme un mot.

const rows = text => text.trim().split('\n').map(line => line.split('|').map(cell => cell.trim()));
const list = cell => cell.split(' ');

/* Découpage en deux syllabes. Tous les mots des trois missions suivent cette règle : AMI et BOA compris. */
export const splitWord = word => word.length === 3 && !/^[AEIOU]/.test(word) ? [word.slice(0, 2), word.slice(2)] : word.length === 3 ? [word[0], word.slice(1)] : [word.slice(0, 2), word.slice(2)];

const PARSERS = {
  // mot | place de la syllabe à trouver (1 ou 2) | syllabes proposées
  missing: ([word, place, options]) => ({ word, hole: Number(place) - 1, answer: splitWord(word)[Number(place) - 1], options: list(options) }),
  // mots à lire à voix haute, un par question
  read: ([text]) => ({ text }),
  names: ([text]) => ({ text: text.replace('*', ''), invented: text.endsWith('*') }),
  // mot | syllabes proposées
  build: ([word, options]) => ({ word, path: splitWord(word), options: list(options) }),
  // mot | images proposées
  image: ([word, images]) => ({ word, answer: word.toLowerCase(), images: list(images) }),
  // mots à relier | image en plus
  match: ([words, extra]) => ({ words: list(words), images: [...list(words).map(word => word.toLowerCase()), extra] }),
  // mot entendu | mots écrits proposés
  pick: ([word, options]) => ({ word, options: list(options) }),
  // mot affiché | mot demandé | syllabes proposées
  change: ([from, target, options]) => ({ from, word: target, path: splitWord(target), options: list(options) }),
};

const bank = (mission, number, kind, text) => rows(text).map((cells, i) => ({ id: `M0${mission}-D${number}-${String(i + 1).padStart(2, '0')}`, kind, ...PARSERS[kind](cells) }));
const words = text => text.trim().split(' ').join('\n');

const M07 = [
  { title: 'Le wagon manquant', kind: 'missing', bank: `
TIPI | 1 | TI PI TA LI TU
TUBA | 2 | BA DA BO PA MI
PAPI | 2 | PI TI PO BI LU
PITA | 1 | PI TI PA BI MU
DINO | 1 | DI TI DU BI LA
LAMA | 2 | MA NA MI LA TO
PUMA | 1 | PU TU PA BU LI
MIDI | 2 | DI TI DA BI NO
MOTO | 1 | MO NO MA LO PI
JUDO | 2 | DO TO DI BO LA
SALI | 1 | SA ZA SI FA TU
RAVI | 2 | VI FI VA LI DO` },
  { title: 'Les panneaux de la gare', kind: 'read', bank: words('TIPI TUBA PAPI PITA LAMA DINO PUMA TUTU MIDI TATA JUDO SALI') },
  { title: 'Accrocher les wagons', kind: 'build', bank: `
PITA | PI TA TI PA LU MO
MOTO | MO TO TA MI PO LA
DINO | DI NO DU NA TI LO
JOLI | JO LI LA JU MI TO
RAVI | RA VI RI VA LO TU
MINI | MI NI NA MU LI PO
SUMO | SU MO SA MI TU LO
LAMA | LA MA MI LO NA TU
TUBA | TU BA TA BU PU DI
LOTO | LO TO LA TI MO PU
TIPI | TI PI PA TU BI LO
POLO | PO LO PA LI TO MU` },
  { title: 'Le bon quai', kind: 'image', bank: `
PITA | pita tipi piano pirate puma
TIPI | tipi tuba tutu pita tatami
TUBA | tuba tutu tipi piano bus
DINO | dino dada dodo lama limace
PUMA | puma pita lama tuba piano
TUTU | tutu tuba tipi bus lit
LAMA | lama lapin puma limace lampe
MIDI | midi micro dino moto dodo
DODO | dodo dada bobo dino lit` },
  { title: 'Les voyageurs', kind: 'names', bank: words('TOTO TINA LILI TITI TOPI* PATU* TIPO* LUPA* TAPO* PILU* TUMI* POTI* PIMO* TALU*') },
];

const M08 = [
  { title: 'La bonne commande', kind: 'pick', bank: `
PAPI | PAPI PAPA PIPI TATA TIPI
TIPI | TIPI PIPI TITI TUTU PITA
DODO | DODO BOBO DADA JUDO TOTO
MINI | MINI MIDI FINI MIMI NINA
LAMA | LAMA PUMA LUNA MILA TATA
SALI | SALI JOLI SAMU LILI SARA
MIDI | MIDI MINI MIMI DADA TITI
TATA | TATA PAPA TUTU TOTO TITI
RAVI | RAVI RIRI SARA SALI JOLI
SUMO | SUMO SAMU PUMA MOTO JUDO
PITA | PITA TIPI PAPI TINA PIPI
BOBO | BOBO DODO TOTO LOTO DADA` },
  { title: 'La marmite', kind: 'change', bank: `
PAPA | PAPI | PI TI PO BI
TIPI | PIPI | PI TA BI LI
MIDI | MINI | NI TI MU LI
MINI | FINI | FI VI FA TI
TUBA | TUTU | TU PU DU TO
SALI | JOLI | JO JU VO SO
LAMA | PUMA | PU TU PI BU
MOTO | LOTO | LO LA NO PO
MILA | MILO | LO NO LU RO` },
  { title: 'Les clients monstres', kind: 'names', bank: words('RIRI FIFI MIMI ZAZA SARA BADU* BIDO* DABO* RUBA* ZADI* BUMI* DUBA* FODI* NABU* DIBO*') },
  { title: 'Les trois plats', kind: 'match', bank: `
PITA DINO BOBO | tutu
SUMO TUBA DODO | puma
LAMA MIDI SAMU | dada
BOA TIPI PITA | lama
DADA PUMA TUTU | dodo
SAMU DINO TUBA | sumo
MIDI BOBO LAMA | tipi
DODO BOA PUMA | pita
TIPI SUMO DADA | boa` },
  { title: 'Le menu des monstres', kind: 'read', bank: words('SUMO SAMU DODO BOBO DADA MINI RAVI FINI BOA LAMA PITA TUBA') },
];

const M09 = [
  { title: 'Réparer la fusée', kind: 'build', bank: `
SUMO | SU MO SA MA TU NO
DODO | DO DO DA BO TO LI
MIDI | MI DI NI TI MU DA
BOBO | BO BO DO PO BA LI
SOFA | SO FA SA VA FO TU
SAMU | SA MU MA SU NU LI
FINI | FI NI VI MI FA NO
JUDO | JU DO JO DU TO VA
LUNA | LU NA LA NU RU MO
SODA | SO DA DO SA ZO TI
TOTO | TO TO PO TA DO MI
DADA | DA DA TA DO BA NU` },
  { title: 'Les planètes', kind: 'match', bank: `
TUTU TUBA PITA | tipi
DODO DADA DINO | bobo
SUMO SAMU MIDI | puma
LAMA PUMA BOA | dada
TIPI TUTU BOBO | tuba
DINO MIDI PITA | sumo
BOA SAMU DODO | lama
PUMA DADA TUBA | dino
BOBO SUMO LAMA | samu` },
  { title: 'Les extraterrestres', kind: 'names', bank: words('TINO NINA MILA LUNA LULU ZULI* ZIMA* VUZI* JIRO* RIZU* ZAVI* FIZO* JUVA* LUZO* MIZU*') },
  { title: 'Les boutons de la fusée', kind: 'change', bank: `
TITI | TIPI | PI BI TA DI
PIPI | PAPI | PA TA BA PO
NINA | TINA | TI PI DI TA
DINO | TINO | TI PI TU FI
LUNA | LULU | LU RU NU LO
TOTO | MOTO | MO NO MA PO
JUDO | DODO | DO TO BO DU
FINI | MINI | MI NI MU LI
SARA | SALI | LI RI LA NI` },
  { title: 'Le grand départ', kind: 'read', bank: words('JUDO MINI DINO RAVI BOBO TIPI SALI SAMU MIMI DADA PITA SUMO') },
];

const define = (number, definition, challenges) => Object.freeze({
  number, key: `m0${number}`, id: `mission.0${number}.${definition.place}`, introductionImage: `./mission-0${number}-introduction.webp`, puzzleImage: `./mission-0${number}-puzzle.webp`, ...definition,
  challenges: Object.freeze(challenges.map(({ title, kind, bank: text }, i) => Object.freeze({ id: `M0${number}.D0${i + 1}`, title, kind, bank: Object.freeze(bank(number, i + 1, kind, text)) }))),
});

export const MISSION_07 = define(7, {
  place: 'train', companionGadget: 'rocketPack', title: 'Le petit train', goal: '🚂', introductionAlt: 'La machine à étiquettes mélange les wagons du petit train.', puzzleTitle: 'Le puzzle du petit train', puzzleAlt: 'Captain Milo conduit le petit train.',
  story: ['Le Docteur Panne rêve de devenir chef de gare.', 'Il a inventé une machine qui colle les étiquettes toute seule.', 'Mais elle s’est emballée et a mélangé tous les wagons !', 'Les petits monstres ne savent plus où monter.'],
  invitation: 'Aide Captain Milo à remettre le petit train en route !',
  done: 'Le petit train est reparti !', partial: 'Le petit train est presque prêt !', ending: 'Milo conduit la locomotive et les petits monstres chantent. Le Docteur Panne, lui, est couvert d’étiquettes !', progress: 'Tu as aidé Captain Milo à ranger les wagons.', memory: 'Milo a remis le petit train sur ses rails.',
}, M07);
export const MISSION_08 = define(8, {
  place: 'restaurant', gadget: 'lasso', title: 'Le restaurant toqué', goal: '🍕', introductionAlt: 'La machine à cuisiner lance des plats partout dans la cuisine.', puzzleTitle: 'Le puzzle du restaurant', puzzleAlt: 'Captain Milo sert une énorme pizza aux petits monstres.',
  story: ['Le Docteur Panne rêve de devenir le plus grand cuisinier du monde.', 'Il a inventé une machine qui cuisine toute seule.', 'Mais elle s’est emballée : les plats volent et les commandes sont mélangées !', 'Dans la salle, les petits monstres ont très faim.'],
  invitation: 'Aide Captain Milo à servir tous les clients !',
  done: 'Tout le monde est servi !', partial: 'Les clients ont encore un peu faim !', ending: 'Les petits monstres se régalent. Le Docteur Panne a trouvé un nouveau métier : il fait la vaisselle !', progress: 'Tu as aidé Captain Milo à préparer les commandes.', memory: 'Milo a servi tous les petits monstres.',
}, M08);
export const MISSION_09 = define(9, {
  place: 'rocket', companionGadget: 'dogBoots', title: 'La fusée farceuse', goal: '🌙', introductionAlt: 'La fusée du Docteur Panne perd ses pièces dans l’espace.', puzzleTitle: 'Le puzzle de la fusée', puzzleAlt: 'Captain Milo danse sur la lune avec les extraterrestres.',
  story: ['Le Docteur Panne rêve d’être le premier à danser sur la lune.', 'Il a inventé une fusée qui se pilote toute seule.', 'Mais elle s’est emballée et a perdu ses pièces dans l’espace !', 'Les extraterrestres voient tomber des boulons partout.'],
  invitation: 'Aide Captain Milo à réparer la fusée !',
  done: 'La fusée est réparée !', partial: 'La fusée est presque réparée !', ending: 'Milo et les extraterrestres dansent sur la lune. Le Docteur Panne danse aussi… la tête en bas !', progress: 'Tu as aidé Captain Milo à retrouver des pièces de la fusée.', memory: 'Milo a dansé sur la lune avec les extraterrestres.',
}, M09);
export const SYLLABLE_MISSIONS = Object.freeze([MISSION_07, MISSION_08, MISSION_09]);

/* Prénoms réels de la banque : une majuscule dans la bibliothèque. */
export const FIRST_NAMES = Object.freeze(SYLLABLE_MISSIONS.flatMap(mission => mission.challenges.filter(challenge => challenge.kind === 'names').flatMap(challenge => challenge.bank.filter(item => !item.invented).map(item => item.text.toLowerCase()))));
export const NEW_IMAGES = Object.freeze(['dino', 'sumo', 'pita', 'boa', 'dada', 'bobo', 'dodo', 'samu', 'midi']);
/* Nom de chaque jeu dans l'historique, l'export et la révision. */
export const SYLLABLE_MECHANICS = Object.freeze({ missing: 'missing_syllable', build: 'syllable_blocks', change: 'syllable_change', read: 'parent_read', names: 'parent_read', image: 'word_image_match', pick: 'written_word_recognition', match: 'word_image_links' });
