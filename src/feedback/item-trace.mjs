// Suivi de l'exercice affiché : temps de réponse, consigne réellement montrée,
// interruptions. Partagé par les missions des deux univers.
import { addInterruption, addObservation, markMiloParentHelp, newId, PARENT_HELP } from './observations.mjs';

/* Chronomètre d'un exercice. Il s'arrête pendant la fenêtre d'observation et
   quand la page est masquée. */
export function createItemClock({ now = () => performance.now(), doc = globalThis.document } = {}) {
  let key = null, total = 0, since = null;
  const pauses = new Set();
  const settle = () => { if (since !== null) { total += now() - since; since = null; } };
  const clock = {
    start(next) {
      if (key === next) return;
      key = next; total = 0; since = pauses.size ? null : now();
    },
    stop() { key = null; total = 0; since = null; },
    pause(reason = 'manual') { settle(); pauses.add(reason); },
    resume(reason = 'manual') { pauses.delete(reason); if (!pauses.size && key !== null && since === null) since = now(); },
    elapsed(expected = key) { return key === null || key !== expected ? null : Math.round(total + (since === null ? 0 : now() - since)); }
  };
  const visibility = () => (doc.hidden ? clock.pause('hidden') : clock.resume('hidden'));
  doc?.addEventListener?.('visibilitychange', visibility);
  if (doc?.hidden) clock.pause('hidden');
  return clock;
}

const clean = text => String(text || '').replace(/\s+/g, ' ').trim();

/* Consigne exacte lue à l'écran : aucune phrase n'est recopiée ailleurs, et
   toute mission au même gabarit est prise en charge. */
export function readDisplayedInstruction(root = globalThis.document) {
  const challenge = root?.querySelector?.('.challenge');
  if (!challenge) return { child: null, adult: null };
  const notes = challenge.querySelectorAll('.parent-note');
  const last = notes[notes.length - 1]?.cloneNode(true);
  last?.querySelectorAll('summary,button').forEach(el => el.remove());
  last?.querySelectorAll('p,small').forEach(el => el.append(' '));
  last?.querySelectorAll('small').forEach(el => el.before(' '));
  return { child: clean(challenge.querySelector('.child-copy')?.textContent) || null, adult: clean(last?.textContent) || null };
}

/* Missions Captain Milo : `holder` est la partie sauvegardée. Son champ `shown`
   garde l'exercice affiché, ce qui permet de reconnaître une page fermée. */
export function createMiloTracker({ getProfile, save, clock = createItemClock(), instruction = readDisplayedInstruction }) {
  const keyOf = ctx => [ctx.sessionId, ctx.challengeId, ctx.position, ctx.itemId].join('|');
  const matches = (holder, ctx) => holder.shown?.key === keyOf(ctx);

  function show(holder, ctx) {
    const key = keyOf(ctx);
    if (!matches(holder, ctx)) {
      const { position, ...context } = ctx;
      holder.shown = { ...context, key, runId: newId('run'), shownAt: new Date().toISOString() };
      save(getProfile());
    } else if (holder.shown.interrupted && !holder.shown.done) {
      holder.shown.interrupted = false; holder.shown.resumed = true;
      save(getProfile());
    }
    if (!holder.shown.done) clock.start(holder.shown.runId);
  }

  /* À appeler au moment de la réponse, avant le nouvel affichage. Retourne les
     champs à joindre à l'entrée d'historique. */
  function answered(holder, ctx) {
    const shown = matches(holder, ctx) ? holder.shown : null;
    const { child, adult } = instruction();
    const trace = { runId: shown?.runId || newId('run'), shownAt: shown?.shownAt || null, responseMs: !shown || shown.resumed ? null : clock.elapsed(shown.runId), resumed: !!shown?.resumed, instruction: { child, adult } };
    if (shown) { shown.done = true; clock.stop(); }
    return { trace, ...(shown?.parentHelp ? { help: true, parentHelp: true } : {}) };
  }
  function recorded(holder, entry) { if (holder.shown?.runId === entry.trace?.runId) holder.shown.entryId = entry.id; }

  function leave(holder, reason = 'quit') {
    clock.stop();
    const shown = holder?.shown;
    if (!shown || shown.done || shown.interrupted) return null;
    shown.interrupted = true;
    const { key, done, interrupted, resumed, entryId, ...details } = shown;
    const interruption = addInterruption(getProfile(), { reason, ...details });
    save(getProfile());
    return interruption;
  }

  function observe(holder, ctx, input) {
    const shown = matches(holder, ctx) ? holder.shown : null;
    const observation = addObservation(getProfile(), { ...ctx, runId: shown?.runId || null, phase: ctx.phase || (shown ? (shown.done ? 'after_answer' : 'before_answer') : 'presentation') }, input);
    if (!observation) return null;
    /* Au nouvel essai, la première réponse est déjà jugée : l'aide ne la change pas. */
    if (shown && ctx.phase !== 'retry' && observation.reasons.includes(PARENT_HELP)) {
      if (shown.done) markMiloParentHelp(getProfile(), shown.entryId);
      else shown.parentHelp = true;
    }
    save(getProfile());
    return observation;
  }
  return { show, answered, recorded, leave, observe, clock };
}

/* Au lancement : un exercice affiché, sans réponse ni départ enregistré,
   correspond à une page fermée pendant l'exercice. */
export function recoverMiloInterruptions(profile) {
  let found = 0;
  for (const key of Object.keys(profile).filter(k => /^(m\d+|review)Progress$/.test(k))) {
    const shown = profile[key]?.shown;
    if (!shown || profile[key].completed || shown.done || shown.interrupted) continue;
    shown.interrupted = true;
    const { key: _key, done, interrupted, resumed, entryId, ...details } = shown;
    addInterruption(profile, { reason: 'closed', ...details, endUnknown: true });
    found++;
  }
  return found;
}

/* Wonder Mila : la partie quittée est abandonnée ; ses réponses éventuelles
   sont gardées avec l'interruption. */
export function milaInterruption(state, item, reason) {
  const cur = state?.current;
  if (!cur || !item || cur.interruptionLogged) return null;
  cur.interruptionLogged = true;
  return {
    reason, runId: cur.runId || null, sessionId: state.sessionId, missionId: state.missionId, challengeId: state.challenge?.id || null,
    itemId: item.item_id, contentVersion: item.content_version, shownAt: cur.shownAt || null, answerPhase: cur.phase, ...(state.review ? { review: true } : {}),
    answers: cur.answers.map(a => ({ answer: a.answer, correct: a.correct, ms: a.ms ?? null })),
    optionOrder: cur.optionOrder || null, revealingHelp: !!cur.revealingHelp, parentHelp: !!cur.parentHelp,
    ...(cur.instruction ? { instruction: cur.instruction } : {}), ...(reason === 'closed' ? { endUnknown: true } : {})
  };
}
export function recoverMilaInterruptions(profile, findItem) {
  let found = 0;
  for (const state of Object.values(profile.progress || {})) {
    if (state?.finished || !state?.current?.shownAt) continue;
    const details = milaInterruption(state, findItem(state.missionId, state.current.itemId), 'closed');
    if (details) { addInterruption(profile, details); found++; }
  }
  return found;
}
