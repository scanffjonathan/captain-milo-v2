import test from 'node:test';
import assert from 'node:assert/strict';
import { installStorage, simulateRounds } from './helpers/milo-simulation.mjs';
import { freshProfile, record } from '../src/store.js';
import { MISSION_06, M06_CHALLENGES } from '../src/missions/mission-06.mjs';
import { M06_BANK } from '../src/missions/mission-06-data.mjs';
import { m06Level, planM06Challenge } from '../src/missions/mission-06-plan.mjs';
import { itemObjective, itemTarget, answerDetails } from '../src/missions/park-game.mjs';
import { STADIUM_DELIVERY_IMAGES } from '../src/missions/stadium-game.mjs';
import { REVIEW_ID, REVIEW_SIZE, selectMiloReview, startMiloReview, openReviewStep, advanceMiloReview, reviewOutcomes } from '../src/missions/milo-review.mjs';
import { miloSource } from '../src/feedback/export-milo.mjs';
import { recoverMiloInterruptions } from '../src/feedback/item-trace.mjs';

installStorage();
const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const GAMES = ['stone_path', 'word_machine', 'clue_crates', 'written_list', 'parent_read', 'sentence_scene'];
let counter = 0;
/* Enregistre une réponse de la mission 6 comme le fait son écran. */
function answerPark(profile, index, item, correct, extra = {}) {
  const response = index === 0 ? item.path.map((code, i) => correct || i ? code : item.stones[0].find(s => s !== code)) : index === 3 ? (correct ? item.answers : [item.images.find(n => !item.answers.includes(n))]) : [];
  return record(profile, { sessionId: 's', missionId: MISSION_06.id, challengeId: M06_CHALLENGES[index].id, itemId: item.id, miniGame: GAMES[index], primaryObjective: itemObjective(item, index), secondaryNotions: [], target: itemTarget(item), correct, firstCorrect: correct, nearModel: false, level: item.level, mode: index === 4 ? 'parent_oral' : 'automatic', validation: index === 4 ? 'parent' : 'automatic', ...answerDetails(item, index, { response, correct, input: {}, modelled: [] }), ...extra });
}
const find = id => { const index = M06_BANK.findIndex(b => b.some(i => i.id === id)); return [index, M06_BANK[index].find(i => i.id === id)]; };
const put = (profile, id, correct, extra) => answerPark(profile, ...find(id), correct, extra);
function played(rng, { rounds = 2, rate = .85, stadium = true } = {}) {
  const profile = freshProfile();
  if (stadium) simulateRounds(2, { profile, missions: [4], succeeds: () => rng() < rate });
  for (let round = 0; round < rounds; round++) M06_CHALLENGES.forEach((_, index) => {
    const run = `r${++counter}`, plan = planM06Challenge(profile, index);
    plan.items.forEach(item => answerPark(profile, index, item, rng() < rate, { sessionId: run, runKey: run, level: plan.level }));
  });
  return profile;
}
const select = (profile, rng) => selectMiloReview(profile, { rng, images: STADIUM_DELIVERY_IMAGES });
const gameOf = s => s.source === 'park' ? GAMES[s.index] : s.item.mechanic;
const count = (list, value) => list.filter(x => x === value).length;

test('révision de Milo : huit exercices différents, variés, bien ordonnés', () => {
  for (let seed = 1; seed <= 150; seed++) {
    const rng = seeded(seed), profile = played(rng), before = JSON.stringify(profile), plan = select(profile, rng), games = plan.map(gameOf), roles = plan.map(s => s.role);
    assert.equal(JSON.stringify(profile), before, 'le choix ne modifie pas le profil');
    assert.equal(plan.length, REVIEW_SIZE);
    assert.equal(new Set(plan.map(s => s.item.id)).size, REVIEW_SIZE);
    for (const game of games) assert.ok(count(games, game) <= 2, `${seed} : ${games}`);
    assert.ok(count(games, 'parent_read') === 2, `${seed} : deux lectures à voix haute`);
    assert.ok(count(roles, 'difficulty') <= 3 && count(roles, 'demanding') <= 2);
    assert.notEqual(roles[0], 'difficulty'); assert.notEqual(roles.at(-1), 'difficulty');
    roles.forEach((role, i) => assert.ok(!i || role !== 'difficulty' || roles[i - 1] !== 'difficulty'));
  }
});

test('révision de Milo : finit par une phrase dès qu’une phrase a été réussie', () => {
  const rng = seeded(3), profile = played(rng, { rate: 1 }), last = select(profile, rng).at(-1);
  assert.ok(last.source === 'park' && (last.index === 5 || last.item.kind === 'sentence'));
  assert.equal(last.role, 'demanding');
});

