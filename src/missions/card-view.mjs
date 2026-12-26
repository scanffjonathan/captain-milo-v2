import { scoreCardSelection } from './card-exercises.mjs';

const escapeText = text => String(text).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[char]));

// imageFor retourne une illustration fournie par la mission ; aucun nom n'est
// injecté visuellement pour une carte image avant sa correction.
export function renderCardChoices({ cards, selectedIds = [], reveal = false, imageFor, cardClass = '', dataAttribute = 'data-card-id', highlightLength = 0, feedbackLabels = false, firstMiss = false }) {
  const selected = new Set(selectedIds);
  return cards.map(card => {
    // Premier raté : seules les cartes choisies à tort sont signalées et nommées.
    const intruder = !card.expected && selected.has(card.id);
    const showWord = (firstMiss ? intruder : reveal) || card.presentation !== 'image';
    const showImage = card.presentation !== 'word';
    const state = firstMiss ? (intruder ? 'wrong' : '') : reveal ? (card.expected ? 'good' : selected.has(card.id) ? 'wrong' : '') : '';
    const image = showImage ? imageFor(card.word) : '';
    const label = reveal && !firstMiss && card.expected && highlightLength ? `<u>${escapeText(card.word.slice(0,highlightLength))}</u>${escapeText(card.word.slice(highlightLength))}` : escapeText(card.word);
    const word = showWord ? `<b class="shown-word">${label}</b>` : '';
    const feedback = reveal && !firstMiss && feedbackLabels && card.expected && !selected.has(card.id) ? '<small class="card-correction">À retrouver</small>' : reveal && feedbackLabels && intruder ? '<small class="card-correction">Intrus</small>' : '';
    return `<button type="button" class="word-card ${escapeText(cardClass)} ${card.presentation==='word'?'card-word-only':''} ${state} ${selected.has(card.id) ? 'selected' : ''}" ${dataAttribute}="${escapeText(card.id)}" aria-pressed="${selected.has(card.id)}">${image}${word}${feedback}</button>`;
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
