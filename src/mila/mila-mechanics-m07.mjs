// Mécaniques ajoutées pour la mission 07 (fiche M07 §4 à §9), réutilisables :
//  - taps : un coup par morceau de mot ; la réponse est le nombre de coups ;
//  - fix_pattern : toucher l'élément mal placé d'une suite, puis choisir le bon.
// Et trois variantes des mécaniques de M06, choisies par l'item (`VARIANTS`) :
//  - path avec `stops` : étapes à prendre dans l'ordre avant l'arrivée ;
//  - place_many `scene: 'windows'` : mêmes places que le modèle ;
//  - place_many `scene: 'beds'` : ordre déduit d'indices, son inverse aussi est juste.
import { wardrobe } from './mila-mechanics-m08.mjs';
import { mailDoors } from './mila-mechanics-m09.mjs';
import { dollhouse } from './mila-mechanics-m10.mjs';
const no = { evaluable: false, correct: null };
const isObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
const unique = list => new Set(list).size === list.length;

/* ---------- path : étapes ---------- */
const MOVES = { '→': [1, 0], '←': [-1, 0], '↑': [0, -1], '↓': [0, 1] };
/* Trajet flèche par flèche. `taken` : étapes prises, dans l'ordre. `stop` : hors du
   quadrillage, flaque, porte fermée (étape oubliée) ou porte atteinte trop tôt. */
export function walkGarden(item, arrows) {
  const cells = [item.start], [w, h] = item.grid;
  let taken = 0, skipped = false;
  for (const [i, arrow] of arrows.entries()) {
    const at = cells.at(-1), x = 'ABCDE'.indexOf(at[0]) + MOVES[arrow][0], y = +at[1] - 1 + MOVES[arrow][1];
    if (x < 0 || y < 0 || x >= w || y >= h) return { cells, taken, skipped, stop: 'out' };
    const id = `${'ABCDE'[x]}${y + 1}`;
    cells.push(id);
    if (item.mud.includes(id)) return { cells, taken, skipped, stop: 'mud' };
    if (id === item.stops[taken]) taken++;
    else if (item.stops.indexOf(id) > taken) skipped = true;
    if (id === item.goal && (taken < item.stops.length || i < arrows.length - 1)) return { cells, taken, skipped, stop: taken < item.stops.length ? 'closed' : 'early' };
  }
  return { cells, taken, skipped, stop: cells.at(-1) === item.goal ? null : 'short' };
}
const garden = {
  validate(item) {
    const inside = id => typeof id === 'string' && 'ABCDE'.indexOf(id[0]) >= 0 && 'ABCDE'.indexOf(id[0]) < item.grid[0] && +id[1] >= 1 && +id[1] <= item.grid[1];
    const cells = [item.start, item.goal, ...item.stops, ...item.mud];
    if (cells.some(c => !inside(c)) || !unique(cells)) return ['case du jardin hors du quadrillage ou en double'];
    return walkGarden(item, item.expected).stop === null ? [] : ['le trajet attendu ne réussit pas'];
  },
  evaluate(item, answer) {
    if (!Array.isArray(answer) || answer.length !== item.slots || answer.some(m => !MOVES[m])) return no;
    return { evaluable: true, correct: walkGarden(item, answer).stop === null };
  }
};

/* ---------- place_many : fenêtres ---------- */
const mirrored = (item, zone) => { const [head, at] = zone.split('-'); return `${head}-${'ABC'[item.cols - 1 - 'ABC'.indexOf(at[0])]}${at[1]}`; };
const pieceIds = item => item.pieces.map(p => p.id), zoneIds = item => item.zones.map(z => z.id);
/* Réponse { personnage: place } : places connues, une seule personne par place. */
function readPlaces(item, answer) {
  if (!isObject(answer)) return null;
  const placed = Object.entries(answer).filter(([, zone]) => zone);
  if (!placed.length || placed.some(([who, zone]) => !pieceIds(item).includes(who) || !zoneIds(item).includes(zone)) || !unique(placed.map(p => p[1]))) return null;
  return placed;
}
const windows = {
  validate: () => [],
  evaluate(item, answer) {
    const placed = readPlaces(item, answer);
    if (!placed) return no;
    const at = Object.fromEntries(placed), wanted = Object.entries(item.expected);
    const relations = wanted.map(([zone, who]) => {
      const got = at[who];
      const error = got === zone ? null : !got ? 'oubli' : got === mirrored(item, zone) ? 'gauche et droite inversées' : 'place';
      return { object: who, relation: 'at', ref: zone, correct: error === null ? true : error === 'oubli' ? null : false, error };
    });
    const extra = placed.filter(([who]) => !wanted.some(w => w[1] === who)).map(([who, zone]) => ({ object: who, relation: 'at', ref: zone, correct: false, error: 'en trop' }));
    return { evaluable: true, correct: !extra.length && relations.every(r => r.correct === true), relations: [...relations, ...extra] };
  }
};

