import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBank, validateItem, evaluateDistribute, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M03_CHALLENGES, allM03Items } from '../src/mila/missions/m03-data.mjs';
import { distributeCorrection } from '../src/mila/missions/m03-view.mjs';
import { MILA_M03 } from '../src/mila/missions/m03.mjs';
import { MILA_M02 } from '../src/mila/missions/m02.mjs';
import { MILA_M01 } from '../src/mila/missions/m01.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, startLevel, extensionLevel } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const seq = values => { let i = 0; return () => values[i++ % values.length]; };
const opts = () => ({ rng: seq([0.1, 0.7, 0.4, 0.9]), perChallenge: 3 });
const byId = id => allM03Items().find(i => i.item_id === id);
const right = item => (item.mechanic_id === 'distribute' ? { ...item.expected } : item.accepted_answers[0]);
const wrong = item => {
  if (item.mechanic_id === 'distribute') return Object.fromEntries(item.destinations.map((d, i) => [d.id, i === 0 ? item.expected[d.id] + 1 : 0]));
  return item.options.map(o => o.id).find(id => !item.accepted_answers.includes(id));
};

function play(state, profile, how = 'ok', o = opts()) {
  const cur = ensureCurrent(state, MILA_M03, o);
  const item = findItem(MILA_M03, cur.itemId);
  if (how === 'ok') answerCurrent(state, MILA_M03, right(item));
  else { answerCurrent(state, MILA_M03, wrong(item)); retryCurrent(state); answerCurrent(state, MILA_M03, right(item)); }
  return { item, cur, result: completeCurrent(state, profile, MILA_M03, o) };
}

