// L'export de Mila doit aboutir quelle que soit l'erreur : une consigne en
// plusieurs parties (M04 et suivantes) manquée au premier essai le bloquait.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { startMissionSession, beginItem, answerCurrent, retryCurrent, attemptFor, findItem } from '../src/mila/mila-mission-session.mjs';
import { evaluateAnswer } from '../src/mila/mila-engine.mjs';
import { milaSource } from '../src/feedback/export-mila.mjs';
import { buildExport } from '../src/feedback/export-common.mjs';
import { buildMarkdown } from '../src/feedback/export-report.mjs';

const permutations = l => l.length < 2 ? [l] : l.flatMap((x, i) => permutations([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));
/* Réponses plausibles, justes ou non : la première jugée fausse sert d'erreur. */
const guesses = {
  select_one: i => i.options.map(o => o.id),
  place: i => i.zones.map(z => z.id),
  place_two: i => i.zones.map(z => Object.fromEntries(i.relations.map(r => [r.object, z.id]))),
  distribute: i => [Object.fromEntries(Object.entries(i.expected).map(([k, n]) => [k, n + 1]))],
  order: i => [[...i.expected].reverse()],
  sequence: i => [[...i.expected].reverse()],
  fill_row: i => i.cards.map(c => i.expected.map(() => c.id)),
  insert: i => [[...i.late, ...i.row], [...i.row, ...i.late]],
  vanish: i => [i.options.map(o => o.id).filter(id => !i.gone.includes(id)).slice(0, i.gone.length)],
  taps: i => [i.expected + 1],
  fix_pattern: i => [1, 2].map(place => ({ place, choice: null })),
  path: i => [i.expected.slice(0, -1), ...['↑', '←', '→', '↓'].map(a => Array(i.slots || 1).fill(a))],
  distribute_kinds: i => { const [bowl, kinds] = Object.entries(i.expected).find(([, k]) => Object.keys(k).length), [kind, n] = Object.entries(kinds)[0]; return [{ ...i.expected, [bowl]: { ...kinds, [kind]: n + 1 } }]; },
  place_many: i => [...i.pieces.flatMap(p => i.zones.map(z => ({ [p.id]: z.id }))), ...permutations(i.zones.map(z => z.id).slice(0, 6)).map(z => Object.fromEntries(i.pieces.map((p, k) => [p.id, z[k]])))]
};
const wrongAnswer = item => guesses[item.mechanic_id](item).find(a => { const r = evaluateAnswer(item, a); return r.evaluable && r.correct === false; });

function missed(mission, challenge, item, answer) {
  const p = freshMilaProfile(), state = startMissionSession(p, mission);
  state.challengeIndex = mission.challenges.indexOf(challenge);
  state.challenge = { ...state.challenge, id: challenge.id };
  Object.assign(beginItem(state, item), { runId: 'r1', shownAt: '2026-12-25T10:00:00.000Z' });
  answerCurrent(state, mission, answer, { ms: 1000 }); retryCurrent(state); answerCurrent(state, mission, answer, { ms: 1000 });
  p.history.attempts.push(attemptFor(state, mission, 'completed', new Date('2026-12-25T10:00:05.000Z')).attempt);
  return buildExport(milaSource(p, { missions: MILA_MISSIONS }));
}

test('export de Mila : une erreur sur n’importe quel type d’exercice reste exportable', () => {
  const covered = new Set(), skipped = new Set();
  for (const mission of MILA_MISSIONS) for (const challenge of mission.challenges) for (const item of challenge.bank) {
    const key = `${mission.id} ${item.mechanic_id}`, answer = wrongAnswer(item);
    if (answer === undefined) { skipped.add(key); continue; }
    covered.add(key);
    const data = missed(mission, challenge, item, answer);
    assert.equal(data.items[0].statut, 'echec', item.item_id);
    assert.ok(data.confusions.length, item.item_id);
    for (const c of data.confusions) assert.ok(typeof c.attendu === 'string' && typeof c.donne === 'string' && !`${c.attendu}${c.donne}`.includes('undefined'), item.item_id);
    assert.match(buildMarkdown(data), /## Erreurs et confusions/);
  }
  // Chaque mécanique de chaque mission a bien été essayée avec une erreur.
  assert.deepEqual([...skipped].filter(k => !covered.has(k)), []);
});

test('export de Mila : seules les parties manquées d’une consigne double sont des confusions', () => {
  const mission = MILA_MISSIONS.find(m => m.id === 'mila-m04'), challenge = mission.challenges.find(c => c.bank.some(i => i.item_id === 'M04-D5-13'));
  const data = missed(mission, challenge, findItem(mission, 'M04-D5-13'), { poussin: 'on', chat: null });
  assert.deepEqual(data.confusions.map(({ type, cible, donne }) => [type, cible, donne]), [['placement', 'chat', 'non posé']]);
});
