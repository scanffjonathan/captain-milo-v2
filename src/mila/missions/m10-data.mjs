// Wonder Mila — Mission 10 « La maison de poupées ».
// Banques recopiées de la fiche docs/pedagogie/Wonder_Mila_Mission_10_La_maison_de_poupees_v1_0.md
// (§4 à §9). Aucun item n'est généré : seuls les choix et les réserves sont mélangés à l'affichage.
// Paliers (`skills`) : voir mila-ladder.mjs, montée après deux réussites « toute seule ».
// Aucun palier ne s'appuie sur M01 à M08, réussies avec beaucoup d'aide (créateur, 1er janvier 2027).
import { numberWord } from './m03-data.mjs';
import { things } from './m09-data.mjs';

export const M10_ID = 'mila-m10';
export const M10_CONTENT_VERSION = 1;
export const M10_ITEMS_PER_CHALLENGE = 3;
/* Rang de difficulté affiché dans le suivi ; ce n'est pas un état de maîtrise. */
const RANKS = { R: 1, N1: 1, N2: 2, N3: 2, N4: 3, N5: 4, P1: 1, P2: 1, P3: 2, P4: 2, P5: 3, P6: 4, C1: 1, C2: 2, C3: 3, C4: 3, A1: 1, A2: 2, A3: 3, A4: 3, A5: 4, S1: 1, S2: 2, S3: 3, S4: 4, U1: 1, U2: 2, U3: 2, U4: 3 };

const base = (challenge, levelCode, n, extra) => ({
  item_id: `M10-${challenge}-${String(n).padStart(2, '0')}`,
  content_version: M10_CONTENT_VERSION, level: RANKS[levelCode], level_code: levelCode, skill: levelCode,
  mode: 'independent_action', secondary_notions: [],
  ...(levelCode === 'R' ? { fallback: true } : {}), ...extra
});
const demo = (id, item, extra = {}) => ({ ...item, item_id: `M10-${id}`, mode: 'discovery', level_code: 'DEMO', skill: undefined, fallback: undefined, ...extra });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const countTo = n => cap(Array.from({ length: n }, (_, i) => numberWord(i + 1)).join(', '));
const FEMALE = ['tasse', 'assiette', 'étoile'], one = thing => `${FEMALE.includes(thing) ? 'une' : 'un'} ${thing}`;
const plural = thing => things(thing, 2).split(' ')[1], of = thing => `${/^[aeéo]/.test(thing) ? 'd’' : 'de '}${plural(thing)}`;

