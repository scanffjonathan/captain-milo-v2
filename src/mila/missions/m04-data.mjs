// Wonder Mila — Mission 04 « L'atelier des fées ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_04_L_atelier_des_fees_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les options sont mélangées à
// l'affichage. Les paliers (`skills`) sont expliqués dans mila-ladder.mjs.
import { declaredStatus } from '../mila-notions.mjs';
import { numberWord } from './m03-data.mjs';

export const M04_ID = 'mila-m04';
export const M04_CONTENT_VERSION = 1;
export const M04_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M04_LEVELS = { R: 1, F1: 1, F1T: 2, F2: 3, AB: 1, AAB: 2, ABB: 2, N1: 1, N2: 2, N2F: 3, Q1: 1, Q2: 2, Q3: 3, 'X4-Q1': 4, 'X5-Q1': 5, E1: 1, E2: 2, E3: 3, E4: 4, G1: 1, G2: 2, G3O: 3, G3D: 4 };

const base = (challenge, levelCode, n, skill, extra) => ({
  item_id: `M04-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M04_CONTENT_VERSION, level: M04_LEVELS[levelCode], level_code: levelCode, skill,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M04-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- D1 — Les pierres magiques ---------- */
const SHAPE = { O: 'rond', C: 'carre', T: 'triangle' };
const COLOR = { r: 'rouge', b: 'bleu', j: 'jaune', v: 'vert' };
export const SHAPE_NAMES = { rond: 'rond', carre: 'carré', triangle: 'triangle' };
const stone = (code, rotate) => { const shape = SHAPE[code[0]], color = COLOR[code[1]]; return { id: code, shape, color, label: `${SHAPE_NAMES[shape]} ${color}`, ...(rotate ? { rotate } : {}) }; };
function d1(levelCode, n, codes, answer, rotate = 0) {
  const { shape, color } = stone(answer), double = levelCode === 'F2';
  const said = `${SHAPE_NAMES[shape]}${double ? ` ${color}` : ''}`;
  return base('D1', levelCode, n, `${levelCode}:${shape}`, {
    mechanic_id: 'select_one', object: shape,
    primary_objective: double ? 'tri.two_criteria' : 'for.recognize', target: double ? `forme=${shape}+couleur` : `forme=${shape}`,
    options: codes.map(c => stone(c, c === answer ? rotate : 0)), accepted_answers: [answer],
    parent_instruction: `Montre-moi le ${said}.`, correction: `Regarde, c’est le ${said}.`
  });
}
const D1_BANK = [
  d1('F1', 1, ['Or', 'Cr', 'Tr'], 'Or'), d1('F1', 2, ['Ob', 'Cb', 'Tb'], 'Cb'), d1('F1', 3, ['Oj', 'Cj', 'Tj'], 'Tj'),
  d1('F1', 4, ['Ov', 'Cv', 'Tv'], 'Ov'), d1('F1', 5, ['Oj', 'Cj', 'Tj'], 'Cj'), d1('F1', 6, ['Or', 'Cr', 'Tr'], 'Tr'),
  d1('F1T', 7, ['Ob', 'Cb', 'Tb'], 'Tb', 90), d1('F1T', 8, ['Ov', 'Cv', 'Tv'], 'Cv', 25),
  d1('F2', 9, ['Or', 'Ob', 'Cr'], 'Or'), d1('F2', 10, ['Cb', 'Cj', 'Tb'], 'Cb'), d1('F2', 11, ['Tv', 'Tr', 'Ov'], 'Tv'),
  d1('F2', 12, ['Oj', 'Ov', 'Tj'], 'Oj'), d1('F2', 13, ['Cr', 'Cv', 'Or'], 'Cr'), d1('F2', 14, ['Tb', 'Tj', 'Cb'], 'Tb'),
  d1('R', 15, ['Ob', 'Cb'], 'Ob'), d1('R', 16, ['Cj', 'Tj'], 'Cj'), d1('R', 17, ['Tr', 'Or'], 'Tr')
];
const D1_DEMO = [demo('D1-DEMO-F2', d1('F2', 0, ['Ov', 'Cv', 'Oj'], 'Ov'), { parent_instruction: 'Je cherche le rond vert : il est rond, et il est vert. Montre-moi le rond vert.' })];
/* Couleurs accessibles : déclarées connues, ou tri par couleur déjà réussi seul. */
const colorsReady = p => ['col.recognize', 'tri.color'].some(n => declaredStatus(p.declarations, n) === 'connu') || p.history.attempts.some(a => ['col.recognize', 'tri.color'].includes(a.notion) && a.status === 'autonomous' && !a.parent_help && a.first_correct === true);
const D1_SKILLS = {};
for (const s of ['rond', 'carre', 'triangle']) {
  D1_SKILLS[`F1:${s}`] = { fallback: [`R:${s}`], evidence: { notion: 'for.recognize', target: `forme=${s}`, modality: 'recognition' } };
  if (s !== 'rond') D1_SKILLS[`F1T:${s}`] = { requires: [`F1:${s}`], fallback: [`R:${s}`] };
  D1_SKILLS[`F2:${s}`] = { requires: [`F1:${s}`], gate: colorsReady, fallback: [`F1:${s}`], demo: 'M04-D1-DEMO-F2' };
  D1_SKILLS[`R:${s}`] = { reserve: true };
}

/* ---------- D2 — Les guirlandes enchantées ----------
   Couleurs : perles rondes ; formes : toutes jaunes. */
const bead = (support, code) => (support === 'couleur' ? { id: code, shape: 'rond', color: COLOR[code], label: COLOR[code] } : { id: code, shape: SHAPE[code], color: 'jaune', label: SHAPE_NAMES[SHAPE[code]] });
const CONTINUE = 'Qu’est-ce qu’on met après pour continuer la guirlande ?';
function d2(levelCode, n, support, sequence, choices, answer) {
  const beads = sequence.split(' ').map(c => bead(support, c));
  const pattern = levelCode === 'R' ? 'AB' : levelCode;
  return base('D2', levelCode, n, `${levelCode}:${support}`, {
    mechanic_id: 'select_one', primary_objective: 'mot.continue', target: `pattern=${pattern},support=${support}`, object: `${support}:${[...new Set(sequence.split(' '))].join('')}`,
    sequence: beads, options: choices.split('').map(c => bead(support, c)), accepted_answers: [answer],
    parent_instruction: CONTINUE, correction: `${cap(beads.map(b => b.label).join(', '))}… Après, c’est ${bead(support, answer).label}.`
  });
}
const D2_BANK = [
  d2('AB', 1, 'couleur', 'r b r b', 'rbj', 'r'), d2('AB', 2, 'couleur', 'j v j v j', 'jvb', 'v'),
  d2('AB', 3, 'couleur', 'b r b r b', 'brv', 'r'), d2('AB', 4, 'couleur', 'v j v j', 'vjr', 'v'),
  d2('AB', 5, 'forme', 'O C O C', 'OCT', 'O'), d2('AB', 6, 'forme', 'T O T O T', 'TOC', 'O'),
  d2('AB', 7, 'forme', 'C T C T', 'CTO', 'C'), d2('AB', 8, 'forme', 'O T O T O', 'OTC', 'T'),
  d2('AAB', 9, 'couleur', 'r r b r r b', 'rbj', 'r'), d2('AAB', 10, 'couleur', 'j j v j j v j j', 'jvr', 'v'),
  d2('ABB', 11, 'couleur', 'b r r b r r', 'brj', 'b'), d2('ABB', 12, 'couleur', 'v j j v j j v j', 'vjb', 'j'),
  d2('AAB', 13, 'forme', 'O O T O O T O O', 'OTC', 'T'), d2('AAB', 14, 'forme', 'C C O C C O', 'COT', 'C'),
  d2('ABB', 15, 'forme', 'T O O T O O T O', 'TOC', 'O'), d2('ABB', 16, 'forme', 'O C C O C C', 'OCT', 'O'),
  d2('R', 17, 'couleur', 'r j r j', 'rj', 'r'), d2('R', 18, 'couleur', 'v b v b v', 'vb', 'b'),
  d2('R', 19, 'forme', 'C O C O', 'CO', 'C'), d2('R', 20, 'forme', 'T C T C T', 'TC', 'C')
];
const said = item => `${cap(item.sequence.map(b => b.label).join(', '))}… ${CONTINUE}`;
const d2Demo = (id, item, extra) => demo(id, item, { parent_instruction: said(item), ...extra });
const D2_DEMO = [
  // Même suite que l'item D2-01 : il n'est donc pas évalué dans la même partie.
  d2Demo('D2-DEMO-AB', d2('AB', 0, 'couleur', 'r b r b', 'rb', 'r'), { reveals: ['M04-D2-01'], evidence: { notion: 'mot.continue', target: 'pattern=AB', modality: 'recognition' } }),
  d2Demo('D2-DEMO-AAB-C', d2('AAB', 0, 'couleur', 'b b v b b v', 'bv', 'b')), d2Demo('D2-DEMO-ABB-C', d2('ABB', 0, 'couleur', 'j r r j r r', 'jr', 'j')),
  d2Demo('D2-DEMO-AAB-F', d2('AAB', 0, 'forme', 'T T C T T C', 'TC', 'T')), d2Demo('D2-DEMO-ABB-F', d2('ABB', 0, 'forme', 'C T T C T T', 'CT', 'C'))
];
const D2_SKILLS = {};
for (const [s, k] of [['couleur', 'C'], ['forme', 'F']]) {
  // Les fanions de M02 sont une suite AB de couleurs : même structure, même support.
  D2_SKILLS[`AB:${s}`] = { fallback: [`R:${s}`], demo: 'M04-D2-DEMO-AB', ...(s === 'couleur' ? { evidence: { notion: 'mot.continue', target: 'pattern=AB', modality: 'recognition' } } : {}) };
  for (const p of ['AAB', 'ABB']) D2_SKILLS[`${p}:${s}`] = { requires: [`AB:${s}`], fallback: [`AB:${s}`], demo: `M04-D2-DEMO-${p}-${k}` };
  D2_SKILLS[`R:${s}`] = { reserve: true };
}

/* ---------- D3 — L'ingrédient intrus ---------- */
const THINGS = { chat: 'un chat', chien: 'un chien', lapin: 'un lapin', poussin: 'un poussin', pomme: 'une pomme', banane: 'une banane', poire: 'une poire', fraise: 'une fraise', robe: 'une robe', bonnet: 'un bonnet', pantalon: 'un pantalon', chaussure: 'une chaussure', tasse: 'une tasse', verre: 'un verre', gourde: 'une gourde' };
const RULES = {
  animal: { target: 'categorie=animal', ask: 'celui qui n’est pas un animal', why: 'Ce n’est pas un animal.' },
  fruit: { target: 'categorie=fruit', ask: 'celui qui n’est pas un fruit', why: 'Ce n’est pas un fruit.' },
  vetement: { target: 'categorie=vetement', ask: 'celui qui n’est pas un vêtement', why: 'Ce n’est pas un vêtement.' },
  boire: { target: 'fonction=boire', ask: 'ce qui ne sert pas à boire', why: 'Ça ne sert pas à boire.' },
  manger: { target: 'fonction=manger', ask: 'ce qui ne se mange pas', why: 'Ça ne se mange pas.' },
  habiller: { target: 'fonction=habiller', ask: 'ce qui ne se met pas sur soi pour s’habiller', why: 'Ça ne se met pas sur soi pour s’habiller.' }
};
function d3(levelCode, n, rule, things, intruder) {
  return base('D3', levelCode, n, `${levelCode}:${rule}`, {
    mechanic_id: 'select_one', primary_objective: 'log.intruder', target: RULES[rule].target, object: intruder,
    options: things.split(' ').map(t => ({ id: t, thing: t, label: THINGS[t].split(' ')[1] })), accepted_answers: [intruder],
    parent_instruction: `Montre-moi ${RULES[rule].ask}.`, correction: `C’est ${THINGS[intruder]}. ${RULES[rule].why}`
  });
}
const D3_BANK = [
  d3('N1', 1, 'animal', 'chat chien pomme', 'pomme'), d3('N1', 2, 'fruit', 'pomme banane chaussure', 'chaussure'), d3('N1', 3, 'vetement', 'robe bonnet lapin', 'lapin'),
  d3('N1', 4, 'animal', 'poussin lapin robe', 'robe'), d3('N1', 5, 'fruit', 'poire fraise chat', 'chat'), d3('N1', 6, 'vetement', 'pantalon robe banane', 'banane'),
  d3('N2', 7, 'animal', 'lapin chat poussin tasse', 'tasse'), d3('N2', 8, 'fruit', 'pomme poire fraise bonnet', 'bonnet'), d3('N2', 9, 'vetement', 'robe pantalon bonnet pomme', 'pomme'),
  d3('N2', 10, 'animal', 'chien lapin poussin poire', 'poire'),
  d3('N2F', 11, 'boire', 'tasse verre gourde chaussure', 'chaussure'), d3('N2F', 12, 'manger', 'pomme banane fraise tasse', 'tasse'), d3('N2F', 13, 'habiller', 'robe pantalon bonnet banane', 'banane')
];
const D3_DEMO = [
  demo('D3-DEMO-N1', d3('N1', 0, 'animal', 'chien chat fraise', 'fraise'), { parent_instruction: 'Le chien et le chat sont des animaux. La fraise n’est pas un animal. Montre-moi celui qui n’est pas un animal.' }),
  demo('D3-DEMO-N2F', d3('N2F', 0, 'boire', 'tasse verre gourde bonnet', 'bonnet'), { parent_instruction: 'La tasse, le verre et la gourde servent à boire. Le bonnet, non. Montre-moi ce qui ne sert pas à boire.' })
];
const D3_SKILLS = {};
for (const [c, f] of [['animal', 'boire'], ['fruit', 'manger'], ['vetement', 'habiller']]) {
  // Vocabulaire peut-être inconnu après deux erreurs : objets nommés de nouveau hors score.
  D3_SKILLS[`N1:${c}`] = { demo: 'M04-D3-DEMO-N1', redemo: true };
  D3_SKILLS[`N2:${c}`] = { requires: [`N1:${c}`], fallback: [`N1:${c}`] };
  D3_SKILLS[`N2F:${f}`] = { requires: [`N2:${c}`], fallback: [`N1:${c}`], demo: 'M04-D3-DEMO-N2F' };
}

/* ---------- D4 — Les potions magiques ---------- */
const INGREDIENT = { E: 'etoile', F: 'fleur', C: 'coeur', S: 'fraise' };
const ING_NAMES = { etoile: ['étoile', 'étoiles', true], fleur: ['fleur', 'fleurs', true], coeur: ['cœur', 'cœurs', false], fraise: ['fraise', 'fraises', true] };
const amount = (obj, n) => `${numberWord(n, ING_NAMES[obj][2])} ${ING_NAMES[obj][n > 1 ? 1 : 0]}`;
const parseGroup = code => code.split('+').map(part => ({ object: INGREDIENT[part.at(-1)], count: +part.slice(0, -1) }));
const inGroup = (groups, obj) => groups.find(g => g.object === obj)?.count || 0;
function d4(levelCode, n, choices, answer) {
  const [wanted] = answer.split('+'), [{ object, count }] = parseGroup(wanted);
  const options = choices.split(' / ').map(code => {
    const groups = parseGroup(code), mine = inGroup(groups, object);
    // Nature du distracteur, sans en déduire une stratégie de l'enfant.
    const note = code === answer ? null : !mine ? 'autre catégorie' : 'bonne catégorie, autre quantité';
    return { id: code, groups, label: groups.map(g => amount(g.object, g.count)).join(' et '), ...(note ? { note } : {}) };
  });
  const target = amount(object, count);
  return base('D4', levelCode, n, `${levelCode}:${count}`, {
    mechanic_id: 'select_one', primary_objective: 'num.count', target: `n=${count}`, object, complexity: levelCode,
    options, accepted_answers: [answer],
    parent_instruction: `Montre-moi le groupe où il y a ${target}.${levelCode === 'Q3' ? ' Il peut y avoir d’autres objets.' : ''}`,
    correction: `Regarde, ici il y a ${target}.`
  });
}
const D4_BANK = [
  d4('Q1', 1, '1E / 2E / 3E', '1E'), d4('Q1', 2, '1F / 2F / 3F', '2F'), d4('Q1', 3, '1C / 2C / 3C', '3C'),
  d4('Q1', 4, '1S / 2S / 3S', '1S'), d4('Q1', 5, '1E / 2E / 3E', '2E'), d4('Q1', 6, '1F / 2F / 3F', '3F'),
  d4('Q2', 7, '2E / 1F / 1E', '1E'), d4('Q2', 8, '3F / 2C / 2F', '2F'), d4('Q2', 9, '3C / 2C / 3E', '3C'),
  d4('Q2', 10, '1C / 1S / 3S', '1S'), d4('Q2', 11, '1E / 2F / 2E', '2E'), d4('Q2', 12, '3S / 1F / 3F', '3F'),
  d4('Q3', 13, '1E+2F / 2E+1F / 3E', '1E+2F'), d4('Q3', 14, '1F+2C / 2F+1C / 3F', '2F+1C'), d4('Q3', 15, '2C+2E / 3C+1E / 1C+3E', '3C+1E'),
  d4('Q3', 16, '3S / 1S+2C / 2S+1C', '1S+2C'), d4('Q3', 17, '3E / 1E+2F / 2E+1F', '2E+1F'), d4('Q3', 18, '3F+1S / 1F+3S / 2F+2S', '3F+1S'),
  d4('R', 19, '1F / 2F', '1F'), d4('R', 20, '1C / 2C', '2C'), d4('R', 21, '2E / 3E', '3E'),
  d4('X4-Q1', 22, '2S / 3S / 4S', '4S'), d4('X4-Q1', 23, '2E / 3E / 4E', '4E'),
  d4('X5-Q1', 24, '3F / 4F / 5F', '5F'), d4('X5-Q1', 25, '3C / 4C / 5C', '5C')
];
const D4_DEMO = [
  demo('D4-DEMO-Q1', d4('Q1', 0, '1C / 2C / 3C', '2C'), { evidence: { notion: 'num.count', modality: 'recognition' }, parent_instruction: 'Ici, un cœur. Ici, deux cœurs. Ici, trois cœurs. Montre-moi le groupe où il y a deux cœurs.' }),
  demo('D4-DEMO-Q2', d4('Q2', 0, '1C / 2F / 2C', '2C'), { parent_instruction: 'Je cherche des cœurs, et il en faut deux. Montre-moi le groupe où il y a deux cœurs.' }),
  demo('D4-DEMO-Q3', d4('Q3', 0, '2S+1E / 1S+2E / 3S', '2S+1E'), { parent_instruction: 'Je regarde seulement les fraises, et il en faut deux. Montre-moi le groupe où il y a deux fraises. Il peut y avoir d’autres objets.' })
];
const D4_SKILLS = {};
for (const n of [1, 2, 3]) {
  D4_SKILLS[`Q1:${n}`] = { fallback: [`R:${n}`], demo: 'M04-D4-DEMO-Q1' };
  D4_SKILLS[`Q2:${n}`] = { requires: [`Q1:${n}`], fallback: [`Q1:${n}`], demo: 'M04-D4-DEMO-Q2' };
  D4_SKILLS[`Q3:${n}`] = { requires: [`Q2:${n}`], fallback: [`Q2:${n}`], demo: 'M04-D4-DEMO-Q3' };
  D4_SKILLS[`R:${n}`] = { reserve: true };
}
D4_SKILLS['X4-Q1:4'] = { requires: ['Q1:1', 'Q1:2', 'Q1:3'], fallback: ['Q1:3'], last: true };
D4_SKILLS['X5-Q1:5'] = { requires: ['Q1:1', 'Q1:2', 'Q1:3', 'X4-Q1:4'], fallback: ['X4-Q1:4'], last: true };

/* ---------- D5 — Les assistants des fées ----------
   `x` et `surface` servent à l'évaluation ; les rectangles tactiles
   correspondants sont dans m04-art.mjs. */
const TABLE_ZONES = [{ id: 'left', surface: 'floor', x: 76 }, { id: 'on', surface: 'on', x: 280 }, { id: 'under', surface: 'under', x: 280 }, { id: 'right', surface: 'floor', x: 484 }];
const RABBIT_ZONES = [{ id: 'left', x: 138 }, { id: 'over', x: 280 }, { id: 'right', x: 422 }];
const RUG_ZONES = [{ id: 'left', surface: 'floor', x: 60 }, { id: 'rug', surface: 'rug', x: 280 }, { id: 'right', surface: 'floor', x: 500 }];
const RUG_SPOTS = [{ id: 'left', surface: 'floor', x: 60 }, { id: 'rug1', surface: 'rug', x: 190 }, { id: 'rug2', surface: 'rug', x: 280 }, { id: 'rug3', surface: 'rug', x: 370 }, { id: 'right', surface: 'floor', x: 500 }];
const PLACE = { on: { notion: 'esp.on', skill: 'E1:on', says: 'sur la table' }, under: { notion: 'esp.under', skill: 'E1:under', says: 'sous la table' }, next: { notion: 'esp.next_to', skill: 'E1:next', says: 'à côté de la table' }, rug: { notion: 'esp.on', skill: 'E1:rug', says: 'sur le tapis' }, front: { notion: 'esp.front', skill: 'E1:front', says: 'devant' }, behind: { notion: 'esp.behind', skill: 'E1:behind', says: 'derrière' } };

function e1(n, relation, animal, facing = null) {
  const support = facing ? 'lapin' : relation === 'rug' ? 'tapis' : 'table';
  const zones = support === 'lapin' ? RABBIT_ZONES : support === 'tapis' ? RUG_ZONES : TABLE_ZONES;
  const accepted = relation === 'next' ? ['left', 'right'] : facing ? [(relation === 'front') === (facing === 'D') ? 'right' : 'left'] : [relation];
  const where = facing ? `${PLACE[relation].says} le lapin` : PLACE[relation].says;
  return base('D5', 'E1', n, `E1:${relation}`, {
    mechanic_id: 'place', primary_objective: PLACE[relation].notion, target: relation === 'rug' ? 'placement, tapis' : 'placement',
    object: { id: animal }, support, ...(facing ? { facing } : {}), zones, accepted_answers: accepted,
    parent_instruction: `Mets le ${animal} ${where}.`, correction: `Regarde, le ${animal} est ${where}.`
  });
}
/* E2 à E4 : deux animaux visibles ensemble, une consigne, une validation. */
function pair(levelCode, n, [a, relA], [b, relB], phrase, facing = null) {
  const mobile = levelCode === 'E4';
  const rel = (object, relation) => ({ object, relation, ref: ['front', 'behind'].includes(relation) ? a : relation === 'rug' ? 'tapis' : 'table', skill: PLACE[relation].skill });
  const words = { on: 'sur', under: 'sous', next: 'à côté', rug: 'sur le tapis', front: 'devant', behind: 'derrière' };
  const secondary = [...new Set([relA, relB].map(r => PLACE[r].notion))];
  return base('D5', levelCode, n, mobile ? `E4:${relB}` : levelCode, {
    mechanic_id: 'place_two', primary_objective: 'lan.instruction.two', secondary_notions: secondary,
    // Ordre de la phrase indifférent : « sous + sur » et « sur + sous » sont la même cible.
    target: `${(mobile ? [relA, relB] : ['on', 'under', 'next'].filter(r => [relA, relB].includes(r))).map(r => words[r]).join(' + ')} (repère ${mobile ? 'mobile' : 'fixe'})`,
    object: `${a}+${b}`, objects: [a, b], support: mobile ? 'tapis' : 'table', zones: mobile ? RUG_SPOTS : TABLE_ZONES,
    capacity: mobile ? 1 : 2, relations: [rel(a, relA), rel(b, relB)], ...(facing ? { facing: { [a]: facing } } : {}),
    parent_instruction: phrase, correction: phrase
  });
}
const D5_BANK = [
  e1(1, 'on', 'chat'), e1(2, 'under', 'poussin'), e1(3, 'next', 'chien'), e1(4, 'on', 'lapin'), e1(5, 'under', 'chat'), e1(6, 'next', 'poussin'),
  e1(7, 'front', 'poussin', 'D'), e1(8, 'behind', 'chat', 'G'), e1(9, 'front', 'chien', 'G'), e1(10, 'behind', 'poussin', 'D'),
  e1(11, 'rug', 'chat'), e1(12, 'rug', 'lapin'),
  pair('E2', 13, ['poussin', 'on'], ['chat', 'under'], 'Mets le poussin sur la table et le chat dessous.'),
  pair('E2', 14, ['lapin', 'under'], ['poussin', 'on'], 'Mets le lapin sous la table et le poussin dessus.'),
  pair('E2', 15, ['chat', 'on'], ['chien', 'under'], 'Mets le chat sur la table et le chien dessous.'),
  pair('E2', 16, ['chien', 'under'], ['lapin', 'on'], 'Mets le chien sous la table et le lapin dessus.'),
  pair('E3', 17, ['poussin', 'on'], ['chat', 'next'], 'Mets le poussin sur la table et le chat à côté de la table.'),
  pair('E3', 18, ['chien', 'next'], ['lapin', 'under'], 'Mets le chien à côté de la table et le lapin dessous.'),
  pair('E3', 19, ['chat', 'under'], ['poussin', 'next'], 'Mets le chat sous la table et le poussin à côté de la table.'),
  pair('E3', 20, ['lapin', 'on'], ['chien', 'next'], 'Mets le lapin sur la table et le chien à côté de la table.'),
  pair('E4', 21, ['chat', 'rug'], ['chien', 'behind'], 'Mets le chat sur le tapis et le chien derrière le chat.', 'D'),
  pair('E4', 22, ['lapin', 'rug'], ['poussin', 'front'], 'Mets le lapin sur le tapis et le poussin devant le lapin.', 'G'),
  pair('E4', 23, ['chat', 'rug'], ['poussin', 'behind'], 'Mets le chat sur le tapis et le poussin derrière le chat.', 'G'),
  pair('E4', 24, ['lapin', 'rug'], ['chien', 'front'], 'Mets le lapin sur le tapis et le chien devant le lapin.', 'D')
];
const D5_DEMO = [
  demo('D5-DEMO-NEXT', e1(0, 'next', 'lapin')), demo('D5-DEMO-RUG', e1(0, 'rug', 'poussin')),
  demo('D5-DEMO-E2', pair('E2', 0, ['lapin', 'on'], ['chat', 'under'], 'Mets le lapin sur la table et le chat dessous, puis touche la coche.')),
  demo('D5-DEMO-E3', pair('E3', 0, ['chien', 'on'], ['poussin', 'next'], 'Mets le chien sur la table et le poussin à côté de la table, puis touche la coche.')),
  demo('D5-DEMO-E4', pair('E4', 0, ['lapin', 'rug'], ['chat', 'behind'], 'Mets le lapin sur le tapis et le chat derrière le lapin, puis touche la coche.', 'D'))
];
const placed = notion => ({ notion, target: 'placement', modality: 'manipulation' });
const D5_SKILLS = {
  'E1:on': { evidence: placed('esp.on') }, 'E1:under': { evidence: placed('esp.under') },
  'E1:next': { evidence: placed('esp.next_to'), demo: 'M04-D5-DEMO-NEXT' },
  'E1:front': { evidence: placed('esp.front') }, 'E1:behind': { evidence: placed('esp.behind') },
  'E1:rug': { demo: 'M04-D5-DEMO-RUG' },
  E2: { requires: ['E1:on', 'E1:under'], fallback: ['E1:on', 'E1:under'], demo: 'M04-D5-DEMO-E2' },
  E3: { requires: ['E2', 'E1:next'], fallback: ['E2', 'E1:next'], demo: 'M04-D5-DEMO-E3' },
  'E4:front': { requires: ['E3', 'E1:rug', 'E1:front'], fallback: ['E3', 'E1:rug', 'E1:front'], demo: 'M04-D5-DEMO-E4' },
  'E4:behind': { requires: ['E3', 'E1:rug', 'E1:behind'], fallback: ['E3', 'E1:rug', 'E1:behind'], demo: 'M04-D5-DEMO-E4' }
};

/* ---------- D6 — Les baguettes magiques ---------- */
const SIZE = { P: { target: 'size=small', name: 'petit' }, M: { target: 'size=medium', name: 'moyen' }, G: { target: 'size=big', name: 'grand' } };
const SIZED = { baguette: { f: true, one: 'baguette', many: 'baguettes' }, flacon: { f: false, one: 'flacon', many: 'flacons' }, fleur: { f: true, one: 'fleur', many: 'fleurs' }, coeur: { f: false, one: 'cœur', many: 'cœurs' } };
const sized = (obj, s) => { const o = SIZED[obj], le = o.f ? 'la' : 'le'; return s === 'M' ? `${le} ${o.one} de taille moyenne` : `${le} ${s === 'P' ? 'petit' : 'grand'}${o.f ? 'e' : ''} ${o.one}`; };
function size(levelCode, n, obj, choices, answer) {
  return base('D6', levelCode, n, `${levelCode}:${SIZE[answer].name}`, {
    mechanic_id: 'select_one', primary_objective: 'gra.size.recognize', target: SIZE[answer].target, object: obj,
    options: choices.split('').map(s => ({ id: s, size: s, label: SIZE[s].name })), accepted_answers: [answer],
    parent_instruction: `Montre-moi ${sized(obj, answer)}.`, correction: `Regarde, c’est ${sized(obj, answer)}.`
  });
}
function row(levelCode, n, obj, choices, answer) {
  const o = SIZED[obj], up = levelCode === 'G3O', e = o.f ? 'e' : '', du = o.f ? 'de la' : 'du', au = o.f ? 'à la' : 'au';
  const order = `${du} plus ${up ? 'petit' : 'grand'}${e} ${au} plus ${up ? 'grand' : 'petit'}${e}`;
  const names = { P: `petit${e}`, M: o.f ? 'moyenne' : 'moyen', G: `grand${e}` };
  return base('D6', levelCode, n, levelCode, {
    mechanic_id: 'select_one', primary_objective: 'gra.size.order', target: `ordre=${up ? 'croissant' : 'decroissant'}`, object: obj,
    options: choices.split(' / ').map(c => ({ id: c, row: c.split('-'), label: c.split('-').map(s => SIZE[s].name).join(', ') })), accepted_answers: [answer],
    parent_instruction: `Montre-moi les ${o.many} rangé${e}s ${order}.`,
    correction: `${cap(answer.split('-').map(s => names[s]).join(', '))} : ${o.f ? 'elles' : 'ils'} vont ${order}.`
  });
}
const D6_BANK = [
  size('G1', 1, 'baguette', 'PG', 'P'), size('G1', 2, 'flacon', 'PG', 'G'), size('G1', 3, 'fleur', 'PG', 'P'),
  size('G1', 4, 'baguette', 'PG', 'G'), size('G1', 5, 'flacon', 'PG', 'P'), size('G1', 6, 'fleur', 'PG', 'G'),
  size('G2', 7, 'baguette', 'PMG', 'P'), size('G2', 8, 'flacon', 'PMG', 'G'), size('G2', 9, 'fleur', 'PMG', 'M'), size('G2', 10, 'baguette', 'PMG', 'M'),
  size('G2', 11, 'fleur', 'PMG', 'G'), size('G2', 12, 'flacon', 'PMG', 'P'), size('G2', 13, 'flacon', 'PMG', 'M'),
  row('G3O', 14, 'baguette', 'P-M-G / P-G-M / G-M-P', 'P-M-G'), row('G3O', 15, 'flacon', 'M-P-G / G-M-P / P-M-G', 'P-M-G'), row('G3O', 16, 'fleur', 'G-P-M / P-M-G / G-M-P', 'P-M-G'),
  row('G3D', 17, 'baguette', 'G-M-P / G-P-M / P-M-G', 'G-M-P'), row('G3D', 18, 'flacon', 'M-G-P / P-M-G / G-M-P', 'G-M-P')
];
const D6_DEMO = [
  demo('D6-DEMO-G2', size('G2', 0, 'coeur', 'PMG', 'M'), { parent_instruction: 'Voici un petit cœur, un cœur de taille moyenne et un grand cœur. Montre-moi le cœur de taille moyenne.' }),
  demo('D6-DEMO-G3O', row('G3O', 0, 'coeur', 'P-M-G / G-M-P', 'P-M-G'), { parent_instruction: 'On suit la flèche : petit, moyen, grand. Montre-moi les cœurs rangés du plus petit au plus grand.' }),
  demo('D6-DEMO-G3D', row('G3D', 0, 'coeur', 'G-M-P / P-M-G', 'G-M-P'), { parent_instruction: 'On suit la flèche : grand, moyen, petit. Montre-moi les cœurs rangés du plus grand au plus petit.' })
];
const sizeProof = target => ({ notion: 'gra.size.recognize', target, modality: 'recognition' });
const D6_SKILLS = {
  'G1:petit': { evidence: sizeProof('size=small') }, 'G1:grand': { evidence: sizeProof('size=big') },
  'G2:petit': { requires: ['G1:petit'], fallback: ['G1:petit'] }, 'G2:grand': { requires: ['G1:grand'], fallback: ['G1:grand'] },
  'G2:moyen': { requires: ['G1:petit', 'G1:grand'], fallback: ['G1:petit', 'G1:grand'], demo: 'M04-D6-DEMO-G2', redemo: true },
  G3O: { requires: ['G2:petit', 'G2:grand', 'G2:moyen'], fallback: ['G2:petit', 'G2:grand', 'G2:moyen'], demo: 'M04-D6-DEMO-G3O' },
  G3D: { requires: ['G3O'], fallback: ['G3O'], demo: 'M04-D6-DEMO-G3D' }
};

const recognition = notion => ({ notion, modality: 'recognition' });
const manipulation = notion => ({ notion, modality: 'manipulation' });
/* Six défis dans l'ordre fixe, 3 items évalués chacun (18 au total). */
export const M04_CHALLENGES = [
  { id: 'D1', title: 'Les pierres magiques', mechanic: 'select_one', notions: ['for.recognize', 'tri.two_criteria'].map(recognition), bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS },
  { id: 'D2', title: 'Les guirlandes enchantées', mechanic: 'select_one', notions: [recognition('mot.continue')], bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS },
  { id: 'D3', title: 'L’ingrédient intrus', mechanic: 'select_one', notions: [recognition('log.intruder')], bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Les potions magiques', mechanic: 'select_one', notions: [recognition('num.count')], bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'Les assistants des fées', mechanic: 'place', notions: ['esp.on', 'esp.under', 'esp.next_to', 'esp.front', 'esp.behind', 'lan.instruction.two'].map(manipulation), bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'Les baguettes magiques', mechanic: 'select_one', notions: ['gra.size.recognize', 'gra.size.order'].map(recognition), bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
].map(c => ({ ...c, items: M04_ITEMS_PER_CHALLENGE }));

export const M04_TEXT = {
  intro: 'Au royaume des fées, la grande baguette magique a perdu ses pouvoirs ! Les pierres précieuses sont mélangées, les guirlandes enchantées sont abîmées et les petits animaux ne savent plus où ranger les ingrédients magiques. Aide Wonder Mila à remettre de l’ordre dans l’atelier des fées pour que la magie revienne dans le royaume !',
  end: 'Bravo ! Tout est à sa place. La grande baguette brille de nouveau et la magie revient au royaume ! Les fées remercient Wonder Mila.',
  realLife: [
    'Enfiler des perles en répétant deux couleurs.',
    'Chercher l’intrus parmi trois objets de la maison.',
    'Placer une peluche sur la table et une autre dessous.',
    'Ranger trois cuillères de la plus petite à la plus grande.'
  ]
};

export const allM04Items = () => M04_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
