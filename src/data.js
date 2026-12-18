export const STATUS = { UNSEEN: 'non abordée', DISCOVERY: 'découverte', LEARNING: 'acquisition', ACQUIRED: 'acquise', CONSOLIDATED: 'consolidée' };

export const WORDS = {
  maison: { word: 'MAISON', icon: '🏠', initial: 'M', sound: 'm', syllables: 2, oral: 'mai-son' }, mouton: { word: 'MOUTON', icon: '🐑', initial: 'M', sound: 'm', syllables: 2, oral: 'mou-ton' }, moto: { word: 'MOTO', icon: '🏍️', initial: 'M', sound: 'm', syllables: 2, oral: 'mo-to' }, melons: { word: 'MELON', icon: '🍈', initial: 'M', sound: 'm', syllables: 2, oral: 'mé-lon' }, moulin: { word: 'MOULIN', icon: '🌬️', initial: 'M', sound: 'm', syllables: 2, oral: 'mou-lin' }, marteau: { word: 'MARTEAU', icon: '🔨', initial: 'M', sound: 'm', syllables: 2, oral: 'mar-teau' }, mouche: { word: 'MOUCHE', icon: '🪰', initial: 'M', sound: 'm', syllables: 1, oral: 'mouche' }, mallette: { word: 'MALLETTE', icon: '💼', initial: 'M', sound: 'm', syllables: 2, oral: 'mal-lette' },
  avion: { word: 'AVION', icon: '✈️', initial: 'A', sound: 'a', syllables: 2, oral: 'a-vion' }, arbre: { word: 'ARBRE', icon: '🌳', initial: 'A', sound: 'a', syllables: 1, oral: 'arbre' }, ananas: { word: 'ANANAS', icon: '🍍', initial: 'A', sound: 'a', syllables: 3, oral: 'a-na-nas' }, abricot: { word: 'ABRICOT', icon: '🍑', initial: 'A', sound: 'a', syllables: 3, oral: 'a-bri-cot' }, abeille: { word: 'ABEILLE', icon: '🐝', initial: 'A', sound: 'a', syllables: 2, oral: 'a-beille' },
  lapin: { word: 'LAPIN', icon: '🐰', initial: 'L', sound: 'l', syllables: 2 }, soleil: { word: 'SOLEIL', icon: '☀️', initial: 'S', sound: 's', syllables: 2 }, velo: { word: 'VÉLO', icon: '🚲', initial: 'V', sound: 'v', syllables: 2 }, chat: { word: 'CHAT', icon: '🐱', initial: 'CH', sound: 'ch', syllables: 1 }, elephant: { word: 'ÉLÉPHANT', icon: '🐘', initial: 'É', sound: 'é', syllables: 3 }, riz: { word: 'RIZ', icon: '🍚', initial: 'R', sound: 'r', syllables: 1 }
};

export const soundHunts = {
  m: [
    { id: 'BAT-M1', choices: ['melons', 'lapin', 'soleil'], expected: 'melons' }, { id: 'BAT-M2', choices: ['avion', 'moulin', 'velo'], expected: 'moulin' }, { id: 'BAT-M3', choices: ['marteau', 'chat', 'ananas'], expected: 'marteau' }, { id: 'BAT-M4', choices: ['mouche', 'arbre', 'soleil'], expected: 'mouche' }, { id: 'BAT-M5', choices: ['mallette', 'lapin', 'abeille'], expected: 'mallette' }
  ],
  a: [
    { id: 'BAT-A1', choices: ['abricot', 'moto', 'lapin'], expected: 'abricot' }, { id: 'BAT-A2', choices: ['soleil', 'abeille', 'mouton'], expected: 'abeille' }, { id: 'BAT-A3', choices: ['maison', 'chat', 'avion'], expected: 'avion' }, { id: 'BAT-A4', choices: ['arbre', 'moulin', 'velo'], expected: 'arbre' }, { id: 'BAT-A5', choices: ['ananas', 'moto', 'lapin'], expected: 'ananas' }
  ]
};
export const letterChoices = {
  m: [
    { id: 'LET-M1', word: 'maison', choices: ['L', 'M', 'A'], expected: 'M' },
    { id: 'LET-M2', word: 'moto', choices: ['M', 'A', 'O'], expected: 'M' },
    { id: 'LET-M3', word: 'mouton', choices: ['A', 'O', 'M'], expected: 'M' },
    { id: 'LET-M4', word: 'moulin', choices: ['L', 'M', 'A'], expected: 'M' },
    { id: 'LET-M5', word: 'marteau', choices: ['M', 'L', 'A'], expected: 'M' }
  ],
  a: [
    { id: 'LET-A1', word: 'ananas', choices: ['m', 'a', 'l'], expected: 'a' },
    { id: 'LET-A2', word: 'abricot', choices: ['a', 'm', 'o'], expected: 'a' },
    { id: 'LET-A3', word: 'avion', choices: ['l', 'a', 'm'], expected: 'a' },
    { id: 'LET-A4', word: 'abeille', choices: ['m', 'o', 'a'], expected: 'a' },
    { id: 'LET-A5', word: 'arbre', choices: ['a', 'l', 'm'], expected: 'a' }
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
