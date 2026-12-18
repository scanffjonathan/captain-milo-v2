export const STATUS = { UNSEEN: 'non abordée', DISCOVERY: 'découverte', LEARNING: 'acquisition', ACQUIRED: 'acquise', CONSOLIDATED: 'consolidée' };

export const WORDS = {
  maison: { word: 'MAISON', icon: '🏠', initial: 'M', sound: 'm', syllables: 2, oral: 'mai-son' }, mouton: { word: 'MOUTON', icon: '🐑', initial: 'M', sound: 'm', syllables: 2, oral: 'mou-ton' }, moto: { word: 'MOTO', icon: '🏍️', initial: 'M', sound: 'm', syllables: 2, oral: 'mo-to' }, melon: { word: 'MELON', icon: '🍈', initial: 'M', sound: 'm', syllables: 2, oral: 'mé-lon' }, marteau: { word: 'MARTEAU', icon: '🔨', initial: 'M', sound: 'm', syllables: 2, oral: 'mar-teau' }, mouche: { word: 'MOUCHE', icon: '🪰', initial: 'M', sound: 'm', syllables: 1, oral: 'mouche' }, mallette: { word: 'MALLETTE', icon: '💼', initial: 'M', sound: 'm', syllables: 2, oral: 'mal-lette' }, main: { word: 'MAIN', icon: '✋', initial: 'M', sound: 'm', syllables: 1, oral: 'main' }, masque: { word: 'MASQUE', icon: '🎭', initial: 'M', sound: 'm', syllables: 1, oral: 'masque' }, manteau: { word: 'MANTEAU', icon: '🧥', initial: 'M', sound: 'm', syllables: 2, oral: 'man-teau' }, manege: { word: 'MANÈGE', icon: '🎠', initial: 'M', sound: 'm', syllables: 2, oral: 'ma-nège' }, monnaie: { word: 'MONNAIE', icon: '🪙', initial: 'M', sound: 'm', syllables: 2, oral: 'mon-naie' }, montagne: { word: 'MONTAGNE', icon: '⛰️', initial: 'M', sound: 'm', syllables: 2, oral: 'mon-ta-gne' }, montgolfiere: { word: 'MONTGOLFIÈRE', icon: '🎈', initial: 'M', sound: 'm', syllables: 3, oral: 'mont-gol-fière' },
  avion: { word: 'AVION', icon: '✈️', initial: 'A', sound: 'a', syllables: 2, oral: 'a-vion' }, arbre: { word: 'ARBRE', icon: '🌳', initial: 'A', sound: 'a', syllables: 1, oral: 'arbre' }, ananas: { word: 'ANANAS', icon: '🍍', initial: 'A', sound: 'a', syllables: 3, oral: 'a-na-nas' }, abricot: { word: 'ABRICOT', icon: '🍑', initial: 'A', sound: 'a', syllables: 3, oral: 'a-bri-cot' }, abeille: { word: 'ABEILLE', icon: '🐝', initial: 'A', sound: 'a', syllables: 2, oral: 'a-beille' }, araignee: { word: 'ARAIGNÉE', icon: '🕷️', initial: 'A', sound: 'a', syllables: 3, oral: 'a-rai-gnée' }, armoire: { word: 'ARMOIRE', icon: '🗄️', initial: 'A', sound: 'a', syllables: 3, oral: 'ar-moi-re' }, arbalete: { word: 'ARBALÈTE', icon: '🏹', initial: 'A', sound: 'a', syllables: 3, oral: 'ar-ba-lète' }, alligator: { word: 'ALLIGATOR', icon: '🐊', initial: 'A', sound: 'a', syllables: 4, oral: 'a-lli-ga-tor' }, ancre: { word: 'ANCRE', icon: '⚓', initial: 'A', sound: 'a', syllables: 1, oral: 'ancre' }, ambulance: { word: 'AMBULANCE', icon: '🚑', initial: 'A', sound: 'a', syllables: 3, oral: 'am-bu-lance' }, aquarium: { word: 'AQUARIUM', icon: '🐠', initial: 'A', sound: 'a', syllables: 4, oral: 'a-qua-ri-um' }, arrosoir: { word: 'ARROSOIR', icon: '🪣', initial: 'A', sound: 'a', syllables: 3, oral: 'ar-ro-soir' },
  lapin: { word: 'LAPIN', icon: '🐰', initial: 'L', sound: 'l', syllables: 2, oral: 'la-pin' }, soleil: { word: 'SOLEIL', icon: '☀️', initial: 'S', sound: 's', syllables: 2, oral: 'so-leil' }, velo: { word: 'VÉLO', icon: '🚲', initial: 'V', sound: 'v', syllables: 2, oral: 'vé-lo' }, chat: { word: 'CHAT', icon: '🐱', initial: 'CH', sound: 'ch', syllables: 1, oral: 'chat' }, elephant: { word: 'ÉLÉPHANT', icon: '🐘', initial: 'É', sound: 'é', syllables: 3, oral: 'é-lé-phant' }, riz: { word: 'RIZ', icon: '🍚', initial: 'R', sound: 'r', syllables: 1, oral: 'riz' }, guidon: { word: 'GUIDON', icon: '🛴', initial: 'G', sound: 'g', syllables: 2, oral: 'gui-don' }, bateau: { word: 'BATEAU', icon: '⛵', initial: 'B', sound: 'b', syllables: 2, oral: 'ba-teau' }, ballon: { word: 'BALLON', icon: '⚽', initial: 'B', sound: 'b', syllables: 2, oral: 'bal-lon' }, girafe: { word: 'GIRAFE', icon: '🦒', initial: 'G', sound: 'g', syllables: 3, oral: 'gi-rafe' }, cheval: { word: 'CHEVAL', icon: '🐴', initial: 'CH', sound: 'ch', syllables: 2, oral: 'che-val' }, dinosaure: { word: 'DINOSAURE', icon: '🦕', initial: 'D', sound: 'd', syllables: 3, oral: 'di-no-saure' }
};

