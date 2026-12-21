// Petit bouton « Observation » de l'en-tête des exercices et sa fenêtre.
// La fenêtre est posée au-dessus de la page : l'exercice n'est pas redessiné.
import { OBSERVATION_REASONS, COMMENT_MAX } from './observations.mjs';
import './feedback.css';

/* `save(input)` reçoit { reasons, comment }. Appelé après chaque affichage. */
export function mountObservationButton({ clock, save, label = '' }) {
  const header = document.querySelector('.game-shell .game-top');
  if (!header || header.querySelector('[data-observe]')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'observe-btn';
  button.dataset.observe = '';
  button.setAttribute('aria-label', 'Noter une observation (parent)');
  button.title = 'Noter une observation (parent)';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  button.addEventListener('click', () => openObservationDialog({ clock, save, label }));
  header.append(button);
}

export function openObservationDialog({ clock, save, label }) {
  if (document.querySelector('.observe-dialog')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'observe-dialog';
  dialog.setAttribute('aria-labelledby', 'observe-title');
  dialog.innerHTML = `<form method="dialog"><h2 id="observe-title">Observation du parent</h2><p class="observe-context"></p><div class="observe-reasons">${OBSERVATION_REASONS.map(r => `<label><input type="checkbox" name="reason" value="${r.id}"/><span>${r.label}</span></label>`).join('')}</div><label class="observe-comment">Commentaire (facultatif)<textarea name="comment" rows="2" maxlength="${COMMENT_MAX}" placeholder="Sans nom ni information personnelle"></textarea></label><p class="observe-error" role="alert"></p><div class="observe-actions"><button type="button" class="quiet-btn" data-observe-cancel>Annuler</button><button type="submit" class="primary" data-observe-save>Enregistrer</button></div></form>`;
  dialog.querySelector('.observe-context').textContent = label;
  const form = dialog.querySelector('form'), error = dialog.querySelector('.observe-error');
  clock.pause('observation');
  dialog.addEventListener('close', () => { dialog.remove(); clock.resume('observation'); });
  dialog.querySelector('[data-observe-cancel]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    event.preventDefault();
    const reasons = [...form.querySelectorAll('[name=reason]:checked')].map(el => el.value);
    try {
      if (save({ reasons, comment: form.elements.comment.value })) dialog.close();
      else error.textContent = 'Choisissez au moins un motif ou écrivez un commentaire.';
    } catch { error.textContent = 'L’enregistrement a échoué : la mémoire de l’appareil est peut-être pleine.'; }
  });
  document.body.append(dialog);
  dialog.showModal();
}
