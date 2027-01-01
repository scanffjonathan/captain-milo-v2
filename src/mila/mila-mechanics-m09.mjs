// Variante de place_many ajoutée pour la mission 09 (fiche M09 §7), réutilisable :
//  - `scene: 'doors'` : deux lettres de couleur, chacune vers la porte de son numéro.
const no = { evaluable: false, correct: null };
export const mailDoors = {
  validate: item => (Object.keys(item.expected).length === item.pieces.length ? [] : ['une porte par lettre attendue']),
  /* Réponse { lettre: porte }, toutes posées, une seule lettre par porte. Chaque lettre est jugée à part. */
  evaluate(item, answer) {
    if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return no;
    const placed = Object.entries(answer).filter(([, door]) => door), known = (list, id) => list.some(x => x.id === id);
    if (placed.length !== item.pieces.length || placed.some(([id, door]) => !known(item.pieces, id) || !known(item.zones, door)) || new Set(placed.map(p => p[1])).size !== placed.length) return no;
    const relations = Object.entries(item.expected).map(([door, id]) => ({ object: id, relation: 'in', ref: door, correct: answer[id] === door, error: answer[id] === door ? null : item.expected[answer[id]] ? 'porte de l’autre lettre' : 'autre numéro' }));
    return { evaluable: true, correct: relations.every(r => r.correct), relations };
  }
};
