// Wonder Mila — Mission 02 « Les animaux cachés ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_02_Les_animaux_caches_v1_0.md
// (§4 à §9). Aucun item n'est généré : seules les options et les positions
// permises sont mélangées à l'affichage (règles Mila v1.5).

export const M02_ID = 'mila-m02';
export const M02_CONTENT_VERSION = 1;
export const M02_LEVELS = { N1: 1, N2: 2, R: 1, T: 1 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M02-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M02_CONTENT_VERSION, level: M02_LEVELS[levelCode], level_code: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});

/* Noms des animaux et des repères (consignes lues par l'adulte). */
export const ANIMAL_NAMES = {
  chien: { one: 'chien', many: 'chiens' }, poney: { one: 'poney', many: 'poneys' }, canard: { one: 'canard', many: 'canards' },
  lapin: { one: 'lapin', many: 'lapins' }, caneton: { one: 'caneton', many: 'canetons' }, chat: { one: 'chat', many: 'chats' }
};
const CONTAINERS = { 'enclos-rond': 'l’enclos', 'enclos-rect': 'l’enclos', panier: 'le panier' };
const CONTAINER_OF = { 'enclos-rond': 'de l’enclos', 'enclos-rect': 'de l’enclos', panier: 'du panier' };
const IN_WORD = { 'enclos-rond': 'dans l’enclos', 'enclos-rect': 'dans l’enclos', panier: 'dans le panier' };
const FURNITURE = { banc: 'le banc', table: 'la table' };
const the = id => `le ${ANIMAL_NAMES[id].one}`;

/* Orientation d'un repère : G = tête à gauche, D = tête à droite.
   « devant » = du côté de la tête, « derrière » = du côté de la queue. */
export const headSide = facing => (facing === 'G' ? 'left' : 'right');
export const relationOf = (facing, mobileSide) => (mobileSide === headSide(facing) ? 'front' : 'behind');
const REL = { front: 'devant', behind: 'derrière' };
const NOTION = { front: 'esp.front', behind: 'esp.behind', inside: 'esp.inside', outside: 'esp.outside', on: 'esp.on', under: 'esp.under' };

/* D1 — Devant ou derrière le chien ? (select_one, reconnaissance).
   N1/R : même orientation sur les deux cartes, le mobile change de côté.
   N2 : le mobile reste du même côté de l'écran, seule l'orientation du repère change. */
function d1(levelCode, n, landmark, mobile, layout, answer) {
  let options;
  if (levelCode === 'N2') {
    const side = layout; // 'left' | 'right'
    options = ['G', 'D'].map(f => ({ id: `card${f}`, facing: f, mobileSide: side, relation: relationOf(f, side), label: 'image' }));
  } else {
    options = ['left', 'right'].map(side => ({ id: relationOf(layout, side), facing: layout, mobileSide: side, relation: relationOf(layout, side), label: 'image' }));
  }
  const accepted = options.filter(o => o.relation === answer).map(o => o.id);
  return base('D1', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: NOTION[answer], target: 'recognize',
    landmark, object: mobile, layout: levelCode === 'N2' ? `side-${layout}` : layout, options, accepted_answers: accepted,
    parent_instruction: `Montre-moi l’image où ${the(mobile)} est ${REL[answer]} ${the(landmark)}.`,
    correction: `Regarde, ${the(mobile)} est ${REL[answer]} ${the(landmark)}, du côté de sa ${answer === 'front' ? 'tête' : 'queue'}.`
  });
}
const D1_BANK = [
  d1('N1', 1, 'chien', 'lapin', 'G', 'front'), d1('N1', 2, 'chien', 'caneton', 'D', 'behind'),
  d1('N1', 3, 'poney', 'chat', 'G', 'behind'), d1('N1', 4, 'poney', 'lapin', 'D', 'front'),
  d1('N1', 5, 'canard', 'caneton', 'G', 'front'), d1('N1', 6, 'canard', 'caneton', 'D', 'behind'),
  d1('N2', 7, 'chien', 'lapin', 'left', 'front'), d1('N2', 8, 'poney', 'chat', 'left', 'behind'),
  d1('N2', 9, 'chien', 'caneton', 'right', 'front'), d1('N2', 10, 'poney', 'lapin', 'right', 'behind'),
  d1('R', 11, 'chien', 'chat', 'D', 'front'), d1('R', 12, 'chien', 'chat', 'G', 'behind')
];
const D1_DEMO = [{ ...d1('N1', 0, 'chien', 'lapin', 'D', 'front'), item_id: 'M02-D1-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['esp.front', 'esp.behind'],
  parent_instruction: 'Regarde : ici, le lapin est devant le chien, du côté de sa tête. Là, il est derrière le chien, du côté de sa queue. À toi : montre-moi l’image où le lapin est devant le chien.' }];

