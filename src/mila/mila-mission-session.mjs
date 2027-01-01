// Déroulé d'une mission Wonder Mila (fiche M01 §4.1) : niveau de départ,
// montée, repli, items « non évaluables » remplacés, équilibre des cibles,
// démonstrations non créditées, reprise au défi et à l'item en cours.
// État sérialisable, sauvegardé dans profile.progress[missionId].
import { arrangeOptions, arrangeCards, presentedOf, correctIndex, itemModality, evaluateAnswer, finishItemRun, recordAttempt, computeNotionStates } from './mila-engine.mjs';
import { declaredStatus, canonicalNotion } from './mila-notions.mjs';
import { normalizeMilaProfile, startMilaSession } from './mila-profile.mjs';
import { freshLadder, nextLadderItem, updateLadder } from './mila-ladder.mjs';

export const SESSION_VERSION = 1;
const RANK = { R: 0, N1: 1, N2: 2 };

export const answerOf = item => item.accepted_answers[0];
const objectOf = item => typeof item.object === 'string' ? item.object : item.object?.id;
export const findItem = (mission, itemId) => mission.challenges.flatMap(c => [...(c.demo || []), ...c.bank]).find(i => i.item_id === itemId) || null;

export function missionProgress(profile, missionId) {
  const p = normalizeMilaProfile(profile);
  return p.progress?.[missionId] || null;
}

/* Une mécanique déjà rencontrée par le profil (démo ou item joué) ne redonne
   pas lieu à démonstration. */
export const mechanicSeen = (profile, mechanic) => normalizeMilaProfile(profile).history.attempts.some(a => a.mechanic_id === mechanic);

/* Niveau de départ (fiche §4.1) : état observé de la notion, sinon déclaration.
   Pour un défi à plusieurs notions, on part du niveau le plus accessible. */
export function startLevel(profile, challenge, thresholds) {
  const p = normalizeMilaProfile(profile);
  const states = Object.values(computeNotionStates(p.history.attempts, thresholds));
  const levels = challenge.notions.map(({ notion, target, modality }) => {
    const id = canonicalNotion(notion);
    const mine = states.filter(s => s.notion === id && s.modality === modality && (!target || s.target === target)).map(s => s.state);
    if (mine.length && mine.every(s => s === 'acquise' || s === 'consolidee')) return 'N2';
    if (mine.includes('en_acquisition')) return 'N1';
    // M03 et suivantes (declaredStart: false) : une déclaration seule ne fait pas partir en N2.
    if (challenge.declaredStart === false) return 'N1';
    return declaredStatus(p.declarations, id, target) === 'connu' ? 'N2' : 'N1';
  });
  const start = levels.reduce((a, b) => (RANK[a] <= RANK[b] ? a : b));
  return challenge.levels.includes(start) ? start : challenge.levels[0];
}

// Les décisions de difficulté sont locales à la notion, à la cible et à la modalité.
const itemKey = item => JSON.stringify([canonicalNotion(item.primary_objective), item.target || '', itemModality(item)]);
function levelForItem(profile, item, useDeclarations = true) {
  const p = normalizeMilaProfile(profile);
  const observed = computeNotionStates(p.history.attempts)[[canonicalNotion(item.primary_objective), item.target || '', itemModality(item)].join('|')];
  if (observed && ['acquise', 'consolidee'].includes(observed.state)) return 'N2';
  if (observed && ['en_acquisition', 'decouverte'].includes(observed.state)) return 'N1';
  if (!useDeclarations) return 'N1';
  return declaredStatus(p.declarations, item.primary_objective, item.target || '') === 'connu' ? 'N2' : 'N1';
}
function initializeLevels(profile, challenge) {
  const levels = {};
  for (const item of challenge.bank) {
    const key = itemKey(item);
    if (!levels[key]) levels[key] = { level: levelForItem(profile, item, challenge.declaredStart !== false), ok: 0, errors: 0 };
  }
  return levels;
}

/* Extension facultative E4/E5 (fiche M03 §3) : E4 seulement si les quantités
   1, 2 et 3 sont fonctionnelles dans la modalité (réussite autonome observée,
   sans difficulté répétée) ; E5 seulement si 4 l'est aussi. Sinon aucune. */
