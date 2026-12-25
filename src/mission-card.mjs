/* Carte de mission des accueils de Milo et de Mila : numéro, image, pièces, puzzle.
   Toute la carte lance la mission, sauf le bouton puzzle, actif une fois toutes les pièces gagnées.
   Mission faite (toutes les pièces) : carte bleu pâle chez Milo, rose pâle chez Mila.
   `data-mission` sert à fermer la carte tant que la mission précédente n'est pas terminée (mission-lock.mjs). */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PUZZLE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/></svg>';

/* playAttr et puzzleAttr : attribut (id ou data-…) utilisé par l'écran pour brancher le bouton. */
export function missionCard({ number, title, image, pieces, total, puzzleCompleted = false, playAttr, puzzleAttr }) {
  const n = Number(number), ready = pieces >= total;
  const puzzleLabel = ready ? `${puzzleCompleted ? 'Revoir' : 'Ouvrir'} le puzzle de la mission ${n}` : `Puzzle de la mission ${n} : gagne toutes les pièces pour l’ouvrir`;
  return `<article class="mission-tile${ready ? ' mission-tile-done' : ''}" data-mission="${n}"><button class="mission-tile-play" ${playAttr} aria-label="${ready ? 'Rejouer' : 'Jouer'} la mission ${n} : ${esc(title)}"><span class="mission-tile-title">Mission ${n}</span><img src="${esc(image)}" alt=""/></button><div class="mission-tile-foot"><span>${pieces}/${total} pièces</span><button class="mission-tile-puzzle" ${ready ? puzzleAttr : 'disabled'} aria-label="${puzzleLabel}">${PUZZLE_ICON}</button></div></article>`;
}
