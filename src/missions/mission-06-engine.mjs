// Déroulé de la mission 6. L'état d'une partie est dans `profile.m06Progress`.
import { MISSION_06, M06_CHALLENGES } from './mission-06.mjs';
import { M06_BANK } from './mission-06-data.mjs';
import { planM06Challenge, m06Sounds, writtenTexts } from './mission-06-plan.mjs';
import { recordM05Result } from './mission-05-session.mjs';
import { graphWasTaught } from './readiness.mjs';
import { unlockCompanionIfComplete } from '../companions/companion.mjs';

const { key: KEY } = MISSION_06;
export const m06Pieces = profile => profile.rewards?.missions?.[KEY]?.pieces || [];

/* À appeler au gain d'une pièce et à la lecture du profil : six pièces donnent le chien, une seule fois. */
export const unlockDog = profile => unlockCompanionIfComplete(profile, 'captain-milo', { id: KEY, challenges: M06_CHALLENGES });

const shuffled = values => {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
};
/* Nouvel ordre des propositions, sans changer la question. Des étiquettes à ranger ne
   doivent pas se présenter déjà dans l'ordre de la phrase. */
export function shuffleM06Item(item) {
  const next = { ...item };
  if (item.stones) next.stones = item.stones.map(shuffled);
  for (const field of ['tiles', 'images', 'options']) if (item[field]) next[field] = shuffled(item[field]);
  if (item.answer) next.words = shuffled(item.words);
  if (item.kind === 'order' && next.options.join(' ').includes(item.text.replace('.', ''))) next.options.reverse();
  return next;
}
export const emptyInput = () => ({ path: [], letters: {}, held: null, out: [], clue: 0, lostAt: null, chosen: [] });

function newSession(profile, makeId) {
  const { novelty } = m06Sounds(profile), taught = !!novelty && graphWasTaught(profile, novelty);
  const session = {
    id: makeId(), missionId: MISSION_06.id, startedAt: new Date().toISOString(), novelty, needsIntro: !!novelty && !taught, presented: taught,
    challengeIndex: 0, itemIndex: 0, questions: [], answeredItems: [], challengeCorrect: true, hadAnswer: false, feedback: null, retrying: false,
    input: emptyInput(), lit: [], chaseWins: {}, gained: [], previousTargets: [], modelled: [], completed: false,
  };
  profile.m06Progress = session;
  (profile.sessions ||= []).push({ id: session.id, mission: KEY, missionId: session.missionId, startedAt: session.startedAt, chaseWins: {} });
  return session;
}

export function prepareM06(profile, session) {
  if (session.completed) return;
  const { level, items } = planM06Challenge(profile, session.challengeIndex, { novelty: session.novelty, presented: session.presented, previousTargets: session.previousTargets, sessionId: session.id });
  Object.assign(session, { level, runKey: `${session.id}.${session.replayNo || 0}.${session.challengeIndex}`, questions: items.map(shuffleM06Item), itemIndex: 0, answeredItems: [], challengeCorrect: true, hadAnswer: false, feedback: null, retrying: false, input: emptyInput(), lit: [] });
}

/* Partie reprise à la même question. Si le parent a décoché un son entre-temps et que
   rien n'a encore été répondu dans ce défi, choisir d'autres questions. Même chose si
   une question enregistrée n'existe plus dans la banque. */
function resume(profile) {
  const session = profile.m06Progress;
  const { known } = m06Sounds(profile), sounds = new Set([...known, ...(session.presented && session.novelty ? [session.novelty] : [])]);
  const unreadable = item => !item.guided && writtenTexts(item).some(text => [...text.toLowerCase()].some(letter => !sounds.has(letter)));
  const removed = item => !M06_BANK[session.challengeIndex].some(({ id }) => id === item.id);
  if (!session.needsIntro && !session.answeredItems.length && !session.feedback && !session.retrying && session.questions.some(item => removed(item) || unreadable(item))) prepareM06(profile, session);
  return session;
}