export function extensionLevel(profile, challenge) {
  if (!challenge.extension) return null;
  const { notion, modality } = challenge.extension;
  const states = computeNotionStates(normalizeMilaProfile(profile).history.attempts);
  const ok = n => { const s = states[`${canonicalNotion(notion)}|n=${n}|${modality}`]; return !!s && FUNCTIONAL.includes(s.state) && !s.needsReview; };
  if (![1, 2, 3].every(ok)) return null;
  const wanted = ok(4) ? 'E5' : 'E4';
  return challenge.bank.some(i => i.level_code === wanted) ? wanted : null;
}

/* Notions déjà fonctionnelles au début du défi (preuves observées). */
function functionalNotions(profile, challenge) {
  const states = Object.values(computeNotionStates(normalizeMilaProfile(profile).history.attempts));
  return challenge.notions.filter(({ notion, modality }) => states.some(s => s.notion === canonicalNotion(notion) && s.modality === modality && FUNCTIONAL.includes(s.state) && !s.needsReview)).map(n => canonicalNotion(n.notion));
}

/* Rang d'un plan conditionnel (M03 D4) : la relation « autant » n'est visée
   que si une comparaison autonome pertinente est réussie (dans le défi ou
   avant) ; sinon révision plus/moins, répétition permise. */
export function planRow(challenge, ch, index) {
  const balance = challenge.balance;
  if (balance?.type !== 'plan') return null;
  const gate = balance.gate;
  if (gate && gate.index === index && !gateOpen(challenge, ch)) return { values: gate.otherwise, repeat: true };
  return { values: balance.plan[index] || [], repeat: false };
}
export function gateOpen(challenge, ch) {
  const gate = challenge.balance?.gate;
  if (!gate) return true;
  const known = [...(ch.okNotions || []), ...(ch.priorNotions || [])];
  return gate.requires.some(n => known.includes(canonicalNotion(n)));
}

const FUNCTIONAL = ['en_acquisition', 'acquise', 'consolidee'];

/* Relation « fonctionnelle » pour la démonstration (fiche M02 §3) : au moins
   une réussite autonome observée pour chaque notion de la démonstration, dans
   sa modalité. Les déclarations ne comptent pas. */
export function demoNeeded(profile, demo) {
  const states = Object.values(computeNotionStates(normalizeMilaProfile(profile).history.attempts));
  const modality = itemModality(demo);
  return (demo.demo_notions || [demo.primary_objective]).some(n => !states.some(s => s.notion === canonicalNotion(n) && s.modality === modality && FUNCTIONAL.includes(s.state)));
}

/* Nombre d'items évalués d'un défi (M02 D4 : 4), sinon la valeur commune. */
export const itemsFor = (challenge, fallback = 3) => challenge?.items || fallback;

function freshChallenge(profile, mission, index) {
  const challenge = mission.challenges[index];
  // M04 et suivantes : paliers relus dans l'historique (mila-ladder.mjs).
  if (challenge.skills) return { id: challenge.id, evaluated: [], demoQueue: [], hadError: false, ladder: freshLadder(profile, mission, challenge) };
  const level = startLevel(profile, challenge);
  // M01 : démonstration à la première rencontre de la mécanique. M02 et
  // suivantes (demoPolicy 'notion') : seulement pour une relation nouvelle ou
  // non fonctionnelle, la mécanique étant déjà connue.
  const demos = !challenge.demo ? [] : challenge.demoPolicy === 'notion'
    ? challenge.demo.filter(d => demoNeeded(profile, d)).map(i => i.item_id)
    : !mechanicSeen(profile, challenge.mechanic) ? challenge.demo.map(i => i.item_id) : [];
  return { id: challenge.id, startLevel: level, level, levels: initializeLevels(profile, challenge), lastKey: null, fallbackKey: null, okStreak: 0, errStreak: 0, evaluated: [], demoQueue: demos,
    extension: extensionLevel(profile, challenge), hadError: false, okNotions: [], priorNotions: challenge.balance?.gate ? functionalNotions(profile, challenge) : [] };
}

