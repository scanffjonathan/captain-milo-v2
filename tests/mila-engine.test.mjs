import test from 'node:test';
import assert from 'node:assert/strict';
import { validateItem, validateBank, arrangeOptions, correctIndex, evaluateSelectOne, startItemRun, answerItemRun, markRevealingHelp, finishItemRun, recordAttempt, computeNotionStates, notionKey } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { fixtureSelectOne, fixtureParentOral } from './fixtures/mila-items.fixture.mjs';

const day = d => new Date(Date.UTC(2026, 11, 21 + d, 10));
const seq = values => { let i = 0; return () => values[i++ % values.length]; };

test('items de fixture valides, banque refusée en production', () => {
  assert.deepEqual(validateItem(fixtureSelectOne()), []);
  assert.deepEqual(validateItem(fixtureParentOral()), []);
  assert.deepEqual(validateBank([fixtureSelectOne(1), fixtureSelectOne(2)], { allowFixtures: true }), []);
  assert.ok(validateBank([fixtureSelectOne()]).some(e => e.includes('fixture de test interdite')));
  assert.ok(validateBank([fixtureSelectOne(1), fixtureSelectOne(1)], { allowFixtures: true }).some(e => e.includes('double')));
  assert.deepEqual(validateBank([]), ['banque vide']);
});

test('la validation refuse les items incomplets ou ambigus', () => {
  const bad = extra => validateItem(fixtureSelectOne(1, extra));
  assert.ok(bad({ mechanic_id: 'place' }).some(e => e.includes('pas encore implémentée')));
  assert.ok(bad({ primary_objective: 'lecture.ma' }).some(e => e.includes('notion primaire')));
  assert.ok(bad({ mode: 'test' }).some(e => e.includes('mode')));
  assert.ok(bad({ parent_instruction: ' ' }).some(e => e.includes('consigne')));
  assert.ok(bad({ options: [{ id: 'a', label: 'A' }] }).some(e => e.includes('deux options')));
  assert.ok(bad({ options: [{ id: 'a', label: 'A' }, { id: 'a', label: 'B' }] }).some(e => e.includes('double')));
  assert.ok(bad({ accepted_answers: ['z'] }).some(e => e.includes('absente')));
  assert.ok(bad({ accepted_answers: ['a', 'b', 'c'] }).some(e => e.includes('rien à distinguer')));
  assert.ok(bad({ secondary_notions: ['gra.size.recognize'] }).some(e => e.includes('secondaire')));
  assert.ok(bad({ mode: 'parent_oral' }).some(e => e.includes('automatiquement')));
  assert.ok(validateItem(fixtureParentOral({ mode: 'independent_action' })).some(e => e.includes('parent_oral')));
});

test('les options sont mélangées sans garder la position correcte précédente', () => {
  const item = fixtureSelectOne();
  for (let prev = 0; prev < 3; prev++) for (let r = 0; r < 20; r++) {
    const order = arrangeOptions(item, { rng: seq([r / 20, (r * 7 % 20) / 20]), previousCorrectIndex: prev });
    assert.deepEqual([...order].sort(), ['a', 'b', 'c']);
    assert.notEqual(correctIndex(item, order), prev);
  }
  assert.deepEqual(arrangeOptions(fixtureSelectOne(1, { fixed_order: true })), ['a', 'b', 'c']);
});

test('select_one : un geste hors options n’est pas une erreur', () => {
  const item = fixtureSelectOne();
  assert.deepEqual(evaluateSelectOne(item, 'b'), { evaluable: true, correct: true });
  assert.deepEqual(evaluateSelectOne(item, 'a'), { evaluable: true, correct: false });
  assert.deepEqual(evaluateSelectOne(item, 'z'), { evaluable: false, correct: null });
});

test('tentative : premier essai conservé après erreur puis nouvel essai aidé', () => {
  const run = startItemRun(fixtureSelectOne(), { sessionId: 's1', missionId: 'fixture.mission', optionOrder: ['c', 'a', 'b'] });
  answerItemRun(run, 'a'); markRevealingHelp(run); answerItemRun(run, 'b');
  const a = finishItemRun(run, { now: day(0) });
  assert.equal(a.status, 'autonomous');
  assert.equal(a.first_answer, 'a'); assert.equal(a.first_correct, false);
  assert.equal(a.final_correct, true); assert.deepEqual(a.later_answers, ['b']);
  assert.equal(a.revealing_help, true); assert.equal(a.revealing_help_before_first, false);
  assert.deepEqual(a.option_order, ['c', 'a', 'b']);
  assert.equal(a.track, 'wonder-mila');
});

test('aide révélatrice avant réponse, découverte, abandon et non évaluable ne sont pas autonomes', () => {
  const helped = startItemRun(fixtureSelectOne()); markRevealingHelp(helped); answerItemRun(helped, 'b');
  assert.equal(finishItemRun(helped).status, 'guided');
  const discovery = startItemRun(fixtureSelectOne(1, { mode: 'discovery' })); answerItemRun(discovery, 'b');
  assert.equal(finishItemRun(discovery).status, 'guided');
  const abandoned = startItemRun(fixtureSelectOne());
  assert.equal(finishItemRun(abandoned, { outcome: 'abandoned' }).outcome, 'abandoned');
  const missed = startItemRun(fixtureSelectOne()); answerItemRun(missed, 'z');
  assert.equal(finishItemRun(missed).outcome, 'not_evaluable');
  const oral = startItemRun(fixtureParentOral()); answerItemRun(oral, 'not_evaluable');
  assert.equal(finishItemRun(oral).outcome, 'not_evaluable');
  const oralOk = startItemRun(fixtureParentOral()); answerItemRun(oralOk, 'correct');
  const rec = finishItemRun(oralOk);
  assert.equal(rec.status, 'autonomous'); assert.equal(rec.modality, 'oral'); assert.equal(rec.first_correct, true);
});