/* ---------- D1 — Les petites chambres ---------- */
function d1(levelCode, n, labels, thing, reserve) {
  const dots = ['N2', 'R'].includes(levelCode), ids = labels.map((_, i) => `chambre-${i + 1}`), many = labels.length > 1;
  return base('D1', levelCode, n, {
    mechanic_id: 'distribute', parts: true, object: thing, dots, destinations: ids.map(id => ({ id, kind: 'chambre' })), reserve, expected: Object.fromEntries(ids.map((id, i) => [id, labels[i]])),
    primary_objective: dots ? 'num.make' : 'num.digit.quantity', target: many ? `${numberWord(labels.length)} chambres, 1 à 4` : `n=${labels[0]}`,
    parent_instruction: many ? 'Regarde les chiffres. Mets ce qu’il faut dans chaque chambre.' : 'Regarde le chiffre. Mets ce qu’il faut dans la chambre.',
    correction: many ? 'Regarde le chiffre de chaque chambre.' : `C’est un ${labels[0]}. Il faut ${things(thing, labels[0])}.`
  });
}
const D1_BANK = [
  d1('N1', 1, [2], 'tasse', 6), d1('N1', 2, [3], 'livre', 7), d1('N1', 3, [1], 'ballon', 5), d1('N1', 4, [3], 'assiette', 6), d1('N1', 5, [2], 'ourson', 7),
  d1('N2', 6, [4], 'livre', 8), d1('N2', 7, [4], 'tasse', 7), d1('N2', 8, [4], 'ourson', 9),
  d1('N3', 9, [4], 'assiette', 9), d1('N3', 10, [3], 'ballon', 8), d1('N3', 11, [4], 'tasse', 8), d1('N3', 12, [2], 'livre', 7), d1('N3', 13, [4], 'ourson', 8),
  d1('N4', 14, [1, 3], 'tasse', 8), d1('N4', 15, [3, 2], 'ourson', 9), d1('N4', 16, [4, 1], 'ballon', 9), d1('N4', 17, [2, 4], 'assiette', 10), d1('N4', 18, [4, 3], 'livre', 11), d1('N4', 19, [3, 4], 'tasse', 10),
  d1('N5', 20, [2, 1, 3], 'livre', 10), d1('N5', 21, [4, 2, 1], 'ballon', 11), d1('N5', 22, [3, 1, 4], 'assiette', 12), d1('N5', 23, [2, 4, 3], 'ourson', 12),
  d1('R', 24, [2], 'ballon', 5), d1('R', 25, [1], 'livre', 4), d1('R', 26, [3], 'assiette', 6)
];
const D1_DEMO = [demo('D1-DEMO', d1('N1', 0, [2], 'étoile', 5), { parent_instruction: 'C’est un 2 : je mets deux étoiles. Il en reste, et c’est normal. Touche la coche.' })];
/* Seules preuves venues d'ailleurs : les colis de M09 réussis « toute seule », étiquette par étiquette, sans points. */
const parcels = labels => ({ notion: 'num.digit.quantity', modality: 'manipulation', when: a => a.mission_id === 'mila-m09' && a.challenge_id === 'D2' && a.alone === true && (a.first_relations || []).some(r => r.correct && labels.some(n => r.ref === `quantité ${n}`)) });
const D1_SKILLS = {
  N1: { fallback: ['R'], demo: 'M10-D1-DEMO', evidence: parcels([1, 2, 3]) }, N2: { requires: ['N1'], fallback: ['N1'] }, N3: { requires: ['N2'], fallback: ['N2'], evidence: parcels([4]) },
  N4: { requires: ['N3'], fallback: ['N3'] }, N5: { requires: ['N4'], fallback: ['N4'] }, R: { reserve: true }
};

/* ---------- D2 — Les poupées ----------
   « danseuse A1 » : première colonne à gauche, étage du haut. La plante est toujours contre le mur de gauche.
   Le modèle est toujours à gauche, la maison à remplir à droite. Le palier P1 et ses items D2-01 à D2-05 (modèle au-dessus,
   trop facile : il suffisait de copier tout droit) sont retirés. Ne pas réutiliser ces numéros : d'anciens essais les portent. */
