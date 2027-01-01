// Variante de place_many ajoutée pour la mission 10 (fiche M10 §5), réutilisable :
//  - `scene: 'dollhouse'` : mêmes places que le modèle, toutes les poupées posées. Une inversion de
//    gauche et droite est distinguée d'une erreur d'étage et d'une place voisine.
const no = { evaluable: false, correct: null };
const spot = zone => [zone.at(-2), zone.at(-1)];
export function dollError(item, want, got) {
  if (want === got) return null;
  const [column, row] = spot(want), [x, y] = spot(got), mirror = 'ABC'[item.cols - 1 - 'ABC'.indexOf(column)];
  if (y !== row) return x === column ? 'haut et bas inversés' : 'autre étage et autre côté';
  return x === mirror ? 'gauche et droite inversées' : 'place voisine';
}
export const dollhouse = {
  validate: item => (Object.keys(item.expected).length === item.pieces.length && item.zones.length === item.cols * item.rows ? [] : ['une place par poupée attendue']),
  /* Réponse { poupée: place }. */
  evaluate(item, answer) {
    if (!answer || typeof answer !== 'object' || Array.isArray(answer)) return no;
    const placed = Object.entries(answer).filter(([, zone]) => zone), known = (list, id) => list.some(x => x.id === id);
    if (placed.length !== item.pieces.length || placed.some(([id, zone]) => !known(item.pieces, id) || !known(item.zones, zone)) || new Set(placed.map(p => p[1])).size !== placed.length) return no;
    const relations = Object.entries(item.expected).map(([zone, id]) => { const error = dollError(item, zone, answer[id]); return { object: id, relation: 'at', ref: zone, correct: !error, error }; });
    return { evaluable: true, correct: relations.every(r => r.correct), relations };
  }
};
