// Wonder Mila — Mission 01 « La chambre sens dessus dessous ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_01_La_chambre_sens_dessus_dessous_v0_2.md
// (§4, choix §9 validés par le créateur). Aucun item n'est généré : seules les
// options et positions explicitement permises sont mélangées à l'affichage.

export const M01_ID = 'mila-m01';
export const M01_CONTENT_VERSION = 1;
export const LEVELS = { N1: 1, N2: 2, R: 1 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M01-${challenge}-${levelCode}-${String(n).padStart(2, '0')}`,
  content_version: M01_CONTENT_VERSION, level: LEVELS[levelCode], level_code: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});

/* Noms et accords des objets (consignes lues par l'adulte). */
export const OBJECT_NAMES = {
  nounours: { name: 'nounours', det: 'le', f: false }, ballon: { name: 'ballon', det: 'le', f: false },
  voiture: { name: 'voiture', det: 'la', f: true }, canard: { name: 'canard', det: 'le', f: false },
  tambour: { name: 'tambour', det: 'le', f: false }, livre: { name: 'livre', det: 'le', f: false },
  chat: { name: 'chat', det: 'le', f: false }, cube: { name: 'cube', det: 'le', f: false },
  seau: { name: 'seau', det: 'le', f: false }, lit: { name: 'lit', det: 'le', f: false },
  table: { name: 'table', det: 'la', f: true }, chaise: { name: 'chaise', det: 'la', f: true }
};
const the = id => `${OBJECT_NAMES[id].det} ${OBJECT_NAMES[id].name}`;
const sizeWord = (size, id) => (size === 'big' ? 'grand' : 'petit') + (OBJECT_NAMES[id].f ? 'e' : '');

/* D1 — Le grand et le petit (select_one, gra.size.recognize). */
const RATIO = { N1: 0.5, N2: 0.55, R: 0.4 };
function d1(levelCode, n, object, answer, three = false) {
  const small = RATIO[levelCode];
  const big = id => ({ id, scale: 1, label: 'grand' }), sm = id => ({ id, scale: small, label: 'petit' });
  const options = !three ? [big('big'), sm('small')] : answer === 'big' ? [big('big'), sm('small-a'), sm('small-b')] : [sm('small'), big('big-a'), big('big-b')];
  return base('D1', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'gra.size.recognize', target: `size=${answer}`, object,
    options, accepted_answers: [answer],
    parent_instruction: `Montre-moi ${OBJECT_NAMES[object].det} ${sizeWord(answer, object)} ${OBJECT_NAMES[object].name}.`,
    correction: `Regarde, celui-ci est ${the(object).replace(OBJECT_NAMES[object].name, sizeWord(answer, object) + ' ' + OBJECT_NAMES[object].name)} : il est plus ${answer === 'big' ? 'grand' : 'petit'} que l’autre.`,
    ...(levelCode === 'R' ? { parent_hint: 'Avant de demander, montrez d’abord le grand et le petit sur un autre objet de la chambre.' } : {})
  });
}
const D1_BANK = [
  d1('N1', 1, 'nounours', 'big'), d1('N1', 2, 'ballon', 'small'), d1('N1', 3, 'voiture', 'big'),
  d1('N1', 4, 'canard', 'small'), d1('N1', 5, 'tambour', 'big'), d1('N1', 6, 'livre', 'small'),
  d1('N2', 1, 'ballon', 'big', true), d1('N2', 2, 'nounours', 'small', true), d1('N2', 3, 'voiture', 'small', true), d1('N2', 4, 'canard', 'big', true),
  d1('R', 1, 'tambour', 'big'), d1('R', 2, 'livre', 'small')
];
const D1_DEMO = [{ ...d1('N1', 1, 'nounours', 'big'), item_id: 'M01-D1-DEMO-01', mode: 'discovery', level_code: 'DEMO',
  parent_instruction: 'Regarde, celui-ci est grand, et celui-là est petit. Je touche le grand nounours. À toi : touche le grand nounours.' }];

/* D2 — Où est le chat ? (select_one, esp.on / esp.under, reconnaissance). */
const REL_WORD = { on: 'sur', under: 'sous' };
function d2(levelCode, n, furniture, object, answer) {
  const relations = levelCode === 'N2' ? ['on', 'under', 'next'] : ['on', 'under'];
  return base('D2', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: answer === 'on' ? 'esp.on' : 'esp.under', target: 'recognize',
    furniture, object, options: relations.map(id => ({ id, relation: id, label: { on: 'sur', under: 'sous', next: 'à côté' }[id] })), accepted_answers: [answer],
    parent_instruction: `Montre-moi l’image où ${the(object)} est ${REL_WORD[answer]} ${the(furniture)}.`,
    correction: answer === 'under' ? `Regarde : ici, ${the(object)} est sous ${the(furniture)}. ${the(furniture).replace(/^./, c => c.toUpperCase())} est au-dessus de lui.` : `Ici, ${the(object)} est sur ${the(furniture)} : il est posé dessus.`,
    ...(levelCode === 'R' ? { parent_hint: `Avant de demander, montrez sur la table l’autre position (${answer === 'on' ? 'sous' : 'sur'}).` } : {})
  });
}
const D2_BANK = [
  d2('N1', 1, 'lit', 'chat', 'under'), d2('N1', 2, 'table', 'ballon', 'on'), d2('N1', 3, 'chaise', 'nounours', 'under'),
  d2('N1', 4, 'lit', 'canard', 'on'), d2('N1', 5, 'table', 'chat', 'under'), d2('N1', 6, 'chaise', 'ballon', 'on'),
  d2('N2', 1, 'table', 'nounours', 'on'), d2('N2', 2, 'lit', 'ballon', 'under'), d2('N2', 3, 'chaise', 'chat', 'under'), d2('N2', 4, 'lit', 'nounours', 'on'),
  d2('R', 1, 'table', 'canard', 'under'), d2('R', 2, 'table', 'nounours', 'on')
];

/* D3 — Les boîtes à balles (select_one, num.count, sans chiffre écrit). */
const NUM_WORD = { 1: 'une balle', 2: 'deux balles', 3: 'trois balles' };
const COUNT_PHRASE = { 1: 'Comptons ensemble : une. Ici, il y a une balle.', 2: 'Comptons ensemble : une, deux. Ici, il y a deux balles.', 3: 'Comptons ensemble : une, deux, trois. Ici, il y a trois balles.' };
function d3(levelCode, n, color, quantities, answer) {
  return base('D3', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'num.count', target: `n=${answer}`, object: 'balle', color,
    options: quantities.map(q => ({ id: `n${q}`, count: q, label: 'boîte' })), accepted_answers: [`n${answer}`],
    parent_instruction: `Montre-moi la boîte où il y a ${NUM_WORD[answer]}.`, correction: COUNT_PHRASE[answer],
    ...(levelCode === 'R' ? { parent_hint: 'Avant de demander, comptez à voix haute les balles d’une autre boîte en touchant chaque balle.' } : {})
  });
}
const D3_BANK = [
  d3('N1', 1, 'rouge', [1, 3], 3), d3('N1', 2, 'bleu', [3, 1], 1), d3('N1', 3, 'jaune', [1, 3], 3), d3('N1', 4, 'vert', [3, 1], 1), d3('N1', 5, 'rouge', [2, 3], 2),
  d3('N2', 1, 'bleu', [1, 2, 3], 2), d3('N2', 2, 'jaune', [1, 2, 3], 3), d3('N2', 3, 'vert', [1, 2, 3], 1), d3('N2', 4, 'rouge', [1, 2, 3], 2),
  d3('R', 1, 'bleu', [1, 3], 3), d3('R', 2, 'jaune', [3, 1], 1)
];

/* D4 — Chaque jouet à sa place (place, esp.on / esp.under, manipulation). */
function d4(levelCode, n, furniture, object, answer) {
  const zones = levelCode === 'N2' ? ['on', 'under', 'next'] : ['on', 'under'];
  return base('D4', levelCode, n, {
    mechanic_id: 'place', primary_objective: answer === 'on' ? 'esp.on' : 'esp.under', target: 'placement',
    furniture, object: { id: object }, zones: zones.map(id => ({ id, relation: id })), accepted_answers: [answer],
    parent_instruction: `Mets ${the(object)} ${REL_WORD[answer]} ${the(furniture)}.`,
    correction: answer === 'under' ? `Regarde, sous ${the(furniture)}, c’est ici, en bas, en dessous. On réessaie ?` : `Regarde, sur ${the(furniture)}, c’est ici, en haut, posé dessus. On réessaie ?`,
    ...(levelCode === 'R' ? { parent_hint: `Avant de demander, montrez avec un autre objet la position « ${answer === 'on' ? 'sous' : 'sur'} » la table.` } : {})
  });
}
const D4_BANK = [
  d4('N1', 1, 'table', 'nounours', 'under'), d4('N1', 2, 'lit', 'ballon', 'on'), d4('N1', 3, 'chaise', 'chat', 'under'),
  d4('N1', 4, 'table', 'canard', 'on'), d4('N1', 5, 'lit', 'nounours', 'under'), d4('N1', 6, 'chaise', 'voiture', 'on'),
  d4('N2', 1, 'lit', 'chat', 'on'), d4('N2', 2, 'table', 'voiture', 'under'), d4('N2', 3, 'chaise', 'canard', 'on'), d4('N2', 4, 'lit', 'ballon', 'under'),
  d4('R', 1, 'table', 'chat', 'under'), d4('R', 2, 'table', 'ballon', 'on')
];
const D4_DEMO = [
  { ...d4('N1', 1, 'table', 'nounours', 'on'), item_id: 'M01-D4-DEMO-01', mode: 'discovery', level_code: 'DEMO', parent_instruction: 'Regarde, je prends le nounours et je le mets sur la table. (Montrez le geste, puis laissez l’enfant le refaire.)' },
  { ...d4('N1', 2, 'table', 'ballon', 'under'), item_id: 'M01-D4-DEMO-02', mode: 'discovery', level_code: 'DEMO', parent_instruction: 'À toi, mets le ballon sous la table.' }
];

/* D5 — Les coffres à jouets (place, tri.color, révision). */
const COLOR_ADJ = { rouge: { m: 'rouge', f: 'rouge' }, bleu: { m: 'bleu', f: 'bleue' }, jaune: { m: 'jaune', f: 'jaune' } };
function d5(levelCode, n, object, color) {
  const chests = levelCode === 'N2' ? ['rouge', 'bleu', 'jaune'] : ['rouge', 'bleu'];
  const adj = COLOR_ADJ[color][OBJECT_NAMES[object].f ? 'f' : 'm'];
  return base('D5', levelCode, n, {
    mechanic_id: 'place', primary_objective: 'tri.color', target: `colors=${chests.join(',')}`,
    object: { id: object, color }, zones: chests.map(c => ({ id: c, chest: c })), accepted_answers: [color],
    parent_instruction: `Range ${the(object)} dans le coffre de sa couleur.`,
    correction: `Regarde, ${the(object)} est ${adj} : ${OBJECT_NAMES[object].f ? 'elle' : 'il'} va dans le coffre ${color}.`,
    ...(levelCode === 'R' ? { parent_hint: 'Avant de demander, rangez vous-même un premier jouet dans le coffre de sa couleur en le disant.' } : {})
  });
}
const D5_BANK = [
  d5('N2', 1, 'voiture', 'jaune'), d5('N2', 2, 'ballon', 'bleu'), d5('N2', 3, 'cube', 'rouge'),
  d5('N2', 4, 'canard', 'jaune'), d5('N2', 5, 'voiture', 'rouge'), d5('N2', 6, 'cube', 'bleu'),
  d5('N1', 1, 'ballon', 'rouge'), d5('N1', 2, 'voiture', 'bleu'), d5('N1', 3, 'cube', 'bleu'), d5('N1', 4, 'seau', 'rouge'),
  d5('R', 1, 'ballon', 'bleu')
];

/* D6 — Les chaussettes jumelles (select_one, log.match_identical). */
const SOCK_ADJ = { bleu: 'bleue', rouge: 'rouge', jaune: 'jaune', vert: 'verte' };
const PATTERN_WORD = { etoiles: 'étoiles', rayures: 'rayures', pois: 'pois', coeurs: 'cœurs' };
const sock = s => { const [color, pattern] = s.split(':'); return { color, pattern }; };
function d6(levelCode, n, model, proposals) {
  const m = sock(model);
  const options = proposals.map(p => ({ id: p.replace(':', '-'), ...sock(p), label: 'chaussette' }));
  return base('D6', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'log.match_identical', target: levelCode === 'N2' ? 'attribute=motif+couleur' : 'attribute=motif',
    object: 'chaussette', model: m, options, accepted_answers: [model.replace(':', '-')],
    parent_instruction: 'Cette chaussette a perdu sa jumelle. Montre-moi la chaussette pareille.',
    correction: `Regarde, ces deux-là sont pareilles : mêmes ${PATTERN_WORD[m.pattern]}, même couleur ${SOCK_ADJ[m.color]}.`,
    ...(levelCode === 'R' ? { parent_hint: 'Avant de demander, montrez deux objets pareils dans la pièce en disant « pareils ».' } : {})
  });
}
const D6_BANK = [
  d6('N1', 1, 'bleu:etoiles', ['bleu:etoiles', 'bleu:rayures']), d6('N1', 2, 'rouge:pois', ['rouge:coeurs', 'rouge:pois']),
  d6('N1', 3, 'jaune:rayures', ['jaune:rayures', 'jaune:pois']), d6('N1', 4, 'vert:coeurs', ['vert:etoiles', 'vert:coeurs']),
  d6('N2', 1, 'bleu:pois', ['bleu:pois', 'rouge:pois', 'bleu:rayures']), d6('N2', 2, 'rouge:etoiles', ['jaune:etoiles', 'rouge:etoiles', 'rouge:coeurs']),
  d6('N2', 3, 'jaune:coeurs', ['jaune:pois', 'bleu:coeurs', 'jaune:coeurs']), d6('N2', 4, 'vert:rayures', ['vert:rayures', 'vert:etoiles', 'jaune:rayures']),
  d6('R', 1, 'rouge:etoiles', ['rouge:etoiles', 'bleu:rayures']), d6('R', 2, 'jaune:pois', ['vert:coeurs', 'jaune:pois'])
];

/* Défis dans l'ordre fixe D1 → D6. `notions` sert au niveau de départ ;
   `balance` impose l'équilibre des cibles sur les 3 items évalués (fiche §4.1). */
export const M01_CHALLENGES = [
  { id: 'D1', title: 'Le grand et le petit', transition: 'Les nounours se sont mélangés : il y en a des grands et des petits !', mechanic: 'select_one', notions: [{ notion: 'gra.size.recognize', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D1_BANK, demo: D1_DEMO, balance: { type: 'all', values: ['size=big', 'size=small'] } },
  { id: 'D2', title: 'Où est le chat ?', transition: 'Le chat se cache partout dans la chambre…', mechanic: 'select_one', notions: [{ notion: 'esp.on', modality: 'recognition' }, { notion: 'esp.under', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D2_BANK, balance: { type: 'all', values: ['on', 'under'], key: 'answer' } },
  { id: 'D3', title: 'Les boîtes à balles', transition: 'Le vent a mis des balles dans toutes les boîtes !', mechanic: 'select_one', notions: [{ notion: 'num.count', target: 'n=3', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D3_BANK, balance: { type: 'notAll', value: 'n=3' } },
  { id: 'D4', title: 'Chaque jouet à sa place', transition: 'Il faut remettre chaque jouet à sa place.', mechanic: 'place', notions: [{ notion: 'esp.on', modality: 'manipulation' }, { notion: 'esp.under', modality: 'manipulation' }], levels: ['N1', 'N2'], bank: D4_BANK, demo: D4_DEMO, balance: { type: 'all', values: ['on', 'under'], key: 'answer' } },
  { id: 'D5', title: 'Les coffres à jouets', transition: 'Les jouets doivent retourner dans leur coffre.', mechanic: 'place', notions: [{ notion: 'tri.color', modality: 'manipulation' }], levels: ['N1', 'N2'], bank: D5_BANK, balance: { type: 'distinct', count: 2, key: 'answer' } },
  { id: 'D6', title: 'Les chaussettes jumelles', transition: 'Les chaussettes ont perdu leur jumelle !', mechanic: 'select_one', notions: [{ notion: 'log.match_identical', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D6_BANK }
];

export const M01_ITEMS_PER_CHALLENGE = 3;

export const M01_TEXT = {
  intro: 'Cette nuit, un petit vent farceur est entré par la fenêtre de la chambre de Wonder Mila. Pfff ! Il a tout mélangé : les nounours, les ballons, les voitures et même les chaussettes ! Wonder Mila a besoin de toi pour remettre la chambre en ordre. Tu es prête ?',
  end: 'Bravo ! Grâce à toi, la chambre est toute rangée. Le petit vent farceur est reparti jouer dehors. Wonder Mila te dit merci !',
  realLife: [
    'Ranger ensemble les jouets de la chambre en disant « sur l’étagère », « sous le lit ».',
    'Trouver le plus grand et le plus petit doudou.',
    'Mettre une, deux ou trois chaussettes dans un panier.'
  ]
};

export const allM01Items = () => M01_CHALLENGES.flatMap(c => [...(c.demo || []), ...c.bank]);
