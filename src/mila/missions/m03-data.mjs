// Wonder Mila — Mission 03 « L'anniversaire enchanté ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_03_L_anniversaire_enchante_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les options et les positions
// sont mélangées à l'affichage (règles Mila v1.5). Le bonus des chiffres (§9)
// est reporté : l'interface n'a pas de bonus facultatif (fiche §9, dernière phrase).

export const M03_ID = 'mila-m03';
export const M03_CONTENT_VERSION = 1;
/* Niveaux de difficulté de l'item ; E4/E5 = extensions facultatives. */
export const M03_LEVELS = { N1: 1, N2: 2, T: 2, R: 1, E4: 3, E5: 3 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M03-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M03_CONTENT_VERSION, level: M03_LEVELS[levelCode], level_code: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});

/* Noms des objets (consignes lues par l'adulte) : genre, singulier, pluriel. */
export const OBJECTS = {
  etoile: { f: true, one: 'étoile', many: 'étoiles', de: 'd’étoiles' },
  ballon: { f: false, one: 'ballon', many: 'ballons', de: 'de ballons' },
  fleur: { f: true, one: 'fleur', many: 'fleurs', de: 'de fleurs' },
  coeur: { f: false, one: 'cœur', many: 'cœurs', de: 'de cœurs' },
  cupcake: { f: false, one: 'petit gâteau', many: 'petits gâteaux', de: 'de petits gâteaux' },
  fraise: { f: true, one: 'fraise', many: 'fraises', de: 'de fraises' },
  biscuit: { f: false, one: 'biscuit', many: 'biscuits', de: 'de biscuits' }
};
const NUM_M = { 0: 'zéro', 1: 'un', 2: 'deux', 3: 'trois', 4: 'quatre', 5: 'cinq' };
export const numberWord = (n, f = false) => (n === 1 ? (f ? 'une' : 'un') : NUM_M[n]);
export const quantity = (obj, n) => `${numberWord(n, OBJECTS[obj].f)} ${n > 1 ? OBJECTS[obj].many : OBJECTS[obj].one}`;
const counting = (obj, n) => Array.from({ length: n }, (_, i) => numberWord(i + 1, OBJECTS[obj].f)).join(', ');

/* ---------- D1 — Retrouve les décorations (select_one, num.count, reconnaissance) ---------- */
function d1(levelCode, n, obj, quantities, answer) {
  return base('D1', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'num.count', target: `n=${answer}`, object: obj,
    layout: levelCode === 'T' ? 'triangle' : 'line',
    options: quantities.map(q => ({ id: `n${q}`, count: q, label: 'groupe' })), accepted_answers: [`n${answer}`],
    parent_instruction: `Montre-moi le groupe où il y a ${quantity(obj, answer)}.`,
    correction: `Regardons : ${counting(obj, answer)}. Il y a ${quantity(obj, answer)}.`
  });
}
const D1_BANK = [
  d1('N1', 1, 'etoile', [1, 2], 1), d1('N1', 2, 'ballon', [1, 2], 2), d1('N1', 3, 'fleur', [1, 3], 3),
  d1('N1', 4, 'coeur', [1, 3], 1), d1('N1', 5, 'etoile', [2, 3], 2), d1('N1', 6, 'ballon', [2, 3], 3),
  d1('N2', 7, 'fleur', [1, 2, 3], 1), d1('N2', 8, 'coeur', [1, 2, 3], 2), d1('N2', 9, 'etoile', [1, 2, 3], 3),
  d1('T', 10, 'fleur', [2, 3], 2), d1('T', 11, 'ballon', [2, 3], 3),
  d1('E4', 12, 'etoile', [3, 4], 4), d1('E4', 13, 'coeur', [2, 4], 4),
  d1('E5', 14, 'fleur', [4, 5], 5), d1('E5', 15, 'ballon', [3, 5], 5),
  d1('R', 16, 'coeur', [1, 2], 1), d1('R', 17, 'fleur', [1, 2], 2)
];
const D1_DEMO = [{ ...d1('N1', 0, 'coeur', [1, 2], 2), item_id: 'M03-D1-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.count'],
  parent_instruction: 'Regarde, je montre chaque cœur : un, deux. Il y a deux cœurs. À toi : montre-moi le groupe où il y a deux cœurs.' }];