const DOLLS = { danseuse: 'la danseuse', pirate: 'le pirate', astronaute: 'l’astronaute', princesse: 'la princesse', jardinier: 'le jardinier' };
export const DOLL_NAMES = Object.keys(DOLLS);
const D2_TARGET = { R: 'une rangée, une poupée', P1: 'une rangée, modèle au-dessus', P2: 'une rangée, modèle à côté', P3: 'une rangée, trois poupées', P4: 'deux étages de deux, deux poupées', P5: 'deux étages de deux, trois poupées', P6: 'deux étages de trois' };
export const roomId = at => `place-${at}`;
function d2(levelCode, n, cols, rows, model) {
  const put = model.split(', ').map(x => x.split(' ')), all = put.length > 1;
  return base('D2', levelCode, n, {
    mechanic_id: 'place_many', scene: 'dollhouse', complete: true, primary_objective: 'esp.grid', target: D2_TARGET[levelCode], object: model, cols, rows,
    pieces: put.map(([who]) => ({ id: who, kind: who, label: who })), zones: Array.from({ length: cols * rows }, (_, i) => `${'ABC'[i % cols]}${Math.floor(i / cols) + 1}`).map(at => ({ id: roomId(at), label: `place ${at}` })),
    expected: Object.fromEntries(put.map(([who, at]) => [roomId(at), who])),
    parent_instruction: `Regarde la première maison. Mets ${all ? 'chaque poupée' : 'la poupée'} à la même place dans l’autre maison.`,
    correction: all ? 'Regarde où est la plante dans les deux maisons.' : 'Regarde où est la plante.'
  });
}
const row3 = (code, n, model) => d2(code, n, 3, 1, model), two2 = (code, n, model) => d2(code, n, 2, 2, model), two3 = (n, model) => d2('P6', n, 3, 2, model);
const D2_BANK = [
  row3('P2', 6, 'danseuse A1, jardinier B1'), row3('P2', 7, 'jardinier A1, princesse C1'), row3('P2', 8, 'pirate B1, princesse C1'), row3('P2', 9, 'jardinier A1, astronaute C1'), row3('P2', 10, 'princesse B1, pirate C1'),
  row3('P3', 11, 'pirate A1, princesse B1, danseuse C1'), row3('P3', 12, 'danseuse A1, jardinier B1, astronaute C1'), row3('P3', 13, 'pirate A1, jardinier B1, princesse C1'), row3('P3', 14, 'astronaute A1, pirate B1, princesse C1'), row3('P3', 15, 'astronaute A1, jardinier B1, danseuse C1'),
  two2('P4', 16, 'danseuse A1, pirate B2'), two2('P4', 17, 'astronaute A2, pirate B2'), two2('P4', 18, 'jardinier A1, princesse B1'), two2('P4', 19, 'danseuse B1, princesse A2'), two2('P4', 20, 'danseuse A1, astronaute B2'),
  two2('P5', 21, 'jardinier A1, astronaute B1, pirate A2'), two2('P5', 22, 'pirate A1, jardinier A2, astronaute B2'), two2('P5', 23, 'princesse B1, jardinier A2, danseuse B2'), two2('P5', 24, 'astronaute A1, jardinier B1, pirate B2'),
  two3(25, 'astronaute B1, princesse C1, danseuse B2'), two3(26, 'princesse A2, danseuse B2, jardinier C2'), two3(27, 'pirate B1, danseuse B2, jardinier C2'), two3(28, 'astronaute B1, princesse C1, jardinier C2'), two3(29, 'danseuse A1, princesse B1, jardinier B2'), two3(30, 'danseuse B1, princesse A2, pirate B2'),
  row3('R', 31, 'pirate C1'), row3('R', 32, 'astronaute B1'), row3('R', 33, 'princesse A1'),
  row3('P2', 34, 'danseuse A1, pirate C1'), row3('P2', 35, 'astronaute A1, princesse B1'), row3('P2', 36, 'danseuse B1, astronaute C1'), row3('P2', 37, 'astronaute B1, princesse C1'), row3('P2', 38, 'princesse A1, danseuse B1')
];
/* Gardés pour décrire les anciens essais dans l'export ; jamais proposés, et sans effet sur les paliers. */
const D2_RETIRED = [
  row3('P1', 1, 'danseuse A1, pirate C1'), row3('P1', 2, 'astronaute A1, princesse B1'), row3('P1', 3, 'danseuse B1, astronaute C1'), row3('P1', 4, 'astronaute B1, princesse C1'), row3('P1', 5, 'princesse A1, danseuse B1')
];
const BESIDE = 'La danseuse est à côté de la plante. Je la mets à côté de la plante.';
const D2_DEMO = [
  demo('D2-DEMO-P2', row3('P2', 0, 'danseuse A1'), { parent_instruction: `${BESIDE} Touche la coche.` })
];
const D2_SKILLS = {
  P2: { fallback: ['R'], demo: 'M10-D2-DEMO-P2' }, P3: { requires: ['P2'], fallback: ['P2'] },
  P4: { requires: ['P3'], fallback: ['P3'] }, P5: { requires: ['P4'], fallback: ['P4'] }, P6: { requires: ['P5'], fallback: ['P5'] }, R: { reserve: true }
};
/* « Le pirate est en bas, à côté de la plante. Ici aussi. » */
const whereIs = (item, zone) => {
  const [column, row] = zone.slice(-2), side = column === 'A' ? 'à côté de la plante' : item.cols === 3 && column === 'B' ? 'au milieu' : 'de l’autre côté, loin de la plante';
  return `${item.rows > 1 ? `${row === '1' ? 'en haut' : 'en bas'}, ` : ''}${side}`;
};
export const dollCorrection = (item, relations) => relations.filter(r => !r.correct).slice(0, 2).map(r => `${cap(DOLLS[r.object])} est ${whereIs(item, r.ref)}. Ici aussi.`).join(' ');

