// Déroulé des missions 7 à 15. L'état d'une partie est dans `profile.m07Progress`, `m08Progress`, etc. Un seul niveau : un défi manqué revient avec moins de choix.
import { recordM05Result } from './mission-05-session.mjs';
import { planR17Session } from './r17-plan.mjs';
import { R17_CODES, R17_WORDS } from './r17-content.mjs';
import { M05_OPENABLE_WORDS } from './mission-05-plan.mjs';
import { openingSyllables, recentWordUse } from './word-opening.mjs';
import { wordInDifficulty } from './mission-06-plan.mjs';
import { unlockCompanionGadgets } from '../companions/companion-gadgets.mjs';
import { splitWord, SYLLABLE_MISSIONS } from './syllable-missions.mjs';

export const PER_CHALLENGE = 3;
const EASY_OPTIONS = 3;
const shuffled = values => {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; }
  return result;
};
export const emptyInput = () => ({ chosen: [], held: null, slots: [null, null], pairs: {}, changed: null });

/* Nouvel ordre des propositions ; deux syllabes à assembler ne se suivent jamais déjà dans l'ordre. */
export function shuffleItem(item) {
  const next = { ...item };
  for (const field of ['options', 'images']) if (item[field]) next[field] = shuffled(item[field]);
  if (item.kind === 'duo') next.words = shuffled(item.words);
  if (item.kind === 'build') for (let i = 0; i < next.options.length - 1; i++) if (next.options[i] === item.path[0] && next.options[i + 1] === item.path[1] && item.path[0] !== item.path[1]) [next.options[i], next.options[i + 1]] = [next.options[i + 1], next.options[i]];
  return next;
}

/* Mots que la question fait travailler. */
export const targetsOf = item => item.words || [item.word || item.text];
/* Écrits que l'enfant doit pouvoir déchiffrer. */
export const writtenIn = item => [...targetsOf(item), ...(item.from ? [item.from] : []), ...(item.options || [])];

/* É est présenté au début de la mission 13 ; il ne figure pas dans les 17 sons déclarés. */
export const readableSounds = known => new Set([...known, 'é']);
const has = letter => item => targetsOf(item).some(word => word.includes(letter));

/* Même question, avec moins de choix. */
export function easierItem(item) {
  if (item.kind === 'read' || item.kind === 'names') return item;
  if (item.kind === 'duo') return { ...item, words: item.words.slice(0, 1), easy: true };
  if (item.kind === 'match') return { ...item, images: item.images.slice(0, 3), easy: true };
  const field = item.images ? 'images' : 'options', keep = item.kind === 'build' ? [...item.path] : [item.answer || (item.kind === 'change' ? item.path.find((code, i) => code !== splitWord(item.from)[i]) : item.word)];
  const others = [...item[field]];
  for (const value of keep) others.splice(others.indexOf(value), 1);
  return { ...item, [field]: [...keep, ...others.slice(0, (item.kind === 'build' ? 4 : EASY_OPTIONS) - keep.length)], easy: true };
}

/* Dernière partie jugée de ce défi : manquée ou non. */
export function lastRunFailed(profile, mission, index) {
  const entries = (profile.history || []).filter(entry => entry.challengeId === mission.challenges[index].id && entry.runKey && entry.interpretable !== false && !entry.review), { runKey } = entries.at(-1) || {};
  return entries.some(entry => entry.runKey === runKey && entry.correct === false);
}

/* Toujours trois questions : jamais vues d'abord, puis les mots les moins employés. Si un son
   n'est pas disponible, la question est guidée par l'adulte au lieu d'être retirée. */
