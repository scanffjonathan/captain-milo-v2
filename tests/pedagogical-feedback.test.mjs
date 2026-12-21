import test from 'node:test';
import assert from 'node:assert/strict';
import { addObservation, markMiloParentHelp, OBSERVATION_REASONS } from '../src/feedback/observations.mjs';
import { createItemClock, createMiloTracker, recoverMiloInterruptions, recoverMilaInterruptions } from '../src/feedback/item-trace.mjs';
import { buildExport, movesLastExport, describeFilter } from '../src/feedback/export-common.mjs';
import { miloSource } from '../src/feedback/export-milo.mjs';
import { milaSource } from '../src/feedback/export-mila.mjs';
import { buildMarkdown } from '../src/feedback/export-report.mjs';
import { notionStatusFromEvidence } from '../src/notion-status.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { computeNotionStates } from '../src/mila/mila-engine.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const missions = [{ key: 'm01', id: 'mission.01.blackout', title: 'Ville', challenges: [{ id: 'M01.D01', title: 'Signaux' }] }, { key: 'm05', id: 'mission.05.stadium', title: 'Stade', challenges: [{ id: 'M05.D01', title: 'Ballons' }] }];
const entry = (id, extra = {}) => ({ id, timestamp: '2026-12-20T10:00:00.000Z', sessionId: 's1', missionId: 'mission.01.blackout', challengeId: 'M01.D01', itemId: `item-${id}`, miniGame: 'spoken_syllable_choice', primaryObjective: 'SYL_ENC.CV', secondaryNotions: [], selectionReason: 'revision', target: 'MA', expected: 'MA', response: 'MA', options: ['MA', 'MI'], correct: true, firstCorrect: true, attempts: 1, help: false, nearModel: false, interpretable: true, validation: 'automatic', ...extra });
const miloProfile = history => ({ history, sessions: [{ id: 's1', missionId: 'mission.01.blackout', startedAt: '2026-12-20T09:59:00.000Z' }], notions: {}, parentDeclarations: { a: 'known' }, rewards: {} });
const exportMilo = (profile, options) => buildExport(miloSource(profile, { missions }), options);
const one = (extra, profileExtra = {}) => exportMilo({ ...miloProfile([entry('a', extra)]), ...profileExtra }).items[0];

test('chronomètre : suspendu pendant une observation, remis à zéro au nouvel exercice', () => {
  let t = 0; const clock = createItemClock({ now: () => t, doc: null });
  clock.start('a'); t = 1000; clock.pause('observation'); t = 9000; clock.resume('observation'); t = 9500;
  assert.equal(clock.elapsed('a'), 1500);
  clock.start('a'); assert.equal(clock.elapsed('a'), 1500);
  clock.start('b'); t = 9700; assert.equal(clock.elapsed('b'), 200); assert.equal(clock.elapsed('a'), null);
});

test('observation : motifs multiples, commentaire, historique ; vide ou inconnue refusée', () => {
  const p = {}; const ctx = { sessionId: 's1', missionId: 'm', challengeId: 'd', itemId: 'i', runId: 'r' };
  assert.equal(OBSERVATION_REASONS.length, 12);
  assert.equal(addObservation(p, ctx, { reasons: [], comment: '  ' }), null);
  assert.equal(addObservation(p, ctx, { reasons: ['inconnu'] }), null);
  assert.equal(p.observations, undefined);
  addObservation(p, ctx, { reasons: ['too_easy', 'enjoyed'], comment: ' ok ' });
  addObservation(p, ctx, { reasons: ['other'] });
  const saved = JSON.parse(JSON.stringify(p));
  assert.equal(saved.observations.length, 2);
  assert.deepEqual(saved.observations[0].reasons, ['too_easy', 'enjoyed']);
  assert.equal(saved.observations[0].comment, 'ok');
  assert.equal(saved.observations[0].itemId, 'i');
});