/* D2 — Dans l'enclos ou dehors ? (select_one, reconnaissance). Côté extérieur
   alterné d'un item à l'autre ; N2 rapproche l'animal de la limite sans contact. */
function d2(levelCode, n, container, animal, answer) {
  const outsideSide = n % 2 ? 'right' : 'left';
  return base('D2', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: NOTION[answer], target: 'recognize',
    container, object: animal, near: levelCode === 'N2', outsideSide,
    options: [{ id: 'inside', where: 'inside', label: 'dedans' }, { id: 'outside', where: 'outside', label: 'dehors' }], accepted_answers: [answer],
    parent_instruction: answer === 'inside' ? `Montre-moi ${the(animal)} ${IN_WORD[container]}.` : `Montre-moi ${the(animal)} en dehors ${CONTAINER_OF[container]}.`,
    correction: `Regarde, ${the(animal)} est à l’${answer === 'inside' ? 'intérieur' : 'extérieur'} ${CONTAINER_OF[container]}.`
  });
}
const D2_BANK = [
  d2('N1', 1, 'enclos-rond', 'lapin', 'inside'), d2('N1', 2, 'enclos-rond', 'caneton', 'outside'),
  d2('N1', 3, 'panier', 'chat', 'inside'), d2('N1', 4, 'panier', 'lapin', 'outside'),
  d2('N1', 5, 'enclos-rect', 'poney', 'inside'), d2('N1', 6, 'enclos-rect', 'lapin', 'outside'),
  d2('N2', 7, 'enclos-rond', 'chat', 'inside'), d2('N2', 8, 'enclos-rond', 'lapin', 'outside'),
  d2('N2', 9, 'enclos-rect', 'caneton', 'inside'), d2('N2', 10, 'enclos-rect', 'lapin', 'outside'),
  d2('R', 11, 'enclos-rond', 'caneton', 'inside'), d2('R', 12, 'enclos-rond', 'chat', 'outside')
];
const D2_DEMO = [{ ...d2('N1', 0, 'enclos-rect', 'chat', 'inside'), item_id: 'M02-D2-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['esp.inside', 'esp.outside'],
  parent_instruction: 'Regarde : ici, le chat est dedans, à l’intérieur de l’enclos. Là, le chat est dehors, à l’extérieur. À toi : montre-moi le chat dans l’enclos.' }];

/* D3 — Combien d'animaux ? (select_one, num.count, reconnaissance de quantité,
   sans chiffre écrit ni marquage au toucher). T = disposition de transfert. */
const NUM = { 1: 'un', 2: 'deux', 3: 'trois' };
const COUNT = { 1: 'un', 2: 'un, deux', 3: 'un, deux, trois' };
const group = (animal, q) => `${NUM[q]} ${q > 1 ? ANIMAL_NAMES[animal].many : ANIMAL_NAMES[animal].one}`;
function d3(levelCode, n, animal, quantities, answer) {
  return base('D3', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'num.count', target: `n=${answer}`, object: animal,
    layout: levelCode === 'T' ? 'transfer' : 'line',
    options: quantities.map(q => ({ id: `n${q}`, count: q, label: 'groupe' })), accepted_answers: [`n${answer}`],
    parent_instruction: `Montre-moi le groupe où il y a ${group(animal, answer)}.`,
    correction: `Comptons ensemble : ${COUNT[answer]}. Ici, il y a ${group(animal, answer)}.`
  });
}
const D3_BANK = [
  d3('N1', 1, 'lapin', [1, 2], 1), d3('N1', 2, 'caneton', [1, 2], 2), d3('N1', 3, 'chat', [1, 3], 3),
  d3('N1', 4, 'chien', [1, 3], 1), d3('N1', 5, 'lapin', [2, 3], 2), d3('N1', 6, 'caneton', [2, 3], 3),
  d3('N2', 7, 'lapin', [1, 2, 3], 3), d3('N2', 8, 'caneton', [1, 2, 3], 2), d3('N2', 9, 'chat', [1, 2, 3], 1),
  d3('T', 10, 'chat', [2, 3], 3), d3('T', 11, 'lapin', [2, 3], 2),
  d3('R', 12, 'chien', [1, 2], 2), d3('R', 13, 'chat', [1, 2], 1)
];
const D3_DEMO = [{ ...d3('N1', 0, 'caneton', [2, 3], 2), item_id: 'M02-D3-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['num.count'],
  parent_instruction: 'Regarde, je montre chaque caneton : un, deux. Il y a deux canetons. À toi : montre-moi le groupe où il y a deux canetons.' }];

