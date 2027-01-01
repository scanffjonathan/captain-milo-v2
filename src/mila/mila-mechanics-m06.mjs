// Mécaniques ajoutées pour la mission 06 (fiche M06 §4 à §9), réutilisables :
//  - place_many : des pièces à poser sur des places, une par place ; `complete` exige que toutes soient posées ;
//  - distribute_kinds : plusieurs sortes d'objets, en réserve inépuisable, à répartir dans des bols ;
//  - path : trajet sur un quadrillage, à parcourir (walk), à suivre (follow) ou à prévoir avec des flèches (build) ;
//  - sequence : suite montrée, cachée par l'enfant, puis refaite.
// Une consigne à plusieurs parties renvoie `relations` : une ligne par partie, avec
// `error` (forme, couleur, quantité, place, oubli…). `correct: null` = partie oubliée,
// donc pas une erreur de la notion ; la réponse entière reste non réussie.
import { variantOf } from './mila-mechanics-m07.mjs';
const no = { evaluable: false, correct: null };
const isObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
const unique = list => new Set(list).size === list.length && list.every(id => typeof id === 'string' && id);
const ids = list => (Array.isArray(list) ? list.map(x => x?.id) : []);
/* Au-delà, les aliments ne tiendraient plus dans le bol ; aucune consigne n'approche ce nombre. */
export const BOWL_MAX = 9;

const placeMany = {
  presented: item => [...item.pieces, ...item.zones].map(({ id, label }) => ({ id, label })),
  validate(item) {
    const out = [], pieces = ids(item.pieces), zones = ids(item.zones), expected = Object.entries(item.expected || {});
    if (!pieces.length || !unique(pieces)) out.push('pièces manquantes ou en double');
    if (zones.length < 2 || !unique(zones)) out.push('places manquantes ou en double');
    if (!expected.length || expected.some(([z, kind]) => !zones.includes(z) || !item.pieces?.some(p => p.kind === kind))) out.push('réponse attendue impossible');
    for (const kind of new Set(expected.map(e => e[1]))) if (item.pieces?.filter(p => p.kind === kind).length < expected.filter(e => e[1] === kind).length) out.push(`pas assez de pièces ${kind}`);
    if (!out.length && variantOf(item)) out.push(...variantOf(item).validate(item));
    return out;
  },
  evaluate(item, answer) {
    if (variantOf(item)) return variantOf(item).evaluate(item, answer);
    if (!isObject(answer)) return no;
    const placed = Object.entries(answer).filter(([, zone]) => zone);
    if (placed.some(([piece, zone]) => !ids(item.pieces).includes(piece) || !ids(item.zones).includes(zone)) || !unique(placed.map(p => p[1]).concat('·'))) return no;
    if (!placed.length || (item.complete && placed.length < item.pieces.length)) return no;
    const kindOf = id => item.pieces.find(p => p.id === id).kind, at = Object.fromEntries(placed.map(([piece, zone]) => [zone, kindOf(piece)]));
    const astray = kind => Object.entries(at).some(([zone, k]) => k === kind && item.expected[zone] !== kind);
    const relations = Object.entries(item.expected).map(([zone, kind]) => {
      const got = at[zone];
      const error = got === kind ? null : astray(kind) ? 'place' : !got ? 'oubli' : got[0] === kind[0] ? 'couleur' : got[1] === kind[1] ? 'forme' : 'forme et couleur';
      return { object: kind, relation: 'on', ref: zone, correct: error === null ? true : error === 'oubli' ? null : false, error };
    });
    const extra = Object.keys(at).filter(zone => !item.expected[zone] && !relations.some(r => r.error === 'place' && r.object === at[zone])).map(zone => ({ object: at[zone], relation: 'on', ref: zone, correct: false, error: 'en trop' }));
    return { evaluable: true, correct: !extra.length && relations.every(r => r.correct === true), relations: [...relations, ...extra] };
  }
};