test('les six statuts sont distincts et une interruption n’est pas un échec', () => {
  assert.equal(one().statut, 'reussite_autonome');
  assert.equal(one({ help: true }).statut, 'reussite_avec_aide');
  assert.equal(one({ help: true, parentHelp: true }).aides.aide_parent_signalee, true);
  assert.equal(one({ nearModel: true }).statut, 'reussite_avec_aide');
  assert.equal(one({ correct: false, firstCorrect: false, response: 'MI' }).statut, 'echec');
  assert.equal(one({ correct: false, interpretable: false }).statut, 'non_interpretable');
  assert.equal(one({ nearModel: undefined }).statut, 'reussite_conditions_inconnues');
  const p = { ...miloProfile([entry('a')]), interruptions: [{ id: 'i1', at: '2026-12-20T10:01:00.000Z', reason: 'quit', runId: 'r9', sessionId: 's1', missionId: 'mission.01.blackout', challengeId: 'M01.D01', itemId: 'x' }] };
  const data = exportMilo(p);
  assert.equal(data.items.at(-1).statut, 'interrompu');
  assert.equal(data.statistiques_selection.items_evalues, 1);
  assert.equal(data.statistiques_selection.resultat_final.pourcentage, 100);
});

test('plusieurs tentatives d’un même item sont réunies, chaque réponse conservée', () => {
  const build = { itemId: 'M03-CON-MA', miniGame: 'syllable_builder', expected: ['M', 'A'] };
  const data = exportMilo(miloProfile([entry('a', { ...build, response: ['A', 'M'], correct: false, firstCorrect: false }), entry('b', { ...build, response: ['M', 'A'], firstCorrect: false, attempts: 2, help: true, solutionRevealedBeforeResponse: true })]));
  assert.equal(data.items.length, 1);
  const [item] = data.items;
  assert.equal(item.statut, 'reussite_plusieurs_tentatives');
  assert.deepEqual(item.tentatives.map(t => t.reponse), [['A', 'M'], ['M', 'A']]);
  assert.deepEqual(item.sequence_assemblee, ['A', 'M']);
  assert.equal(item.aides.correction_montree_avant_reessai, true);
  assert.equal(data.statistiques_selection.premier_essai.reussites, 0);
  assert.equal(data.statistiques_selection.resultat_final.reussites, 1);
});

test('sélection multiple, tri et lecture orale : détails conservés sans réponse inventée', () => {
  const cards = [{ id: 'c1', word: 'lama', expected: true, selected: false }, { id: 'c2', word: 'lit', expected: true, selected: true }, { id: 'c3', word: 'moto', expected: false, selected: true }];
  const picked = one({ response: ['c2', 'c3'], expected: null, omissions: ['c1'], falsePositives: ['c3'], cardResults: cards, correct: false, firstCorrect: false });
  assert.deepEqual(picked.details_selection, { choisies: ['lit', 'moto'], oubliees: ['lama'], en_trop: ['moto'] });
  assert.deepEqual(picked.reponse_attendue, ['lama', 'lit']);
  const oral = one({ validation: 'parent', response: null, miniGame: 'oral_reading' });
  assert.equal(oral.validation, 'parentale');
  assert.equal(oral.tentatives[0].reponse, null);
  assert.match(oral.note_reponse, /non enregistrée/);
});

test('anciennes données : champs manquants signalés, jamais complétés', () => {
  const old = one({ selectionReason: undefined, target: undefined, expected: undefined, response: undefined, options: undefined });
  assert.equal(old.temps_reponse_ms, null);
  assert.equal(old.consigne.adulte, null);
  for (const f of ['consigne', 'propositions', 'reponse_attendue', 'reponse_donnee', 'temps_reponse_ms', 'cible']) assert.ok(old.indisponible.includes(f), f);
  const legacy = entry('z'); delete legacy.selectionReason;
  assert.equal(exportMilo(miloProfile([legacy])).items[0].version_du_defi, 'ancienne_version');
  assert.doesNotThrow(() => buildMarkdown(exportMilo({})));
  assert.doesNotThrow(() => buildMarkdown(buildExport(milaSource({}, { missions: MILA_MISSIONS }))));
});