/* D4 — Aide les animaux à se placer (place, manipulation). Deux sous-séries :
   devant/derrière puis dedans/dehors, une relation par item. */
function d4(levelCode, n, landmark, facing, mobile, answer) {
  const animalLandmark = !!ANIMAL_NAMES[landmark];
  const zones = animalLandmark ? ['front', 'behind'] : ['inside', 'outside'];
  const where = animalLandmark ? `${REL[answer]} ${the(landmark)}` : answer === 'inside' ? IN_WORD[landmark] : `en dehors ${CONTAINER_OF[landmark]}`;
  return base('D4', levelCode, n, {
    mechanic_id: 'place', primary_objective: NOTION[answer], target: 'placement',
    landmark, ...(animalLandmark ? { facing } : { container: landmark }), object: { id: mobile },
    zones: zones.map(id => ({ id, relation: id })), accepted_answers: [answer],
    parent_instruction: `Mets ${the(mobile)} ${where}.`,
    correction: animalLandmark
      ? `Ici, ${the(mobile)} est ${REL[answer]} ${the(landmark)}, près de sa ${answer === 'front' ? 'tête' : 'queue'}.`
      : `Ici, ${the(mobile)} est à l’${answer === 'inside' ? 'intérieur' : 'extérieur'} ${CONTAINER_OF[landmark]}.`
  });
}
const D4_BANK = [
  d4('N1', 1, 'chien', 'G', 'lapin', 'front'), d4('N1', 2, 'chien', 'D', 'chat', 'behind'),
  d4('N1', 3, 'poney', 'D', 'caneton', 'front'), d4('N1', 4, 'poney', 'G', 'lapin', 'behind'),
  d4('N1', 5, 'enclos-rond', null, 'caneton', 'inside'), d4('N1', 6, 'enclos-rond', null, 'lapin', 'outside'),
  d4('N1', 7, 'panier', null, 'chat', 'inside'), d4('N1', 8, 'enclos-rect', null, 'poney', 'outside'),
  d4('R', 9, 'chien', 'D', 'lapin', 'front'), d4('R', 10, 'chien', 'G', 'chat', 'behind'),
  d4('R', 11, 'enclos-rond', null, 'chat', 'inside'), d4('R', 12, 'enclos-rond', null, 'caneton', 'outside')
];
/* Démonstrations « si nécessaire » : chacune avant sa sous-série (before_index). */
const D4_DEMO = [
  { ...d4('N1', 0, 'poney', 'G', 'chat', 'behind'), item_id: 'M02-D4-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['esp.front', 'esp.behind'], before_index: 0,
    parent_instruction: 'Regarde : je mets le chat derrière le poney, du côté de sa queue. De l’autre côté, près de sa tête, il serait devant. À toi : mets le chat derrière le poney.' },
  { ...d4('N1', 0, 'enclos-rect', null, 'lapin', 'inside'), item_id: 'M02-D4-DEMO-02', mode: 'discovery', level_code: 'DEMO', demo_notions: ['esp.inside', 'esp.outside'], before_index: 2,
    parent_instruction: 'Regarde : je mets le lapin dans l’enclos, à l’intérieur. Dehors, ce serait à l’extérieur. À toi : mets le lapin dans l’enclos.' }
];

