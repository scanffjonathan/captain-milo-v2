// Wonder Mila — Mission 09 « Le courrier des fées ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_09_Le_courrier_des_fees_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les propositions sont mélangées à
// l'affichage. Paliers (`skills`) : voir mila-ladder.mjs. Chiffres de 1 à 4 seulement
// (décision du créateur). `dots` : des points sous les chiffres ; l'enfant peut alors
// compter sans lire, la réussite n'est donc jamais enregistrée comme un chiffre lu.
import { numberWord } from './m03-data.mjs';
import { flagName, sayGarland } from './m07-data.mjs';
import { walkGarden } from '../mila-mechanics-m07.mjs';

export const M09_ID = 'mila-m09';
export const M09_CONTENT_VERSION = 1;
export const M09_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M09_LEVELS = { R: 1, P1: 1, P2: 2, P3: 3, P4: 4, C1: 1, C2: 2, C3: 2, C4: 3, C5: 4, F1: 1, F2: 2, F3: 3, F4: 4, E1: 1, E2: 2, E3: 3, K1: 1, K2: 2, K3: 3, K4: 3, O1: 1, O2: 2, O3: 2, O4: 3, O5: 4 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M09-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M09_CONTENT_VERSION, level: M09_LEVELS[levelCode], level_code: levelCode, skill: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M09-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* « Un, deux, trois. » */
const countTo = n => `${cap(Array.from({ length: n }, (_, i) => numberWord(i + 1)).join(', '))}.`;
const doorId = n => `porte-${n}`;
export const doorNumber = id => +id.split('-')[1];
/* `unsorted` : les portes ne s'affichent jamais dans l'ordre des numéros. */
const doors = count => Array.from({ length: count }, (_, i) => ({ id: doorId(i + 1), label: `porte ${i + 1}` }));

/* ---------- D1 — La bonne porte ----------
   « C2 E3 » : deux cœurs et trois étoiles dessinés sur la lettre. */
const DRAWN = { E: ['étoile', 'étoiles', true], C: ['cœur', 'cœurs', false], F: ['fleur', 'fleurs', true], L: ['lune', 'lunes', true], S: ['soleil', 'soleils', false] };
export const drawings = (kind, n) => `${numberWord(n, DRAWN[kind][2])} ${DRAWN[kind][n > 1 ? 1 : 0]}`;
function d1(levelCode, n, letter, asked, count) {
  const drawn = letter.split(' ').map(g => ({ kind: g[0], count: +g[1] })), wanted = drawn.find(g => g.kind === asked).count, other = drawn.find(g => g.kind !== asked), dots = ['P2', 'R'].includes(levelCode);
  return base('D1', levelCode, n, {
    mechanic_id: 'select_one', scene: 'doors', primary_objective: dots ? 'num.count' : 'num.digit.quantity', target: `n=${wanted}`, object: DRAWN[asked][0], drawn, asked, dots, layout: n, unsorted: true,
    options: doors(count).map(d => (other && d.id === doorId(other.count) ? { ...d, note: 'autre dessin compté' } : d)), accepted_answers: [doorId(wanted)],
    parent_instruction: `Combien y a-t-il ${/^é/.test(DRAWN[asked][0]) ? 'd’' : 'de '}${DRAWN[asked][1]} sur la lettre ? Porte-la à la bonne porte.`,
    correction: `${countTo(wanted)} ${cap(drawings(asked, wanted))} : c’est cette porte.`
  });
}
const D1_BANK = [
  d1('P1', 1, 'E3', 'E', 3), d1('P1', 2, 'C2', 'C', 3), d1('P1', 3, 'F1', 'F', 3),
  d1('P1', 4, 'L3', 'L', 3), d1('P1', 5, 'E2', 'E', 3), d1('P1', 6, 'C1', 'C', 3),
  d1('P2', 7, 'F4', 'F', 4), d1('P2', 8, 'E4', 'E', 4), d1('P2', 9, 'L2', 'L', 4),
  d1('P2', 10, 'C4', 'C', 4), d1('P2', 11, 'F3', 'F', 4), d1('P3', 12, 'C4', 'C', 4),
  d1('P3', 13, 'L4', 'L', 4), d1('P3', 14, 'F2', 'F', 4), d1('P3', 15, 'E4', 'E', 4),
  d1('P3', 16, 'C3', 'C', 4), d1('P3', 17, 'E1', 'E', 4), d1('P4', 18, 'C2 E3', 'E', 4),
  d1('P4', 19, 'F4 L2', 'F', 4), d1('P4', 20, 'E4 C2', 'C', 4), d1('P4', 21, 'L4 F3', 'L', 4),
  d1('P4', 22, 'E1 L3', 'E', 4), d1('P4', 23, 'C3 F4', 'C', 4), d1('R', 24, 'L1', 'L', 3),
  d1('R', 25, 'F2', 'F', 3), d1('R', 26, 'C3', 'C', 3), d1('R', 27, 'E1', 'E', 3)
];
const D1_DEMO = [
  demo('D1-DEMO-P1', d1('P1', 1, 'S2', 'S', 3), { parent_instruction: 'Un, deux. Il y a deux soleils : c’est la porte 2. Touche-la.' }),
  demo('D1-DEMO-P2', d1('P2', 2, 'S4', 'S', 4), { parent_instruction: 'Un, deux, trois, quatre. Voici le 4. Touche la porte 4.' })
];
const D1_SKILLS = {
  P1: { fallback: ['R'], demo: 'M09-D1-DEMO-P1' }, P2: { requires: ['P1'], fallback: ['P1'], demo: 'M09-D1-DEMO-P2' }, P3: { requires: ['P2'], fallback: ['P2'] }, P4: { requires: ['P3'], fallback: ['P3'] }, R: { reserve: true }
};
/* L'autre collection a été comptée : c'est dit avant de compter la bonne. */
export function doorCorrection(item, answer) {
  const other = item.drawn.find(g => g.kind !== item.asked);
  return `${other && answer === doorId(other.count) ? `Ça, c’est pour les ${DRAWN[other.kind][1]}. ` : ''}${item.correction}`;
}

/* ---------- D2 — Les colis ---------- */
/* Tasse et assiette : réservées à M10, qui reprend ces phrases. */
const THINGS = { biscuit: ['biscuits', false], ballon: ['ballons', false], ourson: ['oursons', false], livre: ['livres', false], toupie: ['toupies', true], tasse: ['tasses', true], assiette: ['assiettes', true], 'étoile': ['étoiles', true] };
export const things = (thing, n) => `${numberWord(n, THINGS[thing][1])} ${n > 1 ? THINGS[thing][0] : thing}`;
function d2(levelCode, n, thing, labels, reserve) {
  const dots = ['C3', 'R'].includes(levelCode), ids = labels.map((_, i) => `colis-${i + 1}`), many = labels.length > 1;
  return base('D2', levelCode, n, {
    mechanic_id: 'distribute', parts: true, object: thing, dots, destinations: ids.map(id => ({ id, kind: 'colis' })), reserve, expected: Object.fromEntries(ids.map((id, i) => [id, labels[i]])),
    primary_objective: dots ? 'num.make' : 'num.digit.quantity', target: many ? `${numberWord(labels.length)} chiffres, 1 à ${levelCode === 'C2' ? 3 : 4}` : `n=${labels[0]}`,
    parent_instruction: many ? 'Regarde les étiquettes. Mets ce qu’il faut dans chaque colis.' : 'Regarde l’étiquette. Mets ce qu’il faut dans le colis.',
    correction: many ? 'Regarde le chiffre de chaque colis.' : `C’est un ${labels[0]}. Il faut ${things(thing, labels[0])}.`
  });
}
/* Colis par colis, les deux premiers écarts. */
export const parcelCorrection = (item, answer) => item.destinations.filter(({ id }) => (answer[id] || 0) !== item.expected[id]).slice(0, 2).map(({ id }) => {
  const n = answer[id] || 0, want = item.expected[id], gap = numberWord(Math.abs(want - n), THINGS[item.object][1]);
  return n ? `C’est un ${want}. Tu as mis ${things(item.object, n)}, il ${n < want ? `en manque ${gap}` : `y en a ${gap} de trop`}.` : `C’est un ${want}. Il faut ${things(item.object, want)}.`;
}).join(' ');
const D2_BANK = [
  d2('C1', 1, 'biscuit', [2], 6), d2('C1', 2, 'ballon', [3], 7), d2('C1', 3, 'ourson', [1], 5),
  d2('C1', 4, 'livre', [3], 6), d2('C1', 5, 'toupie', [2], 7), d2('C2', 6, 'ballon', [1, 3], 8),
  d2('C2', 7, 'biscuit', [3, 2], 9), d2('C2', 8, 'livre', [2, 1], 7), d2('C2', 9, 'ourson', [2, 3], 9),
  d2('C2', 10, 'toupie', [3, 1], 8), d2('C3', 11, 'ourson', [4], 8), d2('C3', 12, 'biscuit', [4], 7),
  d2('C3', 13, 'toupie', [4], 9), d2('C3', 14, 'livre', [4], 8), d2('C4', 15, 'biscuit', [4, 2], 10),
  d2('C4', 16, 'livre', [1, 4], 9), d2('C4', 17, 'ballon', [4, 3], 11), d2('C4', 18, 'toupie', [2, 4], 9),
  d2('C4', 19, 'ourson', [3, 4], 10), d2('C5', 20, 'ballon', [2, 4, 1], 11), d2('C5', 21, 'ourson', [3, 1, 4], 12),
  d2('C5', 22, 'biscuit', [1, 2, 3], 10), d2('C5', 23, 'livre', [4, 3, 2], 12), d2('R', 24, 'ballon', [1], 4),
  d2('R', 25, 'livre', [2], 5), d2('R', 26, 'biscuit', [3], 6)
];
const D2_DEMO = [demo('D2-DEMO', d2('C1', 0, 'étoile', [2], 5), { parent_instruction: 'C’est un 2 : je mets deux étoiles. Il en reste, et c’est normal. Touche la coche.' })];
const D2_SKILLS = {
  C1: { fallback: ['R'], demo: 'M09-D2-DEMO' }, C2: { requires: ['C1'], fallback: ['C1'] }, C3: { requires: ['C2'], fallback: ['C1'] }, C4: { requires: ['C3'], fallback: ['C3'] }, C5: { requires: ['C4'], fallback: ['C4'] }, R: { reserve: true }
};

/* ---------- D3 — La tournée ----------
   Quadrillage et flèches de M07. Une lettre à prendre, ou les maisons 1, 2 et 3 dans l'ordre. */
const D3_TARGET = { R: 'une étape', F1: 'une étape', F2: 'une étape, avec flaque', F3: 'trois maisons', F4: 'trois maisons, avec flaque' };
function d3(levelCode, n, width, start, stops, goal, mud, arrows) {
  const item = { grid: [width, 3], start, goal, stops: stops.split(' '), mud: mud ? mud.split(' ') : [] }, tour = item.stops.length > 1;
  return base('D3', levelCode, n, {
    mechanic_id: 'path', path_mode: 'build', primary_objective: 'esp.path', target: D3_TARGET[levelCode], object: `${start} ${stops}`,
    ...item, tour, goal_name: tour ? 'maison 3' : 'maison', stop_names: tour ? ['maison 1', 'maison 2'] : ['lettre'], slots: arrows.length, expected: [...arrows], shown_path: walkGarden(item, [...arrows]).cells,
    parent_instruction: `${tour ? 'Mila apporte le courrier à la maison 1, puis à la 2, puis à la 3.' : 'Mila doit d’abord prendre la lettre, puis aller à la maison.'} Pose les flèches.${mud ? ' Attention à la flaque !' : ''}`,
    correction: tour ? 'Regarde : la 1, puis la 2, puis la 3.' : 'Regarde : d’abord la lettre, puis la maison.'
  });
}
/* Là où le trajet de l'enfant s'écarte. */
export function tourCorrection(item, answer) {
  const { stop, taken, skipped } = walkGarden(item, answer), home = item.tour ? 'la maison 3' : 'la maison';
  const said = stop === 'out' ? 'Ici, Mila sort du village.' : stop === 'mud' ? 'Ici, Mila marche dans la flaque.' : stop === 'early' ? `Mila arrive à ${home} trop tôt : il reste des flèches.`
    : stop === 'closed' ? (item.tour ? `Elle arrive à la 3 avant la ${taken + 1}.` : 'Mila arrive à la maison sans la lettre.') : skipped ? 'Elle passe à la 2 avant la 1.' : `Ici, Mila n’arrive pas jusqu’à ${home}.`;
  return `${said} ${item.correction}`;
}
const D3_BANK = [
  d3('F1', 1, 4, 'B3', 'C2', 'C1', '', '→↑↑'), d3('F1', 2, 4, 'A3', 'A2', 'C2', '', '↑→→'),
  d3('F1', 3, 4, 'A2', 'B2', 'A1', '', '→←↑'), d3('F1', 4, 4, 'C3', 'D3', 'B3', '', '→←←'),
  d3('F1', 5, 4, 'C3', 'B3', 'A2', '', '←←↑'), d3('F2', 6, 4, 'C3', 'B3', 'C1', 'B1', '←→↑↑'),
  d3('F2', 7, 4, 'B2', 'C2', 'A3', 'C3', '→←←↓'), d3('F2', 8, 4, 'C3', 'C1', 'D2', 'D1', '↑↑↓→'),
  d3('F2', 9, 4, 'B3', 'C2', 'B1', 'C3', '↑→←↑'), d3('F2', 10, 4, 'A2', 'C2', 'B1', 'C1', '→→←↑'),
  d3('F3', 11, 4, 'B3', 'B2 D2', 'D3', '', '↑→→↓'), d3('F3', 12, 4, 'B2', 'A2 C2', 'D2', '', '←→→→'),
  d3('F3', 13, 4, 'A3', 'C3 C2', 'C1', '', '→→↑↑'), d3('F3', 14, 4, 'B1', 'C1 B2', 'A2', '', '→←↓←'),
  d3('F3', 15, 4, 'B1', 'B2 D2', 'D1', '', '↓→→↑'), d3('F3', 16, 4, 'D3', 'D2 C3', 'B3', '', '↑←↓←'),
  d3('F4', 17, 4, 'D1', 'D2 C2', 'A3', 'C3', '↓←←←↓'), d3('F4', 18, 4, 'D2', 'C2 A1', 'A2', 'B2', '←↑←←↓'),
  d3('F4', 19, 4, 'B1', 'C2 D3', 'D2', 'C1', '↓→↓→↑'), d3('F4', 20, 4, 'C1', 'D2 C2', 'A2', 'D1', '↓→←←←'),
  d3('F4', 21, 4, 'B2', 'A2 A3', 'C2', 'B3', '←↓↑→→'), d3('F4', 22, 4, 'B3', 'D2 C2', 'C1', 'B2', '→→↑←↑'),
  d3('R', 23, 3, 'C2', 'B2', 'B3', '', '←↓'), d3('R', 24, 3, 'C2', 'B2', 'B1', '', '←↑'),
  d3('R', 25, 3, 'B2', 'B3', 'C3', '', '↓→'), d3('R', 26, 3, 'B2', 'B3', 'A3', '', '↓←')
];
/* La première flèche est déjà posée (`given`). */
const D3_DEMO = [demo('D3-DEMO', d3('F3', 0, 4, 'A2', 'B2 C2', 'D2', '', '→→→'), { given: ['→'], parent_instruction: 'D’abord la 1, puis la 2, puis la 3. Une flèche, c’est une case. Pose les deux autres, puis touche la coche.' })];
const D3_SKILLS = {
  F1: { fallback: ['R'] },
  F2: { requires: ['F1'], fallback: ['F1'] },
  F3: { requires: ['F2'], fallback: ['F2'], demo: 'M09-D3-DEMO' }, F4: { requires: ['F3'], fallback: ['F3'] }, R: { reserve: true }
};

/* ---------- D4 — Le numéro entendu ---------- */
function d4(levelCode, n, red, blue) {
  if (blue) return base('D4', levelCode, n, {
    mechanic_id: 'place_many', scene: 'doors', complete: true, primary_objective: 'lan.instruction.two', target: 'deux lettres, deux numéros', object: `${red} et ${blue}`, unsorted: true,
    pieces: ['rouge', 'bleue'].map(id => ({ id, kind: id, label: `lettre ${id}` })), zones: doors(4), expected: { [doorId(red)]: 'rouge', [doorId(blue)]: 'bleue' },
    parent_instruction: `La lettre rouge est pour le ${numberWord(red)}. La lettre bleue est pour le ${numberWord(blue)}.`, correction: `La lettre rouge va au ${numberWord(red)}, la lettre bleue au ${numberWord(blue)}.`
  });
  const dots = levelCode === 'R';
  return base('D4', levelCode, n, {
    mechanic_id: 'select_one', scene: 'doors', primary_objective: dots ? 'num.count' : 'num.digit.recognize', target: `n=${red}`, object: `numéro ${red}`, dots, unsorted: true,
    options: doors(levelCode === 'E2' ? 4 : 3), accepted_answers: [doorId(red)],
    parent_instruction: `Cette lettre est pour le ${numberWord(red)}. Porte-la à la bonne porte.`, correction: `Le ${numberWord(red)}, c’est celui-ci.`
  });
}
/* « Ça, c'est le 2. Le trois, c'est celui-ci. » */
export const heardCorrection = (item, answer) => `Ça, c’est le ${doorNumber(answer)}. ${item.correction}`;
export const mailCorrection = (item, answer) => item.pieces.map(p => p.id).filter(id => item.expected[answer[id]] !== id).map(id => { const want = Object.keys(item.expected).find(z => item.expected[z] === id); return `La lettre ${id} est au ${doorNumber(answer[id])}. Le ${numberWord(doorNumber(want))}, c’est celui-ci.`; }).join(' ');
const D4_BANK = [
  d4('E1', 1, 3), d4('E1', 2, 1), d4('E1', 3, 2),
  d4('E2', 4, 4), d4('E2', 5, 2), d4('E2', 6, 3),
  d4('E2', 7, 1), d4('E3', 8, 4, 1), d4('E3', 9, 2, 3),
  d4('E3', 10, 3, 4), d4('E3', 11, 1, 2), d4('E3', 12, 4, 2),
  d4('E3', 13, 1, 3), d4('R', 14, 2), d4('R', 15, 3),
  d4('R', 16, 1)
];
const D4_DEMO = [demo('D4-DEMO', d4('E2', 0, 4), { reveals: ['M09-D4-04'], parent_instruction: 'Voici le 4. Cette lettre est pour le quatre : je touche le 4.' })];
const D4_SKILLS = {
  E1: { fallback: ['R'] }, E2: { requires: ['E1'], fallback: ['E1'], demo: 'M09-D4-DEMO' }, E3: { requires: ['E2'], fallback: ['E2'] }, R: { reserve: true }
};

/* ---------- D5 — Le ruban ---------- */
const FIND = 'Regarde le ruban. Il y en a un qui s’est trompé de place. Touche-le.', SWAP = 'Lequel faut-il mettre à la place ?';
const D5_TARGET = { R: 'intrus dans une suite AB', K1: 'mal placé dans une suite AB', K2: 'mal placé dans une suite AB', K3: 'suite AAB ou ABB', K4: 'suite ABC' };
const one = id => `${/^[ELF]/.test(id) ? 'une' : 'un'} ${flagName(id)}`;
function d5(levelCode, n, motif, ribbon, place, fix, choices) {
  const seq = [...ribbon], fixed = seq.map((id, i) => (i === place - 1 ? fix : id));
  return base('D5', levelCode, n, {
    mechanic_id: 'fix_pattern', scene: 'ribbon', primary_objective: 'mot.find_error', target: D5_TARGET[levelCode], object: `${motif} ${ribbon}`, motif, garland: seq,
    expected: { place, choice: fix }, fixed, choices: [...choices].map(id => ({ id, label: flagName(id) })),
    find_instruction: FIND, swap_instruction: SWAP, parent_instruction: `${FIND} ${SWAP}`, correction: `${sayGarland(fixed)}. Ici, il faut ${one(fix)}, pas ${one(seq[place - 1])}.`
  });
}
const D5_BANK = [
  d5('K1', 1, 'AB', 'bjbbbjb', 4, 'j', 'bjr'), d5('K1', 2, 'AB', 'CFFFCFC', 3, 'C', 'EFC'),
  d5('K1', 3, 'AB', 'vrvrrrv', 5, 'v', 'jrv'), d5('K1', 4, 'AB', 'LELLLEL', 4, 'E', 'ELC'),
  d5('K1', 5, 'AB', 'jrrrjrj', 3, 'j', 'jbr'), d5('K2', 6, 'AB', 'vbvbvvvb', 6, 'b', 'jbv'),
  d5('K2', 7, 'AB', 'ECCCECEC', 3, 'E', 'CFE'), d5('K2', 8, 'AB', 'bvbvbvvv', 7, 'b', 'rbv'),
  d5('K2', 9, 'AB', 'FFFEFEFE', 2, 'E', 'ELF'), d5('K2', 10, 'AB', 'rvrrrvrv', 4, 'v', 'rbv'),
  d5('K2', 11, 'AB', 'CLCLLLCL', 5, 'C', 'LCE'), d5('K3', 12, 'AAB', 'rrvrrrrrv', 6, 'v', 'rvj'),
  d5('K3', 13, 'ABB', 'FCCCCCFCC', 4, 'F', 'LCF'), d5('K3', 14, 'AAB', 'bbrbrrbbr', 5, 'b', 'vbr'),
  d5('K3', 15, 'ABB', 'ELLELLLLL', 7, 'E', 'ELF'), d5('K4', 16, 'ABC', 'rjbrbbrjb', 5, 'j', 'jrb'),
  d5('K4', 17, 'ABC', 'LFELFFLFE', 6, 'E', 'FEL'), d5('K4', 18, 'ABC', 'bvjjvjbvj', 4, 'b', 'vjb'),
  d5('K4', 19, 'ABC', 'CLFCLFCFF', 8, 'L', 'CLF'), d5('R', 20, 'AB', 'bjbrbj', 4, 'j', 'rbj'),
  d5('R', 21, 'AB', 'FLCLFL', 3, 'F', 'CFL'), d5('R', 22, 'AB', 'jvjvbv', 5, 'j', 'bvj')
];
const D5_DEMO = [demo('D5-DEMO', d5('K1', 0, 'AB', 'ELEEEL', 4, 'L', 'ELC'), { find_instruction: 'Étoile, lune, étoile… et là, il fallait une lune. Touche l’étoile qui s’est trompée de place.', swap_instruction: 'Il faut une lune. Touche-la.', parent_instruction: 'Étoile, lune, étoile… et là, il fallait une lune. Touche l’étoile qui s’est trompée de place. Il faut une lune. Touche-la.' })];
const D5_SKILLS = {
  K1: { fallback: ['R'], demo: 'M09-D5-DEMO' }, K2: { requires: ['K1'], fallback: ['K1'] }, K3: { requires: ['K2'], fallback: ['K2'] }, K4: { requires: ['K2'], fallback: ['K2'] }, R: { reserve: true }
};

/* ---------- D6 — La rue en désordre ----------
   « _ » : un numéro tombé. Un numéro proposé peut servir plusieurs fois. */
const D6_TARGET = { O1: 'trois maisons, un trou', O2: 'trois maisons, plusieurs trous', O3: 'quatre maisons, un trou', O4: 'quatre maisons, deux trous', O5: 'quatre maisons, trois trous ou plus' };
function d6(levelCode, n, street, cards, put) {
  const row = [...street].map(x => (x === '_' ? null : x)), dots = levelCode === 'R', full = row.map((_, i) => String(i + 1));
  return base('D6', levelCode, n, {
    mechanic_id: 'fill_row', scene: 'street', primary_objective: dots ? 'num.count' : 'num.digit.order', modality: 'manipulation', target: dots ? `n=${put}` : D6_TARGET[levelCode], object: street, dots,
    row, expected: [...put], full, motif: full, cards: [...cards].map(id => ({ id, label: `numéro ${id}` })),
    parent_instruction: ['O1', 'O3', 'R'].includes(levelCode) ? 'Les maisons sont rangées dans l’ordre. Quel numéro est tombé ?' : 'Les numéros sont tombés. Remets-les dans l’ordre, en commençant ici.',
    correction: countTo(row.length)
  });
}
export function streetCorrection(item, answer) {
  const left = [...answer], row = item.row.map(id => id ?? left.shift()), twice = row.find((id, i) => row.indexOf(id) !== i);
  return `${twice ? `Il y a deux fois le ${twice}.` : 'Les numéros ne sont pas dans l’ordre.'} On compte les maisons : ${item.correction.toLowerCase()}`;
}
const D6_BANK = [
  d6('O1', 1, '1_3', '123', '2'), d6('O1', 2, '12_', '123', '3'), d6('O1', 3, '_23', '123', '1'),
  d6('O2', 4, '1__', '123', '23'), d6('O2', 5, '_2_', '123', '13'), d6('O2', 6, '__3', '123', '12'),
  d6('O2', 7, '___', '123', '123'), d6('O3', 8, '123_', '1234', '4'), d6('O3', 9, '12_4', '1234', '3'),
  d6('O3', 10, '1_34', '1234', '2'), d6('O3', 11, '_234', '1234', '1'), d6('O4', 12, '12__', '1234', '34'),
  d6('O4', 13, '1__4', '1234', '23'), d6('O4', 14, '1_3_', '1234', '24'), d6('O4', 15, '_23_', '1234', '14'),
  d6('O4', 16, '_2_4', '1234', '13'), d6('O4', 17, '__34', '1234', '12'), d6('O5', 18, '____', '1234', '1234'),
  d6('O5', 19, '1___', '1234', '234'), d6('O5', 20, '__3_', '1234', '124'), d6('O5', 21, '_2__', '1234', '134'),
  d6('O5', 22, '___4', '1234', '123'), d6('R', 23, '12_', '123', '3'), d6('R', 24, '1_3', '123', '2')
];
/* Le 2 est déjà choisi (`held`). */
const D6_DEMO = [demo('D6-DEMO', d6('O1', 0, '1_3', '123', '2'), { held: '2', reveals: ['M09-D6-01', 'M09-D6-24'], parent_instruction: 'Un… deux… trois. Le 2 va ici. Pose-le, puis touche la coche.' })];
const D6_SKILLS = {
  O1: { fallback: ['R'], demo: 'M09-D6-DEMO' }, O2: { requires: ['O1'], fallback: ['O1'] }, O3: { requires: ['O2'], fallback: ['O1'] }, O4: { requires: ['O3'], fallback: ['O3'] }, O5: { requires: ['O4'], fallback: ['O4'] }, R: { reserve: true }
};

const manipulation = notion => ({ notion, modality: 'manipulation' }), recognition = notion => ({ notion, modality: 'recognition' });
/* `skipReview` : un palier réussi dans cette mission n'est pas repris au début du défi. Les trajets
   du château ne comptent pas : ils ont été réussis avec beaucoup d'aide (créateur, 1er janvier 2027). */
export const M09_CHALLENGES = [
  { id: 'D1', title: 'La bonne porte', mechanic: 'select_one', notions: ['num.digit.quantity', 'num.count'].map(recognition), bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS },
  { id: 'D2', title: 'Les colis', mechanic: 'distribute', notions: ['num.digit.quantity', 'num.make'].map(manipulation), bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS, climbAfter: 1 },
  { id: 'D3', title: 'La tournée', mechanic: 'path', notions: [manipulation('esp.path')], bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS, climbAfter: 1, skipReview: true },
  { id: 'D4', title: 'Le numéro entendu', mechanic: 'select_one', notions: [recognition('num.digit.recognize'), manipulation('lan.instruction.two'), recognition('num.count')], bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'Le ruban', mechanic: 'fix_pattern', notions: [recognition('mot.find_error')], bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'La rue en désordre', mechanic: 'fill_row', notions: ['num.digit.order', 'num.count'].map(manipulation), bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS, climbAfter: 1 }
];

export const M09_TEXT = {
  intro: 'Oh là là ! Le vent a soufflé très fort sur le village des fées. Les lettres se sont envolées et les numéros des maisons sont tout mélangés. Wonder Mila et sa licorne vont distribuer le courrier. Tu viens les aider ?',
  end: 'Bravo ! Chaque fée a reçu son courrier. Pour remercier Wonder Mila, elles lui offrent des bottes de fée, avec de petites ailes.',
  realLife: [
    'Chercher le 1, le 2, le 3 et le 4 dans la rue, sur les portes ou les boîtes aux lettres.',
    'Écrire un chiffre sur une enveloppe et y glisser autant de gommettes ou de pâtes.',
    'Poser quatre cartes numérotées en désordre, puis les remettre dans l’ordre ensemble.',
    'Demander « donne-moi le trois » avec des cartes de chiffres posées face visible.',
    'Compter les marches à voix haute, en montant puis en repartant de un.'
  ]
};

export const allM09Items = () => M09_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