/* ---------- Mécanique distribute (D2 collection, D3 un-à-un) ----------
   `expected` : nombre attendu par destination. La réserve contient toujours
   plus d'objets que nécessaire ; aucune destination n'est limitée. */

/* D2 — Remplis les paniers magiques (num.make, manipulation). */
function d2(levelCode, n, obj, reserve, target) {
  return base('D2', levelCode, n, {
    mechanic_id: 'distribute', distribute_mode: 'collection', primary_objective: 'num.make', target: `n=${target}`,
    object: obj, reserve, destinations: [{ id: 'panier', kind: 'panier' }], expected: { panier: target },
    parent_instruction: `Mets ${quantity(obj, target)} dans le panier.`,
    correction: `Il faut ${quantity(obj, target)} : ${counting(obj, target)}.`
  });
}
const D2_BANK = [
  d2('N1', 1, 'cupcake', 4, 1), d2('N1', 2, 'fraise', 4, 2), d2('N1', 3, 'biscuit', 4, 3),
  d2('N1', 4, 'fraise', 4, 1), d2('N1', 5, 'biscuit', 4, 2), d2('N1', 6, 'cupcake', 4, 3),
  d2('N2', 7, 'biscuit', 5, 1), d2('N2', 8, 'cupcake', 5, 2), d2('N2', 9, 'fraise', 5, 3),
  d2('E4', 10, 'cupcake', 6, 4), d2('E4', 11, 'biscuit', 6, 4),
  d2('E5', 12, 'fraise', 7, 5), d2('E5', 13, 'cupcake', 7, 5),
  d2('R', 14, 'biscuit', 3, 1), d2('R', 15, 'fraise', 3, 2)
];
const D2_DEMO = [{ ...d2('N1', 0, 'etoile', 3, 2), item_id: 'M03-D2-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.make'],
  parent_instruction: 'Regarde : je mets une étoile, deux étoiles dans le panier. Quand j’ai fini, je touche la coche. À toi : mets deux étoiles dans le panier, puis touche la coche.' }];

/* D3 — Un gâteau pour chaque licorne (num.one_to_one, manipulation). */
const GIVE = { cupcake: 'un petit gâteau', fraise: 'une fraise', biscuit: 'un biscuit', etoile: 'une étoile' };
function d3(levelCode, n, recipients, obj, reserve, guest = 'licorne') {
  const destinations = Array.from({ length: recipients }, (_, i) => ({ id: `${guest}${i + 1}`, kind: guest }));
  const who = guest === 'licorne' ? 'licorne' : 'lapin';
  return base('D3', levelCode, n, {
    mechanic_id: 'distribute', distribute_mode: 'one_to_one', primary_objective: 'num.one_to_one', target: `destinataires=${recipients}`,
    object: obj, reserve, destinations, expected: Object.fromEntries(destinations.map(d => [d.id, 1])),
    parent_instruction: `Donne ${GIVE[obj]} à chaque ${who}.`,
    correction: `Chaque ${who} doit avoir ${GIVE[obj]}.`
  });
}
const D3_BANK = [
  d3('N1', 1, 2, 'cupcake', 3), d3('N1', 2, 3, 'fraise', 4), d3('N1', 3, 2, 'biscuit', 3), d3('N1', 4, 3, 'cupcake', 4),
  d3('N2', 5, 2, 'fraise', 4), d3('N2', 6, 3, 'biscuit', 5),
  d3('R', 7, 1, 'cupcake', 2), d3('R', 8, 1, 'biscuit', 2), d3('R', 9, 2, 'cupcake', 3)
];
const D3_DEMO = [{ ...d3('N1', 0, 2, 'etoile', 3, 'lapin'), item_id: 'M03-D3-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.one_to_one'],
  parent_instruction: 'Regarde : une étoile pour ce lapin, une étoile pour celui-ci. Chaque lapin a une étoile, celle qui reste ne bouge pas. Puis je touche la coche. À toi : donne une étoile à chaque lapin.' }];