export const soundHunts = {
  m: { targets: ['maison','mouton','moto','melon','marteau','mouche','mallette','main','masque','manteau','manege','monnaie','montagne','montgolfiere'], distractors: ['lapin','soleil','velo','chat','elephant','riz','guidon','bateau','ballon','girafe','cheval','dinosaure'] },
  a: { targets: ['avion','arbre','ananas','abricot','abeille','araignee','armoire','arbalete','alligator','ancre','ambulance','aquarium','arrosoir'], distractors: ['moto','mouton','maison','chat','lapin','velo','guidon','bateau','ballon','girafe','cheval','dinosaure'] }
};
export const letterChoices = {
  m: [
    { id: 'LET-M1', word: 'maison', choices: ['L', 'M', 'A', 'N', 'O'], expected: 'M' }, { id: 'LET-M2', word: 'moto', choices: ['M', 'A', 'O', 'L', 'N'], expected: 'M' }, { id: 'LET-M3', word: 'mouton', choices: ['A', 'O', 'M', 'N', 'L'], expected: 'M' }, { id: 'LET-M4', word: 'masque', choices: ['L', 'N', 'A', 'M', 'O'], expected: 'M' }, { id: 'LET-M5', word: 'marteau', choices: ['M', 'L', 'A', 'N', 'O'], expected: 'M' }, { id: 'LET-M6', word: 'montagne', choices: ['O', 'N', 'M', 'A', 'L'], expected: 'M' }, { id: 'LET-M7', word: 'manteau', choices: ['A', 'L', 'O', 'M', 'N'], expected: 'M' }, { id: 'LET-M8', word: 'monnaie', choices: ['N', 'M', 'L', 'O', 'A'], expected: 'M' }, { id: 'LET-M9', word: 'main', choices: ['L', 'A', 'M', 'N', 'O'], expected: 'M' }, { id: 'LET-M10', word: 'manege', choices: ['M', 'N', 'A', 'O', 'L'], expected: 'M' }
  ],
  a: [
    { id: 'LET-A1', word: 'ananas', choices: ['m', 'a', 'l', 'n', 'o'], expected: 'a' }, { id: 'LET-A2', word: 'abricot', choices: ['a', 'm', 'o', 'l', 'n'], expected: 'a' }, { id: 'LET-A3', word: 'avion', choices: ['l', 'a', 'm', 'n', 'o'], expected: 'a' }, { id: 'LET-A4', word: 'abeille', choices: ['m', 'o', 'a', 'n', 'l'], expected: 'a' }, { id: 'LET-A5', word: 'arbre', choices: ['a', 'l', 'm', 'n', 'o'], expected: 'a' }, { id: 'LET-A6', word: 'araignee', choices: ['n', 'm', 'a', 'l', 'o'], expected: 'a' }, { id: 'LET-A7', word: 'armoire', choices: ['o', 'a', 'l', 'n', 'm'], expected: 'a' }, { id: 'LET-A8', word: 'arbalete', choices: ['m', 'l', 'n', 'a', 'o'], expected: 'a' }, { id: 'LET-A9', word: 'ancre', choices: ['a', 'n', 'm', 'o', 'l'], expected: 'a' }, { id: 'LET-A10', word: 'ambulance', choices: ['l', 'o', 'a', 'm', 'n'], expected: 'a' }
  ]
};
export const syllableItems = [{ id: 'CAB-1', word: 'chat' }, { id: 'CAB-2', word: 'lapin' }, { id: 'CAB-3', word: 'elephant' }, { id: 'CAB-4', word: 'ananas' }, { id: 'CAB-5', word: 'mouton' }, { id: 'CAB-6', word: 'riz' }, { id: 'CAB-7', word: 'abricot' }];