/* ---------- D3 — Les étagères ---------- */
const COMPARE = { plus: 'num.compare.more', moins: 'num.compare.less', autant: 'num.compare.equal' };
const shelfId = count => `etagere-${count}`;
export const shelfCount = id => +id.split('-')[1];
function d3(levelCode, n, word, thing, shelves, good, model = null) {
  return base('D3', levelCode, n, {
    mechanic_id: 'select_one', scene: 'shelves', primary_objective: COMPARE[word], target: `le ${word}, ${shelves.length} étagères`, object: thing, word, model, tricky: levelCode === 'C3',
    options: shelves.map(count => ({ id: shelfId(count), count, label: `étagère de ${count}` })), accepted_answers: [shelfId(good)],
    parent_instruction: word === 'autant' ? `Regarde l’étagère du haut. Montre-moi l’étagère où il y a autant ${of(thing)}.` : `Montre-moi l’étagère où il y a le ${word} ${of(thing)}.`,
    correction: word === 'autant' ? `${cap(things(thing, model))} en haut, ${numberWord(good, FEMALE.includes(thing))} ici : il y en a autant.` : `Ici, il y a ${things(thing, good)} : c’est là qu’il y en a le ${word}.`
  });
}
export const shelfCorrection = (item, answer) => `${item.word === 'autant' ? '' : 'Regarde ce qui dépasse. '}Là, il y a ${things(item.object, shelfCount(answer))}. ${item.correction}`;
const D3_BANK = [
  d3('C1', 1, 'plus', 'tasse', [1, 2, 4], 4), d3('C1', 2, 'plus', 'livre', [3, 1, 2], 3), d3('C1', 3, 'plus', 'ourson', [1, 4, 3], 4), d3('C1', 4, 'plus', 'assiette', [2, 4, 1], 4),
  d3('C2', 5, 'moins', 'livre', [4, 1, 2], 1), d3('C2', 6, 'moins', 'tasse', [3, 1, 4], 1), d3('C2', 7, 'moins', 'assiette', [2, 4, 1], 1), d3('C2', 8, 'moins', 'ballon', [1, 3, 2], 1), d3('C2', 9, 'moins', 'ourson', [4, 1, 3], 1),
  d3('C3', 10, 'moins', 'tasse', [2, 3, 4], 2), d3('C3', 11, 'plus', 'ballon', [3, 4, 2], 4), d3('C3', 12, 'moins', 'livre', [4, 2, 3], 2), d3('C3', 13, 'plus', 'assiette', [4, 2, 3], 4), d3('C3', 14, 'moins', 'ourson', [3, 4, 2], 2), d3('C3', 15, 'moins', 'ballon', [4, 3, 2], 2),
  d3('C4', 16, 'autant', 'tasse', [1, 2, 3], 2, 2), d3('C4', 17, 'autant', 'livre', [2, 3, 4], 3, 3), d3('C4', 18, 'autant', 'ballon', [1, 3, 2], 1, 1), d3('C4', 19, 'autant', 'ourson', [4, 2, 3], 4, 4), d3('C4', 20, 'autant', 'assiette', [2, 4, 3], 3, 3),
  d3('R', 21, 'moins', 'ballon', [1, 3], 1), d3('R', 22, 'moins', 'tasse', [1, 4], 1), d3('R', 23, 'plus', 'livre', [1, 3], 3)
];
const D3_DEMO = [
  demo('D3-DEMO-C2', d3('C2', 0, 'moins', 'étoile', [3, 4, 1], 1), { parent_instruction: 'Ici, il y en a beaucoup. Là aussi. Ici, il n’y en a qu’une : c’est là qu’il y en a le moins. Touche-la.' }),
  demo('D3-DEMO-C4', d3('C4', 0, 'autant', 'étoile', [1, 2, 4], 2, 2), { parent_instruction: 'Une ici, une là. Deux et deux, il y en a autant. Touche cette étagère.' })
];
const D3_SKILLS = {
  C1: { fallback: ['R'] }, C2: { requires: ['C1'], fallback: ['R'], demo: 'M10-D3-DEMO-C2' }, C3: { requires: ['C2'], fallback: ['C2'] }, C4: { requires: ['C2'], fallback: ['C2'], demo: 'M10-D3-DEMO-C4' }, R: { reserve: true }
};

/* ---------- D4 — Le grand rangement ----------
   Lignes : couleurs ; colonnes : sortes. « Lj » : lampe jaune. E et K : étoile et cœur, réservés à la démonstration. */