/* ---------- place_many : lits ---------- */
const CLUES = {
  between: (at, beds, [a, b, c]) => Math.abs(at[a] - at[b]) === 1 && Math.abs(at[a] - at[c]) === 1,
  next: (at, beds, [a, b]) => Math.abs(at[a] - at[b]) === 1,
  notnext: (at, beds, [a, b]) => Math.abs(at[a] - at[b]) !== 1,
  ends: (at, beds, [a, b]) => Math.abs(at[a] - at[b]) === beds - 1
};
const bedNumber = zone => +zone.split('-')[1];
const respected = (item, byPerson) => item.clues.map(([kind, ...who]) => CLUES[kind](Object.fromEntries(Object.entries(byPerson).map(([p, z]) => [p, bedNumber(z)])), item.beds, who));
/* Tous les rangements justes : [{ lit: personnage }]. */
export function bedSolutions(item) {
  const free = Array.from({ length: item.beds }, (_, i) => `lit-${i + 1}`).filter(z => z !== item.sleeper?.zone), out = [];
  const put = (who, placed) => {
    if (!who.length) { const all = item.sleeper ? { ...placed, [item.sleeper.who]: item.sleeper.zone } : placed; if (respected(item, all).every(Boolean)) out.push(Object.fromEntries(Object.entries(all).map(([p, z]) => [z, p]))); return; }
    for (const zone of free) if (!Object.values(placed).includes(zone)) put(who.slice(1), { ...placed, [who[0]]: zone });
  };
  put(item.people, {});
  return out;
}
const beds = {
  validate(item) {
    const out = [];
    if (!item.solutions.length) out.push('aucun rangement possible');
    if (item.solutions.length > 2) out.push('plusieurs ordres possibles');
    return out;
  },
  evaluate(item, answer) {
    const placed = readPlaces(item, answer);
    if (!placed || placed.length < item.pieces.length) return no;
    const byPerson = { ...Object.fromEntries(placed), ...(item.sleeper ? { [item.sleeper.who]: item.sleeper.zone } : {}) };
    const relations = respected(item, byPerson).map((ok, i) => { const [relation, object, ...ref] = item.clues[i]; return { object, relation, ref: ref.join(' et '), clue: i, correct: ok, error: ok ? null : 'indice non respecté' }; });
    return { evaluable: true, correct: relations.every(r => r.correct), relations };
  }
};

/* Variante d'une mécanique de M06, ou undefined (`wardrobe` : M08, `doors` : M09, `dollhouse` : M10). */
export const variantOf = item => (item.mechanic_id === 'path' ? (item.stops ? garden : undefined) : item.mechanic_id === 'place_many' ? { windows, beds, wardrobe, doors: mailDoors, dollhouse }[item.scene] : undefined);

/* ---------- Mécaniques nouvelles ---------- */
export const TAPS_MAX = 8;
const taps = {
  presented: item => [{ id: 'mot', label: item.word }],
  validate(item) {
    const out = [];
    if (!item.syllables?.length || item.syllables.join('') !== item.word) out.push('découpage différent du mot');
    if (item.expected !== item.syllables?.length || item.expected > TAPS_MAX) out.push('nombre de coups invalide');
    return out;
  },
  evaluate(item, answer) {
    if (!Number.isInteger(answer) || answer < 1 || answer > TAPS_MAX) return no;
    return { evaluable: true, correct: answer === item.expected };
  }
};

/* Réponse { place, choice } : `choice` vaut null si la place touchée est fausse, ou si
   le bon élément se met tout seul (`automatic`). Place et remplacement sont jugés à part. */
const fixPattern = {
  presented: item => item.choices,
  validate(item) {
    const out = [], { place, choice } = item.expected || {}, options = item.choices.map(c => c.id);
    if (!Number.isInteger(place) || place < 1 || place > item.garland.length) out.push('place fausse hors de la guirlande');
    else if (item.garland[place - 1] === choice) out.push('le remplacement ne change rien');
    if (!options.includes(choice) || options.length < 2 || !unique(options)) out.push('choix invalides');
    return out;
  },
  evaluate(item, answer) {
    if (!isObject(answer) || !Number.isInteger(answer.place) || answer.place < 1 || answer.place > item.garland.length) return no;
    const { place, choice = null } = answer, found = place === item.expected.place, chosen = choice !== null;
    if (chosen ? !found || !item.choices.some(c => c.id === choice) : found && !item.automatic) return no;
    const relations = [{ object: 'place de l’erreur', relation: 'find', ref: `élément ${place}`, correct: found, error: found ? null : 'élément juste touché' }];
    if (!item.automatic) relations.push({ object: 'remplacement', relation: 'swap', ref: `élément ${item.expected.place}`, correct: chosen ? choice === item.expected.choice : null, error: !chosen ? 'non atteint' : choice === item.expected.choice ? null : 'autre élément' });
    return { evaluable: true, correct: relations.every(r => r.correct === true), relations };
  }
};

export const M07_MECHANICS = { taps, fix_pattern: fixPattern };
