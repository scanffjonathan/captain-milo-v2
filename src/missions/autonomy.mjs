// « Seul » ou « avec aide » : ce que le parent confirme, dans les missions 6 et suivantes.
// `alone` vaut true, false, ou reste absent si le parent n'a rien dit. Une aide ne retire
// jamais la pièce ; elle empêche seulement de compter la réussite comme autonome.
import { markMiloParentHelp } from '../feedback/observations.mjs';

/* Jugement d'une lecture à voix haute. Au second essai, la solution vient d'être
   montrée : seul le résultat compte. */
export const oralJudgeHtml = (prefix, retrying) => `<div class="parent-validation">${retrying ? `<button data-${prefix}-oral="true">✓ Correct</button>` : `<button data-${prefix}-oral="alone">✓ Lu seul</button><button data-${prefix}-oral="helped">✓ Lu avec aide</button>`}<button data-${prefix}-oral="false">↻ À revoir</button>${retrying ? '' : `<button data-${prefix}-skip>Pas interprétable</button>`}</div>`;

/* Question facultative, après un défi réussi sans lecture à voix haute. */
export const autonomyHtml = (prefix, choice) => `<div class="autonomy-row" role="group" aria-label="Pour l’adulte : a-t-il fait ce défi seul ?"><span>Pour l’adulte : a-t-il réussi…</span>${[['alone', 'seul'], ['helped', 'avec aide']].map(([value, label]) => `<button data-${prefix}-autonomy="${value}" aria-pressed="${choice === value}">${label}</button>`).join('')}</div>`;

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
export function markRunAutonomy(profile, runKey, choice) {
  for (const entry of profile.history || []) if (runKey && entry.runKey === runKey) markAutonomy(profile, entry, choice);
}

/* Toutes les réponses jugées du défi sont confirmées « seul », sans aide signalée. */
export const confirmedAlone = entries => { const judged = entries.filter(entry => entry.interpretable !== false); return judged.length > 0 && judged.every(entry => entry.alone === true && !entry.help); };