test('banques M03 conformes à la fiche : valides, 6 défis de 3 items, identifiants M03-', () => {
  assert.deepEqual(validateBank(allM03Items()), []);
  assert.deepEqual(M03_CHALLENGES.map(c => c.id), ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']);
  assert.deepEqual(M03_CHALLENGES.map(c => c.bank.length), [17, 15, 9, 14, 14, 10]);
  assert.deepEqual(M03_CHALLENGES.map(c => c.mechanic), ['select_one', 'distribute', 'distribute', 'select_one', 'select_one', 'select_one']);
  assert.deepEqual(M03_CHALLENGES.map(c => c.items), [3, 3, 3, 3, 3, 3]);
  assert.ok(allM03Items().every(i => i.item_id.startsWith('M03-') && !i.fixture && i.content_version === 1));
  assert.ok(MILA_MISSIONS.includes(MILA_M03));
  assert.equal(MILA_M03.gadget, 'starCape');
  assert.equal(new Set(MILA_MISSIONS.map(m => m.gadget || m.companionGadget || m.companion)).size, MILA_MISSIONS.length);
  assert.equal(MILA_M02.gadget, 'wand'); // la baguette reste à M02
  // Aucune consigne ne contient de chiffre écrit.
  assert.ok(allM03Items().every(i => !/\d/.test(i.parent_instruction)));
});

test('consignes et réponses recopiées de la fiche', () => {
  assert.equal(byId('M03-D1-03').parent_instruction, 'Montre-moi le groupe où il y a trois fleurs.');
  assert.equal(byId('M03-D1-01').parent_instruction, 'Montre-moi le groupe où il y a une étoile.');
  assert.equal(byId('M03-D1-13').accepted_answers[0], 'n4');
  assert.equal(byId('M03-D2-01').parent_instruction, 'Mets un petit gâteau dans le panier.');
  assert.equal(byId('M03-D2-12').parent_instruction, 'Mets cinq fraises dans le panier.');
  assert.deepEqual(M03_CHALLENGES[1].bank.map(i => [i.reserve, i.expected.panier]), [[4, 1], [4, 2], [4, 3], [4, 1], [4, 2], [4, 3], [5, 1], [5, 2], [5, 3], [6, 4], [6, 4], [7, 5], [7, 5], [3, 1], [3, 2]]);
  assert.equal(byId('M03-D3-02').parent_instruction, 'Donne une fraise à chaque licorne.');
  assert.deepEqual(M03_CHALLENGES[2].bank.map(i => [i.destinations.length, i.reserve]), [[2, 3], [3, 4], [2, 3], [3, 4], [2, 4], [3, 5], [1, 2], [1, 2], [2, 3]]);
  assert.equal(byId('M03-D4-01').parent_instruction, 'Montre-moi le groupe où il y a le plus d’étoiles.');
  assert.equal(byId('M03-D4-02').parent_instruction, 'Montre-moi le groupe où il y a le moins de cœurs.');
  assert.equal(byId('M03-D4-05').parent_instruction, 'Montre-moi le groupe où il y a autant d’étoiles que dans le modèle.');
  assert.equal(byId('M03-D4-09').model, 3);
  assert.equal(byId('M03-D5-10').parent_instruction, 'Montre-moi la pierre en forme de rectangle allongé.');
  assert.equal(byId('M03-D5-11').options.find(o => o.id === 'carre').rotate, 45);
  assert.equal(byId('M03-D6-05').parent_instruction, 'Avant de mettre les bougies sur le gâteau, comment est-il ?');
  assert.deepEqual(M03_CHALLENGES[5].bank.map(i => i.accepted_answers[0]), ['avant', 'apres', 'avant', 'apres', 'avant', 'apres', 'avant', 'apres', 'avant', 'apres']);
});

test('distribute : nombre exact, trop, trop peu, zéro, répartition et réponses impossibles', () => {
  const d2 = byId('M03-D2-03'); // 3 biscuits, réserve 4
  assert.deepEqual(evaluateDistribute(d2, { panier: 3 }), { evaluable: true, correct: true });
  assert.equal(evaluateDistribute(d2, { panier: 4 }).correct, false); // tout mettre
  assert.equal(evaluateDistribute(d2, { panier: 2 }).correct, false);
  assert.equal(evaluateDistribute(d2, { panier: 0 }).correct, false); // validation à vide permise
  assert.equal(evaluateDistribute(d2, {}).correct, false);
  assert.equal(evaluateDistribute(d2, { panier: 5 }).evaluable, false); // plus que la réserve
  assert.equal(evaluateDistribute(d2, { assiette: 1 }).evaluable, false);
  const d3 = byId('M03-D3-02'); // 3 licornes, réserve 4
  assert.equal(evaluateDistribute(d3, { licorne1: 1, licorne2: 1, licorne3: 1 }).correct, true);
  // Même total, mauvaise répartition : erreur.
  assert.equal(evaluateDistribute(d3, { licorne1: 2, licorne2: 0, licorne3: 1 }).correct, false);
  assert.equal(evaluateDistribute(d3, { licorne1: 1, licorne2: 1, licorne3: 2 }).correct, false); // surplus placé
  assert.equal(evaluateDistribute(d3, { licorne1: 1, licorne2: 1 }).correct, false);
  // La banque refuse une réserve qui ne dépasse pas la cible.
  assert.ok(validateItem({ ...d2, reserve: 3 }).length > 0);
  // Phrases de correction d'après la réponse réelle.
  assert.equal(distributeCorrection(d2, { panier: 2 }), 'Tu as mis deux biscuits. Il en faut trois.');
  assert.equal(distributeCorrection(d2, { panier: 0 }), 'Le panier est encore vide. Il en faut trois.');
  assert.equal(distributeCorrection(d3, { licorne1: 0, licorne2: 2, licorne3: 1 }), 'Une licorne n’a rien, une autre en a deux. Chaque licorne doit en avoir une.');
});

test('une réponse de répartition = une tentative, premier essai conservé, correction guidée', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M03);
  while (state.challenge.id !== 'D2') play(state, p);
  let cur = ensureCurrent(state, MILA_M03, opts());
  let item = findItem(MILA_M03, cur.itemId);
  assert.equal(item.mode, 'discovery'); // démonstration distribute non créditée
  answerCurrent(state, MILA_M03, right(item)); completeCurrent(state, p, MILA_M03, opts());
  cur = ensureCurrent(state, MILA_M03, opts());
  item = findItem(MILA_M03, cur.itemId);
  const before = p.history.attempts.length;
  answerCurrent(state, MILA_M03, { panier: 0 });
  assert.equal(state.current.phase, 'correction');
  retryCurrent(state);
  answerCurrent(state, MILA_M03, right(item));
  completeCurrent(state, p, MILA_M03, opts());
  const attempt = p.history.attempts.at(-1);
  assert.equal(p.history.attempts.length, before + 1);
  assert.equal(attempt.mechanic_id, 'distribute');
  assert.equal(attempt.modality, 'manipulation');
  assert.deepEqual(attempt.first_answer, { panier: 0 });
  assert.equal(attempt.first_correct, false);
  assert.equal(attempt.final_correct, true);
});

test('départ N1 même si les formes sont déclarées connues (fiche M03 §3)', () => {
  const p = freshMilaProfile();
  assert.equal(startLevel(p, M03_CHALLENGES[4]), 'N1');
  const state = startMissionSession(p, MILA_M03);
  while (state.challenge.id !== 'D5') play(state, p);
  const cur = ensureCurrent(state, MILA_M03, opts());
  const item = findItem(MILA_M03, cur.itemId);
  assert.ok(['N1', 'DEMO'].includes(item.level_code));
  // M02 garde son départ selon les déclarations (inchangé).
  assert.notEqual(MILA_M02.challenges[0].declaredStart, false);
});

const autonomous = (notion, target, modality, n, at = '2026-12-01') => Array.from({ length: n }, (_, i) => ({ track: 'wonder-mila', notion, target, modality, item_id: `X-${target}-${i}`, session_id: `s${i}`, at: `${at}T10:0${i}:00Z`, outcome: 'completed', status: 'autonomous', first_correct: true }));

