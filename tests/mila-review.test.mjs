import test from 'node:test';
import assert from 'node:assert/strict';
import { MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { REVIEW_ID, REVIEW_SIZE, selectReview, startReview, completeReviewItem, reviewMission } from '../src/mila/mila-review.mjs';
import { computeNotionStates, evaluateAnswer } from '../src/mila/mila-engine.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { milaSource } from '../src/feedback/export-mila.mjs';
import { recoverMilaInterruptions } from '../src/feedback/item-trace.mjs';

const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const at = (d, m = 0) => new Date(Date.UTC(2027, 0, d, 9, m));
const mission = id => MILA_MISSIONS.find(m => m.id === id);
const attempt = (itemId, ok, now, extra = {}) => {
  const m = MILA_MISSIONS.find(x => findItem(x, itemId)), item = findItem(m, itemId), c = m.challenges.find(x => x.bank.includes(item));
  return { track: 'wonder-mila', mission_id: m.id, challenge_id: c.id, item_id: itemId, mechanic_id: item.mechanic_id, mode: item.mode, notion: item.primary_objective, target: item.target || '', level_code: item.level_code, modality: 'recognition', at: now.toISOString(), first_correct: ok, status: 'autonomous', outcome: 'completed', session_id: 's', ...extra };
};
/* Joue une mission entière ; `right(item)` décide de chaque premier essai. */
function play(profile, m, now, rng, right = () => true) {
  const state = startMissionSession(profile, m, { now });
  let minute = 0;
  while (!state.finished) {
    const cur = ensureCurrent(state, m, { perChallenge: m.itemsPerChallenge, rng }), item = findItem(m, cur.itemId);
    // La réponse exacte importe peu ici : la phase est posée directement.
    cur.answers = [{ answer: 'x', evaluable: true, correct: right(item, cur) }]; cur.phase = cur.answers[0].correct ? 'success' : 'final';
    completeCurrent(state, profile, m, { now: new Date(now.getTime() + minute++ * 1000), perChallenge: m.itemsPerChallenge });
  }
}
const itemOf = step => findItem(mission(step.missionId), step.itemId);
const groupOf = step => itemOf(step).skill;

test('révision : huit exercices différents, déjà rencontrés, jeux variés', () => {
  for (let seed = 1; seed <= 25; seed++) {
    const rng = seeded(seed), p = freshMilaProfile();
    MILA_MISSIONS.forEach((m, i) => play(p, m, at(i + 1), rng, () => rng() < .8));
    const plan = selectReview(p, MILA_MISSIONS, { rng });
    assert.equal(plan.length, REVIEW_SIZE);
    assert.equal(new Set(plan.map(s => s.itemId)).size, REVIEW_SIZE);
    assert.equal(new Set(plan.map(s => `${s.missionId}|${s.challengeId}`)).size, REVIEW_SIZE);
    const count = role => plan.filter(s => s.role === role).length;
    assert.ok(count('difficulty') <= 3 && count('demanding') === 2);
    assert.notEqual(plan[0].role, 'difficulty'); assert.notEqual(plan.at(-1).role, 'difficulty');
    plan.forEach((s, i) => { assert.ok(!i || !(s.role === 'difficulty' && plan[i - 1].role === 'difficulty')); });
    assert.ok(new Set(plan.map(s => itemOf(s).mechanic_id)).size >= 4);
    for (const s of plan.filter(s => s.role !== 'difficulty')) {
      const mine = p.history.attempts.filter(a => a.mission_id === s.missionId && a.challenge_id === s.challengeId);
      assert.ok(mine.some(a => a.first_correct), 'défi déjà réussi');
    }
  }
});

test('révision : sans difficulté, les acquis complètent ; sans historique, huit exercices quand même', () => {
  const p = freshMilaProfile(), rng = seeded(4);
  MILA_MISSIONS.forEach((m, i) => play(p, m, at(i + 1), rng));
  assert.equal(selectReview(p, MILA_MISSIONS, { rng }).filter(s => s.role === 'difficulty').length, 0);
  assert.equal(selectReview(freshMilaProfile(), MILA_MISSIONS, { rng }).length, REVIEW_SIZE);
  const only = freshMilaProfile(); play(only, mission('mila-m06'), at(1), rng, () => false);
  const plan = selectReview(only, MILA_MISSIONS, { rng });
  assert.equal(new Set(plan.map(s => s.itemId)).size, REVIEW_SIZE);
  assert.ok(plan.every(s => s.missionId === 'mila-m06'), 'aucune mission jamais jouée');
});

test('révision : une erreur garde le niveau, deux de suite le facilitent, une réussite facile le rouvre', () => {
  const p = freshMilaProfile(), rng = seeded(9), m06 = mission('mila-m06');
  MILA_MISSIONS.forEach((m, i) => play(p, m, at(i + 1), rng));
  const items = m06.challenges.find(c => c.id === 'D2').bank.filter(i => i.skill === 'G2').map(i => i.item_id);
  const d2 = () => selectReview(p, MILA_MISSIONS, { rng }).find(s => s.missionId === 'mila-m06' && s.challengeId === 'D2');
  p.history.attempts = p.history.attempts.filter(a => !items.includes(a.item_id) && !m06.challenges.find(c => c.id === 'D2').bank.some(i => i.item_id === a.item_id));
  p.history.attempts.push(attempt(items[0], false, at(10)));
  assert.equal(d2().role, 'difficulty'); assert.equal(groupOf(d2()), 'G2');
  p.history.attempts.push(attempt(items[1], false, at(11)));
  assert.equal(groupOf(d2()), 'G1');
  const easy = m06.challenges.find(c => c.id === 'D2').bank.find(i => i.skill === 'G1');
  p.history.attempts.push(attempt(easy.item_id, true, at(12)));
  assert.equal(groupOf(d2()), 'G2');
  p.history.attempts.push(attempt(items[2], true, at(13), { parent_help: true }));
  assert.equal(d2().role, 'difficulty', 'une réussite aidée ne règle pas la difficulté');
  p.history.attempts.push(attempt(items[3], true, at(14)));
  assert.notEqual(d2()?.role, 'difficulty');
});

test('révision : missions 1 à 3, deux erreurs au niveau 2 ramènent au niveau 1 de la même cible', () => {
  const p = freshMilaProfile(), rng = seeded(2), bank = mission('mila-m01').challenges[1].bank;
  const pick = (code, target, notion) => bank.filter(i => i.level_code === code && i.primary_objective === notion);
  const hard = pick('N2', '', 'esp.under');
  p.history.attempts.push(attempt(hard[0].item_id, false, at(1)), attempt(hard[1].item_id, false, at(2)));
  const step = selectReview(p, MILA_MISSIONS, { rng }).find(s => s.role === 'difficulty');
  assert.equal(itemOf(step).level_code, 'N1'); assert.equal(itemOf(step).primary_objective, 'esp.under');
});

test('révision : une notion revue plusieurs fois sort à son plus haut niveau réussi', () => {
  const p = freshMilaProfile(), rng = seeded(3);
  for (let d = 1; d <= 3; d++) MILA_MISSIONS.forEach((m, i) => play(p, m, at(d * 6 + i), rng));
  for (const s of selectReview(p, MILA_MISSIONS, { rng })) {
    const item = itemOf(s);
    if (item.primary_objective === 'gra.size.order') assert.equal(s.missionId, 'mila-m05');
    assert.notEqual(item.level_code, 'R');
  }
});

test('révision : partie complète, essais comptés dans la mission d’origine et marqués, erreur corrigée comprise', () => {
  const p = freshMilaProfile(), rng = seeded(6);
  MILA_MISSIONS.forEach((m, i) => play(p, m, at(i + 1), rng, () => rng() < .8));
  const before = JSON.stringify(p.rewards), count = p.history.attempts.length, kept = structuredClone(p.history.attempts);
  const state = startReview(p, MILA_MISSIONS, { now: at(20), rng });
  assert.equal(p.progress[REVIEW_ID], state);
  for (let i = 0; i < REVIEW_SIZE; i++) {
    const m = reviewMission(state, MILA_MISSIONS), item = findItem(m, state.current.itemId);
    assert.equal(m.challenges[state.challengeIndex].id, state.challenge.id);
    if (item.mechanic_id === 'select_one') {
      const wrong = item.options.find(o => !item.accepted_answers.includes(o.id)).id;
      assert.equal(completeReviewItem(state, p, MILA_MISSIONS), null, 'pas de suite sans réponse');
      answerCurrent(state, m, wrong); assert.equal(state.current.phase, 'correction');
      retryCurrent(state); answerCurrent(state, m, item.accepted_answers[0]);
      assert.equal(evaluateAnswer(item, item.accepted_answers[0]).correct, true);
    } else { state.current.answers = [{ answer: 'x', evaluable: true, correct: true }]; state.current.phase = 'success'; }
    assert.equal(completeReviewItem(state, p, MILA_MISSIONS, { now: at(20, i + 1), rng }).finished, i === REVIEW_SIZE - 1);
  }
  const added = p.history.attempts.slice(count);
  assert.equal(added.length, REVIEW_SIZE);
  assert.ok(added.every(a => a.review === true && MILA_MISSIONS.some(m => m.id === a.mission_id)));
  assert.deepEqual(p.history.attempts.slice(0, count), kept);
  assert.equal(JSON.stringify(p.rewards), before, 'ni pièce ni gadget');
  assert.equal(p.history.sessions.at(-1).missionId, REVIEW_ID); assert.ok(p.history.sessions.at(-1).finishedAt);
  assert.ok(Object.keys(computeNotionStates(p.history.attempts)).length);
  const ladder = added.find(a => mission(a.mission_id).challenges.find(c => c.id === a.challenge_id).skills);
  assert.ok(computeSkills(p, mission(ladder.mission_id), mission(ladder.mission_id).challenges.find(c => c.id === ladder.challenge_id)).plays[ladder.item_id] >= 1);
  const source = milaSource(p, { missions: MILA_MISSIONS });
  assert.equal(source.items.filter(i => i.revision).length, REVIEW_SIZE);
  assert.equal(source.sessions.at(-1).mission_id, REVIEW_ID); assert.equal(source.sessions.at(-1).revision, true);
});

test('révision quittée page fermée : interruption notée avec sa mission d’origine, sans erreur', () => {
  const p = freshMilaProfile(), rng = seeded(8);
  play(p, mission('mila-m06'), at(1), rng);
  const state = startReview(p, MILA_MISSIONS, { now: at(2), rng }), count = p.history.attempts.length;
  state.current.shownAt = at(2).toISOString();
  assert.equal(recoverMilaInterruptions(p, (m, id) => findItem(mission(m), id)), 1);
  assert.equal(p.interruptions[0].missionId, state.missionId); assert.equal(p.interruptions[0].review, true);
  assert.equal(p.history.attempts.length, count);
});