const FURNITURE = { C: ['la chaise', 'les chaises', true], L: ['la lampe', 'les lampes', true], S: ['le coussin', 'les coussins', false], E: ['l’étoile', 'les étoiles', true], K: ['le cœur', 'les cœurs', false] };
const TINT = { r: ['rouge', 'rouge'], b: ['bleu', 'bleue'], j: ['jaune', 'jaune'], v: ['vert', 'verte'], i: ['violet', 'violette'] };
const theFurniture = ([thing, color]) => `${FURNITURE[thing][0]} ${TINT[color][FURNITURE[thing][2] ? 1 : 0]}`;
export const furnitureName = id => theFurniture(id).replace(/^(la |le |l’)/, '');
const lineOf = color => `la ligne ${TINT[color][1]}`, caseId = (r, c) => `case-${r + 1}-${c + 1}`;
function d4(levelCode, n, rows, columns, given) {
  const ids = given.split(' '), common = { object: `${rows} ${columns} ${given}`, rows: [...rows], columns: [...columns] };
  // R : une seule question, la couleur. Un dépôt suffit, sans coche.
  if (levelCode === 'R') return base('D4', levelCode, n, {
    ...common, mechanic_id: 'place', primary_objective: 'tri.color', target: 'couleur du meuble', furniture: given, object: { id: given, label: furnitureName(given) },
    zones: common.rows.map((color, i) => ({ id: `ligne-${i + 1}`, color, label: lineOf(color) })), accepted_answers: [`ligne-${rows.indexOf(given[1]) + 1}`],
    parent_instruction: 'Range ce meuble sur la ligne de sa couleur.', correction: `${cap(theFurniture(given))} va sur ${lineOf(given[1])}.`
  });
  const single = levelCode === 'A1';
  return base('D4', levelCode, n, {
    ...common, mechanic_id: 'place_many', scene: 'wardrobe', complete: true, ...(single ? { instant: true } : {}), primary_objective: 'tri.two_criteria', target: `tableau ${rows.length} × ${columns.length}, ${ids.length > 1 ? `${numberWord(ids.length)} meubles` : 'un meuble'}`,
    pieces: ids.map(id => ({ id, kind: id, label: furnitureName(id) })),
    zones: common.rows.flatMap((color, r) => common.columns.map((thing, c) => ({ id: caseId(r, c), kind: thing + color, label: `case : ${furnitureName(thing + color)}` }))),
    expected: Object.fromEntries(ids.map(id => [caseId(rows.indexOf(id[1]), columns.indexOf(id[0])), id])),
    parent_instruction: `Regarde la couleur, puis le meuble. Où ${single ? 'le ranges-tu' : 'ranges-tu ces meubles'} ?`, correction: 'Regarde la couleur, puis le meuble.'
  });
}
/* Ce qui n'allait pas : la ligne (couleur) ou la colonne (sorte). */
export const tableCorrection = relations => relations.filter(r => !r.correct).slice(0, 2).map(({ object: id, error }) => `${cap(theFurniture(id))} va ${error === 'couleur' ? `sur ${lineOf(id[1])}` : error === 'sorte' ? `avec ${FURNITURE[id[0]][1]}` : `sur ${lineOf(id[1])}, avec ${FURNITURE[id[0]][1]}`}.`).join(' ');
const D4_BANK = [
  d4('A1', 1, 'jb', 'SL', 'Lj'), d4('A1', 2, 'jr', 'LS', 'Sr'), d4('A1', 3, 'jb', 'CL', 'Cb'), d4('A1', 4, 'jb', 'SC', 'Sj'), d4('A1', 5, 'br', 'LS', 'Lr'),
  d4('A2', 6, 'jb', 'LC', 'Lj Cj'), d4('A2', 7, 'rb', 'SL', 'Sr Sb'), d4('A2', 8, 'jr', 'SC', 'Cr Sr'), d4('A2', 9, 'br', 'CL', 'Lb Lr'), d4('A2', 10, 'rj', 'SL', 'Sj Lj'), d4('A2', 11, 'rb', 'LC', 'Cr Cb'),
  d4('A3', 12, 'bj', 'CLS', 'Cb Lb'), d4('A3', 13, 'br', 'SLC', 'Sr Cr'), d4('A3', 14, 'bj', 'CSL', 'Lb Sb'), d4('A3', 15, 'rj', 'LSC', 'Sj Cj'), d4('A3', 16, 'rb', 'CSL', 'Sb Cb'),
  d4('A4', 17, 'rbj', 'CLS', 'Cj Lj'), d4('A4', 18, 'brj', 'SCL', 'Cj Cb'), d4('A4', 19, 'jrb', 'LSC', 'Sj Lj'), d4('A4', 20, 'jbr', 'SCL', 'Sj Sr'), d4('A4', 21, 'rbj', 'CLS', 'Lb Cb'), d4('A4', 22, 'bjr', 'SLC', 'Lj Lr'),
  d4('A5', 23, 'rbj', 'LSC', 'Cj Lj Cb'), d4('A5', 24, 'jrb', 'CSL', 'Lb Lj Cb'), d4('A5', 25, 'rjb', 'SCL', 'Cj Lj Lb'), d4('A5', 26, 'jrb', 'CLS', 'Cj Cb Sj'), d4('A5', 27, 'rbj', 'CSL', 'Lb Lr Cr'), d4('A5', 28, 'jbr', 'SCL', 'Lj Lr Cr'),
  d4('R', 29, 'jbr', '', 'Lj'), d4('R', 30, 'brj', '', 'Sr'), d4('R', 31, 'rjb', '', 'Cb')
];
const D4_DEMO = [demo('D4-DEMO', d4('A1', 0, 'vi', 'EK', 'Kv'), { parent_instruction: 'Il est vert : je pose un doigt sur la ligne verte. C’est un cœur : un doigt sur la colonne des cœurs. Mes doigts se rejoignent ici.' })];
const D4_SKILLS = {
  A1: { fallback: ['R'], demo: 'M10-D4-DEMO' }, A2: { requires: ['A1'], fallback: ['A1'] }, A3: { requires: ['A2'], fallback: ['A2'] }, A4: { requires: ['A3'], fallback: ['A3'] }, A5: { requires: ['A4'], fallback: ['A4'] }, R: { reserve: true }
};