export function planChallenge(profile, mission, index, { previousTargets = [], sessionId = null } = {}) {
  const { bank, kind, follows, focus } = mission.challenges[index], sounds = readableSounds(planR17Session(profile, mission.number - 1).known);
  const readable = item => writtenIn(item).every(text => [...text.toLowerCase()].every(letter => sounds.has(letter)));
  const views = new Map(), uses = recentWordUse(profile, sessionId), previous = new Set(previousTargets);
  for (const entry of profile.history || []) if (entry.missionId === mission.id) views.set(entry.itemId, (views.get(entry.itemId) || 0) + 1);
  // Mots composés plus tôt dans cette partie, à relire maintenant à côté d'un mot proche.
  const composed = new Set(follows === undefined || !sessionId ? [] : (profile.history || []).filter(entry => entry.sessionId === sessionId && entry.challengeId === mission.challenges[follows].id).map(entry => entry.target));
  const picked = [];
  const take = (items, count) => {
    for (let n = 0; n < count; n++) {
      const inGame = new Set(picked.flatMap(targetsOf));
      // `blend` : les sons à mélanger qui manquent encore dans ce défi.
      const lacking = (mission.blend || []).filter(code => ![...inGame].some(word => word.includes(code)));
      const score = item => [readable(item) ? 0 : 1, composed.size && !composed.has(item.words[0]) ? 1 : 0, targetsOf(item).some(word => wordInDifficulty(profile, word)) ? 1 : 0, targetsOf(item).filter(word => inGame.has(word)).length, lacking.filter(code => !has(code)(item)).length, item.from && picked.some(other => other.word === item.from || other.from === item.word) ? 1 : 0, views.get(item.id) || 0, targetsOf(item).filter(word => previous.has(word)).length, Math.max(...targetsOf(item).map(uses))];
      const [best] = items.filter(item => !picked.includes(item)).map(item => ({ item, key: [...score(item), Math.random()] })).sort((a, b) => { const i = a.key.findIndex((value, at) => value !== b.key[at]); return a.key[i] - b.key[i]; });
      if (best) picked.push(best.item);
    }
  };
  // Tant qu'un mot des missions 1 à 5 reste fermé, la première lecture est une syllabe qui aide à l'ouvrir.
  // Missions 10 et 11 : elle ouvre le défi des prénoms. La mission 12 est réservée au son OU.
  const opens = kind === 'read' || kind === 'names' && !mission.challenges.some(challenge => challenge.kind === 'read');
  if (opens) {
    const [code] = openingSyllables(profile, [...R17_WORDS, ...M05_OPENABLE_WORDS], { canUse: graph => sounds.has(graph), exclude: previousTargets });
    if (code && R17_CODES.some(item => item.code === code)) picked.push({ id: `M${String(mission.number).padStart(2, '0')}-SYL-${code}`, kind, text: code, syllable: true });
  }
  // `focus` : une question sans ces lettres, puis une avec chacune d'elles, dans un ordre variable.
  if (focus) {
    const pool = kind === 'names' ? bank.filter(item => item.invented) : bank, letters = shuffled(focus).slice(0, PER_CHALLENGE - 1);
    if (!picked.length) take(kind === 'names' ? bank.filter(item => !item.invented) : bank.filter(item => !focus.some(letter => has(letter)(item))), 1);
    for (const letter of letters) take(pool.filter(has(letter)), 1);
  } else if (kind === 'names') { take(bank.filter(item => !item.invented), 1 - picked.length); take(bank.filter(item => item.invented), PER_CHALLENGE - 1); }
  else take(bank, PER_CHALLENGE - picked.length);
  const easy = lastRunFailed(profile, mission, index);
  return picked.map((item, i) => ({ ...(easy ? easierItem(item) : item), ...(kind === 'sound' && !i && !mission.blend ? { model: true } : {}), ...(mission.mixedCase && (i === 1 || i === 2 && index >= 2) ? { lower: true } : {}), ...(readable(item) ? {} : { guided: true }) }));
}

/* Récompense donnée dès que les cinq pièces sont gagnées, y compris pour un ancien profil :
   un gadget pour Milo, ou pour son chien (il l'attend si le chien n'est pas encore gagné). */
export function unlockSyllableGadgets(profile) {
  const rewards = profile.rewards ||= {};
  for (const { key, gadget, challenges } of SYLLABLE_MISSIONS) {
    const pieces = rewards.missions?.[key]?.pieces || [];
    if (gadget && challenges.every(challenge => pieces.includes(challenge.id))) (rewards.equipment ||= {})[gadget] = true;
  }
  unlockCompanionGadgets(profile, 'captain-milo', SYLLABLE_MISSIONS.map(({ key, companionGadget, challenges }) => ({ id: key, companionGadget, challenges })));
}