// Échelle réutilisable : la Mission 01 reste au niveau 1 tant que la reconnaissance
// n'est pas observée comme solide. Les niveaux suivants sont prêts pour les révisions.
export const visualChallenges = {
  a: [
    { level: 1, id: 'VIS-A-1', kind: 'single', prompt: 'Touche la lettre A.', choices: ['M', 'A', 'O'], expected: ['1'] },
    { level: 2, id: 'VIS-A-2', kind: 'many', prompt: 'Touche toutes les lettres A.', choices: ['A', 'm', 'n', 'a', 'l', 'A', 's'], expected: ['0', '3', '5'] },
    { level: 3, id: 'VIS-A-3', kind: 'many', prompt: 'Touche A et a.', choices: ['M', 'a', 'N', 'A', 'm', 'l', 'A'], expected: ['1', '3', '6'] },
    { level: 4, id: 'VIS-A-4', kind: 'many', prompt: 'Touche toutes les lettres A.', choices: ['A', 'O', 'a', 'M', 'À', 'm', 'A'], expected: ['0', '2', '6'] },
    { level: 5, id: 'VIS-A-5', kind: 'words', prompt: 'Touche les mots où tu vois A ou a.', choices: ['MAMAN', 'MOTO', 'ARBRE', 'LUNE'], expected: ['0', '2'] }
  ],
  m: [
    { level: 1, id: 'VIS-M-1', kind: 'single', prompt: 'Touche la lettre m.', choices: ['n', 'l', 'm'], expected: ['2'] },
    { level: 2, id: 'VIS-M-2', kind: 'many', prompt: 'Touche toutes les lettres M.', choices: ['M', 'n', 'A', 'm', 'l', 'N', 'M', 's'], expected: ['0', '3', '6'] },
    { level: 3, id: 'VIS-M-3', kind: 'many', prompt: 'Touche M et m.', choices: ['m', 'N', 'M', 'a', 'n', 'M', 'l'], expected: ['0', '2', '5'] },
    { level: 4, id: 'VIS-M-4', kind: 'many', prompt: 'Touche toutes les lettres M.', choices: ['n', 'm', 'u', 'M', 'N', 'l', 'm'], expected: ['1', '3', '6'] },
    { level: 5, id: 'VIS-M-5', kind: 'words', prompt: 'Touche les mots où tu vois M ou m.', choices: ['MOTO', 'LAPIN', 'MAISON', 'AVION'], expected: ['0', '2'] }
  ]
};

// Catalogue cumulatif : il ne rend disponibles que les syllabes dont tous les
// graphèmes sont déjà enseignés. Les missions suivantes ajouteront leurs sons ici.
export const syllableCatalog = [
  { value: 'MA', graphs: ['m', 'a'] }, { value: 'MI', graphs: ['m', 'i'] }, { value: 'MO', graphs: ['m', 'o'] },
  { value: 'LA', graphs: ['l', 'a'] }, { value: 'LI', graphs: ['l', 'i'] }, { value: 'LO', graphs: ['l', 'o'] }
];

export const objectives = [
  ['GP_DEC', 'Sons des graphèmes', ['gp.a.a', 'gp.m.m']], ['GP_ENC', 'Sons → graphèmes', ['gp.a.a', 'gp.m.m']],
  ['PH_INIT', 'Premier son', ['PH_INIT.a', 'PH_INIT.m']], ['OR_SYL', 'Syllabes orales', ['OR_SYL.1', 'OR_SYL.2', 'OR_SYL.3']],
  ['FUS', 'Fusion des sons', ['FUS.CV']], ['SYL_ENC', 'Construction de syllabes', ['SYL_ENC.CV']], ['SYL_READ', 'Lecture de syllabes', ['SYL_READ.CV']]
];