/* ---------- D5 — L'album photo ---------- */
const STORIES = {
  'gâteau': { file: 'gateau', said: 'On fait un gâteau.', steps: ['un saladier de pâte', 'la pâte dans un moule', 'le gâteau cuit, sans décor', 'le gâteau décoré de crème et de fraises'], told: ['on prépare la pâte', 'on la verse dans le moule', 'le gâteau est cuit', 'on le décore avec des fraises'] },
  papillon: { file: 'papillon', said: 'La petite chenille grandit.', steps: ['un œuf sur une feuille', 'une chenille', 'un cocon', 'un papillon'], told: ['il y a un œuf', 'une chenille sort', 'elle fait un cocon', 'c’est un papillon'] },
  'bonhomme de neige': { file: 'bonhomme', said: 'On fait un bonhomme de neige.', steps: ['une boule de neige', 'deux boules', 'trois boules, sans visage', 'le bonhomme avec visage, écharpe et chapeau'], told: ['on fait une boule', 'on en pose une deuxième', 'il y a trois boules', 'on met le visage, l’écharpe et le chapeau'] },
  ballon: { file: 'ballon', said: 'On gonfle un ballon.', steps: ['un ballon plat', 'un ballon à moitié gonflé', 'un ballon gonflé, avec une ficelle'], told: ['il est tout plat', 'il grossit', 'il est gonflé'] }
};
const D5_TARGET = { R: 'trois images, début posé', S1: 'trois images', S2: 'quatre images, début posé', S3: 'quatre images', S4: 'quatre images et une en trop' };
const told = (name, pictures) => pictures.map((i, at) => `${at === 0 ? 'D’abord' : at === pictures.length - 1 ? 'et à la fin' : 'puis'} ${STORIES[name].told[i - 1]}`).join(', ');
const photo = (name, i, id = String(i)) => ({ id, picture: `${STORIES[name].file}-${i}`, label: STORIES[name].steps[i - 1] });
function d5(levelCode, n, name, pictures, extra = null) {
  const first = ['S2', 'R'].includes(levelCode), list = [...pictures].map(Number);
  return base('D5', levelCode, n, {
    mechanic_id: 'order', parts: true, primary_objective: 'tem.order', target: D5_TARGET[levelCode], object: name, pictures: list, cards: [...list.map(i => photo(name, i)), ...(extra ? [photo(extra[0], extra[1], 'extra')] : [])],
    expected: list.map(String), ...(first ? { fixed: String(list[0]) } : {}), ...(extra ? { extra: 'extra', stranger: extra.join(' ') } : {}),
    parent_instruction: `${STORIES[name].said} Mets les images dans l’ordre.${first ? ' La première est déjà là.' : extra ? ' Attention, il y a une image en trop.' : ''}`, correction: `${told(name, list)}.`
  });
}
export const storyCorrection = (item, answer) => `${item.extra && answer.includes(item.extra) ? 'Cette image vient d’une autre histoire. ' : ''}${item.correction}`;
const CAKE = 'gâteau', FLY = 'papillon', SNOW = 'bonhomme de neige';
const D5_BANK = [
  d5('S1', 1, CAKE, '124'), d5('S1', 2, FLY, '124'), d5('S1', 3, SNOW, '134'), d5('S1', 4, CAKE, '134'), d5('S1', 5, FLY, '134'), d5('S1', 6, SNOW, '124'),
  d5('S2', 7, CAKE, '1234'), d5('S2', 8, FLY, '1234'), d5('S2', 9, SNOW, '1234'), d5('S3', 10, CAKE, '1234'), d5('S3', 11, FLY, '1234'), d5('S3', 12, SNOW, '1234'),
  d5('S4', 13, CAKE, '1234', [FLY, 2]), d5('S4', 14, FLY, '1234', [SNOW, 1]), d5('S4', 15, SNOW, '1234', [CAKE, 4]),
  d5('R', 16, CAKE, '124'), d5('R', 17, FLY, '134'), d5('R', 18, SNOW, '124')
];
const D5_DEMO = [demo('D5-DEMO', d5('S1', 0, 'ballon', '123'), { parent_instruction: 'D’abord il est tout plat, puis il grossit, et à la fin il est gonflé. Mets les images dans l’ordre, puis touche la coche.' })];
const D5_SKILLS = {
  S1: { fallback: ['R'], demo: 'M10-D5-DEMO' }, S2: { requires: ['S1'], fallback: ['S1'] }, S3: { requires: ['S2'], fallback: ['S2'] }, S4: { requires: ['S3'], fallback: ['S3'] }, R: { reserve: true }
};