test('révision de Milo : un mot réussi revient dans un autre jeu', () => {
  const profile = freshProfile();
  const words = ['TIPI', 'PUMA', 'TUBA', 'BOBO', 'MIDI'];
  for (const id of ['M06-D1-41', 'M06-D1-43', 'M06-D1-42', 'M06-D1-52', 'M06-D1-51']) put(profile, id, true);
  for (let seed = 1; seed <= 10; seed++) {
    const plan = select(profile, seeded(seed)), mine = plan.filter(s => words.includes(itemTarget(s.item)));
    assert.ok(mine.length >= 5); assert.ok(mine.every(s => gameOf(s) !== 'stone_path'));
  }
});

test('révision de Milo : une erreur revient, deux de suite la facilitent, une réussite la règle', () => {
  const profile = freshProfile(), rng = seeded(5), hard = () => select(profile, rng).filter(s => s.role === 'difficulty');
  put(profile, 'M06-D1-41', true);
  put(profile, 'M06-D1-48', false);
  assert.equal(hard().length, 1); assert.ok(!hard()[0].item.eased);
  put(profile, 'M06-D1-48', false);
  const [again] = hard();
  assert.ok(again.item.eased);
  if (again.item.stones) again.item.stones.forEach((row, i) => { assert.equal(row.length, 2); assert.ok(row.includes(again.item.path[i])); });
  put(profile, 'M06-D5-32', true, { help: true });
  assert.ok(hard().length, 'une réussite aidée ne règle rien');
  put(profile, 'M06-D1-48', true);
  assert.equal(hard().length, 0);
});

test('révision de Milo : une syllabe manquée est reprise dans un mot', () => {
  const profile = freshProfile();
  record(profile, { sessionId: 'a', missionId: 'mission.05.stadium', itemId: 'x', miniGame: 'syllable_choice', primaryObjective: 'SYL_ENC.CV', secondaryNotions: ['syl.li.encode'], target: 'LI', correct: false, nearModel: false, mode: 'auto_oral_prompt', validation: 'automatic' });
  for (let seed = 1; seed < 8; seed++) {
    const [s] = select(profile, seeded(seed)).filter(x => x.role === 'difficulty');
    assert.ok((s.item.word || s.item.target).includes('LI') && s.item.level !== 'S' || s.item.level === 'S');
  }
  const wrong = put(profile, 'M06-D1-48', false);
  assert.deepEqual(reviewOutcomes(wrong), [['mot|SALI', false], ['syllabe|SA', false], ['syllabe|LI', true]]);
});

test('révision de Milo : toujours huit exercices, même sans historique ni son connu', () => {
  assert.equal(select(freshProfile(), seeded(2)).length, REVIEW_SIZE);
  const profile = freshProfile();
  for (const s of 'lmptszrdfjvbnauio') { profile.parentDeclarations[s] = 'unknown'; (profile.parentSoundDeclarationDetails ||= {})[s] = { value: 'unknown', source: 'parent', updatedAt: new Date().toISOString() }; }
  const plan = select(profile, seeded(2));
  assert.equal(plan.length, REVIEW_SIZE); assert.ok(plan.some(s => s.item.guided));
  const failing = played(seeded(8), { rate: 0 });
  assert.equal(new Set(select(failing, seeded(8)).map(s => s.item.id)).size, REVIEW_SIZE);
});

test('révision de Milo : une question à la fois, session à part, sans effet sur la mission 6', () => {
  const rng = seeded(6), profile = played(rng), levels = () => M06_CHALLENGES.map((_, i) => m06Level(profile, i)), before = levels(), rewards = JSON.stringify(profile.rewards);
  const state = startMiloReview(profile, () => 'rev', { rng, images: STADIUM_DELIVERY_IMAGES });
  for (let i = 0; i < REVIEW_SIZE; i++) {
    const session = openReviewStep(state), [item] = session.questions, step = state.plan[i];
    assert.equal(session.questions.length, 1); assert.equal(item.id, step.item.id); assert.equal(session.review.index, i);
    if (step.source === 'park') answerPark(profile, step.index, item, false, { sessionId: 'rev', review: true, reviewRole: step.role });
    assert.equal(advanceMiloReview(state, profile), i === REVIEW_SIZE - 1);
  }
  assert.deepEqual(levels(), before); assert.equal(JSON.stringify(profile.rewards), rewards);
  const saved = profile.sessions.at(-1);
  assert.equal(saved.missionId, REVIEW_ID); assert.ok(saved.finishedAt);
  const source = miloSource(profile), items = source.items.filter(i => i.revision);
  assert.ok(items.length && items.every(i => i.mission_id === MISSION_06.id && i.motif_revision));
  assert.equal(source.sessions.at(-1).revision, true);
});

test('révision de Milo : page fermée pendant un exercice, notée comme interruption', () => {
  const profile = freshProfile();
  profile.reviewProgress = { completed: false, shown: { key: 'k', runId: 'run-1', itemId: 'M06-D1-41', missionId: MISSION_06.id, review: true } };
  assert.equal(recoverMiloInterruptions(profile), 1);
  assert.equal(recoverMiloInterruptions(profile), 0);
  assert.equal(miloSource(profile).items[0].revision, true);
});