/* D5 — Les animaux autour du banc (place, esp.on / esp.under, manipulation).
   N2 ajoute une zone « à côté » du meuble. Jamais « au-dessus » pour « sur ». */
function d5(levelCode, n, furniture, animal, answer) {
  const zones = levelCode === 'N2' ? ['on', 'under', 'next'] : ['on', 'under'];
  return base('D5', levelCode, n, {
    mechanic_id: 'place', primary_objective: NOTION[answer], target: 'placement',
    furniture, object: { id: animal }, zones: zones.map(id => ({ id, relation: id })), accepted_answers: [answer],
    parent_instruction: `Mets ${the(animal)} ${answer === 'on' ? 'sur' : 'sous'} ${FURNITURE[furniture]}.`,
    correction: answer === 'on' ? `Regarde, ${the(animal)} est posé sur ${FURNITURE[furniture]}.` : `Regarde, ${the(animal)} est sous ${FURNITURE[furniture]}.`
  });
}
const D5_BANK = [
  d5('N1', 1, 'banc', 'chat', 'on'), d5('N1', 2, 'banc', 'lapin', 'under'), d5('N1', 3, 'table', 'caneton', 'on'),
  d5('N1', 4, 'table', 'chat', 'under'), d5('N1', 5, 'banc', 'caneton', 'under'), d5('N1', 6, 'banc', 'lapin', 'on'),
  d5('N2', 7, 'banc', 'chat', 'under'), d5('N2', 8, 'banc', 'caneton', 'on'), d5('N2', 9, 'table', 'lapin', 'under'), d5('N2', 10, 'table', 'chat', 'on'),
  d5('R', 11, 'table', 'caneton', 'under'), d5('R', 12, 'table', 'lapin', 'on')
];

/* D6 — Les fanions du goûter (select_one, mot.continue, suite AB). */
export const nextInPattern = sequence => sequence[sequence.length - 2];
function d6(levelCode, n, sequence, choices) {
  const answer = nextInPattern(sequence);
  return base('D6', levelCode, n, {
    mechanic_id: 'select_one', primary_objective: 'mot.continue', target: 'pattern=AB', object: 'fanion',
    sequence, options: choices.map(c => ({ id: c, color: c, label: 'fanion' })), accepted_answers: [answer],
    parent_instruction: 'Quel fanion vient juste après ? Montre-moi celui qui manque.',
    correction: `Regarde : ${sequence.join(', ')}… et maintenant ${answer} !`
  });
}
const D6_BANK = [
  d6('N1', 1, ['rouge', 'bleu', 'rouge', 'bleu'], ['rouge', 'bleu']), d6('N1', 2, ['jaune', 'vert', 'jaune', 'vert'], ['jaune', 'vert']),
  d6('N1', 3, ['bleu', 'jaune', 'bleu', 'jaune'], ['bleu', 'jaune']), d6('N1', 4, ['vert', 'rouge', 'vert', 'rouge'], ['vert', 'rouge']),
  d6('N1', 5, ['rouge', 'jaune', 'rouge', 'jaune', 'rouge'], ['rouge', 'jaune']), d6('N1', 6, ['bleu', 'vert', 'bleu', 'vert', 'bleu'], ['bleu', 'vert']),
  d6('N2', 7, ['jaune', 'bleu', 'jaune', 'bleu'], ['jaune', 'bleu', 'vert']), d6('N2', 8, ['bleu', 'rouge', 'bleu', 'rouge', 'bleu'], ['bleu', 'rouge', 'jaune']),
  d6('N2', 9, ['vert', 'jaune', 'vert', 'jaune'], ['vert', 'jaune', 'rouge']),
  d6('R', 10, ['bleu', 'rouge', 'bleu', 'rouge', 'bleu', 'rouge'], ['bleu', 'rouge']), d6('R', 11, ['jaune', 'vert', 'jaune', 'vert', 'jaune', 'vert'], ['jaune', 'vert'])
];
const D6_DEMO = [{ ...d6('N1', 0, ['vert', 'bleu', 'vert', 'bleu'], ['vert', 'bleu']), item_id: 'M02-D6-DEMO-01', mode: 'discovery', level_code: 'DEMO', demo_notions: ['mot.continue'],
  parent_instruction: 'Regarde, je montre les fanions : vert, bleu, vert, bleu… Après, c’est vert ! À toi : montre-moi le fanion qui manque.' }];