export function startM06(profile, makeId) {
  const saved = profile.m06Progress;
  if (saved && !saved.completed && !saved.replay) return resume(profile);
  const session = newSession(profile, makeId);
  prepareM06(profile, session);
  return session;
}

/* Tous les défis sans pièce sont toujours jouables. */
export const missedM06 = profile => M06_CHALLENGES.map((_, index) => index).filter(index => !m06Pieces(profile).includes(M06_CHALLENGES[index].id));

export function m06ReplayOffer(profile) {
  const saved = profile.m06Progress;
  if (saved && !saved.completed) return saved.replay ? { count: saved.queue.length + 1, pending: true } : null;
  const count = m06Pieces(profile).length || saved?.completed ? missedM06(profile).length : 0;
  return count ? { count, pending: false } : null;
}

/* Rejoue seulement les défis sans pièce, un niveau plus bas (voir `m06Level`). Juste
   après la mission, la même partie continue : ses modèles restent connus. */
export function replayM06(profile, makeId, { sameGame = false } = {}) {
  const saved = profile.m06Progress;
  if (saved && !saved.completed && saved.replay) return resume(profile);
  const missed = missedM06(profile);
  if (!missed.length) return null;
  let session = saved;
  if (sameGame && saved?.completed) { session.completed = false; session.gained = []; }
  else { session = newSession(profile, makeId); session.chaseTotal = missed.length; }
  session.replay = true;
  session.replayNo = (session.replayNo || 0) + 1;
  session.replayCount = missed.length;
  [session.challengeIndex, ...session.queue] = missed;
  prepareM06(profile, session);
  return session;
}

export function presentM06(profile, session) {
  if (!session.needsIntro) return false;
  (profile.r17TaughtGraphs ||= {})[session.novelty] = new Date().toISOString();
  session.presented = true;
  session.needsIntro = false;
  prepareM06(profile, session);
  return true;
}

function credit(profile, session) {
  if (session.itemIndex !== session.questions.length - 1 || !session.hadAnswer || !session.challengeCorrect || !session.questions.every(item => session.answeredItems.includes(item.id))) return;
  const { id } = M06_CHALLENGES[session.challengeIndex];
  const rewards = profile.rewards ||= {};
  const mission = (rewards.missions ||= {})[KEY] ||= { pieces: [], puzzleCompleted: false };
  if (!mission.pieces.includes(id)) { mission.pieces.push(id); session.gained.push(id); }
  session.chaseWins[id] = true;
  const saved = (profile.sessions || []).find(entry => entry.id === session.id);
  if (saved) saved.chaseWins = { ...session.chaseWins };
  unlockDog(profile);
}

export function answerM06(profile, session, correct, { interpretable = true } = {}) {
  if (session.needsIntro || !recordM05Result(session, correct, { interpretable })) return false;
  if (interpretable) credit(profile, session);
  return true;
}

/* Lecture non jugée : la question redevient un premier essai. */
export function askM06Again(session) {
  if (session.feedback?.interpretable !== false) return false;
  const item = session.questions[session.itemIndex];
  session.answeredItems = session.answeredItems.filter(id => id !== item.id);
  item.asks = (item.asks || 0) + 1;
  session.feedback = null;
  return true;
}

export function continueM06(profile, session) {
  if (!session.feedback) return false;
  // Une dernière lecture passée sans être jugée ne retire pas la pièce.
  if (session.feedback.interpretable === false) credit(profile, session);
  session.feedback = null;
  session.input = emptyInput();
  if (session.itemIndex + 1 < session.questions.length) { session.itemIndex++; return true; }
  session.challengeIndex = !session.replay ? session.challengeIndex + 1 : session.queue.length ? session.queue.shift() : M06_CHALLENGES.length;
  session.completed = session.challengeIndex >= M06_CHALLENGES.length;
  if (!session.completed) { prepareM06(profile, session); return true; }
  session.questions = [];
  const saved = (profile.sessions || []).find(entry => entry.id === session.id);
  if (saved) saved.finishedAt = new Date().toISOString();
  return true;
}