export function startMissionSession(profile, mission, { now = new Date() } = {}) {
  const p = normalizeMilaProfile(profile);
  const state = { version: SESSION_VERSION, missionId: mission.id, contentVersion: mission.contentVersion, sessionId: startMilaSession(p, now), startedAt: now.toISOString(), challengeIndex: 0, finished: false, played: [], prevCorrectIndex: null, lastObject: null, completedChallenges: [], challenge: null, current: null };
  Object.assign(p.history.sessions.at(-1), { missionId: mission.id });
  state.challenge = freshChallenge(p, mission, 0);
  p.progress[mission.id] = state;
  return state;
}

/* Reprise : une partie non terminée, de la même version de contenu, est
   reprise telle quelle ; sinon une nouvelle partie commence. */
export function resumeOrStart(profile, mission, options) {
  const saved = missionProgress(profile, mission.id);
  if (saved && !saved.finished && saved.version === SESSION_VERSION && saved.contentVersion === mission.contentVersion && mission.challenges[saved.challengeIndex]) return { state: saved, resumed: true };
  return { state: startMissionSession(profile, mission, options), resumed: false };
}

function satisfiesBalance(balance, chosen, candidate) {
  if (!balance) return true;
  const val = i => (balance.key === 'answer' ? answerOf(i) : balance.key === 'notion' ? canonicalNotion(i.primary_objective) : i.target);
  const vals = [...chosen.map(val), val(candidate)];
  // « plan » : relations permises à chaque rang (sous-séries), sans répétition.
  if (balance.type === 'plan') {
    const row = balance.row || { values: balance.plan[chosen.length] || [], repeat: false };
    return row.values.includes(val(candidate)) && (row.repeat || !chosen.map(val).includes(val(candidate)));
  }
  if (balance.type === 'all') return balance.values.every(v => vals.includes(v));
  if (balance.type === 'notAll') return vals.some(v => v !== balance.value);
  if (balance.type === 'distinct') return new Set(vals).size >= balance.count;
  if (balance.type === 'vary') return !chosen.map(val).includes(val(candidate));
  return true;
}

/* Choix de l'item suivant : sans remise dans la session, objet varié, équilibre
   des cibles imposé au dernier item évalué ; banque épuisée → l'item du niveau
   le moins récemment joué. */
