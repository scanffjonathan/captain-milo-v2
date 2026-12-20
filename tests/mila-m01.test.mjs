import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBank, validateItem, evaluatePlace, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile, normalizeMilaProfile, setMilaDeclaration } from '../src/mila/mila-profile.mjs';
import { M01_CHALLENGES, allM01Items } from '../src/mila/missions/m01-data.mjs';
import { MILA_M01 } from '../src/mila/missions/m01.mjs';
import { startLevel, startMissionSession, resumeOrStart, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, markCurrentNotEvaluable, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const seq = values => { let i = 0; return () => values[i++ % values.length]; };
const opts = { rng: seq([0.1, 0.7, 0.4, 0.9]), perChallenge: 3 };
const right = item => item.accepted_answers[0];
const wrong = item => (item.mechanic_id === 'place' ? item.zones : item.options).map(o => o.id).find(id => !item.accepted_answers.includes(id));

/* Joue l'item courant : 'ok', 'ko' (erreur puis réussite guidée) ou 'koko'. */
function play(state, profile, how = 'ok') {
  const cur = ensureCurrent(state, MILA_M01, opts);
  const item = findItem(MILA_M01, cur.itemId);
  if (how === 'ok') answerCurrent(state, MILA_M01, right(item));
  else {
    answerCurrent(state, MILA_M01, wrong(item));
    retryCurrent(state);
    answerCurrent(state, MILA_M01, how === 'ko' ? right(item) : wrong(item));
  }
  return { item, result: completeCurrent(state, profile, MILA_M01, opts) };
}

test('banques M01 conformes à la fiche : valides, complètes, sans fixture', () => {
  assert.deepEqual(validateBank(allM01Items()), []);
  assert.deepEqual(M01_CHALLENGES.map(c => c.id), ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']);
  assert.deepEqual(M01_CHALLENGES.map(c => c.bank.length), [12, 12, 11, 12, 11, 10]);
  assert.ok(allM01Items().every(i => !i.fixture));
  assert.deepEqual(M01_CHALLENGES.map(c => c.mechanic), ['select_one', 'select_one', 'select_one', 'place', 'place', 'select_one']);
  assert.ok(MILA_MISSIONS.includes(MILA_M01));
  assert.equal(MILA_M01.gadget, 'tiara');
  // D1 : même objet, mise à l'échelle uniforme ; D3 : aucun chiffre écrit dans les options.
  assert.ok(M01_CHALLENGES[0].bank.every(i => i.options.some(o => o.scale === 1) && i.options.every(o => o.scale <= 1)));
  assert.ok(M01_CHALLENGES[2].bank.every(i => i.options.every(o => !/\d/.test(o.label))));
  // Réponses de la fiche (échantillon).
  const byId = id => allM01Items().find(i => i.item_id === id);
  assert.equal(byId('M01-D3-N1-05').accepted_answers[0], 'n2');
  assert.equal(byId('M01-D2-N2-03').accepted_answers[0], 'under');
  assert.equal(byId('M01-D5-N1-04').object.id, 'seau');
  assert.equal(byId('M01-D6-N2-02').accepted_answers[0], 'rouge-etoiles');
  assert.ok(byId('M01-D4-R-01').fallback);
});

test('mécanique place : zones validées, dépôt hors zone non évaluable', () => {
  const item = allM01Items().find(i => i.item_id === 'M01-D4-N1-01');
  assert.deepEqual(validateItem(item), []);
  assert.ok(validateItem({ ...item, zones: [{ id: 'on' }] }).some(e => e.includes('deux zones')));
  assert.ok(validateItem({ ...item, accepted_answers: ['next'] }).some(e => e.includes('absente')));
  assert.ok(validateItem({ ...item, object: null }).some(e => e.includes('objet')));
  assert.deepEqual(evaluatePlace(item, 'ailleurs'), { evaluable: false, correct: null });
  assert.deepEqual(evaluatePlace(item, 'under'), { evaluable: true, correct: true });
  assert.deepEqual(evaluatePlace(item, 'on'), { evaluable: true, correct: false });
});

test('niveau de départ selon les déclarations puis les observations', () => {
  const p = freshMilaProfile();
  assert.deepEqual(M01_CHALLENGES.map(c => startLevel(p, c)), ['N1', 'N1', 'N1', 'N1', 'N2', 'N1']);
  setMilaDeclaration(p, 'size', 'connu');
  assert.equal(startLevel(p, M01_CHALLENGES[0]), 'N2');
  setMilaDeclaration(p, 'onUnder', 'connu');
  assert.equal(startLevel(p, M01_CHALLENGES[1]), 'N2');
  // Une observation « en acquisition » ramène au N1 malgré la déclaration.
  p.history.attempts.push({ track: 'wonder-mila', notion: 'gra.size.recognize', target: 'size=big', modality: 'recognition', status: 'autonomous', first_correct: true, outcome: 'completed', item_id: 'x', session_id: 's', at: '2026-12-20T10:00:00Z' });
  assert.equal(startLevel(p, M01_CHALLENGES[0]), 'N1');
});

test('parcours complet : démos non créditées, 3 items par défi, montée, équilibre, pièces et diadème', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M01);
  const evaluatedByChallenge = {};
  let guard = 0;
  while (!state.finished && guard++ < 60) {
    const challengeId = state.challenge.id;
    const { item, result } = play(state, p);
    if (item.mode !== 'discovery') (evaluatedByChallenge[challengeId] ||= []).push(item);
    if (result.challengeDone) awardMilaPiece(p, MILA_M01, result.challengeId);
  }
  assert.ok(state.finished);
  const demos = p.history.attempts.filter(a => a.mode === 'discovery');
  assert.deepEqual(demos.map(a => a.item_id), ['M01-D1-DEMO-01', 'M01-D4-DEMO-01', 'M01-D4-DEMO-02']);
  assert.ok(demos.every(a => a.status === 'guided'));
  for (const [id, items] of Object.entries(evaluatedByChallenge)) assert.equal(items.length, 3, id);
  // Montée N1 → N2 après deux réussites autonomes consécutives.
  assert.deepEqual(evaluatedByChallenge.D1.map(i => i.level_code), ['N1', 'N1', 'N2']);
  assert.deepEqual(evaluatedByChallenge.D5.map(i => i.level_code), ['N2', 'N2', 'N2']);
  // Équilibre : les deux cibles dans D1, D2, D4 ; au moins une cible ≠ 3 en D3 ; deux couleurs en D5.
  assert.deepEqual(new Set(evaluatedByChallenge.D1.map(i => i.target)), new Set(['size=big', 'size=small']));
  for (const c of ['D2', 'D4']) assert.deepEqual(new Set(evaluatedByChallenge[c].map(right)), new Set(['on', 'under']));
  assert.ok(evaluatedByChallenge.D3.some(i => i.target !== 'n=3'));
  assert.ok(new Set(evaluatedByChallenge.D5.map(right)).size >= 2);
  assert.equal(new Set(evaluatedByChallenge.D5.map(i => i.object.id)).size, 3);
  // Aucun item rejoué dans la session ; modalités enregistrées.
  const ids = p.history.attempts.map(a => a.item_id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(p.history.attempts.filter(a => a.mechanic_id === 'place').every(a => a.modality === 'manipulation'));
  assert.deepEqual(missionRewards(p, MILA_M01.id).pieces, ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']);
  assert.equal(p.rewards.equipment.tiara, true);
  // Seconde partie : plus de démonstration.
  const again = startMissionSession(p, MILA_M01);
  assert.equal(ensureCurrent(again, MILA_M01, opts).demo, false);
});

test('erreurs : second essai guidé, repli après deux erreurs, repli non crédité, pièce quand même', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M01);
  play(state, p); // démonstration D1
  const first = play(state, p, 'ko');
  const a1 = p.history.attempts.at(-1);
  assert.equal(a1.first_correct, false);
  assert.equal(a1.status, 'autonomous'); // premier essai autonome, raté
  assert.equal(a1.revealing_help, true); // second essai après correction = aidé
  assert.equal(a1.final_correct, true);
  assert.equal(state.challenge.level, 'N1');
  play(state, p, 'koko');
  assert.equal(p.history.attempts.at(-1).final_correct, false);
  assert.equal(state.challenge.level, 'R');
  const { item, result } = play(state, p);
  assert.equal(item.level_code, 'R');
  assert.equal(p.history.attempts.at(-1).fallback, true);
  assert.ok(result.challengeDone); // défi terminé malgré les erreurs : pièce
  assert.ok(awardMilaPiece(p, MILA_M01, result.challengeId));
  assert.equal(first.item.level_code, 'N1');
  const states = computeNotionStates(p.history.attempts);
  const fallbackKey = Object.values(states).find(s => s.target === item.target);
  assert.ok(fallbackKey.guided >= 1);
});