/* ---------- D4 — Compare les réserves du château (select_one) ---------- */
const REL_NOTION = { plus: 'num.compare.more', moins: 'num.compare.less', autant: 'num.compare.equal' };
function d4(levelCode, n, relation, obj, model, counts, answer, spacing = null) {
  const o = OBJECTS[obj];
  const options = counts.map((q, i) => ({ id: `n${q}`, count: q, label: 'groupe', ...(spacing ? { spacing: spacing[i] } : {}) }));
  const instruction = relation === 'autant'
    ? `Montre-moi le groupe où il y a autant ${o.de} que dans le modèle.`
    : `Montre-moi le groupe où il y a le ${relation} ${o.de}.`;
  const other = counts.find(q => q !== answer);
  const correction = relation === 'plus' ? `Ici, il y en a plus : il reste ${quantity(obj, answer - other)}.`
    : relation === 'moins' ? `Ici, il y en a moins : il manque ${quantity(obj, other - answer)}.`
    : `Il y en a autant : chaque ${o.one} a ${o.f ? 'une amie' : 'un ami'}.`;
  return base('D4', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: REL_NOTION[relation], target: 'collections', relation,
    object: obj, ...(model ? { model } : {}), options, accepted_answers: [`n${answer}`],
    parent_instruction: instruction, correction
  });
}
const D4_BANK = [
  d4('N1', 1, 'plus', 'etoile', null, [1, 3], 3), d4('N1', 2, 'moins', 'coeur', null, [1, 3], 1),
  d4('N1', 3, 'plus', 'fleur', null, [1, 2], 2), d4('N1', 4, 'moins', 'ballon', null, [1, 2], 1),
  d4('N1', 5, 'autant', 'etoile', 2, [1, 2], 2), d4('N1', 6, 'autant', 'coeur', 1, [1, 3], 1),
  d4('N2', 7, 'plus', 'fleur', null, [2, 3], 3), d4('N2', 8, 'moins', 'etoile', null, [2, 3], 2),
  d4('N2', 9, 'autant', 'ballon', 3, [2, 3], 3),
  d4('T', 10, 'plus', 'coeur', null, [2, 3], 3, ['spread', 'tight']), d4('T', 11, 'moins', 'fleur', null, [2, 3], 2, ['spread', 'tight']),
  d4('R', 12, 'plus', 'biscuit', null, [1, 2], 2), d4('R', 13, 'moins', 'biscuit', null, [1, 2], 1),
  d4('R', 14, 'autant', 'fraise', 1, [1, 2], 1)
];
/* Démonstrations « si nécessaire » : plus/moins avant le premier item ;
   autant seulement si le troisième item peut viser l'égalité (gate). */
const D4_DEMO = [
  { ...d4('N1', 0, 'plus', 'cupcake', null, [1, 3], 3), item_id: 'M03-D4-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.compare.more', 'num.compare.less'], before_index: 0,
    parent_instruction: 'Regarde : je mets les petits gâteaux deux par deux, avec le doigt. Ici, il en reste : il y en a plus. Là, il y en a moins. À toi : montre-moi le groupe où il y a le plus de petits gâteaux.' },
  { ...d4('N1', 0, 'autant', 'cupcake', 2, [2, 1], 2), item_id: 'M03-D4-DEMO-02', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.compare.equal'], before_index: 2, gate: true,
    parent_instruction: 'Regarde : chaque petit gâteau du modèle a un ami dans ce groupe, il n’en reste aucun. Il y en a autant. À toi : montre-moi le groupe où il y a autant de petits gâteaux que dans le modèle.' }
];