// Mission 02 — les images viennent des deux planches fournies avec la mission.
// Elles sont volontairement séparées de WORDS : les mots restent cachés avant
// la validation dans les activités phonologiques.
export const MISSION2_WORDS = {
  igloo: { word: 'IGLOO', sound: 'i', syllable: 'i', art: 'igloo' },
  iguane: { word: 'IGUANE', sound: 'i', syllable: 'i', art: 'iguane' },
  image: { word: 'IMAGE', sound: 'i', syllable: 'i', art: 'image' },
  micro: { word: 'MICRO', sound: 'm', syllable: 'mi', art: 'micro' },
  pirate: { word: 'PIRATE', sound: 'p', syllable: 'pi', art: 'pirate' },
  maman: { word: 'MAMAN', sound: 'm', syllable: 'ma', art: 'maman' },
  magie: { word: 'MAGIE', sound: 'm', syllable: 'ma', art: 'magie' },
  malade: { word: 'MALADE', sound: 'm', syllable: 'ma', art: 'malade' },
  minute: { word: 'MINUTE', sound: 'm', syllable: 'mi', art: 'minute' },
  mitaine: { word: 'MITAINE', sound: 'm', syllable: 'mi', art: 'mitaine' },
  avion: { word: 'AVION', sound: 'a', art: 'avion', icon: '✈️' },
  arbre: { word: 'ARBRE', sound: 'a', art: 'arbre', icon: '🌳' },
  ananas: { word: 'ANANAS', sound: 'a', art: 'ananas', icon: '🍍' },
  abeille: { word: 'ABEILLE', sound: 'a', art: 'abeille', icon: '🐝' },
  maison: { word: 'MAISON', sound: 'm', art: 'maison', icon: '🏠' },
  mouton: { word: 'MOUTON', sound: 'm', art: 'mouton', icon: '🐑' },
  moto: { word: 'MOTO', sound: 'm', syllable: 'mo', art: 'moto', icon: '🏍️' },
  marteau: { word: 'MARTEAU', sound: 'm', syllable: 'mar', art: 'marteau', icon: '🔨' }
};

export const M2_RADAR = [
  { id: 'M02-RAD1', target: 'm', prompt: 'Retrouve toutes les lettres M, en majuscule ou en minuscule.', choices: ['M','n','A','m','l','N','M','s'], expected: [0,3,6] },
  { id: 'M02-RAD2', target: 'a', prompt: 'Retrouve toutes les lettres A, grandes ou petites.', choices: ['a','M','A','o','i','a','O','m'], expected: [0,2,5] },
  { id: 'M02-RAD3', target: 'i', prompt: 'Retrouve toutes les lettres I, grandes ou petites.', choices: ['I','i','A','m','i','O','M','a'], expected: [0,1,4] },
  { id: 'M02-RAD4', target: 'm', prompt: 'Retrouve toutes les lettres M, en majuscule ou en minuscule.', choices: ['m','N','n','M','m','n','W','A','M'], expected: [0,3,4,8] }
];

export const M2_CAPS = [
  { id: 'M02-CAP1', sound: 'i', choices: ['A','I','M','N','O'], answer: 'I' },
  { id: 'M02-CAP2', sound: 'm', choices: ['i','a','m','n','o'], answer: 'm' },
  { id: 'M02-CAP3', sound: 'a', choices: ['M','I','A','O','U'], answer: 'A' }
];

export const M2_SORTS = [
  { id: 'M02-TRI1', words: ['avion','maison','igloo','moto','iguane'] },
  { id: 'M02-TRI2', words: ['arbre','micro','iguane','mouton','ananas'] },
  { id: 'M02-TRI3', words: ['ananas','moto','image','marteau','abeille','igloo'] }
];

export const M2_HUNTS = [
  { id: 'M02-CHA1', sound: 'i', words: ['igloo','micro','avion','pirate','moto'], expected: ['igloo'] },
  { id: 'M02-CHA2', sound: 'm', words: ['iguane','marteau','abeille','arbre','igloo'], expected: ['marteau'] },
  { id: 'M02-CHA3', sound: 'a', words: ['maison','ananas','igloo','micro','mouton'], expected: ['ananas'] },
  { id: 'M02-CHA4', sound: 'i', words: ['iguane','pirate','igloo','moto','micro','arbre'], expected: ['iguane','igloo'] },
  { id: 'M02-CHA5', sound: 'm', words: ['maison','micro','arbre','image','avion','igloo'], expected: ['maison','micro'] }
];

export const M2_SYNC = [
  { id: 'M02-SYNC1', target: 'ma', words: ['maman','micro','avion','moto','igloo'], expected: ['maman'] },
  { id: 'M02-SYNC2', target: 'mi', words: ['magie','micro','moto','maman','igloo'], expected: ['micro'] },
  { id: 'M02-SYNC3', target: 'ma', words: ['minute','malade','igloo','moto','micro'], expected: ['malade'] },
  { id: 'M02-SYNC4', target: 'mi', words: ['mitaine','maman','arbre','moto','magie'], expected: ['mitaine'] },
  { id: 'M02-SYNC5', target: 'ma', words: ['magie','maman','micro','minute','moto','avion'], expected: ['magie','maman'] },
  { id: 'M02-SYNC6', target: 'mi', words: ['micro','minute','malade','moto','maman','igloo'], expected: ['micro','minute'] }
];