export function pickItem(state, mission, { rng = Math.random, perChallenge = 3 } = {}) {
  const challenge = mission.challenges[state.challengeIndex];
  const ch = state.challenge;
  perChallenge = itemsFor(challenge, perChallenge);
  // Anciennes sessions : reconstruire prudemment les niveaux sans effacer la partie.
  ch.levels ||= Object.fromEntries(challenge.bank.map(i => [itemKey(i), { level: ch.level || 'N1', ok: 0, errors: 0 }]));
  let eligible = challenge.bank.filter(i => {
    const stateForTarget = ch.levels[itemKey(i)];
    const desired = stateForTarget?.level || 'N1';
    // T (M02 D3) : disposition de transfert réservée aux quantités devenues
    // fonctionnelles, proposée avec les items N2 de la même cible.
    return i.level_code === desired || (desired === 'N2' && i.level_code === 'T');
  });
  const chosen = ch.evaluated.map(id => findItem(mission, id)).filter(Boolean);
  // Extension facultative (M03) : au plus un item, le dernier du défi, sans
  // erreur dans le défi ni repli en cours ; au moins deux items accessibles avant.
  if (ch.extension && !ch.hadError && !ch.fallbackKey && chosen.length === perChallenge - 1 && chosen.length >= 2 && !chosen.some(i => /^E/.test(i.level_code))) {
    const ext = challenge.bank.filter(i => i.level_code === ch.extension && !state.played.includes(i.item_id) && !chosen.some(c => c.target === i.target));
    if (ext.length) eligible = ext;
  }
  // Un repli attend la prochaine occurrence permise par le plan des sous-séries.
  const row = planRow(challenge, ch, chosen.length);
  const planned = row ? row.values : null;
  if (ch.fallbackKey && (!planned || planned.includes(JSON.parse(ch.fallbackKey)[0]))) {
    const [notion, , modality] = JSON.parse(ch.fallbackKey);
    const candidates = challenge.bank.filter(i => i.level_code === 'R' && canonicalNotion(i.primary_objective) === notion && itemModality(i) === modality);
    const exact = candidates.filter(i => itemKey(i) === ch.fallbackKey);
    const fallback = exact.length ? exact : candidates;
    if (fallback.length) eligible = fallback;
    else ch.fallbackKey = null;
  }
  if (!eligible.length) eligible = challenge.bank.filter(i => i.level_code === 'N1');
  let pool = eligible.filter(i => !state.played.includes(i.item_id));
  if (!pool.length) {
    const lastIndex = id => state.played.lastIndexOf(id);
    pool = [...eligible].sort((a, b) => lastIndex(a.item_id) - lastIndex(b.item_id)).slice(0, 1);
  }
  // « vary » / « plan » : à chaque item ; sinon, équilibre imposé au dernier item.
  if (['vary', 'plan'].includes(challenge.balance?.type) || (chosen.length === perChallenge - 1 && challenge.balance)) {
    const balance = row ? { ...challenge.balance, row } : challenge.balance;
    const balanced = pool.filter(i => satisfiesBalance(balance, chosen, i));
    if (balanced.length) pool = balanced;
  }
  const usedObjects = chosen.map(objectOf);
  const fresh = pool.filter(i => !usedObjects.includes(objectOf(i)));
  if (fresh.length) pool = fresh;
  const notLast = pool.filter(i => objectOf(i) !== state.lastObject);
  if (notLast.length) pool = notLast;
  // Varier une caractéristique non ciblée (M02 D1 : sens du repère), sans l'imposer.
  const previous = chosen[chosen.length - 1];
  if (challenge.varyBy && previous) {
    const varied = pool.filter(i => i[challenge.varyBy] !== previous[challenge.varyBy]);
    if (varied.length) pool = varied;
  }
  return pool[Math.floor(rng() * pool.length)];
}

/* Éléments mélangés à chaque présentation (M06) ; `cardOrder` est conservé dans la tentative. */
const NEW_ORDERS = { place_many: item => (item.scene === 'doors' ? item.zones : item.pieces), distribute_kinds: item => item.kinds, sequence: item => item.cards, fix_pattern: item => item.choices, fill_row: item => item.cards, insert: item => item.cards.filter(c => item.late.includes(c.id)), vanish: item => item.options };

export function beginItem(state, item, rng) {
  const optionOrder = item.mechanic_id === 'select_one' ? arrangeOptions(item, { rng, previousCorrectIndex: state.prevCorrectIndex }) : null;
  state.current = { itemId: item.item_id, demo: item.mode === 'discovery', optionOrder, ...(item.mechanic_id === 'order' ? { cardOrder: arrangeCards(item, { rng }) } : NEW_ORDERS[item.mechanic_id] ? { cardOrder: arrangeOptions({ options: NEW_ORDERS[item.mechanic_id](item), unsorted: item.unsorted }, { rng }) } : {}), answers: [], revealingHelp: false, revealingHelpBeforeFirst: false, phase: 'first' };
  return state.current;
}

/* Prépare l'item courant (déjà en cours en cas de reprise). Retourne null
   quand la mission est terminée. */
export function ensureCurrent(state, mission, options = {}) {
  if (state.finished) return null;
  if (state.current) return state.current;
  const ch = state.challenge;
  // Démonstration conditionnelle (M03 D4 « autant ») : retirée si son rang n'est pas ouvert.
  const challenge = mission.challenges[state.challengeIndex];
  ch.demoQueue = ch.demoQueue.filter(id => { const d = findItem(mission, id); return !d?.gate || (d.before_index || 0) > ch.evaluated.length || gateOpen(challenge, ch); });
  const demoId = ch.demoQueue.find(id => (findItem(mission, id)?.before_index || 0) <= ch.evaluated.length);
  if (demoId) return beginItem(state, findItem(mission, demoId), options.rng || Math.random);
  const item = challenge.skills ? nextLadderItem(state, mission, options) : pickItem(state, mission, options);
  return beginItem(state, item, options.rng || Math.random);
}

