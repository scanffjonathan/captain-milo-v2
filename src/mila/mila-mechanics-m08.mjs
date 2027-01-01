// Mécaniques ajoutées pour la mission 08 (fiche M08 §4 à §9), réutilisables :
//  - fill_row : suite à construire ou à compléter. `row` contient les éléments montrés, null pour
//    une place vide ; la réserve est inépuisable, un élément peut donc servir plusieurs fois ;
//  - insert : retardataires à glisser dans un rang déjà formé, à n'importe quel intervalle ;
//  - vanish : scène regardée, rideau, puis retrouver qui a disparu.
// Et une variante de place_many (`scene: 'wardrobe'`) : tableau couleur × sorte, où l'erreur de
// ligne (couleur) est distinguée de l'erreur de colonne (sorte).
const no = { evaluable: false, correct: null };
const ids = list => (Array.isArray(list) ? list.map(x => x?.id) : []);
const unique = list => new Set(list).size === list.length;
const judged = relations => ({ evaluable: true, correct: relations.every(r => r.correct === true), relations });

export const emptyPlaces = item => item.row.flatMap((id, i) => (id === null ? [i] : []));

/* Ce que dit une mauvaise carte : dans une rue (M09), un numéro répété ou seulement déplacé. */
const fillError = (item, answer, i) => (item.scene === 'street' ? ([...item.row, ...answer].filter(id => id === answer[i]).length > 1 ? 'numéro déjà dans la rue' : 'numéro à une autre place') : item.motif.includes(answer[i]) ? 'autre élément de la suite' : 'élément absent de la suite');

const fillRow = {
  presented: item => item.cards,
  validate(item) {
    const out = [], cards = ids(item.cards);
    if (cards.length < 2 || !unique(cards)) out.push('éléments proposés manquants ou en double');
    if (!item.expected?.length || item.expected.length !== emptyPlaces(item).length) out.push('réponse attendue incomplète');
    if (item.expected?.some(id => !cards.includes(id))) out.push('élément attendu absent de la réserve');
    return out;
  },
  evaluate(item, answer) {
    if (!Array.isArray(answer) || answer.length !== item.expected.length || answer.some(id => !ids(item.cards).includes(id))) return no;
    const places = emptyPlaces(item);
    return judged(item.expected.map((id, i) => ({
      object: id, relation: 'fill', ref: `élément ${places[i] + 1}`, correct: answer[i] === id,
      error: answer[i] === id ? null : fillError(item, answer, i)
    })));
  }
};

const insert = {
  presented: item => item.cards,
  validate(item) {
    const out = [], cards = ids(item.cards);
    if (cards.length < 3 || !unique(cards)) out.push('au moins trois tailles distinctes');
    if (!item.late?.length || [...item.row, ...item.late].sort().join() !== [...cards].sort().join() || [...item.expected].sort().join() !== [...cards].sort().join()) out.push('rang ou retardataires incomplets');
    else if (item.expected.filter(id => item.row.includes(id)).join() !== item.row.join()) out.push('le rang de départ n’est pas dans l’ordre');
    return out;
  },
  /* Réponse : le rang complet. Les animaux déjà en place ne changent jamais d'ordre. */
  evaluate(item, answer) {
    if (!Array.isArray(answer) || answer.length !== item.expected.length || !unique(answer) || answer.some(id => !item.expected.includes(id)) || answer.filter(id => item.row.includes(id)).join() !== item.row.join()) return no;
    const before = (list, a, b) => list.indexOf(a) < list.indexOf(b), same = (a, b) => before(answer, a, b) === before(item.expected, a, b);
    return judged(item.late.map(id => {
      const ok = item.expected.every(other => other === id || same(id, other));
      return { object: id, relation: 'at', ref: `rang ${item.expected.indexOf(id) + 1}`, correct: ok, error: ok ? null : 'autre place du rang' };
    }));
  }
};

const vanish = {
  presented: item => item.options,
  validate(item) {
    const out = [], options = ids(item.options);
    if (!unique(item.artists) || !unique(options)) out.push('artistes ou choix en double');
    if (!item.gone?.length || item.gone.some(who => !item.artists.includes(who) || !options.includes(who))) out.push('artiste disparu absent de la scène ou des choix');
    if (options.some(who => item.artists.includes(who) && !item.gone.includes(who))) out.push('un mauvais choix est resté sur la scène');
    if (options.length <= item.gone.length) out.push('rien à distinguer');
    return out;
  },
  evaluate(item, answer) {
    if (!Array.isArray(answer) || answer.length !== item.gone.length || !unique(answer) || answer.some(who => !ids(item.options).includes(who))) return no;
    return judged(item.gone.map(who => ({ object: who, relation: 'recall', ref: 'disparu', correct: answer.includes(who), error: answer.includes(who) ? null : 'non retrouvé' })));
  }
};

/* Tableau : { costume: case }, tous rangés. Une case ne reçoit qu'un costume. */
export const wardrobe = {
  validate: item => (Object.entries(item.expected).every(([zone, kind]) => item.zones.find(z => z.id === zone)?.kind === kind) ? [] : ['case attendue différente du costume']),
  evaluate(item, answer) {
    if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return no;
    const placed = Object.entries(answer).filter(([, zone]) => zone), zoneOf = id => item.zones.find(z => z.id === id);
    if (placed.length !== item.pieces.length || placed.some(([id, zone]) => !ids(item.pieces).includes(id) || !zoneOf(zone)) || !unique(placed.map(p => p[1]))) return no;
    return judged(Object.entries(item.expected).map(([zone, id]) => {
      const [thing, color] = zoneOf(answer[id]).kind, wrong = [color !== id[1] && 'couleur', thing !== id[0] && 'sorte'].filter(Boolean);
      return { object: id, relation: 'in', ref: zone, correct: !wrong.length, error: wrong.join(' et ') || null };
    }));
  }
};

export const M08_MECHANICS = { fill_row: fillRow, insert, vanish };