/* ---------- D5 — Les pierres de la couronne (select_one, for.recognize) ---------- */
const SHAPES = {
  rond: { name: 'rond', said: 'Regarde, cette pierre est ronde.' },
  carre: { name: 'carré', said: 'Regarde, cette pierre est carrée.' },
  triangle: { name: 'triangle', said: 'Regarde, cette pierre est un triangle.' },
  rectangle: { name: 'rectangle allongé', said: 'Regarde, cette pierre est un rectangle allongé.' }
};
export const SHAPE_NAMES = Object.fromEntries(Object.entries(SHAPES).map(([k, v]) => [k, v.name]));
function d5(levelCode, n, choices, answer, rotations = {}) {
  return base('D5', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'for.recognize', target: `forme=${answer}`, object: answer,
    options: choices.map(s => ({ id: s, shape: s, label: SHAPES[s].name, ...(rotations[s] ? { rotate: rotations[s] } : {}) })), accepted_answers: [answer],
    parent_instruction: `Montre-moi la pierre en forme de ${SHAPES[answer].name}.`,
    correction: SHAPES[answer].said
  });
}
const D5_BANK = [
  d5('N1', 1, ['rond', 'triangle'], 'rond'), d5('N1', 2, ['carre', 'rond'], 'carre'), d5('N1', 3, ['triangle', 'rond'], 'triangle'),
  d5('N1', 4, ['carre', 'triangle'], 'triangle'), d5('N1', 5, ['rond', 'carre'], 'rond'), d5('N1', 6, ['triangle', 'carre'], 'carre'),
  d5('N2', 7, ['rond', 'carre', 'triangle'], 'triangle'), d5('N2', 8, ['rond', 'carre', 'triangle'], 'carre'),
  d5('N2', 9, ['rond', 'carre', 'triangle'], 'rond'), d5('N2', 10, ['rond', 'carre', 'rectangle'], 'rectangle'),
  d5('T', 11, ['carre', 'rond'], 'carre', { carre: 45 }), d5('T', 12, ['triangle', 'rond'], 'triangle', { triangle: 90 }),
  d5('R', 13, ['rond', 'triangle'], 'rond'), d5('R', 14, ['carre', 'rond'], 'carre')
];
const D5_DEMO = [{ ...d5('N1', 0, ['rond', 'carre', 'triangle'], 'triangle'), item_id: 'M03-D5-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['for.recognize'], grey: true,
  parent_instruction: 'Regarde, je suis le bord de chaque pierre avec le doigt : un rond, un carré, un triangle. À toi : montre-moi la pierre en forme de triangle.' }];

/* ---------- D6 — Prépare la fête dans le bon ordre (select_one, tem.before / tem.after) ---------- */
const COUPLES = {
  ballon: { before: 'le ballon est dégonflé', after: 'il est gonflé' },
  cadeau: { before: 'la boîte n’a pas de papier', after: 'le cadeau est emballé avec un ruban' },
  gateau: { before: 'le gâteau n’a pas de bougies', after: 'il a ses bougies' },
  coffre: { before: 'le coffre est ouvert', after: 'il est fermé' },
  boite: { before: 'la boîte est vide', after: 'le jouet est dedans' }
};
function d6(levelCode, n, couple, notion, instruction) {
  const answer = notion === 'tem.before' ? 'avant' : 'apres';
  return base('D6', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: notion, target: 'two_states', object: couple,
    options: [{ id: 'avant', state: 'avant', label: 'image' }, { id: 'apres', state: 'apres', label: 'image' }], accepted_answers: [answer],
    parent_instruction: instruction,
    correction: `Avant, ${COUPLES[couple].before}. Après, ${COUPLES[couple].after}.`
  });
}
const GONFLER_AV = 'Pour gonfler le ballon, montre-moi comment il est avant.';
const GONFLER_AP = 'Pour gonfler le ballon, montre-moi comment il est après.';
const BOUGIES_AV = 'Avant de mettre les bougies sur le gâteau, comment est-il ?';
const BOUGIES_AP = 'Après avoir mis les bougies sur le gâteau, comment est-il ?';
const D6_BANK = [
  d6('N1', 1, 'ballon', 'tem.before', GONFLER_AV), d6('N1', 2, 'ballon', 'tem.after', GONFLER_AP),
  d6('N1', 3, 'cadeau', 'tem.before', 'Pour emballer le cadeau, montre-moi comment il est avant.'),
  d6('N1', 4, 'cadeau', 'tem.after', 'Pour emballer le cadeau, montre-moi comment il est après.'),
  d6('N1', 5, 'gateau', 'tem.before', BOUGIES_AV), d6('N1', 6, 'gateau', 'tem.after', BOUGIES_AP),
  d6('N2', 7, 'coffre', 'tem.before', 'Avant de fermer le coffre, comment est-il ?'),
  d6('N2', 8, 'coffre', 'tem.after', 'Après avoir fermé le coffre, comment est-il ?'),
  d6('R', 9, 'ballon', 'tem.before', GONFLER_AV), d6('R', 10, 'gateau', 'tem.after', BOUGIES_AP)
];
const D6_DEMO = [{ ...d6('N1', 0, 'boite', 'tem.after', 'Après avoir rangé le jouet, comment est la boîte ?'), item_id: 'M03-D6-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['tem.before', 'tem.after'],
  parent_instruction: 'Regarde : avant de ranger le jouet, la boîte est vide. Après, le jouet est dedans. À toi : montre-moi la boîte après avoir rangé le jouet.' }];