/* Phases : first → success | correction → retry → success | final. */
export function answerCurrent(state, mission, answer, { ms = null } = {}) {
  const cur = state.current;
  if (!cur || !['first', 'retry'].includes(cur.phase)) return { ignored: true };
  const item = findItem(mission, cur.itemId);
  const result = evaluateAnswer(item, answer);
  if (!result.evaluable) return { ignored: true };
  cur.answers.push({ answer, ...result, ms });
  if (result.correct) cur.phase = 'success';
  else cur.phase = cur.phase === 'first' ? 'correction' : 'final';
  return { ...result, phase: cur.phase };
}

/* Second essai après correction visuelle : enregistré comme aidé. */
export function retryCurrent(state) {
  const cur = state.current;
  if (!cur || cur.phase !== 'correction') return false;
  cur.revealingHelp = true;
  cur.phase = 'retry';
  return true;
}

/* Ce que l'adulte dit d'une réussite. Une aide retire la preuve autonome : elle ne
   fait monter aucun palier. La pièce et la réponse ne changent pas. */
export function confirmAlone(state, alone) {
  const cur = state.current;
  if (!cur || cur.phase !== 'success' || cur.demo) return false;
  cur.alone = alone;
  if (!alone) cur.parentHelp = true;
  return true;
}

export function attemptFor(state, mission, outcome, now) {
  const cur = state.current, item = findItem(mission, cur.itemId);
  const run = { item, context: { sessionId: state.sessionId, missionId: mission.id, challengeId: state.challenge.id, levelCode: item.level_code, profileId: null }, optionOrder: cur.optionOrder || cur.cardOrder || null, answers: cur.answers, revealingHelp: cur.revealingHelp, revealingHelpBeforeFirst: cur.revealingHelpBeforeFirst };
  return { item, attempt: { ...finishItemRun(run, { outcome, now }), ...traceOf(cur, item), ...(typeof cur.alone === 'boolean' ? { alone: cur.alone } : {}) } };
}

/* Détails conservés pour l'export pédagogique : consigne montrée, éléments
   proposés, réponse attendue et temps. Sans effet sur l'adaptation ; une aide
   signalée par le parent retire seulement la preuve autonome (computeNotionStates). */
function traceOf(cur, item) {
  if (!cur.runId) return cur.parentHelp ? { parent_help: true } : {};
  return {
    run_id: cur.runId, shown_at: cur.shownAt || null, instruction: { child: null, adult: item.parent_instruction },
    response_ms: cur.answers.filter(a => a.evaluable).map(a => a.ms ?? null),
    presented: presentedOf(item) || item.options || item.cards || item.zones || (item.destinations ? { destinations: item.destinations, reserve: item.reserve, ...(item.initial ? { initial: item.initial } : {}) } : null),
    expected: item.expected || item.accepted_answers || item.relations || null,
    ...(item.facing ? { facing: item.facing } : {}),
    ...(item.fixed ? { fixed: item.fixed } : {}),
    secondary: item.secondary_notions || [],
    ...(cur.parentHelp ? { parent_help: true } : {})
  };
}

function advanceChallenge(state, profile, mission) {
  state.completedChallenges.push(state.challenge.id);
  state.challengeIndex += 1;
  if (state.challengeIndex >= mission.challenges.length) { state.finished = true; state.challenge = null; return; }
  state.challenge = freshChallenge(profile, mission, state.challengeIndex);
  state.prevCorrectIndex = null;
}

/* Clôt l'item courant (après réussite ou correction finale) et applique les
   règles d'adaptation. Retourne { challengeDone, challengeId, missionDone }. */