test('sortie du repli vers N1 après une réussite', () => {
  const p = freshMilaProfile();
  p.history.attempts.push({ track: 'wonder-mila', mechanic_id: 'select_one', notion: 'x', outcome: 'completed' }); // démo déjà vue
  const state = startMissionSession(p, MILA_M01);
  play(state, p, 'ko'); play(state, p, 'ko');
  assert.equal(state.challenge.level, 'R');
  play(state, p);
  assert.ok(state.challengeIndex === 1); // 3 items : défi terminé
  const s2 = startMissionSession(p, MILA_M01);
  s2.challenge.level = 'R';
  play(s2, p);
  assert.equal(s2.challenge.level, 'N1');
});

test('non évaluable : trace sans erreur, item remplacé, non compté', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M01);
  play(state, p); // démo
  const cur = ensureCurrent(state, MILA_M01, opts);
  markCurrentNotEvaluable(state, p, MILA_M01);
  const a = p.history.attempts.at(-1);
  assert.equal(a.outcome, 'not_evaluable');
  assert.equal(a.item_id, cur.itemId);
  assert.equal(state.challenge.evaluated.length, 0);
  assert.notEqual(ensureCurrent(state, MILA_M01, opts).itemId, cur.itemId);
  assert.equal(state.challenge.errStreak, 0);
});