/* ---------- D6 — Un de plus, un de moins ----------
   La réponse n'est possible qu'après avoir touché la main de la poupée (`change`). */
const digitId = n => `chiffre-${n}`;
export const digitOf = id => +id.split('-')[1];
function d6(levelCode, n, start, thing, change, cards) {
  const dots = levelCode === 'R', end = start + change, f = FEMALE.includes(thing);
  return base('D6', levelCode, n, {
    mechanic_id: 'select_one', scene: 'hand', primary_objective: dots ? 'num.count' : change > 0 ? 'num.add' : 'num.remove', target: dots ? `n=${end}` : `${change > 0 ? 'un de plus' : 'un de moins'}, départ ${start}`, object: thing, from: start, change, dots, doll: DOLL_NAMES[n % DOLL_NAMES.length], unsorted: true,
    options: Array.from({ length: cards }, (_, i) => ({ id: digitId(i + 1), label: `chiffre ${i + 1}`, ...(i + 1 === start ? { note: 'n’a pas tenu compte du changement' } : {}) })), accepted_answers: [digitId(end)],
    parent_instruction: `On ${change > 0 ? 'ajoute' : 'enlève'} ${one(thing)}. Combien y en a-t-il maintenant ? Touche le bon chiffre.`, correction: `On compte : ${countTo(end).toLowerCase()}. C’est le ${end}.`, before: `Avant, il y en avait ${numberWord(start, f)}. On en a ${change > 0 ? 'ajouté' : 'enlevé'} ${f ? 'une' : 'un'}.`
  });
}
export const changeCorrection = (item, answer) => `${digitOf(answer) === item.from ? `${item.before} ` : `Ça, c’est le ${digitOf(answer)}. `}${item.correction}`;
const D6_BANK = [
  d6('U1', 1, 1, 'tasse', 1, 3), d6('U1', 2, 2, 'livre', 1, 3), d6('U1', 3, 1, 'ballon', 1, 3), d6('U1', 4, 2, 'assiette', 1, 3),
  d6('U2', 5, 3, 'ourson', -1, 3), d6('U2', 6, 2, 'tasse', -1, 3), d6('U2', 7, 3, 'livre', -1, 3), d6('U2', 8, 2, 'ballon', -1, 3),
  d6('U3', 9, 3, 'assiette', 1, 4), d6('U3', 10, 2, 'ourson', 1, 4), d6('U3', 11, 3, 'tasse', 1, 4), d6('U3', 12, 1, 'livre', 1, 4), d6('U3', 13, 3, 'ballon', 1, 4),
  d6('U4', 14, 4, 'livre', -1, 4), d6('U4', 15, 3, 'ourson', 1, 4), d6('U4', 16, 3, 'assiette', -1, 4), d6('U4', 17, 4, 'ballon', -1, 4), d6('U4', 18, 2, 'tasse', 1, 4), d6('U4', 19, 2, 'ourson', -1, 4),
  d6('R', 20, 1, 'ballon', 1, 3), d6('R', 21, 2, 'assiette', 1, 3), d6('R', 22, 3, 'tasse', -1, 3)
];
const D6_DEMO = [
  demo('D6-DEMO-U1', d6('U1', 0, 1, 'étoile', 1, 3), { parent_instruction: 'Il y a une étoile. J’en ajoute une : touche la main. Une, deux : je touche le 2.' }),
  demo('D6-DEMO-U2', d6('U2', 0, 2, 'étoile', -1, 3), { parent_instruction: 'Il y a deux étoiles. J’en enlève une : touche la main. Il en reste une : je touche le 1.' })
];
const D6_SKILLS = {
  U1: { fallback: ['R'], demo: 'M10-D6-DEMO-U1' }, U2: { requires: ['U1'], fallback: ['U1'], demo: 'M10-D6-DEMO-U2' }, U3: { requires: ['U2'], fallback: ['U1'] }, U4: { requires: ['U3'], fallback: ['U3'] }, R: { reserve: true }
};