test('extensions 4/5 : jamais sans preuves 1–3 dans la modalité, au plus une, en dernier', () => {
  const p = freshMilaProfile();
  assert.equal(extensionLevel(p, M03_CHALLENGES[0]), null);
  // Reconnaissance seule (D1) ne suffit pas pour la constitution (D2).
  for (const n of [1, 2, 3]) p.history.attempts.push(...autonomous('num.count', `n=${n}`, 'recognition', 1));
  assert.equal(extensionLevel(p, M03_CHALLENGES[0]), 'E4');
  assert.equal(extensionLevel(p, M03_CHALLENGES[1]), null);
  p.history.attempts.push(...autonomous('num.count', 'n=4', 'recognition', 1));
  assert.equal(extensionLevel(p, M03_CHALLENGES[0]), 'E5');
  const state = startMissionSession(p, MILA_M03);
  const codes = [];
  for (let i = 0; i < 3; i++) { const { item } = play(state, p); if (item.mode !== 'discovery') codes.push(item.level_code); }
  assert.equal(codes.filter(c => /^E/.test(c)).length, 1);
  assert.match(codes[2], /^E/);
  // Après une erreur dans le défi : pas d'extension.
  const q = freshMilaProfile();
  for (const n of [1, 2, 3]) q.history.attempts.push(...autonomous('num.count', `n=${n}`, 'recognition', 1));
  const s2 = startMissionSession(q, MILA_M03);
  const c2 = [];
  for (let i = 0; i < 3; i++) { const { item } = play(s2, q, i === 0 ? 'ko' : 'ok'); if (item.mode !== 'discovery') c2.push(item.level_code); }
  assert.ok(c2.every(c => !/^E/.test(c)));
});

test('D4 : autant seulement après une comparaison autonome réussie, sinon révision plus/moins', () => {
  const run = how => {
    const p = freshMilaProfile();
    const state = startMissionSession(p, MILA_M03);
    while (state.challenge.id !== 'D4') play(state, p);
    const notions = [];
    while (state.challenge?.id === 'D4') {
      const { item } = play(state, p, how);
      if (item.mode !== 'discovery') notions.push(item.primary_objective);
    }
    return notions;
  };
  // Réussites : plus et moins, puis autant (avec sa démonstration).
  const ok = run('ok');
  assert.deepEqual(new Set(ok.slice(0, 2)), new Set(['num.compare.more', 'num.compare.less']));
  assert.equal(ok[2], 'num.compare.equal');
  // Deux erreurs : pas d'autant, révision plus/moins.
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M03);
  while (state.challenge.id !== 'D4') play(state, p);
  const notions = [];
  let k = 0;
  while (state.challenge?.id === 'D4') {
    const cur = ensureCurrent(state, MILA_M03, opts());
    const item = findItem(MILA_M03, cur.itemId);
    const how = item.mode === 'discovery' ? 'ok' : k++ < 2 ? 'ko' : 'ok';
    if (how === 'ok') answerCurrent(state, MILA_M03, right(item));
    else { answerCurrent(state, MILA_M03, wrong(item)); retryCurrent(state); answerCurrent(state, MILA_M03, right(item)); }
    completeCurrent(state, p, MILA_M03, opts());
    if (item.mode !== 'discovery') notions.push(item.primary_objective);
    assert.notEqual(item.item_id, 'M03-D4-DEMO-02');
  }
  assert.ok(!notions.includes('num.compare.equal'));
});

test('mission complète avec erreurs : 6 pièces sans doublon, cape des étoiles, suivi par notion', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M03);
  let guard = 0, i = 0;
  while (!state.finished && guard++ < 60) {
    const { result } = play(state, p, i++ % 3 === 1 ? 'ko' : 'ok');
    if (result.challengeDone) assert.equal(awardMilaPiece(p, MILA_M03, result.challengeId), true);
  }
  assert.ok(state.finished);
  assert.equal(missionRewards(p, MILA_M03.id).pieces.length, 6);
  assert.equal(awardMilaPiece(p, MILA_M03, 'D1'), false);
  assert.ok(isMissionComplete(p, MILA_M03));
  assert.equal(p.rewards.equipment.starCape, true);
  assert.ok(!p.rewards.equipment.wand && !p.rewards.equipment.tiara); // M01/M02 non touchées
  const evaluated = p.history.attempts.filter(a => a.mission_id === 'mila-m03' && a.mode !== 'discovery');
  assert.equal(evaluated.length, 18);
  const states = computeNotionStates(p.history.attempts);
  assert.ok(Object.keys(states).some(k => k.startsWith('num.make|n=')));
  assert.ok(Object.keys(states).some(k => k.startsWith('num.one_to_one|destinataires=')));
  assert.ok(!Object.keys(states).some(k => k.startsWith('num.digit'))); // aucun crédit de chiffre
  assert.ok(!Object.keys(states).some(k => k.startsWith('num.count|') && k.endsWith('|manipulation'))); // D2 ne crédite pas le comptage
});

test('M01 et M02 restent déclarées et inchangées', () => {
  assert.deepEqual(MILA_MISSIONS.slice(0, 3).map(m => m.id), ['mila-m01', 'mila-m02', 'mila-m03']);
  assert.equal(MILA_M01.gadget, 'tiara');
  assert.equal(MILA_M02.challenges.length, 6);
});
