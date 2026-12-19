// Modèles indépendants de l'écran : une carte peut être une image, une image
// légendée ou un mot. La cible sonore ne fait jamais partie de la carte.
export const CARD_PRESENTATIONS = Object.freeze(['image', 'image_word', 'word']);

// Dans une recherche d'images par son initial, une légende sous l'image
// donnerait directement la réponse. Les cartes de mots seuls restent lisibles.
export function hideInitialImageLabels(item) {
  const cards=item.cards.map(card=>card.presentation==='image_word'?{...card,presentation:'image'}:card);
  const allImages=cards.every(card=>card.presentation==='image');
  return {...item,cards,objective:allImages?'READ_INIT.image.phoneme':item.objective};
}

export function scoreCardSelection(cards, selectedIds) {
  const selected = new Set(selectedIds);
  if (!selected.size) return null;
  const results = cards.map(card => ({
    id: card.id,
    word: card.word,
    presentation: card.presentation,
    expected: !!card.expected,
    selected: selected.has(card.id),
    correct: selected.has(card.id) === !!card.expected,
  }));
  return {
    correct: results.every(card => card.correct),
    omissions: results.filter(card => card.expected && !card.selected).map(card => card.id),
    falsePositives: results.filter(card => !card.expected && card.selected).map(card => card.id),
    cards: results,
  };
}

// Les occurrences sont identifiées séparément : deux cartes « A » restent
// disponibles pour construire LAMA, mais leurs valeurs sont interchangeables.
export function scoreOrderedTiles(tiles, selectedIds, expectedValues) {
  if (selectedIds.length !== expectedValues.length || new Set(selectedIds).size !== selectedIds.length) return null;
  const byId = new Map(tiles.map(tile => [tile.id, tile.value]));
  const answer = selectedIds.map(id => byId.get(id));
  if (answer.some(value => value === undefined)) return null;
  return { answer, correct: answer.every((value, index) => value === expectedValues[index]) };
}