const distributeKinds = {
  presented: item => item.kinds,
  validate(item) {
    const out = [], kinds = ids(item.kinds), bowls = ids(item.destinations);
    if (kinds.length < 2 || !unique(kinds)) out.push('sortes d’objets manquantes ou en double');
    if (!bowls.length || !unique(bowls)) out.push('destinations manquantes ou en double');
    const all = bowls.flatMap(b => Object.entries(item.expected?.[b] || {}));
    if (!all.length || all.some(([k, n]) => !kinds.includes(k) || !Number.isInteger(n) || n < 1)) out.push('quantité attendue invalide');
    if (bowls.some(b => Object.values(item.expected?.[b] || {}).reduce((x, y) => x + y, 0) > (item.recipe ? BOWL_MAX : 5))) out.push('trop d’objets dans une destination');
    return out;
  },
  evaluate(item, answer) {
    const kinds = ids(item.kinds), bowls = ids(item.destinations);
    if (!isObject(answer) || Object.entries(answer).some(([b, c]) => !bowls.includes(b) || !isObject(c) || Object.entries(c).some(([k, n]) => !kinds.includes(k) || !Number.isInteger(n) || n < 0))) return no;
    const count = (b, k) => answer[b]?.[k] || 0, want = (b, k) => item.expected[b]?.[k] || 0;
    if (!bowls.some(b => kinds.some(k => count(b, k)))) return no;
    const relations = bowls.flatMap(b => kinds.filter(k => want(b, k) || count(b, k)).map(k => {
      const n = count(b, k), w = want(b, k), elsewhere = bowls.some(o => o !== b && count(o, k) > want(o, k));
      const error = n === w ? null : !w ? 'en trop' : n ? 'quantité' : elsewhere ? 'autre bol' : 'oubli';
      return { object: k, relation: 'in', ref: b, count: n, correct: error === null ? true : error === 'oubli' ? null : false, error };
    }));
    return { evaluable: true, correct: relations.every(r => r.correct === true), relations };
  }
};

const MOVES = { '→': [1, 0], '←': [-1, 0], '↑': [0, -1], '↓': [0, 1] };
const xy = id => ['ABCDE'.indexOf(id[0]), +id[1] - 1];
const inside = (item, id) => { if (typeof id !== 'string' || !/^[A-E][1-5]$/.test(id)) return false; const [x, y] = xy(id); return x < item.grid[0] && y < item.grid[1]; };
const near = (a, b) => { const [x, y] = xy(a), [u, v] = xy(b); return Math.abs(x - u) + Math.abs(y - v) === 1; };
const path = {
  presented: item => (item.path_mode === 'follow' ? item.arrows : [`départ ${item.start}`, `${item.goal_name || (item.stops ? 'porte' : 'licorne')} ${item.goal}`, ...(item.stops || []).map((c, i) => `${item.stop_names[i]} ${c}`), ...item.mud.map(m => `flaque ${m}`)]).map((label, i) => ({ id: `p${i}`, label })),
  validate(item) {
    const out = [];
    if (!['walk', 'follow', 'build'].includes(item.path_mode)) out.push('type de trajet inconnu');
    if (!Array.isArray(item.grid) || !inside(item, item.start)) return [...out, 'quadrillage ou départ invalide'];
    if (item.path_mode === 'follow' ? !item.arrows?.length : !inside(item, item.goal) || item.goal === item.start || item.mud.some(m => !inside(item, m) || m === item.goal || m === item.start)) out.push('trajet incomplet');
    if (!item.expected?.length) out.push('aucun trajet possible');
    if (!out.length && variantOf(item)) out.push(...variantOf(item).validate(item));
    return out;
  },
  evaluate(item, answer) {
    if (variantOf(item)) return variantOf(item).evaluate(item, answer);
    if (!Array.isArray(answer)) return no;
    if (item.path_mode !== 'build') {
      if (answer[0] !== item.start || answer.length < 2 || answer.some((c, i) => !inside(item, c) || (i && !near(c, answer[i - 1])))) return no;
      if (item.path_mode === 'follow') return { evaluable: true, correct: answer.join() === item.expected.join() };
      if (answer.at(-1) !== item.goal) return no;
      return { evaluable: true, correct: !answer.some(c => item.mud.includes(c)) };
    }
    if (answer.length !== item.slots || answer.some(m => !MOVES[m])) return no;
    let [x, y] = xy(item.start);
    for (const m of answer) { x += MOVES[m][0]; y += MOVES[m][1]; const id = `${'ABCDE'[x]}${y + 1}`; if (!inside(item, id) || item.mud.includes(id)) return { evaluable: true, correct: false }; }
    return { evaluable: true, correct: `${'ABCDE'[x]}${y + 1}` === item.goal };
  }
};

const sequence = {
  presented: item => item.cards,
  validate(item) {
    const out = [], cards = ids(item.cards);
    if (!unique(cards)) out.push('éléments en double');
    if (!(item.expected?.length >= 2) || !unique(item.expected) || item.expected.some(id => !cards.includes(id))) out.push('suite attendue invalide');
    return out;
  },
  evaluate(item, answer) {
    if (!Array.isArray(answer) || answer.length !== item.expected.length || !unique(answer) || answer.some(id => !ids(item.cards).includes(id))) return no;
    return { evaluable: true, correct: item.expected.every((id, i) => answer[i] === id) };
  }
};

export const M06_MECHANICS = { place_many: placeMany, distribute_kinds: distributeKinds, path, sequence };