test('reprise au défi et à l’item en cours après sauvegarde', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M01);
  play(state, p); play(state, p); play(state, p); play(state, p); // démo + 3 items D1
  const cur = ensureCurrent(state, MILA_M01, opts);
  answerCurrent(state, MILA_M01, wrong(findItem(MILA_M01, cur.itemId)));
  const reloaded = normalizeMilaProfile(JSON.parse(JSON.stringify(p)));
  const { state: back, resumed } = resumeOrStart(reloaded, MILA_M01);
  assert.ok(resumed);
  assert.equal(back.challenge.id, 'D2');
  assert.equal(back.current.itemId, cur.itemId);
  assert.equal(back.current.phase, 'correction');
  assert.deepEqual(back.current.optionOrder, cur.optionOrder);
  // Une partie terminée n'est pas reprise : nouvelle partie.
  back.finished = true;
  assert.equal(resumeOrStart(reloaded, MILA_M01).resumed, false);
});

test('ancien profil Mila sans progression : complété sans perte', () => {
  const old = { version: 2, id: 'mila-x', track: 'wonder-mila', rewards: { missions: { 'mila-m01': { pieces: ['D1'] } }, equipment: {}, equipped: {} }, history: { sessions: [], attempts: [] } };
  const p = normalizeMilaProfile(old);
  assert.deepEqual(p.progress, {});
  assert.deepEqual(p.rewards.missions['mila-m01'].pieces, ['D1']);
});