const manipulation = notion => ({ notion, modality: 'manipulation' }), recognition = notion => ({ notion, modality: 'recognition' });
export const M10_CHALLENGES = [
  { id: 'D1', title: 'Les petites chambres', mechanic: 'distribute', notions: ['num.digit.quantity', 'num.make'].map(manipulation), bank: D1_BANK, demo: D1_DEMO, skills: D1_SKILLS },
  { id: 'D2', title: 'Les poupées', mechanic: 'place_many', notions: [manipulation('esp.grid')], bank: D2_BANK, retired: D2_RETIRED, demo: D2_DEMO, skills: D2_SKILLS },
  { id: 'D3', title: 'Les étagères', mechanic: 'select_one', notions: Object.values(COMPARE).map(recognition), bank: D3_BANK, demo: D3_DEMO, skills: D3_SKILLS },
  { id: 'D4', title: 'Le grand rangement', mechanic: 'place_many', notions: ['tri.two_criteria', 'tri.color'].map(manipulation), bank: D4_BANK, demo: D4_DEMO, skills: D4_SKILLS },
  { id: 'D5', title: 'L’album photo', mechanic: 'order', notions: [manipulation('tem.order')], bank: D5_BANK, demo: D5_DEMO, skills: D5_SKILLS },
  { id: 'D6', title: 'Un de plus, un de moins', mechanic: 'select_one', notions: ['num.add', 'num.remove', 'num.count'].map(recognition), bank: D6_BANK, demo: D6_DEMO, skills: D6_SKILLS }
];

export const M10_TEXT = {
  intro: 'Oh là là ! Le chat a sauté sur la maison de poupées. Les poupées sont tombées de leur chambre et tous les meubles sont mélangés. D’un coup de baguette, Wonder Mila devient toute petite et entre dans la maison avec sa licorne. Tu viens les aider à ranger ?',
  end: 'Bravo ! Chaque poupée a retrouvé sa chambre. Pour remercier Mila, les poupées ont cousu une jolie selle étoilée pour sa licorne.',
  realLife: [
    'Placer deux jouets sur une étagère, puis demander de faire pareil sur une autre, avec un repère à gauche (une plante, un livre).',
    'Ranger des chaussettes ou des cubes sur une feuille quadrillée : une couleur par ligne, une sorte par colonne.',
    'Demander où il y en a le moins, avec trois petits tas de raisins ou de pâtes.',
    'Poser trois objets, en ajouter ou en enlever un, puis compter ce qu’il y a maintenant.',
    'Raconter une recette ou l’habillage du matin : d’abord, puis, à la fin.'
  ]
};

export const allM10Items = () => M10_CHALLENGES.flatMap(c => [...c.demo, ...c.bank]);
