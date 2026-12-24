// Wonder Mila — Mission 06 « La licorne timide ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_06_La_licorne_timide_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les propositions sont mélangées à
// l'affichage. Paliers (`skills`) : voir mila-ladder.mjs.
import { numberWord } from './m03-data.mjs';

export const M06_ID = 'mila-m06';
export const M06_CONTENT_VERSION = 1;
export const M06_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M06_LEVELS = { R: 1, P1: 1, P2: 2, P3: 3, G1: 1, G2: 2, G3: 3, Q1: 1, Q2: 2, Q3: 2, Q4: 3, RC: 1, RF: 1, RB: 2, C1: 1, F3: 2, B3: 3, B4: 4, K1: 1, K2: 2, K3: 3, A3: 1, A4: 2, A5: 3 };
const RESERVE = ['R', 'RC', 'RF', 'RB'];

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M06-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M06_CONTENT_VERSION, level: M06_LEVELS[levelCode], level_code: levelCode, skill: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(RESERVE.includes(levelCode) ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M06-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const list = parts => parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} et ${parts.at(-1)}`;

/* ---------- D1 — Le pont ----------
   « Cr » : carré rouge. Deux pièces identiques : « Cr » et « Cr2 ». */
const SHAPES = { C: 'carré', O: 'rond', T: 'triangle', L: 'rectangle' };
const COLORS = { r: 'rouge', b: 'bleu', j: 'jaune', v: 'vert' };
export const shapeName = code => `${SHAPES[code[0]]} ${COLORS[code[1]]}`;
function d1(levelCode, n, actions, pieces, stones) {
  const acts = actions.split(' ').map(a => a.split('>')), twice = acts.length > 1 && acts[0][0] === acts[1][0];
  const on = ([piece, stone], the = 'le') => `${the} ${shapeName(piece)} sur le ${shapeName(stone)}`;
  const said = twice ? (acts.length > 2 ? `${on(acts[0], 'un')} et un autre sur le ${shapeName(acts[1][1])}, puis ${on(acts[2])}` : `${on(acts[0], 'un')} et ${on(acts[1], 'un')}`) : acts.map(a => on(a)).join(' et ');
  const seen = {};
  return base('D1', levelCode, n, {
    mechanic_id: 'place_many', object: pieces, scene: 'bridge',
    ...(acts.length > 1 ? { primary_objective: 'lan.instruction.two', target: twice ? 'même forme à deux endroits' : 'forme et couleur, deux actions', secondary_notions: ['for.recognize'] } : { primary_objective: 'for.recognize', target: 'forme et couleur' }),
    pieces: pieces.split(',').map(kind => { seen[kind] = (seen[kind] || 0) + 1; return { id: seen[kind] > 1 ? `${kind}${seen[kind]}` : kind, kind, label: shapeName(kind) }; }),
    zones: stones.split(',').map(kind => ({ id: `pierre-${kind}`, kind, label: `pierre : ${shapeName(kind)}` })),
    expected: Object.fromEntries(acts.map(([piece, stone]) => [`pierre-${stone}`, piece])),
    parent_instruction: `Pose ${said}.`,
    correction: `Regarde, ${acts.map(a => `le ${shapeName(a[0])} va sur le ${shapeName(a[1])}`).join(' et ')}.`
  });
}
const D1_BANK = [
  d1('P1', 1, 'Cr>Tv', 'Cr,Cb,Or,Tj', 'Tv,Tb,Lv'),
  d1('P1', 2, 'Oj>Lb', 'Oj,Or,Cj,Tv', 'Lb,Lv,Tb'),
  d1('P1', 3, 'Tb>Or', 'Tb,Tv,Cb,Oj', 'Or,Oj,Tr'),
  d1('P1', 4, 'Lv>Cj', 'Lv,Lr,Tv,Ob', 'Cj,Cb,Oj'),
  d1('P1', 5, 'Ob>Tr', 'Ob,Ov,Tb,Cj', 'Tr,Tj,Or'),
  d1('P1', 6, 'Cv>Oj', 'Cv,Cr,Ov,Tb', 'Oj,Ob,Tj'),
  d1('P1', 7, 'Tj>Lr', 'Tj,Tb,Oj,Lv', 'Lr,Lb,Or'),
  d1('P1', 8, 'Lr>Ob', 'Lr,Lj,Or,Tv', 'Ob,Ov,Tb'),
  d1('P2', 9, 'Cr>Tv Oj>Lb', 'Cr,Oj,Cj,Or,Tb,Cv', 'Tv,Lb,Tb,Lv'),
  d1('P2', 10, 'Tb>Or Cj>Lv', 'Tb,Cj,Tj,Cb,Or,Tv', 'Or,Lv,Ov,Lr'),
  d1('P2', 11, 'Ov>Cb Tr>Oj', 'Ov,Tr,Or,Tv,Cb,Oj', 'Cb,Oj,Cj,Ob'),
  d1('P2', 12, 'Lb>Oj Tv>Cr', 'Lb,Tv,Lv,Tb,Or,Tj', 'Oj,Cr,Or,Cj'),
  d1('P2', 13, 'Cb>Tj Or>Ov', 'Cb,Or,Cr,Ob,Tv,Cj', 'Tj,Ov,Tv,Oj'),
  d1('P2', 14, 'Oj>Tr Lv>Cb', 'Oj,Lv,Ov,Lj,Tb,Or', 'Tr,Cb,Tb,Cr'),
  d1('P2', 15, 'Tj>Lb Cr>Or', 'Tj,Cr,Tr,Cj,Ob,Cv', 'Lb,Or,Lr,Ob'),
  d1('P2', 16, 'Lr>Tb Ob>Cv', 'Lr,Ob,Lb,Or,Tj,Ov', 'Tb,Cv,Tv,Cb'),
  d1('P3', 17, 'Cr>Tv Cr>Lb', 'Cr,Cr,Cb,Or,Cv,Tj', 'Tv,Lb,Tb,Lv'),
  d1('P3', 18, 'Oj>Cb Oj>Tr', 'Oj,Oj,Or,Cj,Tb,Ov', 'Cb,Tr,Cr,Tb'),
  d1('P3', 19, 'Tb>Ov Tb>Lj', 'Tb,Tb,Tv,Cb,Oj,Tr', 'Ov,Lj,Oj,Lv'),
  d1('P3', 20, 'Cr>Tv Cr>Lb Oj>Tb', 'Cr,Cr,Oj,Cj,Or,Cb,Tv', 'Tv,Lb,Tb,Lv'),
  d1('P3', 21, 'Tb>Or Tb>Cj Ov>Cr', 'Tb,Tb,Ov,Tv,Ob,Cr,Oj', 'Or,Cj,Cr,Oj'),
  d1('P3', 22, 'Lv>Ob Lv>Tr Oj>Tb', 'Lv,Lv,Oj,Lj,Ov,Tr,Lb', 'Ob,Tr,Tb,Or'),
  d1('R', 23, 'Cr>Tv', 'Cr,Ob', 'Tv,Lj'),
  d1('R', 24, 'Oj>Cb', 'Oj,Tv', 'Cb,Tr'),
  d1('R', 25, 'Tb>Oj', 'Tb,Cr', 'Oj,Lv'),
  d1('R', 26, 'Lv>Or', 'Lv,Tj', 'Or,Cb')
];
const checked = item => ({ parent_instruction: item.parent_instruction.replace(/\.$/, ', puis touche la coche.') });
const D1_DEMO_ITEM = d1('P1', 0, 'Ov>Cr', 'Ov,Tj', 'Cr,Tb');
const D1_DEMO = [demo('D1-DEMO', D1_DEMO_ITEM, checked(D1_DEMO_ITEM))];
/* `ownDemo` : la démonstration montre un jeu nouveau, une preuve venue d'une autre mission ne la remplace pas. */
const D1_SKILLS = {
  P1: { fallback: ['R'], demo: 'M06-D1-DEMO', ownDemo: true, evidence: { notion: 'lan.instruction.two', modality: 'manipulation' } },
  P2: { requires: ['P1'], fallback: ['P1'], demo: 'M06-D1-DEMO', ownDemo: true }, P3: { requires: ['P2'], fallback: ['P2'] }, R: { reserve: true }
};

/* ---------- D2 — Le goûter ---------- */
const FOODS = { fraise: true, pomme: true, banane: true, poire: true, carotte: true, oeuf: false };
export const isFeminineFood = food => FOODS[food];
export const foodName = food => (food === 'oeuf' ? 'œuf' : food);
export const foods = (food, n) => `${numberWord(n, FOODS[food])} ${foodName(food)}${n > 1 ? 's' : ''}`;
const bowl = content => Object.entries(content).map(([food, n]) => foods(food, n));
function d2(levelCode, n, expected, kinds) {
  const bowls = Object.entries(expected), many = bowls.length > 1 || Object.keys(bowls[0][1]).length > 1;
  return base('D2', levelCode, n, {
    mechanic_id: 'distribute_kinds', object: kinds,
    ...(many ? { primary_objective: 'lan.instruction.two', target: bowls.length > 1 ? (levelCode === 'G3' ? 'deux bols, jusqu’à cinq' : 'deux bols') : 'deux aliments', secondary_notions: ['num.make'] } : { primary_objective: 'num.make', target: `n=${Object.values(bowls[0][1])[0]}` }),
    kinds: kinds.split(',').map(id => ({ id, label: foodName(id) })),
    destinations: [{ id: 'vert' }, { id: 'jaune' }], expected: { vert: {}, jaune: {}, ...expected },
    parent_instruction: `Mets ${bowls.map(([b, content]) => `${bowl(content).join(' et ')} dans le bol ${b}`).join(', et ')}.`,
    correction: `Regarde. ${bowls.map(([b, content]) => `Dans le bol ${b}, il faut ${bowl(content).join(' et ')}`).join('. ')}.`
  });
}
const D2_BANK = [
  d2('G1', 1, { vert: { fraise: 2, pomme: 1 } }, 'fraise,pomme,banane,oeuf'),
  d2('G1', 2, { jaune: { oeuf: 2, banane: 1 } }, 'oeuf,banane,poire,pomme'),
  d2('G1', 3, { vert: { carotte: 1, poire: 2 } }, 'carotte,poire,fraise,banane'),
  d2('G1', 4, { jaune: { pomme: 2, fraise: 1 } }, 'pomme,fraise,carotte,oeuf'),
  d2('G1', 5, { vert: { banane: 2, oeuf: 1 } }, 'banane,oeuf,carotte,poire'),
  d2('G1', 6, { jaune: { poire: 1, carotte: 2 } }, 'poire,carotte,pomme,fraise'),
  d2('G2', 7, { vert: { fraise: 2, pomme: 1 }, jaune: { oeuf: 1 } }, 'fraise,pomme,oeuf,banane'),
  d2('G2', 8, { jaune: { carotte: 2, banane: 1 }, vert: { poire: 1 } }, 'carotte,banane,poire,fraise'),
  d2('G2', 9, { vert: { oeuf: 2, poire: 1 }, jaune: { pomme: 2 } }, 'oeuf,poire,pomme,carotte'),
  d2('G2', 10, { jaune: { fraise: 1, banane: 2 }, vert: { carotte: 2 } }, 'fraise,banane,carotte,pomme'),
  d2('G2', 11, { vert: { pomme: 2, carotte: 1 }, jaune: { fraise: 2 } }, 'pomme,carotte,fraise,oeuf'),
  d2('G2', 12, { jaune: { poire: 2, oeuf: 1 }, vert: { banane: 1 } }, 'poire,oeuf,banane,fraise'),
  d2('G2', 13, { vert: { banane: 1, fraise: 2 }, jaune: { banane: 1 } }, 'banane,fraise,oeuf,poire'),
  d2('G2', 14, { jaune: { pomme: 1, oeuf: 2 }, vert: { pomme: 2 } }, 'pomme,oeuf,carotte,banane'),
  d2('G3', 15, { vert: { fraise: 3, banane: 2 }, jaune: { oeuf: 2 } }, 'fraise,banane,oeuf,pomme,poire'),
  d2('G3', 16, { jaune: { carotte: 4, pomme: 1 }, vert: { banane: 2 } }, 'carotte,pomme,banane,fraise,oeuf'),
  d2('G3', 17, { vert: { oeuf: 3, poire: 1 }, jaune: { fraise: 3 } }, 'oeuf,poire,fraise,carotte,banane'),
  d2('G3', 18, { jaune: { pomme: 2, poire: 3 }, vert: { carotte: 3 } }, 'pomme,poire,carotte,fraise,banane'),
  d2('G3', 19, { vert: { banane: 1, fraise: 4 }, jaune: { banane: 2 } }, 'banane,fraise,poire,oeuf,pomme'),
  d2('G3', 20, { jaune: { oeuf: 2, carotte: 2 }, vert: { pomme: 4 } }, 'oeuf,carotte,pomme,poire,fraise'),
  d2('R', 21, { vert: { fraise: 2 } }, 'fraise,banane'),
  d2('R', 22, { jaune: { oeuf: 3 } }, 'oeuf,pomme'),
  d2('R', 23, { vert: { carotte: 1 } }, 'carotte,poire'),
  d2('R', 24, { jaune: { pomme: 2 } }, 'pomme,carotte')
];
const D2_DEMO_ITEM = d2('G1', 0, { jaune: { poire: 1, fraise: 1 } }, 'poire,fraise,oeuf');
const D2_DEMO = [demo('D2-DEMO', D2_DEMO_ITEM, checked(D2_DEMO_ITEM))];
const D2_SKILLS = {
  G1: { fallback: ['R'], demo: 'M06-D2-DEMO', ownDemo: true, evidence: { notion: 'num.make', target: 'n=3', modality: 'manipulation' } },
  G2: { requires: ['G1'], fallback: ['G1'], demo: 'M06-D2-DEMO', ownDemo: true }, G3: { requires: ['G2'], fallback: ['G2'] }, R: { reserve: true }
};

/* ---------- D3 — La cachette ----------
   « mrG » : maison, rouge, grande. Un indice précédé de « - » est une exclusion. */
const PLACES = { m: ['maison', true], a: ['arbre', false], c: ['champignon', false] };
const tone = (code, f) => (code === 'r' ? 'rouge' : f ? 'bleue' : 'bleu');
const big = (code, f) => `${code === 'G' ? 'grand' : 'petit'}${f ? 'e' : ''}`;
const a = f => (f ? 'une' : 'un');
export const placeName = ([type, color, size]) => { const [word, f] = PLACES[type]; return `${big(size, f)} ${word} ${tone(color, f)}`; };
const fits = (code, clue) => (clue[0] === '-' ? !code.includes(clue[1]) : code.includes(clue));
function clueText(clues) {
  const pick = letters => clues.find(c => letters.includes(c)), type = pick('mac'), color = pick('rb'), size = pick('GP');
  if (type && !clues.some(c => c[0] === '-')) {
    const [word, f] = PLACES[type];
    return `La licorne se cache derrière ${a(f)} ${size ? `${big(size, f)} ` : ''}${word}${color ? (type === 'm' ? ` au toit ${tone(color)}` : ` ${tone(color)}`) : ''}.`;
  }
  return clues.map((clue, i) => {
    const no = clue[0] === '-', c = clue.at(-1), hide = i ? 'Sa cachette' : 'La cachette de la licorne';
    if (PLACES[c]) return `La licorne ${no ? 'n’est pas' : 'est'} derrière ${a(PLACES[c][1])} ${PLACES[c][0]}.`;
    return `${hide} ${no ? 'n’est pas' : 'est'} ${'rb'.includes(c) ? tone(c, true) : big(c, true)}.`;
  }).join(' ');
}
const D3_TARGETS = { R: 'une information', Q1: 'deux informations', Q2: 'trois informations', Q3: 'une exclusion', Q4: 'trois indices, avec exclusion' };
function d3(levelCode, n, clueList, places, answer) {
  const clues = clueList.split(' '), [type, color, size] = answer, [word, f] = PLACES[type], said = clueText(clues);
  const found = `derrière ${f ? 'la' : 'le'} ${big(size, f)} ${word}${type === 'm' ? ` au toit ${tone(color)}` : ` ${tone(color)}`}`;
  return base('D3', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'log.clues', target: D3_TARGETS[levelCode], object: places, clues,
    options: places.split(' ').map(id => ({ id, label: placeName(id) })), accepted_answers: [answer],
    parent_instruction: `${said} Où est-elle ?`, correction: clues.some(c => c[0] === '-') ? `${said} Alors, elle est ${found}.` : `Regarde, elle est ${found}.`
  });
}
export const fitsClues = (code, clues) => clues.every(c => fits(code, c));
const D3_BANK = [
  d3('Q1', 1, 'm G', 'mrG mbP arG cbP', 'mrG'),
  d3('Q1', 2, 'a b', 'abG arG mbP crP', 'abG'),
  d3('Q1', 3, 'c P', 'crP cbG arP mbG', 'crP'),
  d3('Q1', 4, 'm r', 'mrP mbP arG crG', 'mrP'),
  d3('Q1', 5, 'a G', 'abG arP mrG cbP', 'abG'),
  d3('Q1', 6, 'c b', 'cbP crP mbG arP', 'cbP'),
  d3('Q2', 7, 'm r P', 'mrP mrG mbP arP crG abG', 'mrP'),
  d3('Q2', 8, 'a b G', 'abG abP arG mbG crP cbP', 'abG'),
  d3('Q2', 9, 'c r G', 'crG crP cbG mrG abP mbP', 'crG'),
  d3('Q2', 10, 'm b P', 'mbP mbG mrP cbP arG crG', 'mbP'),
  d3('Q2', 11, 'a r P', 'arP arG abP crP mbG cbG', 'arP'),
  d3('Q2', 12, 'c b G', 'cbG cbP crG abG mrP arP', 'cbG'),
  d3('Q3', 13, '-m G', 'mrG abG crP mbP', 'abG'),
  d3('Q3', 14, '-r P', 'mbP crP abG arP', 'mbP'),
  d3('Q3', 15, '-a b', 'abG mbP crG arP', 'mbP'),
  d3('Q3', 16, '-b c', 'crG cbP mrG mbP', 'crG'),
  d3('Q3', 17, '-c r', 'crP arG mbG cbG', 'arG'),
  d3('Q3', 18, '-b G', 'mrG mbG arP cbP', 'mrG'),
  d3('Q4', 19, '-m G -r', 'mbG arG abG cbP crP mrG', 'abG'),
  d3('Q4', 20, '-a -b P', 'mrP arP crG cbP mrG abP', 'mrP'),
  d3('Q4', 21, '-c -a r', 'mrG mbG crP arG cbG abP', 'mrG'),
  d3('Q4', 22, '-m -c b', 'abP cbP mbG arG crP mrP', 'abP'),
  d3('Q4', 23, '-a G -b', 'crG arG cbG mbG mrP abP', 'crG'),
  d3('Q4', 24, '-c P -r', 'mbP cbP mrP mbG crP arP', 'mbP'),
  d3('R', 25, 'm', 'mrG abG cbG', 'mrG'),
  d3('R', 26, 'a', 'arP mbP cbP', 'arP'),
  d3('R', 27, 'G', 'crG crP', 'crG'),
  d3('R', 28, 'b', 'mbG mrG', 'mbG')
];
const D3_DEMO = [
  demo('D3-DEMO-Q1', d3('Q1', 0, 'a P', 'abP abG mrP', 'abP'), { clues: ['a', 'b', 'P'], parent_instruction: 'Cet arbre est bleu. Cette maison est rouge, parce que son toit est rouge. La licorne se cache derrière un petit arbre bleu. Où est-elle ?' }),
  demo('D3-DEMO-Q3', d3('Q3', 0, '-a', 'abG mbG', 'mbG'), { parent_instruction: 'La licorne n’est pas derrière l’arbre. Alors, elle est derrière la maison. Touche la maison.', correction: 'La licorne n’est pas derrière l’arbre. Alors, elle est derrière la maison.' })
];
const D3_SKILLS = {
  Q1: { fallback: ['R'], demo: 'M06-D3-DEMO-Q1' }, Q2: { requires: ['Q1'], fallback: ['Q1'] },
  Q3: { requires: ['Q1'], fallback: ['Q1'], demo: 'M06-D3-DEMO-Q3' }, Q4: { requires: ['Q2', 'Q3'], fallback: ['Q3'] }, R: { reserve: true }
};

/* ---------- D4 — Le chemin ----------
   Cases « A1 » : colonne puis ligne, jamais affichées. Les solutions sont
   recalculées par le jeu ; l'une d'elles sert à montrer la correction. */
export const MOVES = { '→': [1, 0], '←': [-1, 0], '↑': [0, -1], '↓': [0, 1] };
export const cellId = (x, y) => `${'ABCDE'[x]}${y + 1}`;
export const cellXY = id => ['ABCDE'.indexOf(id[0]), +id[1] - 1];
/* Cases parcourues, départ compris ; s'arrête à la première flaque ou sortie. */
export function walkArrows(item, arrows) {
  const cells = [item.start];
  for (const arrow of arrows) {
    const [x, y] = cellXY(cells.at(-1)), nx = x + MOVES[arrow][0], ny = y + MOVES[arrow][1];
    if (nx < 0 || ny < 0 || nx >= item.grid[0] || ny >= item.grid[1]) return { cells, stop: 'out' };
    cells.push(cellId(nx, ny));
    if (item.mud.includes(cells.at(-1))) return { cells, stop: 'mud' };
  }
  return { cells, stop: null };
}
function shortest(item) {
  let paths = [[]];
  for (let length = 1; length <= item.grid[0] * item.grid[1]; length++) {
    paths = paths.flatMap(p => Object.keys(MOVES).map(m => [...p, m])).filter(p => { const w = walkArrows(item, p); return !w.stop && new Set(w.cells).size === w.cells.length; });
    const good = paths.filter(p => walkArrows(item, p).cells.at(-1) === item.goal);
    if (good.length) return good;
  }
  return [];
}
const D4_MODES = { C: 'walk', F: 'follow', B: 'build' };
function d4(levelCode, n, width, height, start, goal, mud, arrows = '') {
  const mode = D4_MODES[levelCode.replace('R', '')[0]], item = { grid: [width, height], start, goal, mud: mud ? mud.split(' ') : [], arrows: [...arrows] };
  const solutions = mode === 'follow' ? [] : shortest(item), walked = walkArrows(item, solutions[0] || item.arrows).cells;
  return base('D4', levelCode, n, {
    mechanic_id: 'path', primary_objective: 'esp.path', target: { walk: 'contourner', follow: 'suivre des flèches', build: item.mud.length ? 'prévoir, avec flaques' : 'prévoir' }[mode], object: `${mode} ${start}`,
    ...item, path_mode: mode, slots: solutions[0]?.length || 0, shown_path: walked, expected: mode === 'build' ? solutions[0] : walked,
    parent_instruction: mode === 'follow' ? 'Fais avancer Mila en suivant les flèches.' : mode === 'walk' ? 'Emmène Mila jusqu’à la licorne, sans marcher dans les flaques.' : `Pose les flèches pour que Mila arrive jusqu’à la licorne.${item.mud.length ? ' Attention aux flaques !' : ''}`,
    // Version 2 : l'enfant avance case par case ; avant, un seul toucher sur la case d'arrivée.
    content_version: mode === 'follow' ? 2 : 1,
    correction: mode === 'follow' ? 'Regarde, Mila avance d’une case à chaque flèche.' : mode === 'walk' ? 'Regarde, on fait le tour des flaques.' : 'Regarde, une flèche, une case.'
  });
}
const D4_BANK = [
  d4('C1', 1, 4, 3, 'A2', 'D2', 'B2 C2 B1'), d4('C1', 2, 4, 3, 'A1', 'D1', 'B1 C2'), d4('C1', 3, 4, 3, 'A3', 'D3', 'C3 B2'),
  d4('C1', 4, 4, 3, 'B1', 'B3', 'B2 A2'), d4('C1', 5, 4, 3, 'D1', 'A1', 'C1 B2'), d4('C1', 6, 4, 3, 'C3', 'C1', 'C2 D2'),
  d4('F3', 7, 4, 3, 'A1', null, '', '→→↓'), d4('F3', 8, 4, 3, 'D3', null, '', '←↑←'), d4('F3', 9, 4, 3, 'B3', null, '', '↑↑→'),
  d4('F3', 10, 4, 3, 'C1', null, '', '↓←↓'), d4('F3', 11, 4, 3, 'A3', null, '', '↑→→'), d4('F3', 12, 4, 3, 'D1', null, '', '↓↓←'),
  d4('B3', 13, 4, 3, 'A1', 'D1', ''), d4('B3', 14, 4, 3, 'A3', 'B1', ''), d4('B3', 15, 4, 3, 'D1', 'C3', ''),
  d4('B3', 16, 4, 3, 'B2', 'D3', ''), d4('B4', 17, 4, 3, 'A1', 'C3', 'B2 A3'), d4('B4', 18, 4, 3, 'D3', 'B1', 'C2 D1'),
  d4('B4', 19, 4, 3, 'A3', 'C1', 'B3 B2'), d4('B4', 20, 4, 3, 'D1', 'B3', 'C1 C2'), d4('B4', 21, 4, 3, 'A2', 'C2', 'B2 A1'),
  d4('B4', 22, 4, 3, 'B1', 'D1', 'C1'), d4('RC', 23, 3, 2, 'A1', 'C1', 'B1'), d4('RC', 24, 3, 2, 'A2', 'C2', 'B2'),
  d4('RF', 25, 3, 3, 'A1', null, '', '→→'), d4('RF', 26, 3, 3, 'C3', null, '', '↑←'), d4('RF', 27, 3, 3, 'B1', null, '', '↓↓'),
  d4('RF', 28, 3, 3, 'A3', null, '', '→↑'), d4('RB', 29, 3, 3, 'A1', 'B2', ''), d4('RB', 30, 3, 3, 'C3', 'A3', '')
];
const D4_DEMO = [
  demo('D4-DEMO-C', d4('C1', 0, 3, 2, 'A2', 'C2', 'B2'), { parent_instruction: 'Touche les cases une par une pour emmener Mila jusqu’à la licorne. Fais le tour de la flaque, puis touche la coche.' }),
  demo('D4-DEMO-F', d4('F3', 0, 3, 2, 'A1', null, '', '→'), { parent_instruction: 'Cette flèche va par là : Mila avance d’une case. Touche la case où elle arrive, puis touche la coche.' }),
  demo('D4-DEMO-B', d4('B3', 0, 3, 2, 'A2', 'C2', ''), { parent_instruction: 'Une flèche, c’est une case. Touche deux flèches pour que Mila arrive jusqu’à la licorne, puis touche la coche.' })
];
const D4_SKILLS = {
  C1: { fallback: ['RC'], demo: 'M06-D4-DEMO-C' }, F3: { requires: ['C1'], fallback: ['RF'], demo: 'M06-D4-DEMO-F' },
  B3: { requires: ['F3'], fallback: ['RB'], demo: 'M06-D4-DEMO-B' }, B4: { requires: ['B3'], fallback: ['B3'] },
  RC: { reserve: true }, RF: { reserve: true }, RB: { reserve: true }
};

/* ---------- D5 — La cabane ----------
   Lignes : couleurs ; colonnes : objets. « Rb » : ruban bleu. */
const THINGS = { R: ['ruban', false], B: ['brosse', true], C: ['couverture', true], E: ['étoile', true], K: ['cœur', false] };
export const thingName = ([thing, color]) => { const [word, f] = THINGS[thing]; return `${word} ${color === 'b' ? tone('b', f) : color === 'v' ? (f ? 'verte' : 'vert') : COLORS[color]}`; };
const shelf = (row, column) => `case-${row + 1}-${column + 1}`;
function d5(levelCode, n, rows, columns, given, choices = '') {
  const objects = given.split(' '), [first] = objects, f = THINGS[first[0]][1];
  const common = { object: `${rows} ${columns} ${given}`, rows: [...rows], columns: [...columns] };
  const why = `${f ? 'Elle' : 'Il'} est ${thingName(first).split(' ')[1]}, et c’est ${a(f)} ${THINGS[first[0]][0]}.`;
  if (levelCode === 'K3') return base('D5', levelCode, n, {
    ...common, mechanic_id: 'select_one', primary_objective: 'tri.two_criteria', target: 'tableau, objet manquant', hole: first,
    options: choices.split(' ').map(id => ({ id, label: thingName(id) })), accepted_answers: [first],
    parent_instruction: 'Regarde bien l’étagère. Quel objet va dans la case vide ?', correction: `Regarde, ici il faut ${a(f)} ${thingName(first)}. ${why}`
  });
  const zones = rows.split('').flatMap((color, r) => (columns || '*').split('').map((thing, c) => ({ id: shelf(r, c), label: columns ? `case : ${thingName(thing + color)}` : `ligne : ${COLORS[color]}` })));
  return base('D5', levelCode, n, {
    ...common, mechanic_id: 'place_many', scene: 'shelf', complete: true,
    ...(levelCode === 'R' ? { primary_objective: 'tri.color', target: '' } : { primary_objective: 'tri.two_criteria', target: `tableau ${rows.length} × ${columns.length}` }),
    pieces: objects.map(id => ({ id, kind: id, label: thingName(id) })), zones,
    expected: Object.fromEntries(objects.map(id => [shelf(rows.indexOf(id[1]), columns ? columns.indexOf(id[0]) : 0), id])),
    parent_instruction: levelCode === 'R' ? 'Range cet objet avec les objets de la même couleur.' : `Regarde les couleurs et les objets. Où ranges-tu ces ${objects.length > 2 ? 'trois' : 'deux'} objets ?`,
    correction: levelCode === 'R' ? `Regarde, ${f ? 'elle' : 'il'} est ${thingName(first).split(' ')[1]}.` : `Regarde la couleur, puis l’objet. ${why}`
  });
}
const D5_BANK = [
  d5('K1', 1, 'rb', 'RB', 'Rb Br'), d5('K1', 2, 'jr', 'CB', 'Cj Br'), d5('K1', 3, 'bj', 'RC', 'Rb Cj'),
  d5('K1', 4, 'rj', 'BC', 'Bj Cr'), d5('K1', 5, 'br', 'CR', 'Rr Cb'), d5('K1', 6, 'jb', 'BR', 'Bb Rj'),
  d5('K2', 7, 'rbj', 'RBC', 'Rb Cj Br'), d5('K2', 8, 'jrb', 'CRB', 'Bj Rr Cb'), d5('K2', 9, 'bjr', 'BCR', 'Cr Bb Rj'),
  d5('K2', 10, 'rjb', 'RCB', 'Rj Bb Cr'), d5('K2', 11, 'brj', 'CBR', 'Bj Cb Rr'), d5('K2', 12, 'jbr', 'BRC', 'Rb Cr Bj'),
  d5('K3', 13, 'rbj', 'RBC', 'Bb', 'Bb Br Rb Cj Bj Cb'), d5('K3', 14, 'jrb', 'CRB', 'Rj', 'Rj Rb Cj Br Bj Rr'), d5('K3', 15, 'bjr', 'BCR', 'Cr', 'Cr Cb Rr Bj Br Cj'),
  d5('K3', 16, 'rjb', 'RCB', 'Rb', 'Rb Rj Cb Br Bb Rr'), d5('K3', 17, 'brj', 'CBR', 'Cj', 'Cj Cr Bj Rb Rj Cb'), d5('K3', 18, 'jbr', 'BRC', 'Br', 'Br Bj Cr Rb Rr Bb'),
  d5('R', 19, 'rb', '', 'Rr'), d5('R', 20, 'bj', '', 'Bj'), d5('R', 21, 'jr', '', 'Cj'),
  d5('R', 22, 'br', '', 'Rb')
];
const D5_DEMO = [
  demo('D5-DEMO-K1', d5('K1', 0, 'vj', 'EK', 'Kv'), { parent_instruction: 'Ici, tout est vert. Là, il n’y a que des cœurs. Le cœur vert va ici. Range-le, puis touche la coche.', correction: 'Il est vert, et c’est un cœur. Il va ici.' }),
  demo('D5-DEMO-K3', d5('K3', 0, 'vj', 'EK', 'Ej', 'Ej Kv'), { parent_instruction: 'Ici, tout est jaune. Là, il n’y a que des étoiles. Il manque l’étoile jaune. Touche-la.' })
];
const D5_SKILLS = {
  K1: { fallback: ['R'], demo: 'M06-D5-DEMO-K1' }, K2: { requires: ['K1'], fallback: ['K1'] },
  K3: { requires: ['K2'], fallback: ['K2'], demo: 'M06-D5-DEMO-K3' }, R: { reserve: true }
};

/* ---------- D6 — L'arc-en-ciel ----------
   Bandes de haut en bas ; `extra` : couleurs en trop dans la réserve. */
export const BANDS = { r: 'rouge', o: 'orange', j: 'jaune', v: 'vert', b: 'bleu', i: 'violet' };
const LOOK = 'Regarde bien l’arc-en-ciel magique. Quand tu es prête, touche-le : il disparaît. Puis refais-le.';
const COUNT = { R: 'deux', A3: 'trois', A4: 'quatre', A5: 'cinq' };
const d6 = (levelCode, n, model, extra) => base('D6', levelCode, n, {
  mechanic_id: 'sequence', primary_objective: 'mot.copy', target: `mémoire, ${COUNT[levelCode]} couleurs`, object: model,
  cards: [...model, ...extra].map(id => ({ id, label: BANDS[id] })), expected: [...model],
  parent_instruction: LOOK, correction: `De haut en bas : ${list([...model].map(id => BANDS[id]))}.`
});
const D6_BANK = [
  d6('A3', 1, 'rbj', 'v'), d6('A3', 2, 'jvr', 'b'), d6('A3', 3, 'bjv', 'r'),
  d6('A3', 4, 'vrb', 'j'), d6('A3', 5, 'jrb', 'i'), d6('A3', 6, 'vij', 'r'),
  d6('A4', 7, 'bjrv', 'oi'), d6('A4', 8, 'rvjb', 'io'), d6('A4', 9, 'jbvr', 'oi'),
  d6('A4', 10, 'ivrj', 'ob'), d6('A4', 11, 'vroi', 'jb'), d6('A4', 12, 'objr', 'vi'),
  d6('A5', 13, 'rjbvo', 'i'), d6('A5', 14, 'birjv', 'o'), d6('A5', 15, 'jvorb', 'i'),
  d6('A5', 16, 'viboj', 'r'), d6('A5', 17, 'objvi', 'r'), d6('R', 18, 'rb', 'j'),
  d6('R', 19, 'jv', 'r'), d6('R', 20, 'br', 'v'), d6('R', 21, 'vj', 'b')
];
const D6_DEMO = [demo('D6-DEMO', d6('R', 0, 'io', 'v'), { parent_instruction: `${LOOK} Touche une couleur, puis sa place, et la coche à la fin.` })];
const D6_SKILLS = {
  A3: { fallback: ['R'], demo: 'M06-D6-DEMO' }, A4: { requires: ['A3'], fallback: ['A3'] }, A5: { requires: ['A4'], fallback: ['A4'] }, R: { reserve: true }
};

const manipulation = notion => ({ notion, modality: 'manipulation' }), recognition = notion => ({ notion, modality: 'recognition' });
/* `skipReview` : l'enfant qui a déjà réussi le premier palier ailleurs commence au suivant. */
export const M06_CHALLENGES = [
  { id: 'D1', title: 'Le pont', mechanic: 'place_many', notions: ['for.recognize', 'lan.instruction.two'].map(manipulation), bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS, skipReview: true },
  { id: 'D2', title: 'Le goûter', mechanic: 'distribute_kinds', notions: ['num.make', 'lan.instruction.two'].map(manipulation), bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS, skipReview: true },
  { id: 'D3', title: 'La cachette', mechanic: 'select_one', notions: [recognition('log.clues')], bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Le chemin', mechanic: 'path', notions: [manipulation('esp.path')], bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'La cabane', mechanic: 'place_many', notions: [manipulation('tri.two_criteria'), recognition('tri.two_criteria'), manipulation('tri.color')], bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'L’arc-en-ciel', mechanic: 'sequence', notions: [{ notion: 'mot.copy', modality: 'reproduction' }], bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
];

export const M06_TEXT = {
  intro: 'Dans la forêt enchantée vit une petite licorne. Elle aimerait avoir une amie, mais elle est très timide : dès qu’on approche, elle se cache ! Wonder Mila a une idée : elle va avancer tout doucement, lui préparer un goûter et prendre soin d’elle. Tu viens l’aider ?',
  end: 'Bravo ! La petite licorne n’a plus peur. Elle s’envole avec Wonder Mila au-dessus des nuages, puis elle pose sa tête sur son épaule. Elle a trouvé son amie !',
  realLife: [
    'Mettre la table avec une consigne double : « deux fraises dans ton bol et une pomme dans le mien ».',
    'Cacher une peluche et donner des indices : « Elle n’est pas sous la table. »',
    'Faire un chemin de coussins et le suivre pas à pas.',
    'Ranger des chaussettes par couleur et par taille.',
    'Regarder trois cubes de couleur, les cacher, puis refaire la même tour.'
  ]
};

export const allM06Items = () => M06_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