test('aide signalée après la réponse : preuve retirée, réponse et seuils inchangés', () => {
  const evidence = Array.from({ length: 5 }, (_, i) => ({ correct: true, autonomous: true, itemId: `item-${i}`, sessionId: i < 2 ? 's0' : 's1', timestamp: `2026-12-20T10:0${i}:00.000Z` }));
  assert.equal(notionStatusFromEvidence(evidence), 'acquise');
  const p = miloProfile([entry('4', { timestamp: '2026-12-20T10:04:00.000Z' })]);
  p.notions['SYL_ENC.CV'] = { status: 'acquise', evidence: evidence.map((e, i) => i ? e : { ...e, correct: true }), nextReview: null };
  assert.equal(markMiloParentHelp(p, '4'), true);
  assert.equal(p.history[0].correct, true);
  assert.equal(p.notions['SYL_ENC.CV'].evidence[4].autonomous, false);
  assert.equal(p.notions['SYL_ENC.CV'].status, 'acquise', '4 réussites autonomes sur 5 restent au seuil de 80 %');
  assert.equal(markMiloParentHelp(p, '4'), false);
});

test('suivi Milo : quitter, reprendre et page fermée, sans réponse ajoutée', () => {
  const p = miloProfile([]), holder = {}; p.m01Progress = holder;
  let t = 0; const clock = createItemClock({ now: () => t, doc: null });
  const tracker = createMiloTracker({ getProfile: () => p, save: () => {}, clock, instruction: () => ({ child: 'Choisis.', adult: 'Dites : ma.' }) });
  const ctx = { sessionId: 's1', missionId: 'mission.01.blackout', challengeId: 'M01.D01', itemId: 'x', position: '0.0' };
  tracker.show(holder, ctx); t = 700; tracker.leave(holder); tracker.leave(holder);
  assert.equal(p.interruptions.length, 1);
  assert.equal(p.history.length, 0);
  assert.equal(recoverMiloInterruptions(p), 0, 'déjà notée');
  tracker.show(holder, ctx); t = 900;
  const done = tracker.answered(holder, ctx);
  assert.equal(done.trace.runId, p.interruptions[0].runId);
  assert.equal(done.trace.responseMs, null, 'temps non mesurable après reprise');
  assert.equal(done.trace.instruction.adult, 'Dites : ma.');
  p.history.push(entry('a', { itemId: 'x', ...done }));
  const data = exportMilo(p);
  assert.equal(data.items.length, 1, 'interruption reprise : un seul item');
  assert.equal(data.items[0].interruptions, 1);
  tracker.show(holder, { ...ctx, position: '0.1' });
  assert.equal(recoverMiloInterruptions(p), 1);
  assert.equal(p.interruptions[1].reason, 'closed');
  assert.equal(recoverMiloInterruptions(p), 0);
});

const milaRun = () => {
  const p = freshMilaProfile(), mission = MILA_MISSIONS[0], state = startMissionSession(p, mission);
  while (ensureCurrent(state, mission).demo) { answerCurrent(state, mission, findItem(mission, state.current.itemId).accepted_answers[0]); completeCurrent(state, p, mission); }
  Object.assign(state.current, { runId: 'r1', shownAt: new Date().toISOString() });
  return { p, mission, state, item: findItem(mission, state.current.itemId) };
};

test('Mila : deux tentatives, consigne et temps conservés ; correction signalée', () => {
  const { p, mission, state, item } = milaRun(), good = item.accepted_answers[0], bad = item.options.find(o => o.id !== good).id;
  answerCurrent(state, mission, bad, { ms: 1200 }); retryCurrent(state); answerCurrent(state, mission, good, { ms: 800 }); completeCurrent(state, p, mission);
  const data = buildExport(milaSource(p, { missions: MILA_MISSIONS })), got = data.items.find(i => i.essai_id === 'r1');
  assert.equal(got.statut, 'reussite_plusieurs_tentatives');
  assert.deepEqual(got.tentatives.map(t => [t.correcte, t.temps_ms]), [[false, 1200], [true, 800]]);
  assert.equal(got.consigne.adulte, item.parent_instruction);
  assert.equal(got.aides.correction_montree_avant_reessai, true);
  assert.ok(data.confusions.length >= 1);
  assert.equal(data.items.filter(i => i.statut === 'demonstration').length > 0, true);
});