/* Défis dans l'ordre fixe D1 → D6, 3 items évalués chacun (18 au total).
   `declaredStart: false` : départ N1 sauf preuve observée (fiche §3).
   `extension` : E4/E5 facultatifs sur preuves fonctionnelles 1–3 (fiche §3).
   D4 : plus et moins, puis autant seulement si une comparaison autonome est
   réussie (`gate`), sinon un troisième item de révision plus/moins. */
export const M03_CHALLENGES = [
  { id: 'D1', title: 'Retrouve les décorations', transition: 'Retrouvons les décorations.', mechanic: 'select_one', items: 3, declaredStart: false,
    notions: [{ notion: 'num.count', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D1_BANK, demo: D1_DEMO, demoPolicy: 'notion',
    extension: { notion: 'num.count', modality: 'recognition' }, balance: { type: 'vary' } },
  { id: 'D2', title: 'Remplis les paniers magiques', transition: 'Préparons les paniers du goûter.', mechanic: 'distribute', items: 3, declaredStart: false,
    notions: [{ notion: 'num.make', modality: 'manipulation' }], levels: ['N1', 'N2'], bank: D2_BANK, demo: D2_DEMO, demoPolicy: 'notion',
    extension: { notion: 'num.make', modality: 'manipulation' }, balance: { type: 'vary' } },
  { id: 'D3', title: 'Un gâteau pour chaque licorne', transition: 'Chaque licorne doit recevoir un gâteau.', mechanic: 'distribute', items: 3, declaredStart: false,
    notions: [{ notion: 'num.one_to_one', modality: 'manipulation' }], levels: ['N1', 'N2'], bank: D3_BANK, demo: D3_DEMO, demoPolicy: 'notion' },
  { id: 'D4', title: 'Compare les réserves du château', transition: 'Il faut comparer les réserves.', mechanic: 'select_one', items: 3, declaredStart: false,
    notions: [{ notion: 'num.compare.more', modality: 'recognition' }, { notion: 'num.compare.less', modality: 'recognition' }, { notion: 'num.compare.equal', modality: 'recognition' }],
    levels: ['N1', 'N2'], bank: D4_BANK, demo: D4_DEMO, demoPolicy: 'notion',
    balance: { type: 'plan', key: 'notion', plan: [['num.compare.more', 'num.compare.less'], ['num.compare.more', 'num.compare.less'], ['num.compare.equal']],
      gate: { index: 2, requires: ['num.compare.more', 'num.compare.less'], modality: 'recognition', otherwise: ['num.compare.more', 'num.compare.less'] } } },
  { id: 'D5', title: 'Les pierres de la couronne', transition: 'Réparons la couronne de la princesse.', mechanic: 'select_one', items: 3, declaredStart: false,
    notions: [{ notion: 'for.recognize', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D5_BANK, demo: D5_DEMO, demoPolicy: 'notion', balance: { type: 'vary' } },
  { id: 'D6', title: 'Prépare la fête dans le bon ordre', transition: 'Préparons la fête dans le bon ordre.', mechanic: 'select_one', items: 3, declaredStart: false,
    notions: [{ notion: 'tem.before', modality: 'recognition' }, { notion: 'tem.after', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D6_BANK, demo: D6_DEMO, demoPolicy: 'notion',
    balance: { type: 'all', values: ['tem.before', 'tem.after'], key: 'notion' } }
];

export const M03_ITEMS_PER_CHALLENGE = 3;

export const M03_TEXT = {
  intro: 'Aujourd’hui, Wonder Mila se rend au château pour fêter l’anniversaire d’une princesse. Mais un tourbillon de magie a dispersé les décorations, les gâteaux et les pierres précieuses de sa couronne ! Même les petites licornes attendent leur goûter. Aide Wonder Mila à sauver la fête avant l’arrivée des invités !',
  end: 'Bravo ! Grâce à toi, les licornes ont reçu leur goûter, la couronne est réparée et le château est prêt. La princesse te remercie : la fête peut commencer !',
  realLife: [
    'Mettre deux, puis trois objets dans une boîte.',
    'Préparer une assiette pour chaque peluche.',
    'Comparer deux petits groupes d’objets : où y en a-t-il plus ?',
    'Raconter ce qui se passe avant et après avoir rangé un jouet.'
  ]
};

export const allM03Items = () => M03_CHALLENGES.flatMap(c => [...(c.demo || []), ...c.bank]);
