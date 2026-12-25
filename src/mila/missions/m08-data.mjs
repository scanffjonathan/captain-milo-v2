// Wonder Mila — Mission 08 « Le spectacle des étoiles ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_08_Le_spectacle_des_etoiles_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les propositions sont mélangées à
// l'affichage. Paliers (`skills`) : voir mila-ladder.mjs. `climbAfter: 1` : une seule
// réussite suffit pour monter dans les défis 2, 4 et 5 (demande de plus de difficulté).
import { numberWord } from './m03-data.mjs';
import { enumerate } from './m07-data.mjs';

export const M08_ID = 'mila-m08';
export const M08_CONTENT_VERSION = 1;
export const M08_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M08_LEVELS = { R: 1, S1: 1, S2: 2, S3: 3, S4: 4, S5: 4, G1: 1, G2: 2, G3: 3, G4: 3, G5: 4, T1: 1, T2: 2, T3: 3, T4: 4, I1: 1, I2: 2, I3: 3, I4: 3, V1: 1, V2: 2, V3: 3, V4: 3, L1: 1, L2: 2, L3: 3, L4: 3 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M08-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M08_CONTENT_VERSION, level: M08_LEVELS[levelCode], level_code: levelCode, skill: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M08-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- D1 et D6 : suites ----------
   Motif : le plus court groupe qui se répète. */
const NAMES = { r: 'rouge', b: 'bleu', j: 'jaune', v: 'vert', o: 'orange', i: 'violet', E: 'étoile', C: 'cœur', F: 'fleur', L: 'lune' };
export const elementName = id => NAMES[id];
const motifOf = seq => { for (let n = 1; n <= seq.length; n++) if (seq.every((x, i) => x === seq[i % n])) return seq.slice(0, n); return seq; };
/* « Rouge, bleu. Rouge, bleu. » : la suite dite groupe par groupe. */
const sayGroups = (seq, motif) => Array.from({ length: Math.ceil(seq.length / motif.length) }, (_, i) => `${cap(seq.slice(i * motif.length, (i + 1) * motif.length).map(elementName).join(', '))}.`).join(' ');
const cards = list => [...list].map(id => ({ id, label: elementName(id) }));
const patternOf = motif => (motif.length === 2 ? 'AB' : motif[0] === motif[1] ? 'AAB' : motif[1] === motif[2] ? 'ABB' : 'ABC');
/* Élément posé qui n'existe pas dans la suite : il est nommé avant de dire la suite. */
export function suiteCorrection(item, answer = []) {
  const foreign = [...new Set(answer.filter(id => !item.motif.includes(id)))].map(id => `${/^[Eo]/.test(id) ? 'd’' : 'de '}${elementName(id)}`);
  return `${foreign.length ? `Il n’y a pas ${foreign.join(' ni ')} dans ${item.scene === 'carpet' ? 'ce tapis' : 'cette guirlande'}. ` : ''}${item.correction}`;
}

const COPY = 'Regarde le tapis du haut. Fais le même en dessous.', CONTINUE = 'Regarde les couleurs du tapis. Continue-le jusqu’à la scène.';
const D1_TARGET = { S1: 'modèle visible, six couleurs', R: 'modèle visible, quatre couleurs', S2: 'suite AB, deux à poser', S3: 'suite AB, trois ou quatre à poser', S4: 'suite AAB ou ABB, à poser', S5: 'suite ABC, à poser' };
function d1(levelCode, n, shown, proposed, put) {
  const copy = ['S1', 'R'].includes(levelCode), seen = [...shown], expected = [...put], full = copy ? expected : [...seen, ...expected], motif = motifOf(full);
  return base('D1', levelCode, n, {
    mechanic_id: 'fill_row', scene: 'carpet', primary_objective: copy ? 'mot.copy' : 'mot.continue', modality: copy ? 'reproduction' : 'manipulation', target: D1_TARGET[levelCode], object: motif.join(''),
    ...(copy ? { model: seen } : {}), row: [...(copy ? [] : seen), ...expected.map(() => null)], expected, full, motif, cards: cards(proposed),
    parent_instruction: copy ? COPY : CONTINUE, correction: sayGroups(full, motif)
  });
}
const D1_BANK = [
  d1('S1', 1, 'rbrbrb', 'jbr', 'rbrbrb'), d1('S1', 2, 'jvjvjv', 'rvj', 'jvjvjv'), d1('S1', 3, 'bjbjbj', 'vbj', 'bjbjbj'),
  d1('S1', 4, 'vrvrvr', 'rvb', 'vrvrvr'), d1('S1', 5, 'brbrbr', 'vbr', 'brbrbr'), d1('S1', 6, 'rjrjrj', 'brj', 'rjrjrj'),
  d1('S2', 7, 'jbjb', 'rjb', 'jb'), d1('S2', 8, 'rvrv', 'jvr', 'rv'), d1('S2', 9, 'vbvbv', 'bvj', 'bv'),
  d1('S2', 10, 'jrjrj', 'rvj', 'rj'), d1('S2', 11, 'bvbv', 'rbv', 'bv'), d1('S2', 12, 'rbrbr', 'rbj', 'br'),
  d1('S3', 13, 'jvjv', 'rbvj', 'jvjv'), d1('S3', 14, 'brbrb', 'vrbj', 'rbr'), d1('S3', 15, 'vjvj', 'jrbv', 'vjvj'),
  d1('S3', 16, 'rjrjr', 'rjbv', 'jrj'), d1('S3', 17, 'bjbj', 'bjvr', 'bjbj'), d1('S3', 18, 'vrvrv', 'bjvr', 'rvr'),
  d1('S4', 19, 'rrbrrb', 'jbr', 'rrb'), d1('S4', 20, 'jjvjjv', 'bjv', 'jjv'), d1('S4', 21, 'bbjbbj', 'jrb', 'bbj'),
  d1('S4', 22, 'vrrvrr', 'vrj', 'vrr'), d1('S4', 23, 'bjjbjj', 'vjb', 'bjj'), d1('S4', 24, 'rvvrvv', 'bvr', 'rvv'),
  d1('S5', 25, 'rbjrbj', 'bvrj', 'rbj'), d1('S5', 26, 'vjrvjr', 'rjbv', 'vjr'), d1('S5', 27, 'bvrbvr', 'vrbj', 'bvr'),
  d1('S5', 28, 'jbvjbv', 'jvbr', 'jbv'), d1('R', 29, 'rjrj', 'jr', 'rjrj'), d1('R', 30, 'vbvb', 'bv', 'vbvb'),
  d1('R', 31, 'jbjb', 'bj', 'jbjb'), d1('R', 32, 'rvrv', 'vr', 'rvrv')
];
const D1_DEMO = [
  demo('D1-DEMO-S1', d1('S1', 0, 'ioio', 'oi', 'ioio'), { parent_instruction: 'Violet, orange, violet, orange. Fais le même tapis en dessous, puis touche la coche.' }),
  demo('D1-DEMO-S2', d1('S2', 0, 'oioi', 'io', 'oi'), { parent_instruction: 'Orange, violet, orange, violet… et après ? Orange, violet. Pose-les, puis touche la coche.' })
];
const D1_SKILLS = {
  S1: { fallback: ['R'], demo: 'M08-D1-DEMO-S1' }, S2: { requires: ['S1'], fallback: ['S1'], demo: 'M08-D1-DEMO-S2' }, S3: { requires: ['S2'], fallback: ['S2'] },
  S4: { requires: ['S3'], fallback: ['S3'] }, S5: { requires: ['S3'], fallback: ['S3'] }, R: { reserve: true }
};

/* ---------- D2 — Le goûter des artistes ---------- */
const FOODS = { 'petit gâteau': ['petits gâteaux', false], biscuit: ['biscuits', false], fraise: ['fraises', true], pomme: ['pommes', true], 'étoile': ['étoiles', true] };
export const UNICORNS = ['rose', 'bleue', 'jaune'];
export const foodCount = (food, n) => (n ? `${numberWord(n, FOODS[food][1])} ${n > 1 ? FOODS[food][0] : food}` : `pas ${/^[é]/.test(food) ? 'd’' : 'de '}${food}`);
function d2(levelCode, n, food, reserve, give) {
  const guests = UNICORNS.slice(0, give.length), each = give.every(x => x === give[0]);
  return base('D2', levelCode, n, {
    mechanic_id: 'distribute', parts: true, object: food, destinations: guests.map(id => ({ id, kind: 'licorne' })), reserve, expected: Object.fromEntries(guests.map((id, i) => [id, give[i]])),
    ...(levelCode === 'R' ? { primary_objective: 'num.one_to_one', target: '' } : each ? { primary_objective: 'num.make', target: `n=${give[0]}` } : { primary_objective: 'lan.instruction.two', target: `${numberWord(give.length)} quantités` }),
    parent_instruction: each ? `Donne ${foodCount(food, give[0])} à chaque licorne.` : `Donne ${enumerate(guests.map((id, i) => `${foodCount(food, give[i])} à la licorne ${id}`))}.`,
    correction: each ? `Chaque licorne doit avoir ${foodCount(food, give[0])}.` : `${cap(enumerate(guests.map((id, i) => `${foodCount(food, give[i])} pour la licorne ${id}`)))}.`
  });
}
/* Assiette par assiette, les deux premiers écarts. */
export const snackCorrection = (item, answer) => item.destinations.filter(({ id }) => (answer[id] || 0) !== item.expected[id]).slice(0, 2).map(({ id }) => { const n = answer[id] || 0; return `La licorne ${id} ${n ? 'a' : 'n’a'} ${foodCount(item.object, n)}. Il lui en faut ${numberWord(item.expected[id], FOODS[item.object][1])}.`; }).join(' ');
const D2_BANK = [
  d2('G1', 1, 'petit gâteau', 8, [2, 2]), d2('G1', 2, 'fraise', 7, [2, 2]),
  d2('G1', 3, 'biscuit', 9, [2, 2]), d2('G1', 4, 'pomme', 8, [2, 2]),
  d2('G2', 5, 'petit gâteau', 10, [2, 2, 2]), d2('G2', 6, 'fraise', 11, [2, 2, 2]),
  d2('G2', 7, 'biscuit', 9, [2, 2, 2]), d2('G2', 8, 'pomme', 10, [2, 2, 2]),
  d2('G3', 9, 'fraise', 9, [2, 3]), d2('G3', 10, 'petit gâteau', 8, [3, 1]),
  d2('G3', 11, 'biscuit', 7, [1, 2]), d2('G3', 12, 'pomme', 10, [3, 2]),
  d2('G3', 13, 'fraise', 9, [1, 3]), d2('G3', 14, 'biscuit', 8, [2, 1]),
  d2('G4', 15, 'petit gâteau', 13, [3, 3, 3]), d2('G4', 16, 'fraise', 12, [3, 3, 3]),
  d2('G4', 17, 'biscuit', 14, [3, 3, 3]), d2('G5', 18, 'pomme', 10, [1, 2, 3]),
  d2('G5', 19, 'petit gâteau', 11, [2, 3, 1]), d2('G5', 20, 'fraise', 10, [3, 1, 2]),
  d2('G5', 21, 'biscuit', 12, [2, 1, 3]), d2('R', 22, 'petit gâteau', 4, [1, 1]),
  d2('R', 23, 'fraise', 5, [1, 1]), d2('R', 24, 'biscuit', 6, [1, 1, 1])
];
const D2_DEMO = [demo('D2-DEMO', d2('G1', 0, 'étoile', 6, [2, 2]), { parent_instruction: 'Deux étoiles pour la licorne rose, deux étoiles pour la licorne bleue. Il en reste, et c’est normal. Touche la coche.' })];
const D2_SKILLS = {
  G1: { fallback: ['R'], demo: 'M08-D2-DEMO', ownDemo: true, evidence: { notion: 'num.make', target: 'n=2', modality: 'manipulation' } },
  G2: { requires: ['G1'], fallback: ['G1'], demo: 'M08-D2-DEMO', ownDemo: true }, G3: { requires: ['G2'], fallback: ['G1'] }, G4: { requires: ['G3'], fallback: ['G2'] }, G5: { requires: ['G3'], fallback: ['G3'] }, R: { reserve: true }
};

/* ---------- D3 — Les costumes ----------
   Lignes : couleurs ; colonnes : sortes. « Cb » : cape bleue. E et K : étoile et cœur, réservés à la démonstration. */
const COSTUMES = { H: ['chapeau', 'le', 'les chapeaux'], C: ['cape', 'la', 'les capes'], S: ['chaussons', 'les', 'les chaussons'], E: ['étoile', 'l’', 'les étoiles'], K: ['cœur', 'le', 'les cœurs'] };
const FEMININE = { r: 'rouge', b: 'bleue', j: 'jaune', v: 'verte', i: 'violette' };
export const costumeName = ([thing, color]) => `${COSTUMES[thing][0]} ${'CE'.includes(thing) ? FEMININE[color] : NAMES[color]}${thing === 'S' ? 's' : ''}`;
const theCostume = id => `${COSTUMES[id[0]][1]}${id[0] === 'E' ? '' : ' '}${costumeName(id)}`;
const zoneId = (row, column) => `case-${row + 1}-${column + 1}`;
const goes = id => (id[0] === 'S' ? 'vont' : 'va');
function d3(levelCode, n, rows, columns, given, choices = '') {
  const pieces = given.split(' '), common = { scene: 'wardrobe', object: `${rows} ${columns} ${given}`, rows: [...rows], columns: [...columns] }, kinds = columns.split('');
  if (levelCode === 'T4') return base('D3', levelCode, n, {
    ...common, mechanic_id: 'select_one', primary_objective: 'tri.two_criteria', target: 'tableau, objet manquant', hole: given,
    options: choices.split(' ').map(id => ({ id, label: costumeName(id) })), accepted_answers: [given], parent_instruction: 'Regarde bien le portant. Quel costume va dans la case vide ?',
    correction: `Cette ligne est ${FEMININE[given[1]]}, et dans cette colonne, il y a ${COSTUMES[given[0]][2]}. Il faut ${theCostume(given)}.`
  });
  // R : une seule question, la sorte. Un dépôt suffit, sans coche.
  if (levelCode === 'R') return base('D3', levelCode, n, {
    ...common, mechanic_id: 'place', primary_objective: 'tri.category', target: 'sorte de costume', costume: given, object: { id: given, label: costumeName(given) },
    zones: kinds.map((k, i) => ({ id: `colonne-${i + 1}`, kind: k, label: `colonne : ${COSTUMES[k][2]}` })), accepted_answers: [`colonne-${columns.indexOf(given[0]) + 1}`],
    parent_instruction: 'Range ce costume avec les mêmes costumes.', correction: `${cap(theCostume(given))} ${goes(given)} avec ${COSTUMES[given[0]][2]}.`
  });
  return base('D3', levelCode, n, {
    ...common, mechanic_id: 'place_many', complete: true, primary_objective: 'tri.two_criteria', target: `tableau ${rows.length} × ${columns.length}, couleur ou sorte répétée`,
    pieces: pieces.map(id => ({ id, kind: id, label: costumeName(id) })),
    zones: rows.split('').flatMap((color, r) => kinds.map((thing, c) => ({ id: zoneId(r, c), kind: thing + color, label: `case : ${costumeName(thing + color)}` }))),
    expected: Object.fromEntries(pieces.map(id => [zoneId(rows.indexOf(id[1]), columns.indexOf(id[0])), id])),
    parent_instruction: 'Regarde la couleur, puis le costume. Où ranges-tu ces costumes ?', correction: 'Regarde la couleur, puis le costume.'
  });
}
/* Ce qui n'allait pas : la ligne (couleur) ou la colonne (sorte). */
export const wardrobeCorrection = relations => relations.filter(r => !r.correct).slice(0, 2).map(({ object: id, error }) => {
  const line = `sur la ligne ${FEMININE[id[1]]}`, column = `avec ${COSTUMES[id[0]][2]}`;
  return `${cap(theCostume(id))} ${goes(id)} ${error === 'couleur' ? line : error === 'sorte' ? column : `${line}, ${column}`}.`;
}).join(' ');
const D3_BANK = [
  d3('T1', 1, 'rb', 'HC', 'Hr Cr'), d3('T1', 2, 'jr', 'CS', 'Cj Cr'), d3('T1', 3, 'bj', 'SH', 'Hb Sb'),
  d3('T1', 4, 'rj', 'HS', 'Sr Sj'), d3('T1', 5, 'br', 'CH', 'Cr Hr'), d3('T1', 6, 'jb', 'SC', 'Sb Sj'),
  d3('T2', 7, 'rb', 'HCS', 'Cr Sr'), d3('T2', 8, 'jb', 'CSH', 'Hj Cj'), d3('T2', 9, 'br', 'SHC', 'Sb Hb'),
  d3('T2', 10, 'rj', 'CHS', 'Sj Cj'), d3('T2', 11, 'bj', 'HSC', 'Cb Hb'), d3('T2', 12, 'jr', 'SCH', 'Hr Sr'),
  d3('T3', 13, 'rbj', 'HCS', 'Hb Sb Sj'), d3('T3', 14, 'jrb', 'CSH', 'Cr Hr Cb'), d3('T3', 15, 'bjr', 'SHC', 'Hj Cj Hr'),
  d3('T3', 16, 'rjb', 'CHS', 'Sr Cr Sb'), d3('T3', 17, 'brj', 'HSC', 'Cj Hj Cb'), d3('T3', 18, 'jbr', 'SCH', 'Sb Hb Sr'),
  d3('T4', 19, 'rbj', 'HCS', 'Cb', 'Hr Sb Cj Cb Hb Cr'), d3('T4', 20, 'jrb', 'CSH', 'Hj', 'Hj Cr Hb Cj Sj Hr'), d3('T4', 21, 'bjr', 'SHC', 'Sr', 'Sj Hr Sr Sb Hb Cr'),
  d3('T4', 22, 'rjb', 'CHS', 'Hb', 'Cr Sb Hb Cb Hr Hj'), d3('T4', 23, 'brj', 'HSC', 'Sj', 'Sj Cj Hr Sb Hj Sr'), d3('T4', 24, 'jbr', 'SCH', 'Cr', 'Cj Cr Cb Sr Hb Hr'),
  d3('R', 25, '', 'HCS', 'Sr'), d3('R', 26, '', 'CSH', 'Cb'), d3('R', 27, '', 'SHC', 'Hj'),
  d3('R', 28, '', 'CHS', 'Cr')
];
const D3_DEMO = [demo('D3-DEMO', d3('T1', 0, 'vi', 'EK', 'Kv'), { parent_instruction: 'Il est vert : c’est cette ligne. C’est un cœur : c’est cette colonne. Ils se croisent ici. Range-le, puis touche la coche.' })];
const D3_SKILLS = {
  T1: { fallback: ['R'], demo: 'M08-D3-DEMO' }, T2: { requires: ['T1'], fallback: ['T1'] }, T3: { requires: ['T2'], fallback: ['T2'] }, T4: { requires: ['T3'], fallback: ['T3'] }, R: { reserve: true }
};

/* ---------- D4 — Le défilé ----------
   Tailles numérotées de la plus petite à la plus grande, jamais affichées. */
const PARADE = { licorne: ['La licorne', 'la'], poney: ['Le poney', 'le'], lapin: ['Le lapin', 'le'], chien: ['Le chien', 'le'], canard: ['Le canard', 'le'], chat: ['Le chat', 'le'], 'cœur': ['Le cœur', 'le'] };
export const SIZES = { 3: [.4, .65, 1], 4: [.4, .54, .74, 1], 5: [.4, .5, .63, .8, 1] };
const D4_TARGET = { R: 'une place parmi trois', I1: 'une place parmi quatre', I2: 'une place parmi cinq', I3: 'deux places parmi cinq', I4: 'une place parmi cinq, ordre décroissant' };
function d4(levelCode, n, animal, row, late, full) {
  const f = animal === 'licorne', down = levelCode === 'I4', small = f ? 'la plus petite' : 'plus petit', big = f ? 'la plus grande' : 'plus grand';
  const way = down ? (f ? `de ${big} à ${small}` : `du ${big} au ${small}`) : f ? `de ${small} à ${big}` : `du ${small} au ${big}`, two = late.length > 1;
  return base('D4', levelCode, n, {
    mechanic_id: 'insert', primary_objective: 'gra.size.order', target: D4_TARGET[levelCode], object: animal, row: [...row], late: [...late], expected: [...full], descending: down,
    cards: [...full].sort().map(id => ({ id, label: `taille ${id}`, size: SIZES[full.length][id - 1] })),
    parent_instruction: two ? `Deux ${animal}s sont en retard. Mets-les à leur place dans le défilé, ${way}.` : `${PARADE[animal][0]} est en retard. Mets-${PARADE[animal][1]} à sa place dans le défilé, ${way}.`,
    correction: `Le défilé va ${way}.`
  });
}
/* Le retardataire mal placé, comparé à ses vrais voisins. */
export function paradeCorrection(item, relations) {
  const wrong = relations.filter(r => !r.correct), f = item.object === 'licorne', he = f ? 'Elle' : 'Il', big = f ? 'grande' : 'grand', small = f ? 'petite' : 'petit', one = f ? 'celle' : 'celui';
  if (!wrong.length) return item.correction;
  if (wrong.length > 1) return `Regarde bien les tailles. ${item.correction}`;
  const i = item.expected.indexOf(wrong[0].object), [before, after] = item.descending ? [small, big] : [big, small];
  const left = `plus ${before} que ${one}-ci`, right = `plus ${after} que ${one}-là`;
  if (i === 0) return `${he} est ${f ? 'la' : 'le'} plus ${item.descending ? big : small} : ${he.toLowerCase()} va au début.`;
  if (i === item.expected.length - 1) return `${he} est ${f ? 'la' : 'le'} plus ${item.descending ? small : big} : ${he.toLowerCase()} va à la fin.`;
  return `${he} est ${left}, et ${right}.`;
}
const D4_BANK = [
  d4('I1', 1, 'licorne', '134', '2', '1234'), d4('I1', 2, 'lapin', '124', '3', '1234'), d4('I1', 3, 'chien', '234', '1', '1234'),
  d4('I1', 4, 'poney', '123', '4', '1234'), d4('I1', 5, 'chat', '134', '2', '1234'), d4('I1', 6, 'canard', '124', '3', '1234'),
  d4('I2', 7, 'poney', '1245', '3', '12345'), d4('I2', 8, 'licorne', '1235', '4', '12345'), d4('I2', 9, 'chat', '1345', '2', '12345'),
  d4('I2', 10, 'lapin', '1234', '5', '12345'), d4('I2', 11, 'canard', '1245', '3', '12345'), d4('I2', 12, 'chien', '2345', '1', '12345'),
  d4('I3', 13, 'chien', '135', '24', '12345'), d4('I3', 14, 'canard', '245', '13', '12345'), d4('I3', 15, 'licorne', '124', '35', '12345'),
  d4('I3', 16, 'poney', '145', '23', '12345'), d4('I3', 17, 'lapin', '125', '34', '12345'), d4('I4', 18, 'chat', '5431', '2', '54321'),
  d4('I4', 19, 'licorne', '5421', '3', '54321'), d4('I4', 20, 'chien', '5321', '4', '54321'), d4('I4', 21, 'poney', '5421', '3', '54321'),
  d4('R', 22, 'lapin', '13', '2', '123'), d4('R', 23, 'licorne', '12', '3', '123'), d4('R', 24, 'canard', '23', '1', '123'),
  d4('R', 25, 'chien', '13', '2', '123')
];
const D4_DEMO = [demo('D4-DEMO', d4('R', 0, 'cœur', '13', '2', '123'), { parent_instruction: 'Ce cœur est plus grand que celui-ci, et plus petit que celui-là. Glisse-le entre les deux, puis touche la coche.' })];
const D4_SKILLS = {
  I1: { fallback: ['R'], demo: 'M08-D4-DEMO', ownDemo: true, evidence: { notion: 'gra.size.order', modality: 'manipulation' } },
  I2: { requires: ['I1'], fallback: ['I1'], demo: 'M08-D4-DEMO', ownDemo: true }, I3: { requires: ['I2'], fallback: ['I2'] }, I4: { requires: ['I2'], fallback: ['I2'] }, R: { reserve: true }
};

/* ---------- D5 — Le rideau magique ---------- */
const LOOK = 'Regarde bien les artistes. Quand tu es prête, touche le rideau.', WHO = 'Qui a disparu ?', WHO_TWO = 'Deux artistes ont disparu. Lesquels ?';
const theArtist = who => (/^[ée]/.test(who) ? `l’${who}` : `${['tortue'].includes(who) ? 'la' : 'le'} ${who}`);
const D5_TARGET = { R: 'un disparu parmi trois', V1: 'un disparu parmi quatre', V2: 'un disparu parmi cinq', V3: 'un disparu parmi six, places changées', V4: 'deux disparus parmi cinq' };
function d5(levelCode, n, artists, gone, choices) {
  const stage = artists.split(' '), away = gone.split(' '), left = stage.filter(who => !away.includes(who));
  return base('D5', levelCode, n, {
    mechanic_id: 'vanish', primary_objective: 'log.recall', modality: 'recognition', target: D5_TARGET[levelCode], object: gone, artists: stage, gone: away, expected: away,
    // V3 : ceux qui restent changent tous de place ; ailleurs, la place du disparu reste vide.
    after: levelCode === 'V3' ? [3, 0, 4, 1, 2].map(i => left[i]) : stage.map(who => (away.includes(who) ? null : who)),
    options: choices.split(' ').map(id => ({ id, label: id })), look_instruction: LOOK, ask_instruction: away.length > 1 ? WHO_TWO : WHO,
    parent_instruction: `${LOOK} ${away.length > 1 ? WHO_TWO : WHO}`, correction: away.length > 1 ? `${cap(enumerate(away.map(theArtist)))} ont disparu.` : `C’est ${theArtist(away[0])} qui a disparu.`
  });
}
const D5_BANK = [
  d5('V1', 1, 'poussin éléphant lapin canard', 'lapin', 'chien tortue lapin'),
  d5('V1', 2, 'hérisson éléphant tortue lapin', 'éléphant', 'chat éléphant canard'),
  d5('V1', 3, 'éléphant poussin chat lapin', 'chat', 'chat kangourou canard'),
  d5('V1', 4, 'chat poussin canard kangourou', 'canard', 'poney canard chien'),
  d5('V1', 5, 'lapin chien tortue poussin', 'chien', 'chien hérisson kangourou'),
  d5('V1', 6, 'poney chien tortue hérisson', 'hérisson', 'canard hérisson kangourou'),
  d5('V2', 7, 'poussin kangourou tortue chien chat', 'chat', 'poney hérisson chat éléphant'),
  d5('V2', 8, 'canard lapin hérisson kangourou chat', 'canard', 'canard poney tortue éléphant'),
  d5('V2', 9, 'poney canard poussin tortue éléphant', 'poney', 'lapin kangourou poney hérisson'),
  d5('V2', 10, 'éléphant kangourou poney tortue hérisson', 'éléphant', 'chat éléphant poussin chien'),
  d5('V2', 11, 'chien éléphant chat kangourou lapin', 'kangourou', 'tortue kangourou canard poney'),
  d5('V2', 12, 'chien canard chat tortue lapin', 'lapin', 'hérisson lapin poney éléphant'),
  d5('V3', 13, 'poney kangourou chat poussin canard hérisson', 'hérisson', 'tortue éléphant chien hérisson'),
  d5('V3', 14, 'chien poney canard lapin kangourou poussin', 'canard', 'tortue canard hérisson éléphant'),
  d5('V3', 15, 'éléphant poney chat hérisson chien poussin', 'chat', 'canard lapin chat kangourou'),
  d5('V3', 16, 'lapin poussin hérisson chien chat kangourou', 'poussin', 'poney poussin éléphant tortue'),
  d5('V3', 17, 'éléphant tortue poney canard kangourou poussin', 'kangourou', 'chien hérisson lapin kangourou'),
  d5('V3', 18, 'chat chien canard lapin éléphant poney', 'poney', 'kangourou poussin poney tortue'),
  d5('V4', 19, 'lapin hérisson tortue chien chat', 'tortue hérisson', 'poussin hérisson canard éléphant tortue'),
  d5('V4', 20, 'canard chat tortue lapin éléphant', 'tortue éléphant', 'éléphant kangourou chien tortue poney'),
  d5('V4', 21, 'poney tortue éléphant chien lapin', 'chien éléphant', 'poussin chien kangourou éléphant canard'),
  d5('V4', 22, 'chien poussin hérisson chat poney', 'poney chien', 'lapin éléphant kangourou poney chien'),
  d5('R', 23, 'tortue chien kangourou', 'chien', 'lapin chien canard'),
  d5('R', 24, 'chien poney tortue', 'poney', 'poussin poney chat'),
  d5('R', 25, 'lapin kangourou poussin', 'lapin', 'lapin canard hérisson'),
  d5('R', 26, 'poney chat éléphant', 'chat', 'kangourou chat lapin')
];
const D5_DEMO = [demo('D5-DEMO', d5('R', 0, 'ballon étoile cœur', 'étoile', 'cadeau étoile fleur'), { look_instruction: 'Un ballon, une étoile, un cœur. Regarde bien, puis touche le rideau.', ask_instruction: 'L’étoile a disparu ! Touche-la.', parent_instruction: 'Un ballon, une étoile, un cœur. Regarde bien, puis touche le rideau. L’étoile a disparu ! Touche-la.', correction: 'C’est l’étoile qui a disparu.' })];
const D5_SKILLS = {
  V1: { fallback: ['R'], demo: 'M08-D5-DEMO' }, V2: { requires: ['V1'], fallback: ['V1'] }, V3: { requires: ['V2'], fallback: ['V2'] }, V4: { requires: ['V2'], fallback: ['V2'] }, R: { reserve: true }
};

/* ---------- D6 — Les lampions ----------
   « _ » : un lampion tombé. Tous les lampions ont la même couleur. */
const D6_TARGET = { R: 'un trou, suite AB', L1: 'un trou, suite AB', L2: 'deux trous, suite AB', L3: 'deux trous, suite AAB ou ABB', L4: 'deux trous, suite ABC' };
function d6(levelCode, n, garland, proposed, put) {
  const row = [...garland].map(x => (x === '_' ? null : x)), expected = [...put], rest = [...expected], full = row.map(x => x ?? rest.shift()), motif = motifOf(full);
  return base('D6', levelCode, n, {
    mechanic_id: 'fill_row', scene: 'lanterns', primary_objective: 'mot.complete_gap', modality: 'manipulation', target: D6_TARGET[levelCode], object: garland, pattern: patternOf(motif),
    row, expected, full, motif, cards: cards(proposed),
    parent_instruction: expected.length > 1 ? 'Deux lampions sont tombés. Remets ceux qui manquent.' : 'Un lampion est tombé. Remets celui qui manque.', correction: sayGroups(full, motif)
  });
}
const D6_BANK = [
  d6('L1', 1, 'ECE_EC', 'ECF', 'C'), d6('L1', 2, 'FL_LFL', 'LFE', 'F'), d6('L1', 3, 'CFCFC_C', 'FCL', 'F'),
  d6('L1', 4, 'LELE_E', 'CLE', 'L'), d6('L1', 5, 'CLC_CLC', 'LCF', 'L'), d6('L2', 6, 'FEF_FE_E', 'CFE', 'EF'),
  d6('L2', 7, 'LC_CL_LC', 'LCE', 'LC'), d6('L2', 8, 'EFEF__EF', 'ELF', 'EF'), d6('L2', 9, 'CEC__ECE', 'ECL', 'EC'),
  d6('L2', 10, 'FL_LFLF_', 'FCL', 'FL'), d6('L2', 11, 'LELEL__E', 'LFE', 'EL'), d6('L3', 12, 'EEFEE__EF', 'CEF', 'FE'),
  d6('L3', 13, 'CLL_LLC_L', 'LCF', 'CL'), d6('L3', 14, 'FFCF_CFF_', 'FLC', 'FC'), d6('L3', 15, 'LEEL_E_EE', 'ECL', 'EL'),
  d6('L3', 16, 'CCL_C_CCL', 'ELC', 'CL'), d6('L4', 17, 'EFCE_C_FC', 'CFLE', 'FE'), d6('L4', 18, 'LCE_CELC_', 'ECLF', 'LE'),
  d6('L4', 19, 'FLCFL_F_C', 'FCLE', 'CL'), d6('L4', 20, 'CELC__CEL', 'EFLC', 'EL'), d6('R', 21, 'CEC_CE', 'EC', 'E'),
  d6('R', 22, 'LFLF_F', 'FL', 'L'), d6('R', 23, 'ELE_EL', 'EL', 'L'), d6('R', 24, 'FCFC_C', 'FC', 'F')
];
const D6_DEMO = [demo('D6-DEMO', d6('L1', 0, 'FEF_FE', 'FE', 'E'), { parent_instruction: 'Fleur, étoile, fleur… il manque l’étoile ! Remets-la, puis touche la coche.' })];
const D6_SKILLS = {
  L1: { fallback: ['R'], demo: 'M08-D6-DEMO' }, L2: { requires: ['L1'], fallback: ['L1'] }, L3: { requires: ['L2'], fallback: ['L2'] }, L4: { requires: ['L2'], fallback: ['L2'] }, R: { reserve: true }
};

const manipulation = notion => ({ notion, modality: 'manipulation' }), recognition = notion => ({ notion, modality: 'recognition' });
/* `skipReview` : si « constituer deux » est déjà réussi ailleurs, le goûter commence à trois licornes. */
export const M08_CHALLENGES = [
  { id: 'D1', title: 'Le tapis', mechanic: 'fill_row', notions: [{ notion: 'mot.copy', modality: 'reproduction' }, manipulation('mot.continue')], bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS },
  { id: 'D2', title: 'Le goûter des artistes', mechanic: 'distribute', notions: ['num.make', 'lan.instruction.two', 'num.one_to_one'].map(manipulation), bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS, skipReview: true, climbAfter: 1 },
  { id: 'D3', title: 'Les costumes', mechanic: 'place_many', notions: [manipulation('tri.two_criteria'), recognition('tri.two_criteria'), manipulation('tri.category')], bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Le défilé', mechanic: 'insert', notions: [manipulation('gra.size.order')], bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS, climbAfter: 1 },
  { id: 'D5', title: 'Le rideau magique', mechanic: 'vanish', notions: [recognition('log.recall')], bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS, climbAfter: 1 },
  { id: 'D6', title: 'Les lampions', mechanic: 'fill_row', notions: [manipulation('mot.complete_gap')], bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
];

export const M08_TEXT = {
  intro: 'Ce soir, les licornes donnent un grand spectacle sous les étoiles. Mais hop ! Un coup de vent a tout mélangé dans les coulisses. Wonder Mila arrive : elle va tout remettre en place avant le lever du rideau. Tu viens l’aider ?',
  end: 'Bravo ! Le rideau se lève, les licornes dansent et tout le monde applaudit. Pour remercier Wonder Mila, elles lui offrent un sifflet magique, à porter autour du cou.',
  realLife: [
    'Continuer une suite avec des perles ou des cubes : deux rouges, un bleu, deux rouges…',
    'Donner deux biscuits à chaque personne à table, et regarder ce qui reste.',
    'Trier les chaussettes par couleur, puis par taille.',
    'Ranger cinq peluches de la plus petite à la plus grande, puis en ajouter une.',
    'Poser quatre objets, les nommer ensemble, en cacher un : lequel a disparu ?'
  ]
};

export const allM08Items = () => M08_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
