// missions 7 à 12 : consolider la lecture des mots de deux syllabes, sans son nouveau.
// Banque exacte, une ligne par question, comparée à la fiche commune
// docs/pedagogie/Captain_Milo_Missions_07_08_09_Consolidation_v1_0.md par tests/missions-07-09.test.mjs.
// Missions 10 à 15 : banques dans les fichiers `syllable-banks-*.mjs`, même moteur.
// Un prénom inventé est marqué d'une étoile : il n'est jamais présenté comme un mot.

import { M10, M11, M12 } from './syllable-banks-10-12.mjs';
import { M13 } from './syllable-banks-13.mjs';
import { M14, M15 } from './syllable-banks-14-15.mjs';

const rows = text => text.trim().split('\n').map(line => line.split('|').map(cell => cell.trim()));
const list = cell => cell.split(' ');

/* Découpage en syllabes simples ; OU est un seul son. AMI : A + MI ; BOA : BO + A ; MINOU : MI + NOU. */
export const splitWord = word => word.match(/[^AEIOUÉ]?(?:OU|[AEIOUÉ])/g);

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
  // mot dont on voit l'image | mots écrits proposés
  label: ([word, options]) => ({ word, options: list(options) }),
  // mot composé plus tôt dans la partie | mot proche
  duo: ([word, near]) => ({ words: [word, near] }),
  // syllabe entendue | syllabes écrites | mot que dit l'adulte
  sound: ([text, options, example]) => ({ text, answer: text, options: list(options), example }),
  // mot affiché | mot demandé | syllabes proposées
  change: ([from, target, options]) => ({ from, word: target, path: splitWord(target), options: list(options) }),
};

const pad = number => String(number).padStart(2, '0');
const bank = (mission, number, kind, text) => rows(text).map((cells, i) => ({ id: `M${pad(mission)}-D${number}-${pad(i + 1)}`, kind, ...PARSERS[kind](cells) }));
const words = text => text.trim().split(' ').join('\n');

