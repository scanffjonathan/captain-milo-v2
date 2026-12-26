// « Seul » ou « avec aide » : ce que le parent confirme, à chaque problème de chaque
// défi, dans toutes les missions.
// `alone` vaut true, false, ou reste absent si le parent n'a rien dit. Une aide ne retire
// jamais la pièce ; elle empêche seulement de compter la réussite comme autonome.
import { markMiloParentHelp } from '../feedback/observations.mjs';

/* Jugement d'une lecture à voix haute, au premier comme au second essai. */
export const oralJudgeHtml = (prefix, retrying, locked = false) => {
  const button = (attribute, label) => `<button data-${prefix}-${attribute} ${locked ? 'disabled' : ''}>${label}</button>`;
  return `<div class="parent-validation">${button('oral="alone"', '✓ Lu seul')}${button('oral="helped"', '✓ Lu avec aide')}${button('oral="false"', '↻ À revoir')}${retrying ? '' : button('skip', 'Pas interprétable')}</div>`;
};

/* Question facultative, après chaque problème réussi sans lecture à voix haute. */
export const asksAutonomy = (feedback, oral) => !!feedback?.correct && !oral;
export const autonomyHtml = (prefix, choice) => `<div class="autonomy-row" role="group" aria-label="Pour l’adulte : a-t-il réussi seul ?"><span>Pour l’adulte : a-t-il réussi…</span>${[['alone', 'seul'], ['helped', 'avec aide']].map(([value, label]) => `<button data-${prefix}-autonomy="${value}" aria-pressed="${choice === value}">${label}</button>`).join('')}</div>`;

/* Change le choix sans redessiner l'écran : l'animation de réussite n'est pas rejouée. */
export function toggleAutonomy(root, prefix, current, button) {
  const value = button.getAttribute(`data-${prefix}-autonomy`), next = current === value ? null : value;
  root.querySelectorAll(`[data-${prefix}-autonomy]`).forEach(el => el.setAttribute('aria-pressed', String(el.getAttribute(`data-${prefix}-autonomy`) === next)));
  return next;
}

export function markAutonomy(profile, entry, choice) {
  if (!entry || !['alone', 'helped'].includes(choice)) return;
  entry.alone = choice === 'alone';
  if (!entry.alone) markMiloParentHelp(profile, entry.id);
}
/* Choix du parent pour le problème affiché. Après une première erreur, il concerne le
   second essai : il y est rangé sans changer la première réponse. */
export function markItemAutonomy(profile, entryId, choice, retried = false) {
  const entry = (profile.history || []).find(e => e.id === entryId);
  if (!entry || !['alone', 'helped'].includes(choice)) return;
  if (!retried) markAutonomy(profile, entry, choice);
  else if (entry.retry) entry.retry.alone = choice === 'alone';
}
/* Second essai, rangé dans la première réponse. La solution n'est montrée qu'après un second
   raté ; une question guidée la montrait déjà. */
export function recordRetry(profile, entryId, { correct, response = null, responseMs = null, autonomy = null, ...extra }) {
  const entry = (profile.history || []).find(e => e.id === entryId);
  if (!entry) return;
  entry.retry = { attempts: 2, timestamp: new Date().toISOString(), correct, response, solutionRevealedBeforeResponse: !!entry.solutionRevealedBeforeResponse, ...extra, trace: { responseMs } };
  if (!correct) entry.correctionShown = true;
  markItemAutonomy(profile, entryId, autonomy, true);
}

/* Toutes les réponses jugées du défi sont confirmées « seul », sans aide signalée. */
export const confirmedAlone = entries => { const judged = entries.filter(entry => entry.interpretable !== false); return judged.length > 0 && judged.every(entry => entry.alone === true && !entry.help); };
