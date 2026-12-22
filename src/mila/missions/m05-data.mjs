// Wonder Mila — Mission 05 « Le collier de la sirène ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_05_Le_collier_de_la_sirene_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les options et les objets à
// ranger sont mélangés à l'affichage. Paliers (`skills`) : voir mila-ladder.mjs.
import { numberWord } from './m03-data.mjs';

export const M05_ID = 'mila-m05';
export const M05_CONTENT_VERSION = 1;
export const M05_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
export const M05_LEVELS = { R: 1, RT: 1, L1: 1, H1: 2, L2: 2, L3: 3, H2: 3, C1: 1, A1: 2, S1: 2, A2: 3, S2: 3, X4: 4, X5: 5, T3A: 1, T3: 2, DA: 3, D: 4, 'V-sur': 1, 'V-côté': 1, B1: 2, B2: 3, B3: 4, AB: 1, T: 2, ABC: 2, TAAB: 3, TABB: 3, B2T: 1, H3A: 2, H3: 3 };

const base = (challenge, levelCode, n, skill, extra) => ({
  item_id: `M05-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M05_CONTENT_VERSION, level: M05_LEVELS[challenge === 'D6' && levelCode === 'B2' ? 'B2T' : levelCode], level_code: levelCode, skill,
  mode: 'independent_action', secondary_notions: [],
  ...(['R', 'RT'].includes(levelCode) ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M05-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- D1 — Les rubans et les tours ----------
   `size` = part de la longueur maximale ; `thick` = dessin épais (piège L3). */
const MEASURED = { ruban: ['le ruban', false], corde: ['la corde', true], anguille: ['l’anguille', true], baton: ['le bâton', false], tour: ['la tour', true], algue: ['l’algue', true], mat: ['le mât', false] };
const LENGTHS = { L1: { C: 0.45, L: 1 }, L2: { C: 0.35, M: 0.65, L: 1 }, L3: { C: 0.45, L: 1 }, R: { C: 0.25, L: 1 }, H1: { B: 0.45, H: 1 }, H2: { B: 0.35, M: 0.65, H: 1 }, RH: { B: 0.25, H: 1 } };
const SIZE_NAMES = { C: 'court', M: 'moyen', L: 'long', B: 'bas', H: 'haut' };
function d1(levelCode, n, object, choices, answer) {
  const [the, f] = MEASURED[object], word = SIZE_NAMES[answer[0]], vertical = ['bas', 'haut'].includes(word);
  const most = `${the} ${f ? 'la' : 'le'} plus ${{ long: f ? 'longue' : 'long', court: f ? 'courte' : 'court', haut: f ? 'haute' : 'haut', bas: f ? 'basse' : 'bas' }[word]}`;
  const scale = LENGTHS[levelCode === 'R' && vertical ? 'RH' : levelCode];
  return base('D1', levelCode, n, `${levelCode}:${word}`, {
    mechanic_id: 'select_one', primary_objective: vertical ? 'gra.height' : 'gra.length', target: word, object, vertical,
    options: choices.split(',').map(id => ({ id, size: scale[id[0]], ...(id[1] === 'e' ? { thick: true } : {}), label: `${SIZE_NAMES[id[0]]}${id[1] ? (id[1] === 'e' ? ' épais' : ' mince') : ''}` })),
    accepted_answers: [answer], parent_instruction: `Montre-moi ${most}.`, correction: `Regarde, c’est ${most}.`
  });
}
const D1_BANK = [
  d1('L1', 1, 'ruban', 'C,L', 'L'), d1('L1', 2, 'corde', 'C,L', 'C'), d1('L1', 3, 'anguille', 'C,L', 'L'),
  d1('L1', 4, 'ruban', 'C,L', 'C'), d1('L1', 5, 'corde', 'C,L', 'L'), d1('L1', 6, 'anguille', 'C,L', 'C'),
  d1('L2', 7, 'ruban', 'C,M,L', 'L'), d1('L2', 8, 'anguille', 'C,M,L', 'C'), d1('L2', 9, 'corde', 'C,M,L', 'L'), d1('L2', 10, 'ruban', 'C,M,L', 'C'),
  d1('L3', 11, 'corde', 'Lm,Ce,Cm', 'Lm'), d1('L3', 12, 'ruban', 'Ce,Lm,Le', 'Ce'), d1('L3', 13, 'ruban', 'Lm,Ce,Cm', 'Lm'), d1('L3', 14, 'corde', 'Ce,Lm,Le', 'Ce'),
  d1('H1', 15, 'tour', 'B,H', 'H'), d1('H1', 16, 'algue', 'B,H', 'B'), d1('H1', 17, 'algue', 'B,H', 'H'), d1('H1', 18, 'tour', 'B,H', 'B'),
  d1('H2', 19, 'tour', 'B,M,H', 'H'), d1('H2', 20, 'algue', 'B,M,H', 'B'), d1('H2', 21, 'algue', 'B,M,H', 'H'), d1('H2', 22, 'tour', 'B,M,H', 'B'),
  d1('R', 23, 'corde', 'C,L', 'L'), d1('R', 24, 'ruban', 'C,L', 'C'), d1('R', 25, 'tour', 'B,H', 'H'), d1('R', 26, 'algue', 'B,H', 'B')
];
const D1_DEMO = [
  demo('D1-DEMO-L', d1('L1', 0, 'baton', 'C,L', 'L'), { parent_instruction: 'Ce bâton est long. Celui-ci est court. Montre-moi le bâton le plus long.' }),
  demo('D1-DEMO-H', d1('H1', 0, 'mat', 'B,H', 'H'), { parent_instruction: 'Ce mât est haut. Celui-ci est bas. Montre-moi le mât le plus haut.' })
];
const D1_SKILLS = {};
for (const [len, high] of [['long', 'haut'], ['court', 'bas']]) Object.assign(D1_SKILLS, {
  [`L1:${len}`]: { fallback: [`R:${len}`], demo: 'M05-D1-DEMO-L' },
  [`L2:${len}`]: { requires: [`L1:${len}`], fallback: [`L1:${len}`] },
  [`L3:${len}`]: { requires: [`L2:${len}`], fallback: [`L2:${len}`] },
  [`H1:${high}`]: { requires: [`L1:${len}`], fallback: [`R:${high}`], demo: 'M05-D1-DEMO-H' },
  [`H2:${high}`]: { requires: [`H1:${high}`], fallback: [`H1:${high}`] },
  [`R:${len}`]: { reserve: true }, [`R:${high}`]: { reserve: true }
});

/* ---------- D2 — Le coffre aux trésors ----------
   `reserve` compte tous les objets, y compris ceux du départ (`initial`). */
export const TREASURES = { perle: ['une', 'perle', 'perles'], coquillage: ['un', 'coquillage', 'coquillages'], etoile: ['une', 'étoile de mer', 'étoiles de mer'], coeur: ['un', 'cœur', 'cœurs'] };
export const treasures = (obj, n) => `${numberWord(n, TREASURES[obj][0] === 'une')} ${TREASURES[obj][n > 1 ? 2 : 1]}`;
function d2(levelCode, n, object, start, beside, expected) {
  const change = Math.abs(expected - start), kind = !start ? 'C1' : expected > start ? 'A' : 'S';
  const said = kind === 'C1' ? `Mets ${treasures(object, expected)} dans le coffre.` : `Il y a ${treasures(object, start)} dans le coffre. ${kind === 'A' ? 'Ajoute' : 'Enlève'} ${treasures(object, change)}.`;
  return base('D2', levelCode, n, ['C1', 'X4', 'X5', 'R'].includes(levelCode) ? `${levelCode}:${expected}` : levelCode, {
    mechanic_id: 'distribute', primary_objective: { C1: 'num.make', A: 'num.add', S: 'num.remove' }[kind], target: kind === 'C1' ? `n=${expected}` : `${kind === 'A' ? 'ajouter' : 'enlever'} ${numberWord(change)}`,
    object, reserve: start + beside, destinations: [{ id: 'coffre', kind: 'coffre' }], ...(start ? { initial: { coffre: start } } : {}), expected: { coffre: expected },
    parent_instruction: said,
    correction: kind === 'C1' ? `Il en faut ${numberWord(expected, TREASURES[object][0] === 'une')}.` : `Il y avait ${treasures(object, start)}. On en ${kind === 'A' ? 'ajoute' : 'enlève'} ${numberWord(change, TREASURES[object][0] === 'une')} : ${kind === 'A' ? 'ça fait' : 'il reste'} ${treasures(object, expected)}.`
  });
}
const D2_BANK = [
  d2('C1', 1, 'perle', 0, 5, 1), d2('C1', 2, 'coquillage', 0, 5, 2), d2('C1', 3, 'etoile', 0, 5, 3),
  d2('C1', 4, 'etoile', 0, 5, 1), d2('C1', 5, 'perle', 0, 5, 2), d2('C1', 6, 'coquillage', 0, 5, 3),
  d2('A1', 7, 'perle', 1, 4, 2), d2('A1', 8, 'coquillage', 2, 4, 3), d2('A1', 9, 'etoile', 1, 4, 2), d2('A1', 10, 'perle', 2, 4, 3),
  d2('S1', 11, 'etoile', 2, 2, 1), d2('S1', 12, 'perle', 3, 2, 2), d2('S1', 13, 'coquillage', 2, 2, 1), d2('S1', 14, 'etoile', 3, 2, 2),
  d2('A2', 15, 'coquillage', 1, 4, 3), d2('A2', 16, 'etoile', 1, 4, 3), d2('S2', 17, 'perle', 3, 2, 1), d2('S2', 18, 'coquillage', 3, 2, 1),
  d2('X4', 19, 'perle', 0, 6, 4), d2('X4', 20, 'coquillage', 0, 6, 4), d2('X5', 21, 'etoile', 0, 7, 5), d2('X5', 22, 'perle', 0, 7, 5),
  d2('R', 23, 'etoile', 0, 3, 1), d2('R', 24, 'perle', 0, 3, 2), d2('R', 25, 'coquillage', 0, 4, 3)
];
const withCheck = item => ({ parent_instruction: item.parent_instruction.replace(/\.$/, ', puis touche la coche.') });
const checked = (id, item) => demo(id, item, withCheck(item));
const made = n => ({ notion: 'num.make', target: `n=${n}`, modality: 'manipulation' });
const D2_DEMO = [
  { ...checked('D2-DEMO-C1', d2('C1', 0, 'coeur', 0, 3, 2)), evidence: { notion: 'num.make', modality: 'manipulation' } },
  checked('D2-DEMO-A1', d2('A1', 0, 'coeur', 1, 3, 2)), checked('D2-DEMO-S1', d2('S1', 0, 'coeur', 2, 2, 1))
];
const D2_SKILLS = {
  A1: { requires: ['C1:2'], fallback: ['C1:2'], demo: 'M05-D2-DEMO-A1' }, S1: { requires: ['C1:2'], fallback: ['C1:2'], demo: 'M05-D2-DEMO-S1' },
  A2: { requires: ['A1'], fallback: ['A1'] }, S2: { requires: ['S1'], fallback: ['S1'] },
  'X4:4': { requires: ['C1:1', 'C1:2', 'C1:3'], fallback: ['C1:3'], last: true }, 'X5:5': { requires: ['C1:1', 'C1:2', 'C1:3', 'X4:4'], fallback: ['X4:4'], last: true }
};
for (const n of [1, 2, 3]) { D2_SKILLS[`C1:${n}`] = { fallback: [`R:${n}`], demo: 'M05-D2-DEMO-C1', evidence: made(n) }; D2_SKILLS[`R:${n}`] = { reserve: true }; }

/* ---------- D3 — En rang du plus petit au plus grand ---------- */
const SIZED = { coquillage: ['coquillage', false], poisson: ['poisson', false], etoile: ['étoile de mer', true, 'étoiles de mer'], tortue: ['tortue', true], coeur: ['cœur', false] };
const SIZE = { P: { word: ['petit', 'petite'], target: 'size=small', label: 'petit' }, M: { word: ['moyen', 'moyenne'], label: 'moyen' }, G: { word: ['grand', 'grande'], target: 'size=big', label: 'grand' } };
function row(levelCode, n, object, fixed = false) {
  const [name, f, plural = `${name}s`] = SIZED[object], up = levelCode.startsWith('T'), expected = up ? ['P', 'M', 'G'] : ['G', 'M', 'P'];
  const most = s => `plus ${SIZE[s].word[+f]}`, first = `${f ? 'la' : 'le'} ${most(expected[0])}`;
  const order = `${f ? 'de la' : 'du'} ${most(expected[0])} ${f ? 'à la' : 'au'} ${most(expected[2])}`;
  return base('D3', levelCode, n, levelCode, {
    mechanic_id: 'order', primary_objective: 'gra.size.order', target: `ordre=${up ? 'croissant' : 'decroissant'}${fixed ? ',debut' : ''}`, object,
    cards: ['P', 'M', 'G'].map(s => ({ id: s, size: s, label: SIZE[s].label })), expected, ...(fixed ? { fixed: expected[0] } : {}),
    parent_instruction: `Range les ${plural} ${order}.${fixed ? ` ${cap(first)} est déjà là.` : ''}`,
    correction: `${cap(expected.map(s => SIZE[s].word[+f]).join(', '))} : on range ${order}.`, reversed: `C’est bien rangé, mais on commence par ${first}.`
  });
}
function sized(n, object, answer) {
  const [name, f] = SIZED[object], most = `${f ? 'la' : 'le'} plus ${SIZE[answer].word[+f]} ${name}`;
  return base('D3', 'R', n, 'R', { mechanic_id: 'select_one', primary_objective: 'gra.size.recognize', target: SIZE[answer].target, object, options: ['P', 'M', 'G'].map(s => ({ id: s, size: s, label: SIZE[s].label })), accepted_answers: [answer], parent_instruction: `Montre-moi ${most}.`, correction: `Regarde, c’est ${most}.` });
}
const D3_BANK = [
  ...['coquillage', 'poisson', 'etoile', 'tortue'].map((o, i) => row('T3A', i + 1, o, true)), ...['poisson', 'coquillage', 'tortue', 'etoile'].map((o, i) => row('T3', i + 5, o)),
  row('DA', 9, 'coquillage', true), row('DA', 10, 'tortue', true), row('D', 11, 'poisson'), row('D', 12, 'etoile'),
  sized(13, 'coquillage', 'P'), sized(14, 'poisson', 'G'), sized(15, 'etoile', 'P'), sized(16, 'tortue', 'G')
];
const D3_DEMO = [checked('D3-DEMO-T3A', row('T3A', 0, 'coeur', true)), checked('D3-DEMO-DA', row('DA', 0, 'coeur', true))].map(d => ({ ...d, parent_instruction: `${d.parent_instruction.replace(', puis touche la coche', '')} Quand c’est fini, touche la coche.` }));
const D3_SKILLS = {
  T3A: { fallback: ['R'], demo: 'M05-D3-DEMO-T3A' }, T3: { requires: ['T3A'], fallback: ['T3A'] },
  DA: { requires: ['T3'], fallback: ['T3'], demo: 'M05-D3-DEMO-DA' }, D: { requires: ['DA'], fallback: ['DA'] }, R: { reserve: true }
};

/* ---------- D4 — Les cachettes du récif ----------
   Zones de gauche à droite : bout, (sur, intervalle…), bout. Géométrie : m05-art.mjs. */
const MARKS = { rocher: 'rocher', coffre: 'coffre', corail: 'corail' };
const ANIMALS = { poisson: 'le poisson', crabe: 'le crabe', tortue: 'la tortue', etoile: 'l’étoile de mer', lapin: 'le lapin' };
export const reefZones = (marks, simple = false) => [
  { id: 'left', surface: 'floor', label: 'au bout, à gauche' },
  ...marks.flatMap((m, i) => [...(simple ? [] : [{ id: `on${i + 1}`, surface: 'on', label: `sur le ${MARKS[m]}` }]), ...(i < marks.length - 1 ? [{ id: `gap${i + 1}`, surface: 'floor', label: `entre le ${MARKS[m]} et le ${MARKS[marks[i + 1]]}` }] : [])]),
  { id: 'right', surface: 'floor', label: 'au bout, à droite' }
].map((z, x) => ({ ...z, x }));
const PLURAL = { rocher: 'rochers', coffre: 'coffres', corail: 'coraux' };
const REEF = { on: { notion: 'esp.on', target: 'placement' }, next: { notion: 'esp.next_to', target: 'placement' }, between: { notion: 'esp.between' } };
/* « entre » nomme les repères dans l'ordre de la scène. */
function where(relation, marks, zones) {
  const i = +zones.find(z => /\d/.test(z))?.at(-1) - 1;
  if (relation === 'on') return `sur le ${MARKS[marks[i]]}`;
  if (relation === 'next') return `à côté du ${MARKS[marks[zones.includes('left') ? 0 : marks.length - 1]]}`;
  return marks.length === 2 && marks[0] === marks[1] ? `entre les deux ${PLURAL[marks[0]]}` : `entre le ${MARKS[marks[i]]} et le ${MARKS[marks[i + 1]]}`;
}
function reef(levelCode, n, marks, animal, relation, zones) {
  marks = marks.split(' '); zones = zones.split(' ');
  const said = where(relation, marks, zones);
  return base('D4', levelCode, n, { 'V-sur': 'V:on', 'V-côté': 'V:next' }[levelCode] || levelCode, {
    mechanic_id: 'place', primary_objective: REEF[relation].notion, target: REEF[relation].target || (marks.length === 3 ? 'trois repères' : 'deux repères'),
    object: { id: animal }, marks, zones: reefZones(marks, levelCode === 'R'), accepted_answers: zones,
    parent_instruction: `Mets ${ANIMALS[animal]} ${said}.`, correction: `Regarde, ${ANIMALS[animal]} est ${said}.`
  });
}
function reefTwo(n, marks, [a, relA, zoneA], [b, relB, zoneB], phrase) {
  marks = marks.split(' ');
  const rel = (object, relation, zone) => ({ object, relation, ref: where(relation, marks, [zone]).replace(/^(sur|entre) /, ''), zones: [zone], skill: relation === 'on' ? 'V:on' : 'B2' });
  return base('D4', 'B3', n, 'B3', {
    mechanic_id: 'place_two', primary_objective: 'lan.instruction.two', secondary_notions: ['esp.on', 'esp.between'], target: 'sur + entre (repère fixe)',
    object: `${a}+${b}`, objects: [a, b], marks, zones: reefZones(marks), capacity: 1, relations: [rel(a, relA, zoneA), rel(b, relB, zoneB)],
    parent_instruction: phrase, correction: phrase
  });
}
export const relationSaid = (item, r) => `${ANIMALS[r.object]} va ${where(r.relation, item.marks, r.zones)}`;
const D4_BANK = [
  reef('V-sur', 1, 'coffre rocher', 'crabe', 'on', 'on2'), reef('V-sur', 2, 'coffre corail', 'tortue', 'on', 'on1'), reef('V-sur', 3, 'rocher coffre', 'poisson', 'on', 'on2'), reef('V-sur', 4, 'rocher coffre', 'etoile', 'on', 'on1'),
  reef('V-côté', 5, 'coffre rocher', 'tortue', 'next', 'left gap1'), reef('V-côté', 6, 'coffre rocher', 'crabe', 'next', 'gap1 right'), reef('V-côté', 7, 'corail coffre', 'etoile', 'next', 'gap1 right'),
  reef('B1', 8, 'rocher rocher', 'poisson', 'between', 'gap1'), reef('B1', 9, 'rocher rocher', 'tortue', 'between', 'gap1'), reef('B1', 10, 'corail corail', 'crabe', 'between', 'gap1'), reef('B1', 11, 'corail corail', 'etoile', 'between', 'gap1'),
  reef('B2', 12, 'corail coffre rocher', 'crabe', 'between', 'gap2'), reef('B2', 13, 'corail coffre rocher', 'poisson', 'between', 'gap1'), reef('B2', 14, 'coffre rocher corail', 'tortue', 'between', 'gap2'), reef('B2', 15, 'coffre rocher corail', 'etoile', 'between', 'gap1'),
  reefTwo(16, 'corail coffre rocher', ['poisson', 'between', 'gap1'], ['crabe', 'on', 'on3'], 'Mets le poisson entre le corail et le coffre, et le crabe sur le rocher.'),
  reefTwo(17, 'rocher coffre corail', ['tortue', 'on', 'on2'], ['etoile', 'between', 'gap2'], 'Mets la tortue sur le coffre et l’étoile de mer entre le coffre et le corail.'),
  reefTwo(18, 'rocher coffre corail', ['crabe', 'between', 'gap1'], ['poisson', 'on', 'on3'], 'Mets le crabe entre le rocher et le coffre, et le poisson sur le corail.'),
  reefTwo(19, 'corail rocher coffre', ['etoile', 'on', 'on2'], ['tortue', 'between', 'gap1'], 'Mets l’étoile de mer sur le rocher et la tortue entre le corail et le rocher.'),
  reef('R', 20, 'rocher rocher', 'crabe', 'between', 'gap1'), reef('R', 21, 'corail corail', 'poisson', 'between', 'gap1')
];
const D4_DEMO = [
  demo('D4-DEMO-B1', reef('B1', 0, 'coffre coffre', 'lapin', 'between', 'gap1')),
  checked('D4-DEMO-B3', reefTwo(0, 'coffre corail rocher', ['poisson', 'on', 'on1'], ['tortue', 'between', 'gap2'], 'Mets le poisson sur le coffre et la tortue entre le corail et le rocher.'))
];
const placed = notion => ({ notion, target: 'placement', modality: 'manipulation' });
const D4_SKILLS = {
  'V:on': { evidence: placed('esp.on') }, 'V:next': { evidence: placed('esp.next_to') },
  B1: { fallback: ['R'], demo: 'M05-D4-DEMO-B1' }, B2: { requires: ['B1'], fallback: ['B1'] },
  B3: { requires: ['B2', 'V:on'], fallback: ['B2', 'V:on'], demo: 'M05-D4-DEMO-B3' }, R: { reserve: true }
};

/* ---------- D5 — Le collier de la princesse ---------- */
const COLOR = { r: 'rouge', b: 'bleu', j: 'jaune', v: 'vert' };
const CHARM = { K: ['coquillage', 'coquillage'], E: ['etoile', 'étoile de mer'], P: ['poisson', 'poisson'] };
const bead = code => (COLOR[code] ? { id: code, color: COLOR[code], label: COLOR[code] } : { id: code, thing: CHARM[code][0], label: CHARM[code][1] });
const AFTER = 'Qu’est-ce qu’on met après pour continuer le collier ?', GAP = 'Il manque quelque chose dans le collier. Qu’est-ce qu’on met ici ?';
function d5(levelCode, n, support, visible, choices, answer) {
  const codes = visible.split(' '), hole = codes.indexOf('_'), inside = hole < codes.length - 1;
  const pattern = { R: 'AB', RT: 'AB', T: 'AB', TAAB: 'AAB', TABB: 'ABB' }[levelCode] || levelCode;
  const skill = ['T', 'ABC'].includes(levelCode) ? `${levelCode}:${support}` : levelCode;
  return base('D5', levelCode, n, skill, {
    mechanic_id: 'select_one', primary_objective: inside ? 'mot.complete_gap' : 'mot.continue', target: `pattern=${pattern},support=${support}`, object: `${support}:${[...new Set(codes)].join('')}`,
    sequence: codes.map(c => (c === '_' ? null : bead(c))), options: choices.split(',').map(bead), accepted_answers: [answer],
    parent_instruction: inside ? GAP : AFTER,
    correction: `${cap(codes.map(c => bead(c === '_' ? answer : c).label).join(', '))}. Ici, c’est ${bead(answer).label}.`
  });
}
const D5_BANK = [
  d5('AB', 1, 'couleur', 'b j b j _', 'b,j,r', 'b'), d5('AB', 2, 'couleur', 'r v r v r _', 'r,v,b', 'v'), d5('AB', 3, 'couleur', 'j r j r _', 'j,r,v', 'j'), d5('AB', 4, 'couleur', 'v b v b v _', 'v,b,j', 'b'),
  d5('T', 5, 'couleur', 'r b r _ r b', 'r,b,v', 'b'), d5('T', 6, 'couleur', 'j v j v _ v', 'j,v,b', 'j'), d5('T', 7, 'couleur', 'b j _ j b j', 'b,j,r', 'b'), d5('T', 8, 'couleur', 'v r v _ v r', 'v,r,j', 'r'),
  d5('T', 9, 'objet', 'K E K _ K E', 'K,E,P', 'E'), d5('T', 10, 'objet', 'E P _ P E P', 'E,P,K', 'E'), d5('T', 11, 'objet', 'P K P K _ K', 'P,K,E', 'P'),
  d5('ABC', 12, 'couleur', 'r b j r b j _', 'r,b,j', 'r'), d5('ABC', 13, 'couleur', 'b v r b v r b _', 'b,v,r', 'v'), d5('ABC', 14, 'couleur', 'j r v j r v j r _', 'j,r,v', 'v'),
  d5('ABC', 15, 'objet', 'K E P K E P _', 'K,E,P', 'K'), d5('ABC', 16, 'objet', 'E P K E P K E _', 'E,P,K', 'P'),
  d5('TAAB', 17, 'couleur', 'r r b r r _ r r b', 'r,b,j', 'b'), d5('TAAB', 18, 'couleur', 'j j v j _ v j j v', 'j,v,r', 'j'),
  d5('TABB', 19, 'couleur', 'b r r b r _ b r r', 'b,r,v', 'r'), d5('TABB', 20, 'couleur', 'v j j _ j j v j j', 'v,j,b', 'v'),
  d5('R', 21, 'couleur', 'b r b r _', 'b,r', 'b'), d5('R', 22, 'couleur', 'v j v j v _', 'v,j', 'j'), d5('RT', 23, 'couleur', 'r j r _ r j', 'r,j', 'j'), d5('RT', 24, 'couleur', 'b v _ v b v', 'b,v', 'b')
];
const spoken = item => ({ parent_instruction: `${cap(item.sequence.map(b => (b ? b.label : '…')).join(', ').replace(/, …$/, '…').replace(', …,', '…'))}${item.sequence.at(-1) ? '. ' : ' '}${item.parent_instruction}` });
const shown = (id, item, extra) => demo(id, item, { ...spoken(item), ...extra });
const known = [{ notion: 'mot.continue', target: 'pattern=AB', modality: 'recognition' }, { notion: 'mot.continue', target: 'pattern=AB,support=couleur', modality: 'recognition' }];
const D5_DEMO = [
  shown('D5-DEMO-AB', d5('AB', 0, 'couleur', 'r j r j _', 'r,j', 'r'), { evidence: known }),
  shown('D5-DEMO-T', d5('T', 0, 'couleur', 'b r b _ b r', 'b,r', 'r')), shown('D5-DEMO-ABC', d5('ABC', 0, 'couleur', 'v j b v j b _', 'v,j,b', 'v'))
];
/* Trou dans AAB ou ABB : seulement si la même structure a déjà été continuée seule (M04). */
const continued = pattern => p => p.history.attempts.some(a => a.notion === 'mot.continue' && String(a.target).startsWith(`pattern=${pattern},`) && a.status === 'autonomous' && !a.parent_help && a.first_correct === true);
const D5_SKILLS = {
  AB: { fallback: ['R'], demo: 'M05-D5-DEMO-AB', evidence: known }, R: { reserve: true }, RT: { reserve: true },
  'T:couleur': { requires: ['AB'], fallback: ['RT'], demo: 'M05-D5-DEMO-T' }, 'T:objet': { requires: ['T:couleur'], fallback: ['T:couleur'] },
  'ABC:couleur': { requires: ['AB'], fallback: ['AB'], demo: 'M05-D5-DEMO-ABC' }, 'ABC:objet': { requires: ['ABC:couleur'], fallback: ['ABC:couleur'] },
  TAAB: { requires: ['T:couleur'], gate: continued('AAB'), fallback: ['T:couleur'] }, TABB: { requires: ['T:couleur'], gate: continued('ABB'), fallback: ['T:couleur'] }
};

/* ---------- D6 — Les petites histoires ---------- */
export const STORIES = {
  chateau: { said: 'On construit un château de sable.', steps: ['un tas de sable', 'une tour', 'le château fini'] },
  tortue: { said: 'La petite tortue sort de son œuf.', steps: ['l’œuf', 'l’œuf qui s’ouvre', 'la petite tortue'] },
  pomme: { said: 'On mange la pomme.', steps: ['la pomme entière', 'la pomme croquée', 'le trognon'] },
  fleur: { said: 'La fleur pousse.', steps: ['la graine', 'la petite pousse', 'la fleur'] },
  jus: { said: 'On boit le jus.', steps: ['le verre plein', 'le verre à moitié plein', 'le verre vide'] }
};
const step = (story, i) => ({ id: String(i), picture: `${story}-${i}`, label: STORIES[story].steps[i - 1] });
const told = story => { const [a, b, c] = STORIES[story].steps; return `D’abord ${a}, puis ${b}, et à la fin ${c}.`; };
function moment(n, story, when) {
  const answer = when === 'avant' ? '1' : '3', [first, , last] = STORIES[story].steps;
  return base('D6', 'B2', n, `B2:${when}`, { mechanic_id: 'select_one', primary_objective: when === 'avant' ? 'tem.before' : 'tem.after', target: 'two_states', object: story, options: [step(story, 1), step(story, 3)], accepted_answers: [answer], parent_instruction: `${STORIES[story].said} Montre-moi comment c’est ${when === 'avant' ? 'avant' : 'après'}.`, correction: `Avant, c’est ${first}. Après, c’est ${last}.` });
}
const story = (levelCode, n, name, fixed) => base('D6', levelCode, n, levelCode, {
  mechanic_id: 'order', primary_objective: 'tem.order', target: `trois images${fixed ? ',debut' : ''}`, object: name, cards: [1, 2, 3].map(i => step(name, i)), expected: ['1', '2', '3'], ...(fixed ? { fixed: '1' } : {}),
  parent_instruction: `${STORIES[name].said} Mets les images dans l’ordre.${fixed ? ' La première est déjà là.' : ''}`, correction: told(name)
});
const D6_BANK = [
  moment(1, 'chateau', 'avant'), moment(2, 'tortue', 'apres'), moment(3, 'pomme', 'avant'), moment(4, 'fleur', 'apres'), moment(5, 'tortue', 'avant'), moment(6, 'pomme', 'apres'),
  ...['chateau', 'tortue', 'pomme', 'fleur'].map((s, i) => story('H3A', i + 7, s, true)), ...['chateau', 'tortue', 'pomme', 'fleur'].map((s, i) => story('H3', i + 11, s, false))
];
const moments = notion => ({ notion, target: 'two_states', modality: 'recognition' });
const D6_DEMO = [
  demo('D6-DEMO-B2', moment(0, 'jus', 'apres'), { evidence: [moments('tem.before'), moments('tem.after')] }),
  demo('D6-DEMO-H3A', story('H3A', 0, 'jus', true), { parent_instruction: 'On boit le jus. Mets les images dans l’ordre. La première est déjà là. Quand c’est fini, touche la coche.' })
];
const D6_SKILLS = {
  'B2:avant': { evidence: moments('tem.before'), demo: 'M05-D6-DEMO-B2', redemo: true }, 'B2:apres': { evidence: moments('tem.after'), demo: 'M05-D6-DEMO-B2', redemo: true },
  H3A: { requires: ['B2:apres'], fallback: ['B2:avant', 'B2:apres'], demo: 'M05-D6-DEMO-H3A' }, H3: { requires: ['H3A'], fallback: ['H3A'] }
};

const recognition = notion => ({ notion, modality: 'recognition' });
const manipulation = notion => ({ notion, modality: 'manipulation' });
/* Six défis dans l'ordre fixe, 3 items évalués chacun (18 au total). */
export const M05_CHALLENGES = [
  { id: 'D1', title: 'Les rubans et les tours', mechanic: 'select_one', notions: ['gra.length', 'gra.height'].map(recognition), bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS },
  { id: 'D2', title: 'Le coffre aux trésors', mechanic: 'distribute', notions: ['num.make', 'num.add', 'num.remove'].map(manipulation), bank: D2_BANK, demo: D2_DEMO, skills: D2_SKILLS },
  { id: 'D3', title: 'En rang par taille', mechanic: 'order', notions: [manipulation('gra.size.order'), recognition('gra.size.recognize')], bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Les cachettes du récif', mechanic: 'place', notions: ['esp.on', 'esp.next_to', 'esp.between', 'lan.instruction.two'].map(manipulation), bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'Le collier de la princesse', mechanic: 'select_one', notions: ['mot.continue', 'mot.complete_gap'].map(recognition), bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'Les petites histoires', mechanic: 'order', notions: [recognition('tem.before'), recognition('tem.after'), manipulation('tem.order')], bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
].map(c => ({ ...c, items: M05_ITEMS_PER_CHALLENGE }));

export const M05_TEXT = {
  intro: 'Au fond de l’océan, une grosse vague a emporté le collier magique de la princesse sirène ! Les perles ont roulé partout et le palais ne brille plus. Avec sa bulle magique, Wonder Mila plonge pour aider les animaux de la mer, retrouver les perles et réparer le collier !',
  end: 'Bravo ! Le collier est réparé et le palais brille de nouveau ! La princesse sirène remercie Wonder Mila, et tous les animaux de la mer font la fête.',
  realLife: [
    'Comparer deux écharpes ou deux rubans : lequel est le plus long ?',
    'Mettre deux cubes dans une boîte, en ajouter un, puis en enlever un.',
    'Ranger trois cuillères ou trois chaussures de la plus petite à la plus grande.',
    'Cacher une peluche entre deux coussins.',
    'Raconter le bain ou le goûter : d’abord, puis, à la fin.'
  ]
};

export const allM05Items = () => M05_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