/* Défis dans l'ordre fixe D1 → D6. `items` : nombre d'items évalués (D4 : 4).
   `demoPolicy: 'notion'` : démonstration seulement pour une relation nouvelle ou
   non fonctionnelle (aucune réussite autonome observée), jamais pour la seule
   mécanique déjà connue. `balance.key: 'notion'` équilibre par relation. */
export const M02_CHALLENGES = [
  { id: 'D1', title: 'Devant ou derrière ?', transition: 'Où sont les amis du chien ?', mechanic: 'select_one', items: 3, notions: [{ notion: 'esp.front', modality: 'recognition' }, { notion: 'esp.behind', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D1_BANK, demo: D1_DEMO, demoPolicy: 'notion', varyBy: 'layout', balance: { type: 'all', values: ['esp.front', 'esp.behind'], key: 'notion' } },
  { id: 'D2', title: 'Dans l’enclos ou dehors ?', transition: 'Les animaux jouent autour des enclos.', mechanic: 'select_one', items: 3, notions: [{ notion: 'esp.inside', modality: 'recognition' }, { notion: 'esp.outside', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D2_BANK, demo: D2_DEMO, demoPolicy: 'notion', balance: { type: 'all', values: ['esp.inside', 'esp.outside'], key: 'notion' } },
  { id: 'D3', title: 'Combien d’animaux ?', transition: 'Il faut retrouver les groupes d’animaux.', mechanic: 'select_one', items: 3, notions: [{ notion: 'num.count', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D3_BANK, demo: D3_DEMO, demoPolicy: 'notion', balance: { type: 'vary' } },
  { id: 'D4', title: 'Aide les animaux à se placer', transition: 'Aide-les à rejoindre leur place.', mechanic: 'place', items: 4, notions: [{ notion: 'esp.front', modality: 'manipulation' }, { notion: 'esp.behind', modality: 'manipulation' }, { notion: 'esp.inside', modality: 'manipulation' }, { notion: 'esp.outside', modality: 'manipulation' }], levels: ['N1'], bank: D4_BANK, demo: D4_DEMO, demoPolicy: 'notion', balance: { type: 'plan', key: 'notion', plan: [['esp.front', 'esp.behind'], ['esp.front', 'esp.behind'], ['esp.inside', 'esp.outside'], ['esp.inside', 'esp.outside']] } },
  { id: 'D5', title: 'Autour du banc', transition: 'Regarde autour des bancs !', mechanic: 'place', items: 3, notions: [{ notion: 'esp.on', modality: 'manipulation' }, { notion: 'esp.under', modality: 'manipulation' }], levels: ['N1', 'N2'], bank: D5_BANK, balance: { type: 'all', values: ['esp.on', 'esp.under'], key: 'notion' } },
  { id: 'D6', title: 'Les fanions du goûter', transition: 'Il manque des fanions pour la fête !', mechanic: 'select_one', items: 3, notions: [{ notion: 'mot.continue', modality: 'recognition' }], levels: ['N1', 'N2'], bank: D6_BANK, demo: D6_DEMO, demoPolicy: 'notion' }
];

export const M02_ITEMS_PER_CHALLENGE = 3;

export const M02_TEXT = {
  intro: 'Aujourd’hui, Wonder Mila se promène dans un petit parc où vivent plein d’animaux. Mais les animaux ont décidé de jouer à cache-cache ! Certains sont cachés derrière leurs amis, d’autres sont entrés dans leur enclos et quelques-uns se sont installés sous les bancs. Aide Wonder Mila à retrouver tous les animaux avant le goûter !',
  end: 'Bravo ! Tous les animaux sont retrouvés. Wonder Mila peut partager le goûter avec ses amis !',
  realLife: [
    'Cacher un doudou devant puis derrière une chaise bien tournée (ou se mettre derrière une personne).',
    'Mettre un jouet dans un panier, puis en dehors.',
    'Compter ensemble trois objets.',
    'Reproduire une suite de deux couleurs avec des cubes.'
  ]
};

export const allM02Items = () => M02_CHALLENGES.flatMap(c => [...(c.demo || []), ...c.bank]);