const attempt = (n, ok, d, session, extra = {}) => {
  const run = startItemRun(fixtureSelectOne(n, extra), { sessionId: session });
  answerItemRun(run, ok ? 'b' : 'a');
  return finishItemRun(run, { now: day(d) });
};
const key = notionKey({ notion: 'gra.size.recognize', target: 'grand', modality: 'recognition' });

test('suivi : non évalué, découverte guidée, puis en acquisition au premier succès autonome', () => {
  assert.deepEqual(computeNotionStates([]), {});
  const guided = attempt(1, true, 0, 's1', { mode: 'discovery' });
  assert.equal(computeNotionStates([guided])[key].state, 'decouverte');
  const s = computeNotionStates([guided, attempt(2, true, 0, 's1')])[key];
  assert.equal(s.state, 'en_acquisition'); assert.equal(s.guided, 1); assert.equal(s.autonomous, 1);
});

test('acquise seulement avec 5 items distincts, 2 sessions et 80 % sur la fenêtre', () => {
  const oneSession = [1, 2, 3, 4, 5].map(n => attempt(n, true, 0, 's1'));
  assert.equal(computeNotionStates(oneSession)[key].state, 'en_acquisition');
  const sameItem = [1, 1, 1, 1, 1].map((n, i) => attempt(n, true, i, `s${i}`));
  assert.equal(computeNotionStates(sameItem)[key].state, 'en_acquisition');
  const ok = [1, 2, 3].map(n => attempt(n, true, 0, 's1')).concat([4, 5].map(n => attempt(n, true, 1, 's2')));
  const s = computeNotionStates(ok)[key];
  assert.equal(s.state, 'acquise'); assert.equal(s.distinctItems, 5); assert.equal(s.sessionCount, 2);
  const weak = [attempt(1, false, 0, 's1'), attempt(2, false, 0, 's1'), attempt(3, true, 0, 's1'), attempt(4, true, 1, 's2'), attempt(5, true, 1, 's2')];
  assert.equal(computeNotionStates(weak)[key].state, 'en_acquisition');
});

test('erreur isolée sans perte, révision ciblée après deux erreurs sur trois, consolidation à J+7', () => {
  const base = [1, 2, 3].map(n => attempt(n, true, 0, 's1')).concat([4, 5].map(n => attempt(n, true, 1, 's2')));
  let s = computeNotionStates([...base, attempt(6, false, 2, 's3')])[key];
  assert.equal(s.state, 'acquise'); assert.equal(s.needsReview, false);
  s = computeNotionStates([...base, attempt(6, false, 2, 's3'), attempt(7, false, 2, 's3')])[key];
  assert.equal(s.state, 'acquise'); assert.equal(s.needsReview, true);
  s = computeNotionStates([...base, attempt(8, true, 5, 's4'), attempt(9, true, 8, 's5')])[key];
  assert.equal(s.state, 'acquise');
  s = computeNotionStates([...base, attempt(8, true, 8, 's4'), attempt(9, true, 9, 's5')])[key];
  assert.equal(s.state, 'consolidee');
});

test('abandon et non évaluable ignorés ; seuils paramétrables ; alias sans double comptage', () => {
  const run = startItemRun(fixtureSelectOne());
  const s = computeNotionStates([finishItemRun(run, { outcome: 'abandoned', now: day(0) })])[key];
  assert.equal(s.state, 'non_evalue'); assert.equal(s.ignored, 1); assert.equal(s.attempts, 0);
  const quick = computeNotionStates([attempt(1, true, 0, 's1'), attempt(2, true, 0, 's1')], { minDistinctItems: 2, minSessions: 1, minWindow: 2 })[key];
  assert.equal(quick.state, 'acquise');
  const a = attempt(1, true, 0, 's1', { primary_objective: 'col.sort', target: '', modality: 'manipulation' });
  const b = attempt(2, true, 0, 's1', { primary_objective: 'tri.color', target: '', modality: 'manipulation' });
  const states = computeNotionStates([a, b]);
  assert.deepEqual(Object.keys(states), ['tri.color||manipulation']);
  assert.equal(states['tri.color||manipulation'].autonomous, 2);
});

test('les tentatives sont enregistrées dans le profil de Mila, pas ailleurs', () => {
  const p = freshMilaProfile();
  recordAttempt(p, attempt(1, true, 0, 's1'));
  assert.equal(p.history.attempts.length, 1);
  assert.equal(computeNotionStates(p.history.attempts)[key].state, 'en_acquisition');
  assert.equal(computeNotionStates([{ ...p.history.attempts[0], track: 'captain-milo' }])[key], undefined);
});
