// Wonder Mila — Mission 07 « Le château endormi ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_07_Le_chateau_endormi_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les propositions sont mélangées à
// l'affichage. Paliers (`skills`) : voir mila-ladder.mjs.
import { numberWord } from './m03-data.mjs';
import { foods, foodName, isFeminineFood } from './m06-data.mjs';
import { walkGarden, bedSolutions } from '../mila-mechanics-m07.mjs';

export const M07_ID = 'mila-m07';
export const M07_CONTENT_VERSION = 1;
export const M07_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M07_LEVELS = { R: 1, T3: 1, T4: 2, T5: 3, T6: 4, W4: 1, W6: 2, W9: 3, M6: 3, C1: 1, C2: 2, C3: 2, C4: 3, C5: 4, B1: 1, B2: 2, N1: 2, N2: 3, S1: 1, S2: 2, S3: 3, S4: 4, G1: 1, G2: 2, G3: 3, G4: 3 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M07-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M07_CONTENT_VERSION, level: M07_LEVELS[levelCode], level_code: levelCode, skill: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M07-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export const enumerate = parts => (parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} et ${parts.at(-1)}`);

/* ---------- D1 — Le jardin ----------
   Quadrillage de M06. `stops` : à prendre dans l'ordre (clé, puis fleur) avant la porte. */
const STOPS = ['clé', 'fleur'];
const D1_TARGET = { R: 'une étape', T3: 'une étape', T4: 'une étape, avec flaque', T5: 'une étape, avec détour', T6: 'deux étapes' };
function d1(levelCode, n, width, start, stops, door, mud, arrows) {
  const item = { grid: [width, 3], start, goal: door, stops: stops.split(' '), mud: mud ? mud.split(' ') : [] }, two = item.stops.length > 1;
  return base('D1', levelCode, n, {
    mechanic_id: 'path', path_mode: 'build', primary_objective: 'esp.path', target: D1_TARGET[levelCode], object: `${start} ${stops}`,
    ...item, stop_names: STOPS.slice(0, item.stops.length), slots: arrows.length, expected: [...arrows], shown_path: walkGarden(item, [...arrows]).cells,
    parent_instruction: `${two ? 'Mila doit prendre la clé, puis la fleur, puis aller à la porte.' : 'Mila doit d’abord prendre la clé, puis aller à la porte.'} Pose les flèches.${mud ? ' Attention aux flaques !' : ''}`,
    correction: two ? 'Regarde : la clé, puis la fleur, puis la porte.' : 'Regarde : d’abord la clé, puis la porte.'
  });
}
const D1_BANK = [
  d1('T3', 1, 4, 'A3', 'A1', 'B1', '', '↑↑→'), d1('T3', 2, 4, 'C1', 'C3', 'D3', '', '↓↓→'),
  d1('T3', 3, 4, 'C2', 'A2', 'A1', '', '←←↑'), d1('T3', 4, 4, 'C1', 'B1', 'A2', '', '←←↓'),
  d1('T3', 5, 4, 'D1', 'C2', 'C3', '', '←↓↓'), d1('T4', 6, 4, 'A3', 'B3', 'C1', 'B1', '→→↑↑'),
  d1('T4', 7, 4, 'A1', 'B2', 'C3', 'C2', '→↓↓→'), d1('T4', 8, 4, 'A2', 'B2', 'D1', 'C2', '→↑→→'),
  d1('T4', 9, 4, 'D1', 'C2', 'B3', 'C3', '←↓←↓'), d1('T4', 10, 4, 'B3', 'C3', 'D1', 'D3', '→↑→↑'),
  d1('T4', 11, 4, 'C1', 'A2', 'A3', 'A1', '←↓←↓'), d1('T5', 12, 4, 'B3', 'D1', 'C1', 'C3', '↑→→↑←'),
  d1('T5', 13, 4, 'D2', 'C1', 'B3', 'B1', '←↑↓←↓'), d1('T5', 14, 4, 'B1', 'D2', 'C3', 'C2', '→→↓↓←'),
  d1('T5', 15, 4, 'B1', 'C1', 'A3', 'C2', '→←←↓↓'), d1('T5', 16, 4, 'C3', 'D3', 'A2', 'B2', '→←←←↑'),
  d1('T5', 17, 4, 'D3', 'C1', 'B2', 'D1', '←↑↑←↓'), d1('T6', 18, 4, 'C3', 'D3 D2', 'B1', '', '→↑←←↑'),
  d1('T6', 19, 4, 'A2', 'A1 D1', 'D2', '', '↑→→→↓'), d1('T6', 20, 4, 'A2', 'B3 C2', 'B2', '', '↓→→↑←'),
  d1('T6', 21, 4, 'B2', 'A2 A1', 'D1', '', '←↑→→→'), d1('T6', 22, 4, 'D2', 'D3 C1', 'D1', '', '↓←↑↑→'),
  d1('R', 23, 3, 'A1', 'A2', 'B2', '', '↓→'), d1('R', 24, 3, 'C3', 'C2', 'B2', '', '↑←'),
  d1('R', 25, 3, 'B3', 'B2', 'A2', '', '↑←'), d1('R', 26, 3, 'A2', 'A3', 'B3', '', '↓→')
];
const D1_DEMO = [demo('D1-DEMO', d1('R', 0, 3, 'A3', 'B3', 'B2', '', '→↑'), { parent_instruction: 'Une flèche, c’est une case. Cette flèche emmène Mila sur la clé, et celle-là devant la porte. Pose-les, puis touche la coche.' })];
const D1_SKILLS = {
  T3: { fallback: ['R'], demo: 'M07-D1-DEMO', ownDemo: true, evidence: [{ notion: 'esp.path', target: 'prévoir', modality: 'manipulation' }, { notion: 'esp.path', target: 'prévoir, avec flaques', modality: 'manipulation' }] },
  T4: { requires: ['T3'], fallback: ['T3'], demo: 'M07-D1-DEMO', ownDemo: true }, T5: { requires: ['T4'], fallback: ['T4'] }, T6: { requires: ['T5'], fallback: ['T5'] }, R: { reserve: true }
};

/* ---------- D2 — Les fenêtres ----------
   Fenêtre « B1 » : deuxième colonne, première ligne. Même place dans les deux façades. */
export const PEOPLE = { roi: false, reine: true, cuisinier: false, chat: false, dragon: false, lapin: false };
export const the = who => `${PEOPLE[who] ? 'la' : 'le'} ${who}`;
const ofThe = who => (PEOPLE[who] ? `de la ${who}` : `du ${who}`);
const LOOK = 'Regarde le château de gauche. Mets chacun à la même fenêtre dans l’autre château.';
const REMEMBER = 'Regarde bien qui dort à chaque fenêtre. Quand tu es prête, touche les volets : ils se ferment. Puis remets chacun à sa fenêtre.';
const D2_TARGET = { R: '2 × 2 avec modèle', W4: '2 × 2 avec modèle', W6: '3 × 2 avec modèle', W9: '3 × 3 avec modèle', M6: '3 × 2 de mémoire' };
export const windowId = (x, y) => `fenetre-${'ABC'[x]}${y + 1}`;
function d2(levelCode, n, cols, rows, model, extra = '') {
  const placed = model.split(', ').map(p => p.split(' '));
  return base('D2', levelCode, n, {
    mechanic_id: 'place_many', scene: 'windows', primary_objective: 'esp.grid', target: D2_TARGET[levelCode], object: model, cols, rows, memory: levelCode === 'M6',
    pieces: [...placed.map(p => p[0]), ...(extra ? extra.split(' ') : [])].map(id => ({ id, kind: id, label: id })),
    zones: Array.from({ length: cols * rows }, (_, i) => ({ id: windowId(i % cols, Math.floor(i / cols)), label: `fenêtre ${'ABC'[i % cols]}${Math.floor(i / cols) + 1}` })),
    expected: Object.fromEntries(placed.map(([who, at]) => [`fenetre-${at}`, who])),
    parent_instruction: levelCode === 'M6' ? REMEMBER : LOOK, correction: 'Regarde : les deux châteaux sont pareils.'
  });
}
const D2_BANK = [
  d2('W4', 1, 2, 2, 'dragon B1, cuisinier A2'), d2('W4', 2, 2, 2, 'roi A1, chat B2'),
  d2('W4', 3, 2, 2, 'cuisinier B1, dragon A2, roi B2'), d2('W4', 4, 2, 2, 'reine A1, dragon B1, roi B2'),
  d2('W6', 5, 3, 2, 'chat A1, dragon A2, roi C2'), d2('W6', 6, 3, 2, 'cuisinier B1, reine C1, chat A2'),
  d2('W6', 7, 3, 2, 'chat B1, dragon C1, lapin B2'), d2('W6', 8, 3, 2, 'lapin A1, chat B1, roi B2'),
  d2('W6', 9, 3, 2, 'cuisinier A1, lapin B1, dragon C2'), d2('W6', 10, 3, 2, 'roi A1, reine B2, dragon C2'),
  d2('W6', 11, 3, 2, 'cuisinier A1, dragon C1, chat A2'), d2('W9', 12, 3, 3, 'cuisinier A2, reine C2, roi C3', 'chat'),
  d2('W9', 13, 3, 3, 'dragon B2, reine C2, chat B3', 'roi'), d2('W9', 14, 3, 3, 'dragon A2, cuisinier B2, chat A3', 'lapin'),
  d2('W9', 15, 3, 3, 'dragon A1, lapin A2, chat C3', 'cuisinier'), d2('W9', 16, 3, 3, 'cuisinier A1, lapin C2, chat A3, dragon C3', 'reine'),
  d2('W9', 17, 3, 3, 'dragon A1, chat C1, cuisinier C2, roi B3', 'reine'), d2('W9', 18, 3, 3, 'lapin A1, chat C1, reine A3, cuisinier B3', 'roi'),
  d2('W9', 19, 3, 3, 'dragon C1, cuisinier B2, lapin C2, reine A3', 'chat'), d2('M6', 20, 3, 2, 'reine A1, chat C2'),
  d2('M6', 21, 3, 2, 'dragon C1, lapin B2'), d2('M6', 22, 3, 2, 'chat C1, lapin A2'),
  d2('M6', 23, 3, 2, 'lapin C1, cuisinier A2, roi C2'), d2('M6', 24, 3, 2, 'chat A1, dragon C1, reine C2'),
  d2('M6', 25, 3, 2, 'dragon A1, roi B1, cuisinier C2'), d2('M6', 26, 3, 2, 'chat A1, lapin C1, roi A2'),
  d2('R', 27, 2, 2, 'reine A2'), d2('R', 28, 2, 2, 'chat A1'),
  d2('R', 29, 2, 2, 'cuisinier B1'), d2('R', 30, 2, 2, 'dragon B2')
];
const D2_DEMO = [
  demo('D2-DEMO-W', d2('R', 0, 2, 2, 'lapin A1'), { parent_instruction: 'Le lapin dort en haut, ici. En haut, là aussi : mets-le à la même fenêtre, puis touche la coche.' }),
  demo('D2-DEMO-M', d2('M6', 0, 3, 2, 'cuisinier B2'), { parent_instruction: 'Le cuisinier dort en bas, au milieu. Touche les volets : ils se ferment. Remets-le à sa fenêtre, puis touche la coche.' })
];
const D2_SKILLS = {
  W4: { fallback: ['R'], demo: 'M07-D2-DEMO-W' }, W6: { requires: ['W4'], fallback: ['W4'] }, W9: { requires: ['W6'], fallback: ['W6'] },
  M6: { requires: ['W6'], fallback: ['W6'], demo: 'M07-D2-DEMO-M', ownDemo: true, redemo: true }, R: { reserve: true }
};

/* ---------- D3 — La cuisine ----------
   Avec des points, l'enfant peut compter sans lire le chiffre : num.make. Sans points : num.digit.quantity. */
const DOTTED = ['C1', 'C4', 'R'];
export const POT = 'marmite';
function d3(levelCode, n, recipe, others) {
  const wanted = Object.entries(recipe), dots = DOTTED.includes(levelCode);
  return base('D3', levelCode, n, {
    mechanic_id: 'distribute_kinds', scene: 'recipe', object: wanted[0][0], recipe: wanted.map(([food, count]) => ({ food, count })), dots,
    ...(dots ? { primary_objective: 'num.make', target: `n=${wanted[0][1]}` } : { primary_objective: 'num.digit.quantity', target: wanted.length > 1 ? `deux chiffres, 1 à ${levelCode === 'C5' ? 5 : 3}` : `n=${wanted[0][1]}` }),
    kinds: [...wanted.map(w => w[0]), ...others.split(' ')].map(id => ({ id, label: foodName(id) })),
    destinations: [{ id: POT }], expected: { [POT]: { ...recipe } },
    parent_instruction: 'Regarde la recette du cuisinier. Prépare la potion du réveil.',
    correction: `Regarde la recette : il faut ${enumerate(wanted.map(([food, count]) => foods(food, count)))}.`
  });
}
const D3_BANK = [
  d3('C1', 1, { fraise: 2 }, 'pomme oeuf'), d3('C1', 2, { pomme: 3 }, 'banane carotte'),
  d3('C1', 3, { oeuf: 1 }, 'fraise poire'), d3('C1', 4, { carotte: 2 }, 'oeuf banane'),
  d3('C1', 5, { poire: 3 }, 'pomme fraise'), d3('C1', 6, { banane: 1 }, 'carotte poire'),
  d3('C2', 7, { pomme: 2 }, 'fraise carotte'), d3('C2', 8, { banane: 3 }, 'oeuf poire'),
  d3('C2', 9, { fraise: 1 }, 'pomme banane'), d3('C2', 10, { oeuf: 3 }, 'carotte fraise'),
  d3('C2', 11, { poire: 2 }, 'banane pomme'), d3('C2', 12, { carotte: 1 }, 'poire oeuf'),
  d3('C3', 13, { carotte: 3, pomme: 2 }, 'fraise oeuf'), d3('C3', 14, { fraise: 1, banane: 3 }, 'poire carotte'),
  d3('C3', 15, { oeuf: 2, poire: 1 }, 'pomme banane'), d3('C3', 16, { pomme: 3, fraise: 1 }, 'oeuf carotte'),
  d3('C3', 17, { banane: 2, carotte: 3 }, 'fraise poire'), d3('C3', 18, { poire: 1, oeuf: 2 }, 'banane pomme'),
  d3('C4', 19, { fraise: 4 }, 'banane oeuf'), d3('C4', 20, { oeuf: 5 }, 'pomme poire'),
  d3('C4', 21, { pomme: 4 }, 'carotte fraise'), d3('C4', 22, { carotte: 5 }, 'poire banane'),
  d3('C5', 23, { fraise: 4, oeuf: 2 }, 'pomme carotte'), d3('C5', 24, { banane: 5, poire: 1 }, 'fraise oeuf'),
  d3('C5', 25, { pomme: 3, carotte: 4 }, 'banane poire'), d3('C5', 26, { oeuf: 5, fraise: 3 }, 'carotte pomme'),
  d3('C5', 27, { poire: 4, banane: 2 }, 'oeuf fraise'), d3('C5', 28, { carotte: 2, pomme: 5 }, 'poire banane'),
  d3('R', 29, { fraise: 1 }, 'oeuf'), d3('R', 30, { pomme: 2 }, 'banane'),
  d3('R', 31, { carotte: 2 }, 'poire'), d3('R', 32, { oeuf: 3 }, 'carotte')
];
const D3_DEMO = [
  demo('D3-DEMO-P', d3('C1', 0, { banane: 2 }, 'poire oeuf'), { parent_instruction: 'Il y a un 2 et deux points : je mets deux bananes. Mets-les dans la marmite, puis touche la coche.' }),
  demo('D3-DEMO-C', d3('C2', 0, { poire: 1 }, 'fraise pomme'), { parent_instruction: 'C’est un 1 : je mets une poire. Mets-la dans la marmite, puis touche la coche.' })
];
const D3_SKILLS = {
  C1: { fallback: ['R'], demo: 'M07-D3-DEMO-P', ownDemo: true }, C2: { requires: ['C1'], fallback: ['C1'], demo: 'M07-D3-DEMO-C', ownDemo: true },
  C3: { requires: ['C2'], fallback: ['C2'] }, C4: { requires: ['C3'], fallback: ['C3'] }, C5: { requires: ['C4'], fallback: ['C4'] }, R: { reserve: true }
};
/* « C'est un 3. Tu as mis deux pommes, il en manque une. » */
export function recipeCorrection(item, relations) {
  return relations.filter(r => r.correct !== true).map(({ object, count }) => {
    const want = item.expected[POT][object] || 0, gap = Math.abs(want - count), f = isFeminineFood(object);
    if (!want) return `Il n’y a pas ${/^[oœ]/.test(foodName(object)) ? 'd’' : 'de '}${foodName(object)} dans la recette.`;
    if (!count) return `C’est un ${want}. Il faut ${foods(object, want)}.`;
    return `C’est un ${want}. Tu as mis ${foods(object, count)}, il ${count < want ? 'en manque' : 'y en a'} ${numberWord(gap, f)}${count < want ? '' : ' de trop'}.`;
  }).join(' ');
}

/* ---------- D4 — Les chambres ----------
   Indices : « between a b c » (a entre b et c), « next a b », « notnext a b », « ends a b ». */
export const clueText = ([kind, a, b, c]) => ({
  between: () => `${cap(the(a))} dort entre ${the(b)} et ${the(c)}.`, next: () => `${cap(the(a))} dort à côté ${ofThe(b)}.`,
  notnext: () => `${cap(the(a))} ne dort pas à côté ${ofThe(b)}.`, ends: () => `${cap(the(a))} et ${the(b)} dorment dans les lits des deux bouts.`
}[kind]());
const D4_TARGET = { R: 'à côté', B1: 'entre', B2: 'entre et à côté', N1: 'ne… pas', N2: 'deux indices, dont ne… pas' };
export const bedId = i => `lit-${i + 1}`;
function d4(levelCode, n, beds, who, clues, fixed = '') {
  const list = clues.split(' ; ').map(c => c.split(' ')), [sleeper, bed] = fixed.split(' '), ids = who.split(' ');
  const item = { beds, clues: list, sleeper: sleeper ? { who: sleeper, zone: `lit-${bed}` } : null, people: ids };
  const solutions = bedSolutions(item);
  return base('D4', levelCode, n, {
    mechanic_id: 'place_many', scene: 'beds', complete: true, primary_objective: 'log.clues', target: D4_TARGET[levelCode], object: who, ...item, solutions,
    pieces: ids.map(id => ({ id, kind: id, label: id })),
    zones: Array.from({ length: beds }, (_, i) => ({ id: bedId(i), label: `lit ${i + 1}` })).filter(z => z.id !== item.sleeper?.zone),
    expected: Object.fromEntries(Object.entries(solutions[0]).filter(([, w]) => w !== item.sleeper?.who)),
    parent_instruction: list.map(clueText).join(' '), correction: `Regarde. ${list.map(clueText).join(' ')}`
  });
}
const D4_BANK = [
  d4('B1', 1, 3, 'roi reine cuisinier', 'between roi reine cuisinier'),
  d4('B1', 2, 3, 'chat reine dragon', 'between chat reine dragon'),
  d4('B1', 3, 3, 'cuisinier chat dragon', 'between cuisinier chat dragon'),
  d4('B1', 4, 3, 'lapin chat roi', 'between lapin chat roi'),
  d4('B1', 5, 3, 'dragon lapin roi', 'between dragon lapin roi'),
  d4('N1', 12, 3, 'roi reine cuisinier', 'notnext roi reine'),
  d4('N1', 13, 3, 'chat reine dragon', 'notnext chat reine'),
  d4('N1', 14, 3, 'cuisinier chat dragon', 'notnext cuisinier chat'),
  d4('N1', 15, 3, 'lapin chat roi', 'notnext lapin chat'),
  d4('N1', 16, 3, 'dragon lapin roi', 'notnext dragon lapin'),
  d4('R', 23, 3, 'chat', 'next chat roi', 'roi 1'),
  d4('R', 24, 3, 'lapin', 'next lapin dragon', 'dragon 3'),
  d4('R', 25, 3, 'reine', 'next reine cuisinier', 'cuisinier 1'),
  d4('R', 26, 3, 'dragon', 'next dragon reine', 'reine 3')
];
/* Quatre lits : trop dur, retiré le 25 décembre 2026 (créateur : trois lits au plus).
   Jamais proposés ; gardés pour que l'export décrive les essais déjà faits. */
const D4_RETIRED = [
  d4('B2', 6, 4, 'roi reine cuisinier chat', 'between roi reine cuisinier ; next chat cuisinier'),
  d4('B2', 7, 4, 'chat reine dragon cuisinier', 'between chat reine dragon ; next cuisinier dragon'),
  d4('B2', 8, 4, 'cuisinier chat dragon lapin', 'between cuisinier chat dragon ; next lapin dragon'),
  d4('B2', 9, 4, 'lapin chat roi dragon', 'between lapin chat roi ; next dragon roi'),
  d4('B2', 10, 4, 'dragon lapin roi reine', 'between dragon lapin roi ; next reine roi'),
  d4('B2', 11, 4, 'reine lapin cuisinier roi', 'between reine lapin cuisinier ; next roi cuisinier'),
  d4('N2', 17, 4, 'roi reine cuisinier chat', 'ends roi reine ; notnext cuisinier reine'),
  d4('N2', 18, 4, 'chat reine dragon cuisinier', 'ends chat reine ; notnext dragon reine'),
  d4('N2', 19, 4, 'cuisinier chat dragon lapin', 'ends cuisinier chat ; notnext dragon chat'),
  d4('N2', 20, 4, 'lapin chat roi dragon', 'between lapin chat roi ; notnext dragon chat'),
  d4('N2', 21, 4, 'dragon lapin roi reine', 'between dragon lapin roi ; notnext reine lapin'),
  d4('N2', 22, 4, 'reine lapin cuisinier roi', 'between reine lapin cuisinier ; notnext roi lapin')
];
const D4_DEMO = [
  demo('D4-DEMO-B', d4('B1', 0, 3, 'lapin reine dragon', 'between lapin reine dragon'), { parent_instruction: 'Le lapin dort entre la reine et le dragon : il est au milieu. Couche-les tous les trois, puis touche la coche.' }),
  demo('D4-DEMO-N', d4('N1', 0, 3, 'roi dragon chat', 'notnext roi dragon'), { parent_instruction: 'Le roi ne dort pas à côté du dragon. Alors on met le chat au milieu. Couche-les, puis touche la coche.' })
];
const D4_SKILLS = {
  B1: { fallback: ['R'], demo: 'M07-D4-DEMO-B' },
  N1: { requires: ['B1'], fallback: ['B1'], demo: 'M07-D4-DEMO-N', ownDemo: true, redemo: true }, R: { reserve: true }
};

/* ---------- D5 — Le mot magique ----------
   S1 montre un carré par syllabe : il ouvre S2, mais reste compté comme guidé (`guided`). */
const D5_TARGET = { S1: 'carrés visibles', S2: 'un carré par coup', S3: 'sans carré', S4: 'quatre syllabes' };
function d5(levelCode, n, cut) {
  const syllables = cut.split('-'), word = syllables.join('');
  return base('D5', levelCode, n, {
    mechanic_id: 'taps', primary_objective: 'ecr.syllable.segment', target: D5_TARGET[levelCode], object: word, word, syllables, expected: syllables.length,
    squares: { S1: 'given', S2: 'tapped' }[levelCode] || 'none', ...(levelCode === 'S1' ? { guided: true } : {}),
    parent_instruction: `${levelCode === 'S1' ? 'Dis avec moi' : 'Le mot magique est'} : ${word}. Donne un coup de baguette pour chaque morceau du mot.`,
    correction: `${cap(cut)} : ${syllables.length > 1 ? `${numberWord(syllables.length)} morceaux` : 'un seul morceau'}.`
  });
}
const D5_BANK = [
  d5('S1', 1, 'chien'), d5('S1', 2, 'la-pin'), d5('S1', 3, 'pa-pi-llon'), d5('S1', 4, 'fleur'),
  d5('S1', 5, 'ca-deau'), d5('S1', 6, 'cham-pi-gnon'), d5('S2', 7, 'chat'), d5('S2', 8, 'ba-llon'),
  d5('S2', 9, 'é-lé-phant'), d5('S2', 10, 'cœur'), d5('S2', 11, 'gâ-teau'), d5('S2', 12, 'es-car-got'),
  d5('S2', 13, 'ca-nard'), d5('S2', 14, 'cui-si-nier'), d5('S3', 15, 'roi'), d5('S3', 16, 'dra-gon'),
  d5('S3', 17, 'kan-gou-rou'), d5('S3', 18, 'œuf'), d5('S3', 19, 'châ-teau'), d5('S3', 20, 'pan-ta-lon'),
  d5('S3', 21, 'poi-sson'), d5('S3', 22, 'hé-ri-sson'), d5('S3', 23, 'cha-peau'), d5('S3', 24, 'py-ja-ma'),
  d5('S4', 25, 'rhi-no-cé-ros'), d5('S4', 26, 'ma-ca-ro-ni'), d5('S4', 27, 'a-ccor-dé-on'), d5('S4', 28, 'ca-mé-lé-on')
];
const D5_DEMO = [demo('D5-DEMO', d5('S1', 0, 'pa-nier'), { parent_instruction: 'Dis avec moi : pa-nier. Je donne un coup de baguette pour « pa », un coup pour « nier », puis je touche la coche.' })];
const D5_SKILLS = {
  S1: { demo: 'M07-D5-DEMO' }, S2: { requires: ['S1'], fallback: ['S1'] }, S3: { requires: ['S2'], fallback: ['S2'] }, S4: { requires: ['S3'], fallback: ['S3'], last: true }
};

/* ---------- D6 — La guirlande du bal ---------- */
export const FLAGS = { r: ['rouge', 'le', 'un'], b: ['bleu', 'le', 'un'], j: ['jaune', 'le', 'un'], v: ['vert', 'le', 'un'], E: ['étoile', 'l’', 'une'], C: ['cœur', 'le', 'un'], F: ['fleur', 'la', 'une'], L: ['lune', 'la', 'une'] };
export const flagName = id => FLAGS[id][0];
const oneFlag = id => `${FLAGS[id][2]} ${flagName(id)}`;
export const sayGarland = seq => cap(seq.map(flagName).join(', '));
const FIND = 'Regarde la guirlande. Il y en a un qui s’est trompé de place. Touche-le.', SWAP = 'Lequel faut-il mettre à la place ?';
const D6_TARGET = { R: 'intrus dans une suite AB', G1: 'intrus dans une suite AB', G2: 'mal placé dans une suite AB', G3: 'suite AAB ou ABB', G4: 'suite ABC' };
function d6(levelCode, n, motif, garland, place, fix, choices) {
  const seq = [...garland], fixed = seq.map((id, i) => (i === place - 1 ? fix : id));
  return base('D6', levelCode, n, {
    mechanic_id: 'fix_pattern', primary_objective: 'mot.find_error', target: D6_TARGET[levelCode], object: `${motif} ${garland}`, motif, garland: seq,
    expected: { place, choice: fix }, fixed, automatic: levelCode === 'R', choices: [...choices].map(id => ({ id, label: flagName(id) })),
    find_instruction: FIND, swap_instruction: SWAP, parent_instruction: levelCode === 'R' ? FIND : `${FIND} ${SWAP}`,
    correction: `${sayGarland(fixed)}. Ici, il faut ${oneFlag(fix)}, pas ${oneFlag(seq[place - 1])}.`
  });
}
/* Élément juste touché : la règle est dite, sans montrer l'erreur au premier essai. */
export const keepsPlace = (item, place) => { const id = item.garland[place - 1]; return `Écoute la règle : ${sayGarland(item.fixed).toLowerCase()}. Ici, ${FLAGS[id][1]}${FLAGS[id][1] === 'l’' ? '' : ' '}${flagName(id)} est à sa place.`; };
export const wrongFlag = (item, choice) => `${sayGarland(item.fixed)}. Ici, il faut ${oneFlag(item.expected.choice)}, pas ${oneFlag(choice)}.`;
const D6_BANK = [
  d6('G1', 1, 'AB', 'vrvjvr', 4, 'r', 'jrv'), d6('G1', 2, 'AB', 'EFEFEC', 6, 'F', 'FEC'),
  d6('G1', 3, 'AB', 'rvbvrv', 3, 'r', 'vbr'), d6('G1', 4, 'AB', 'ECECFC', 5, 'E', 'CFE'),
  d6('G1', 5, 'AB', 'bjbrbr', 2, 'r', 'jrb'), d6('G1', 6, 'AB', 'FEFEFL', 6, 'E', 'FEL'),
  d6('G2', 7, 'AB', 'jjjvjvjv', 2, 'v', 'rvj'), d6('G2', 8, 'AB', 'LFLFFFLF', 5, 'L', 'LEF'),
  d6('G2', 9, 'AB', 'rjrjrrrj', 6, 'j', 'jbr'), d6('G2', 10, 'AB', 'LELEEELE', 5, 'L', 'CLE'),
  d6('G2', 11, 'AB', 'rbrrrbrb', 4, 'b', 'rjb'), d6('G2', 12, 'AB', 'LELELLLE', 6, 'E', 'LEC'),
  d6('G2', 13, 'AB', 'vvvrvrvr', 2, 'r', 'rvb'), d6('G3', 14, 'AAB', 'jjbjjjjjb', 6, 'b', 'rbj'),
  d6('G3', 15, 'ABB', 'CEEEEECEE', 4, 'C', 'FEC'), d6('G3', 16, 'AAB', 'jjbjjbjjj', 9, 'b', 'jrb'),
  d6('G3', 17, 'ABB', 'EELELLELL', 2, 'L', 'ELC'), d6('G3', 18, 'AAB', 'jjbbjbjjb', 4, 'j', 'rjb'),
  d6('G3', 19, 'ABB', 'LELLEELEE', 3, 'E', 'ELC'), d6('G4', 20, 'ABC', 'vvrvbrvbr', 2, 'b', 'vrb'),
  d6('G4', 21, 'ABC', 'CEECFECFE', 2, 'F', 'FCE'), d6('G4', 22, 'ABC', 'brjrrjbrj', 4, 'b', 'brj'),
  d6('G4', 23, 'ABC', 'FECEECFEC', 4, 'F', 'ECF'), d6('G4', 24, 'ABC', 'vjrvjjvjr', 6, 'r', 'jvr'),
  d6('G4', 25, 'ABC', 'CLFCLFCLC', 9, 'F', 'FLC'), d6('R', 26, 'AB', 'vbjbv', 3, 'v', 'bjv'),
  d6('R', 27, 'AB', 'vjvjr', 5, 'v', 'jrv'), d6('R', 28, 'AB', 'rbrbj', 5, 'r', 'bjr'),
  d6('R', 29, 'AB', 'vbrbv', 3, 'v', 'bvr')
];
const D6_DEMO = [demo('D6-DEMO', d6('G1', 0, 'AB', 'bvbrbv', 4, 'v', 'brv'), { find_instruction: 'Bleu, vert, bleu, puis rouge ? Non ! Le rouge s’est trompé de place. Touche-le.', swap_instruction: 'Bleu, vert, bleu, vert : il faut un vert. Touche-le.', parent_instruction: 'Bleu, vert, bleu, puis rouge ? Non ! Le rouge s’est trompé de place. Touche-le. Il faut un vert. Touche-le.' })];
const D6_SKILLS = {
  G1: { fallback: ['R'], demo: 'M07-D6-DEMO' }, G2: { requires: ['G1'], fallback: ['G1'] }, G3: { requires: ['G2'], fallback: ['G2'] }, G4: { requires: ['G2'], fallback: ['G2'] }, R: { reserve: true }
};

const manipulation = notion => ({ notion, modality: 'manipulation' });
/* `skipReview` : l'enfant qui a déjà réussi le premier palier ailleurs commence au suivant. */
export const M07_CHALLENGES = [
  { id: 'D1', title: 'Le jardin', mechanic: 'path', notions: [manipulation('esp.path')], bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS, skipReview: true },
  { id: 'D2', title: 'Les fenêtres', mechanic: 'place_many', notions: [manipulation('esp.grid')], bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS },
  { id: 'D3', title: 'La cuisine', mechanic: 'distribute_kinds', notions: ['num.digit.quantity', 'num.make'].map(manipulation), bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Les chambres', mechanic: 'place_many', notions: [manipulation('log.clues')], bank: D4_BANK, retired: D4_RETIRED, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'Le mot magique', mechanic: 'taps', notions: [manipulation('ecr.syllable.segment')], bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'La guirlande du bal', mechanic: 'fix_pattern', notions: [{ notion: 'mot.find_error', modality: 'recognition' }], bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
];

export const M07_TEXT = {
  intro: 'Oh ! Une poussière de sommeil est tombée sur le château. Le roi ronfle, la reine ronfle, et même le dragon ronfle ! Wonder Mila et sa licorne ne dorment pas. Elles entrent sur la pointe des pieds. Tu viens les aider à réveiller tout le monde ?',
  end: 'Bravo ! Tout le château est réveillé. Le roi danse avec le dragon, et la licorne reçoit un beau collier à grelot doré. Avec lui, plus personne ne s’endormira pendant la fête !',
  realLife: [
    'Taper dans les mains pour chaque morceau d’un prénom : Lé-a, Ni-co-las.',
    'Poser trois peluches sur une étagère, puis refaire la même chose sur une autre.',
    'Lire ensemble les chiffres d’une recette et compter les ingrédients.',
    'Enfiler des perles en suivant une règle, y glisser une erreur et la chercher.',
    'Chercher le chemin le plus court pour passer par la cuisine avant d’aller au jardin.'
  ]
};

export const allM07Items = () => M07_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