export function completeCurrent(state, profile, mission, { now = new Date(), perChallenge = 3 } = {}) {
  const cur = state.current;
  if (!cur || !['success', 'final'].includes(cur.phase)) return null;
  const p = normalizeMilaProfile(profile);
  const { item, attempt } = attemptFor(state, mission, 'completed', now);
  attempt.profile_id = p.id;
  recordAttempt(p, attempt);
  const ch = state.challenge, challengeId = ch.id;
  state.current = null;
  state.lastObject = objectOf(item);
  if (cur.optionOrder) state.prevCorrectIndex = correctIndex(item, cur.optionOrder);
  if (cur.demo) { ch.demoQueue = ch.demoQueue.filter(id => id !== item.item_id); return { challengeDone: false, challengeId, missionDone: false }; }
  state.played.push(item.item_id);
  ch.evaluated.push(item.item_id);
  const challenge = mission.challenges[state.challengeIndex];
  if (challenge.skills) {
    updateLadder(state, p, mission, item, attempt);
    return closeItem(state, p, mission, challengeId, perChallenge, now);
  }
  const firstOk = attempt.first_correct === true && attempt.status === 'autonomous';
  const key = itemKey(item);
  ch.levels ||= initializeLevels(p, challenge);
  const adaptationKey = item.level_code === 'R' && ch.fallbackKey ? ch.fallbackKey : key;
  const targetState = ch.levels[adaptationKey] ||= { level: 'N1', ok: 0, errors: 0 };
  // Séries comptées par notion/cible/modalité : les items d'une autre cible
  // intercalés ne cassent pas la série, et n'y comptent pas non plus.
  ch.lastKey = adaptationKey;
  if (!firstOk) ch.hadError = true;
  else (ch.okNotions ||= []).push(canonicalNotion(item.primary_objective));
  if (firstOk) { targetState.ok++; targetState.errors = 0; } else { targetState.errors++; targetState.ok = 0; }
  if (item.level_code === 'R') {
    if (firstOk) {
      targetState.level = 'N1';
      if (!challenge.bank.some(i => i.level_code === 'N1' && itemKey(i) === adaptationKey)) {
        const [notion, , modality] = JSON.parse(adaptationKey);
        for (const i of challenge.bank.filter(i => i.level_code === 'N1' && canonicalNotion(i.primary_objective) === notion && itemModality(i) === modality)) ch.levels[itemKey(i)].level = 'N1';
      }
    }
    ch.fallbackKey = null;
  } else if (targetState.errors >= 2 && challenge.bank.some(i => i.level_code === 'R' && canonicalNotion(i.primary_objective) === canonicalNotion(item.primary_objective) && itemModality(i) === itemModality(item))) {
    ch.fallbackKey = key;
    targetState.ok = 0; targetState.errors = 0;
  } else if (targetState.ok >= 2 && challenge.bank.some(i => i.level_code === 'N2' && itemKey(i) === key)) {
    targetState.level = 'N2'; targetState.ok = 0;
  }
  ch.level = ch.fallbackKey ? 'R' : targetState.level;
  ch.okStreak = targetState.ok; ch.errStreak = targetState.errors;
  return closeItem(state, p, mission, challengeId, perChallenge, now);
}

/* Fin de l'item : défi suivant ou fin de mission quand le défi est complet. */
function closeItem(state, p, mission, challengeId, perChallenge, now) {
  if (state.challenge.evaluated.length >= itemsFor(mission.challenges[state.challengeIndex], perChallenge)) {
    advanceChallenge(state, p, mission);
    if (state.finished) { const session = p.history.sessions.find(s => s.id === state.sessionId); if (session) session.finishedAt = now.toISOString(); }
    return { challengeDone: true, challengeId, missionDone: state.finished };
  }
  return { challengeDone: false, challengeId, missionDone: false };
}

/* Le parent marque l'item non évaluable : trace sans erreur, item remplacé
   par un autre de même niveau. Une démonstration est simplement passée. */
export function markCurrentNotEvaluable(state, profile, mission, { now = new Date() } = {}) {
  const cur = state.current;
  if (!cur) return false;
  const p = normalizeMilaProfile(profile);
  const { item, attempt } = attemptFor(state, mission, 'not_evaluable', now);
  attempt.profile_id = p.id;
  recordAttempt(p, attempt);
  state.current = null;
  if (cur.demo) state.challenge.demoQueue = state.challenge.demoQueue.filter(id => id !== item.item_id);
  else state.played.push(item.item_id);
  return true;
}