const M07 = [
  { title: 'Le billet déchiré', kind: 'missing', bank: `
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
  number, key: `m${pad(number)}`, id: `mission.${pad(number)}.${definition.place}`, introductionImage: `./mission-${pad(number)}-introduction.webp`, puzzleImage: `./mission-${pad(number)}-puzzle.webp`, ...definition,
  challenges: Object.freeze(challenges.map(({ title, kind, follows, focus, bank: text }, i) => Object.freeze({ id: `M${pad(number)}.D0${i + 1}`, title, kind, follows, focus, bank: Object.freeze(bank(number, i + 1, kind, text)) }))),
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
export const MISSION_10 = define(10, {
  place: 'fair', companionGadget: 'knightHelmet', title: 'La fête foraine', goal: '🎡', introductionAlt: 'Le manège du Docteur Panne tourne beaucoup trop vite.', puzzleTitle: 'Le puzzle de la fête foraine', puzzleAlt: 'Captain Milo et les fantômes jouent aux autos tamponneuses.',
  story: ['Le Docteur Panne rêve d’avoir le manège le plus rapide du monde.', 'Il a inventé un moteur qui accélère tout seul.', 'Mais il s’est emballé : le manège tourne, tourne, et toute la fête est sens dessus dessous !', 'Même les fantômes de la maison hantée ont la tête qui tourne.'],
  invitation: 'Aide Captain Milo à sauver la fête foraine !',
  done: 'La fête peut commencer !', partial: 'La fête est presque prête !', ending: 'Milo et les fantômes jouent aux autos tamponneuses. Le Docteur Panne, lui, est coincé dans une barbe à papa géante !', progress: 'Tu as aidé Captain Milo à remettre la fête en marche.', memory: 'Milo a sauvé la fête foraine.',
}, M10);
export const MISSION_11 = define(11, {
  place: 'submarine', gadget: 'hammer', title: 'Le sous-marin zinzin', goal: '🐙', introductionAlt: 'Le sous-marin du Docteur Panne aspire tout au fond de la mer.', puzzleTitle: 'Le puzzle du sous-marin', puzzleAlt: 'Captain Milo chevauche le sous-marin avec les poissons.',
  story: ['Le Docteur Panne rêve d’avoir la mer la plus propre du monde.', 'Il a inventé un sous-marin qui fait le ménage tout seul.', 'Mais il s’est emballé : il aspire les coquillages, les algues et même les vieilles bottes !', 'Les petits poissons s’accrochent à leur rocher.'],
  invitation: 'Aide Captain Milo à arrêter le sous-marin !',
  done: 'La mer est sauvée !', partial: 'Le sous-marin est presque arrêté !', ending: 'Milo se promène à cheval sur le sous-marin. Le Docteur Panne boude dans un coquillage, une étoile de mer sur la tête !', progress: 'Tu as aidé Captain Milo à calmer le sous-marin.', memory: 'Milo a sauvé les petits poissons.',
}, M11);
export const MISSION_12 = define(12, {
  place: 'wolf', gadget: 'wingedHelmet', title: 'Le loup sans voix', goal: '🌕', introductionAlt: 'La machine du Docteur Panne a avalé le cri du loup.', puzzleTitle: 'Le puzzle du loup', puzzleAlt: 'Captain Milo et le loup hurlent à la lune.',
  story: ['La nuit, le petit loup chante « ouuuu » à la lune.', 'Le Docteur Panne, lui, voudrait dormir. Il a inventé une machine qui avale les bruits.', 'Mais elle s’est emballée : elle a avalé tous les « ou » !', 'Le petit loup ouvre la bouche… et plus rien ne sort.'],
  invitation: 'Aide Captain Milo à rendre sa voix au loup !',
  done: 'Le loup a retrouvé sa voix !', partial: 'Le loup a presque retrouvé sa voix !', ending: 'Milo et le loup chantent « ouuuu » à la lune. Le Docteur Panne se cache sous son oreiller !', progress: 'Tu as aidé Captain Milo à retrouver des « ou ».', memory: 'Milo a rendu sa voix au petit loup.',
}, M12);
/* `mixedCase` : certaines questions sont imposées en minuscules (demande du créateur, 1er janvier 2027). */
export const MISSION_13 = define(13, {
  place: 'race', gadget: 'starShield', mixedCase: true, title: 'La course des zébus', goal: '🏁', introductionAlt: 'Le vélo du Docteur Panne roule tout seul devant trois zébus.', puzzleTitle: 'Le puzzle de la course', puzzleAlt: 'Captain Milo et les zébus passent la ligne d’arrivée à vélo.',
  story: ['Aujourd’hui, c’est la grande course des zébus. Un zébu, c’est une vache avec une bosse.', 'Le Docteur Panne rêve de gagner. Il a inventé un vélo qui pédale tout seul.', 'Mais il s’est emballé : il fait des zigzags partout sur la route !', 'Les zébus n’osent plus partir.'],
  invitation: 'Aide Captain Milo à sauver la course !',
  done: 'La course est gagnée !', partial: 'L’arrivée est proche !', ending: 'Milo et les zébus passent la ligne d’arrivée. Le Docteur Panne finit la tête en bas dans le foin !', progress: 'Tu as aidé Captain Milo à avancer dans la course.', memory: 'Milo a gagné la course des zébus.',
}, M13);
/* `blend` : chaque défi mélange autant que possible OU et É. */
export const MISSION_14 = define(14, {
  place: 'jungle', companionGadget: 'pirateScarf', mixedCase: true, blend: ['OU', 'É'], title: 'La jungle des bonobos', goal: '🍌', introductionAlt: 'La machine du Docteur Panne lance des bananes partout dans la jungle.', puzzleTitle: 'Le puzzle de la jungle', puzzleAlt: 'Captain Milo se balance sur une liane avec les bonobos.',
  story: ['Le Docteur Panne adore les bananes. Il en voudrait une montagne.', 'Il a inventé une machine qui les cueille toute seule.', 'Mais elle s’est emballée : elle lance des bananes dans toute la jungle !', 'Les bonobos, de petits singes rigolos, n’osent plus descendre de leur arbre.'],
  invitation: 'Aide Captain Milo à arrêter la machine !',
  done: 'La jungle est sauvée !', partial: 'La machine est presque arrêtée !', ending: 'Milo et les bonobos se balancent sur les lianes. Le Docteur Panne, lui, est coincé sous une montagne de bananes !', progress: 'Tu as aidé Captain Milo à traverser la jungle.', memory: 'Milo s’est balancé avec les bonobos.',
}, M14);
export const MISSION_15 = define(15, {
  place: 'castle', gadget: 'dragonWings', mixedCase: true, blend: ['OU', 'É'], title: 'Le château gelé', goal: '🏰', introductionAlt: 'Le ventilateur du Docteur Panne a gelé la cour du château.', puzzleTitle: 'Le puzzle du château', puzzleAlt: 'Captain Milo et les petits dragons font griller des guimauves.',
  story: ['Le Docteur Panne avait un peu chaud.', 'Il a inventé un ventilateur qui souffle du froid tout seul.', 'Mais il s’est emballé : tout le château est gelé !', 'Les petits dragons ont le nez bleu. Ils n’arrivent plus à cracher du feu.'],
  invitation: 'Aide Captain Milo à réchauffer le château !',
  done: 'Le château est réchauffé !', partial: 'La glace a presque fondu !', ending: 'Milo et les petits dragons font griller des guimauves. Le Docteur Panne, lui, a attrapé un gros rhume !', progress: 'Tu as aidé Captain Milo à faire fondre la glace.', memory: 'Milo a réchauffé les petits dragons.',
}, M15);
export const SYLLABLE_MISSIONS = Object.freeze([MISSION_07, MISSION_08, MISSION_09, MISSION_10, MISSION_11, MISSION_12, MISSION_13, MISSION_14, MISSION_15]);

/* Prénoms réels de la banque : une majuscule dans la bibliothèque. */
export const FIRST_NAMES = Object.freeze(SYLLABLE_MISSIONS.flatMap(mission => mission.challenges.filter(challenge => challenge.kind === 'names').flatMap(challenge => challenge.bank.filter(item => !item.invented).map(item => item.text.toLowerCase()))));
export const NEW_IMAGES = Object.freeze(['dino', 'sumo', 'pita', 'boa', 'dada', 'bobo', 'dodo', 'samu', 'midi', 'judo', 'sofa', 'soda', 'polo', 'papa', 'papi', 'doudou', 'toutou', 'minou', 'bijou', 'tatou', 'pou', 'vélo', 'télé', 'bébé', 'dé', 'épi', 'météo', 'zébu', 'zéro', 'domino', 'bonobo', 'numéro', 'mérou', 'nounou', 'joujou', 'boubou', 'mémé', 'pépé']);
/* Fichier d'une image : le mot, sans accent. */
export const imageFile = name => `${name.normalize('NFD').replace(/\p{M}/gu, '')}.webp`;
/* Nom de chaque jeu dans l'historique, l'export et la révision. */
export const SYLLABLE_MECHANICS = Object.freeze({ missing: 'missing_syllable', build: 'syllable_blocks', change: 'syllable_change', read: 'parent_read', names: 'parent_read', image: 'word_image_match', pick: 'written_word_recognition', match: 'word_image_links', label: 'image_word_choice', duo: 'parent_read', sound: 'syllable_choice' });