test('Mila : une aide signalée retire la preuve autonome sans modifier la série d’adaptation', () => {
  const play = help => { const { p, mission, state, item } = milaRun(); if (help) state.current.parentHelp = true; answerCurrent(state, mission, item.accepted_answers[0]); completeCurrent(state, p, mission); const a = p.history.attempts.at(-1); return { a, state, s: computeNotionStates([a]) }; };
  const helped = play(true), alone = play(false);
  assert.equal(Object.values(helped.s)[0].autonomous, 0);
  assert.equal(Object.values(helped.s)[0].guided, 1);
  assert.equal(Object.values(alone.s)[0].autonomous, 1);
  for (const { state } of [helped, alone]) assert.deepEqual([state.challenge.okStreak, state.challenge.errStreak], [1, 0]);
});

test('Mila : page fermée = interruption, hors tentatives et hors maîtrise', () => {
  const { p, mission } = milaRun(), before = p.history.attempts.length;
  const find = (_, id) => findItem(mission, id);
  assert.equal(recoverMilaInterruptions(p, find), 1);
  assert.equal(recoverMilaInterruptions(p, find), 0);
  assert.equal(p.history.attempts.length, before);
  const data = buildExport(milaSource(p, { missions: MILA_MISSIONS }));
  assert.equal(data.items.filter(i => i.statut === 'interrompu').length, 1);
  assert.equal(data.statistiques_selection.items_evalues, 0);
});

test('filtres : mission, période locale, depuis le dernier export', () => {
  const p = miloProfile([entry('a', { timestamp: '2026-12-10T10:00:00.000Z' }), entry('b', { timestamp: '2026-12-20T10:00:00.000Z', missionId: 'mission.05.stadium' })]);
  const ids = (filter, lastExportAt) => exportMilo(p, { filter, lastExportAt }).items.map(i => i.item_id);
  assert.deepEqual(ids({ type: 'tout' }), ['item-a', 'item-b']);
  assert.deepEqual(ids({ type: 'mission', missionId: 'mission.05.stadium' }), ['item-b']);
  assert.deepEqual(ids({ type: 'periode', du: '2026-12-10', au: '2026-12-10' }), ['item-a']);
  assert.deepEqual(ids({ type: 'periode', du: '2026-12-11' }), ['item-b']);
  assert.deepEqual(ids({ type: 'depuis_dernier_export' }, '2026-12-15T00:00:00.000Z'), ['item-b']);
  assert.deepEqual(ids({ type: 'depuis_dernier_export' }, null), ['item-a', 'item-b']);
  assert.equal(movesLastExport(describeFilter({ type: 'mission' })), false);
  assert.equal(movesLastExport(describeFilter({ type: 'depuis_dernier_export' })), true);
});

test('export : lecture seule, profils séparés, prénom retiré, effectifs avec chaque pourcentage', () => {
  const milo = miloProfile([entry('a', { trace: { runId: 'r1', instruction: { child: 'Choisis.', adult: null }, responseMs: 90000 } })]);
  addObservation(milo, { sessionId: 's1', missionId: 'mission.01.blackout', challengeId: 'M01.D01', itemId: 'item-a', runId: 'r1' }, { reasons: ['too_hard'], comment: 'long | test' });
  const frozen = JSON.stringify(milo), data = exportMilo(milo);
  const md = buildMarkdown(data);
  assert.equal(JSON.stringify(milo), frozen);
  assert.equal(data.items[0].observations.length, 1);
  assert.equal(data.version_format, '1.0');
  assert.match(md, /100 % \(1\/1\)/);
  assert.match(md, /Trop difficile/);
  assert.doesNotMatch(md, /undefined|NaN|\[object/);
  const mila = freshMilaProfile(); mila.child.firstName = 'Zoé';
  addObservation(mila, {}, { reasons: ['other'], comment: 'zoé a aimé, pas Zoéline' });
  const text = JSON.stringify(buildExport(milaSource(mila, { missions: MILA_MISSIONS })));
  assert.ok(text.includes('[prénom] a aimé, pas Zoéline'));
  assert.ok(!text.includes(mila.id) && !text.includes('captain-milo"') && !text.includes('mission.0'));
  assert.ok(!JSON.stringify(data).includes('wonder-mila'));
});