export function createSyllableEngine(mission) {
  const { key, challenges } = mission, slot = `${key}Progress`;
  const pieces = profile => profile.rewards?.missions?.[key]?.pieces || [];
  const missed = profile => challenges.map((_, index) => index).filter(index => !pieces(profile).includes(challenges[index].id));
  const saved = (profile, session) => (profile.sessions || []).find(entry => entry.id === session.id);

  function prepare(profile, session) {
    const questions = planChallenge(profile, mission, session.challengeIndex, { previousTargets: session.previousTargets, sessionId: session.id }).map(shuffleItem);
    Object.assign(session, { runKey: `${session.id}.${session.replayNo || 0}.${session.challengeIndex}`, questions, itemIndex: 0, answeredItems: [], challengeCorrect: true, hadAnswer: false, feedback: null, retrying: false, autonomy: null, input: emptyInput(), lit: [] });
  }
  function create(profile, makeId) {
    const session = { id: makeId(), missionId: mission.id, startedAt: new Date().toISOString(), challengeIndex: 0, chaseWins: {}, gained: [], previousTargets: [], modelled: [], completed: false };
    profile[slot] = session;
    (profile.sessions ||= []).push({ id: session.id, mission: key, missionId: mission.id, startedAt: session.startedAt, chaseWins: {} });
    return session;
  }
  function start(profile, makeId) {
    const current = profile[slot];
    if (current && !current.completed && !current.replay) return current;
    const session = create(profile, makeId);
    prepare(profile, session);
    return session;
  }
  function replayOffer(profile) {
    const current = profile[slot];
    if (current && !current.completed) return current.replay ? { count: current.queue.length + 1, pending: true } : null;
    const count = pieces(profile).length || current?.completed ? missed(profile).length : 0;
    return count ? { count, pending: false } : null;
  }
  /* Seulement les défis sans pièce. Juste après la mission, la même partie continue. */
  function replay(profile, makeId, { sameGame = false } = {}) {
    const current = profile[slot];
    if (current && !current.completed && current.replay) return current;
    const left = missed(profile);
    if (!left.length) return null;
    let session = current;
    if (sameGame && current?.completed) Object.assign(session, { completed: false, gained: [] });
    else { session = create(profile, makeId); session.chaseTotal = left.length; }
    Object.assign(session, { replay: true, replayNo: (session.replayNo || 0) + 1, replayCount: left.length });
    [session.challengeIndex, ...session.queue] = left;
    prepare(profile, session);
    return session;
  }
  function credit(profile, session) {
    if (session.itemIndex !== session.questions.length - 1 || !session.hadAnswer || !session.challengeCorrect || !session.questions.every(item => session.answeredItems.includes(item.id))) return;
    const { id } = challenges[session.challengeIndex], rewards = profile.rewards ||= {}, reward = (rewards.missions ||= {})[key] ||= { pieces: [], puzzleCompleted: false };
    if (!reward.pieces.includes(id)) { reward.pieces.push(id); session.gained.push(id); }
    session.chaseWins[id] = true;
    const entry = saved(profile, session);
    if (entry) entry.chaseWins = { ...session.chaseWins };
    unlockSyllableGadgets(profile);
  }
  function answer(profile, session, correct, { interpretable = true } = {}) {
    if (!recordM05Result(session, correct, { interpretable })) return false;
    if (interpretable) credit(profile, session);
    return true;
  }
  /* Lecture non jugée : la question redevient un premier essai. */
  function askAgain(session) {
    if (session.feedback?.interpretable !== false) return false;
    const item = session.questions[session.itemIndex];
    session.answeredItems = session.answeredItems.filter(id => id !== item.id);
    item.asks = (item.asks || 0) + 1;
    session.feedback = null;
    return true;
  }
  function next(profile, session) {
    if (!session.feedback) return false;
    if (session.feedback.interpretable === false) credit(profile, session);
    session.feedback = null;
    session.input = emptyInput();
    if (session.itemIndex + 1 < session.questions.length) { session.itemIndex++; return true; }
    session.challengeIndex = !session.replay ? session.challengeIndex + 1 : session.queue.length ? session.queue.shift() : challenges.length;
    session.completed = session.challengeIndex >= challenges.length;
    if (!session.completed) { prepare(profile, session); return true; }
    session.questions = [];
    const entry = saved(profile, session);
    if (entry) entry.finishedAt = new Date().toISOString();
    return true;
  }
  return { pieces, missed, start, replay, replayOffer, answer, askAgain, next };
}
