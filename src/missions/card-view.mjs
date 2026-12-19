import { scoreCardSelection } from './card-exercises.mjs';

const escapeText = text => String(text).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[char]));

// imageFor retourne une illustration fournie par la mission ; aucun nom n'est
// injecté visuellement pour une carte image avant sa correction.
export function renderCardChoices({ cards, selectedIds = [], reveal = false, imageFor }) {
  const selected = new Set(selectedIds);
  return cards.map(card => {
    const showWord = reveal || card.presentation !== 'image';
    const showImage = card.presentation !== 'word';
    const state = reveal ? (card.expected ? 'good' : 'wrong') : '';
    const image = showImage ? imageFor(card.word) : '';
    const word = showWord ? `<b class="shown-word">${escapeText(card.word)}</b>` : '';
    return `<button type="button" class="word-card ${state} ${selected.has(card.id) ? 'selected' : ''}" data-card-id="${escapeText(card.id)}" aria-pressed="${selected.has(card.id)}">${image}${word}</button>`;
  }).join('');
}

export function evaluateCardChoices(item, selectedIds, { help = false } = {}) {
  const result = scoreCardSelection(item.cards, selectedIds);
  if (!result) return null;
  return {
    itemId: item.id,
    primaryObjective: item.objective,
    target: item.target,
    mode: item.mode,
    validation: 'automatic',
    help,
    correct: result.correct,
    omissions: result.omissions,
    falsePositives: result.falsePositives,
    cardResults: result.cards,
  };
}
