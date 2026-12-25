import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M08_CHALLENGES, allM08Items, elementName, costumeName, foodCount } from '../src/mila/missions/m08-data.mjs';
import { M07_CHALLENGES } from '../src/mila/missions/m07-data.mjs';
import { snackSrc, guestSrc, costumeSrc, artistSrc } from '../src/mila/missions/m08-art.mjs';
import { M08_VIEW, m08Correction } from '../src/mila/missions/m08-view.mjs';
import { MILA_M08 } from '../src/mila/missions/m08.mjs';
import { MILA_M07 } from '../src/mila/missions/m07.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, isMissionComplete, MILA_MISSIONS, MILA_GADGETS } from '../src/mila/mila-rewards.mjs';
import { toggleGadget } from '../src/gadget-slots.mjs';
import { selectReview } from '../src/mila/mila-review.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const bank = M08_CHALLENGES.flatMap(c => c.bank), bankOf = d => M08_CHALLENGES.find(c => c.id === d).bank;
const byId = id => allM08Items().find(i => i.item_id === `M08-${id}`);
const invert = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);

const right = i => ({ fill_row: () => i.expected, distribute: () => i.expected, place_many: () => invert(i.expected), select_one: () => i.accepted_answers[0], place: () => i.accepted_answers[0], insert: () => i.expected, vanish: () => i.gone }[i.mechanic_id])();
const wrong = i => ({
  fill_row: () => [i.cards.map(c => c.id).find(c => c !== i.expected[0]), ...i.expected.slice(1)],
  distribute: () => ({ ...i.expected, rose: i.expected.rose + 1 }),
  place_many: () => { const [first, ...rest] = Object.entries(right(i)); return Object.fromEntries([[first[0], i.zones.map(z => z.id).find(z => !i.expected[z])], ...rest]); },
  select_one: () => i.options.map(o => o.id).find(id => id !== i.accepted_answers[0]), place: () => i.zones.map(z => z.id).find(id => id !== i.accepted_answers[0]),
  insert: () => [...i.row, ...i.late].join() === i.expected.join() ? [...i.late, ...i.row] : [...i.row, ...i.late], vanish: () => i.options.map(o => o.id).filter(id => !i.gone.includes(id)).slice(0, i.gone.length)
}[i.mechanic_id])();

const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_08_Le_spectacle_des_etoiles_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim()); return [c[0], c.slice(1)]; }));

function play(state, profile, ok = () => true) {
  const cur = ensureCurrent(state, MILA_M08), item = findItem(MILA_M08, cur.itemId), good = cur.demo || ok(item);
  answerCurrent(state, MILA_M08, good ? right(item) : wrong(item));
  assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
  if (!good) { retryCurrent(state); answerCurrent(state, MILA_M08, right(item)); }
  return { item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M08) };
}
function playMission(profile, ok) {
  const state = startMissionSession(profile, MILA_M08), seen = [];
  while (!state.finished) seen.push({ challenge: state.challenge.id, ...play(state, profile, ok) });
  return seen;
}

test('banques M08 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM08Items()), []);
  assert.equal(bank.length, 159);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  const color = { r: 'rouge', b: 'bleu', j: 'jaune' }, thing = { H: 'chapeau', C: 'cape', S: 'chaussons' }, place = z => z.replace(/case-(\d)-(\d)/, 'ligne $1, colonne $2');
  for (const i of bank) {
    const id = i.item_id.slice(4), r = rows[id], d = id.slice(0, 2), proposed = i.cards?.map(c => c.id).join(',');
    assert.equal(r[0], i.level_code, id);
    if (d === 'D1') assert.deepEqual([(i.model || i.row.filter(Boolean)).join(' '), proposed, i.expected.join(' ')], r.slice(1), id);
    if (d === 'D2') assert.deepEqual([i.parent_instruction, i.destinations.map(x => x.id).join(', '), `${i.reserve} ${foodCount(i.object, 2).replace(/^\S+ /, '')}`, Object.values(i.expected).join(' ; '), String(i.reserve - sum(i.expected))], r.slice(1), id);
    if (d === 'D3') {
      const target = i.level_code === 'T4' ? `${costumeName(i.hole)} (ligne ${i.rows.indexOf(i.hole[1]) + 1}, colonne ${i.columns.indexOf(i.hole[0]) + 1})` : i.level_code === 'R' ? i.accepted_answers[0].replace('-', ' ') : Object.entries(i.expected).map(([z, c]) => `${costumeName(c)} : ${place(z)}`).join(' ; ');
      assert.deepEqual([i.rows.map(x => color[x]).join(', ') || '—', i.columns.map(x => thing[x]).join(', '), i.level_code === 'R' ? costumeName(i.costume) : (i.options || i.pieces).map(x => x.label).join(', '), target], r.slice(1), id);
    }
    if (d === 'D4') assert.deepEqual([i.object, i.parent_instruction, i.row.join(' '), i.late.join(', '), i.expected.join(' ')], r.slice(1), id);
    if (d === 'D5') assert.deepEqual([i.artists.join(', '), i.gone.join(' et '), i.options.map(o => o.id).join(', ')], r.slice(1), id);
    if (d === 'D6') assert.deepEqual([i.pattern, i.row.map(x => x || '_').join(' '), proposed, i.expected.join(' puis ')], r.slice(1), id);
  }
});

test('règles de construction : couleur étrangère, vrai reste, répétitions, choix jamais vus sur scène, solution unique', () => {
  for (const i of bankOf('D1')) {
    assert.equal(i.cards.some(c => !i.motif.includes(c.id)), i.level_code !== 'R', i.item_id);
    if (i.primary_objective === 'mot.continue') assert.ok(i.row.filter(Boolean).length >= 2 * i.motif.length, i.item_id);
  }
  for (const i of bankOf('D2')) assert.ok(i.reserve - sum(i.expected) >= (i.level_code === 'R' ? 2 : 3), i.item_id);
  for (const i of bankOf('D3').filter(x => x.pieces)) {
    const repeats = at => new Set(i.pieces.map(p => p.id[at])).size < i.pieces.length;
    assert.ok(i.level_code === 'T3' ? repeats(0) && repeats(1) : repeats(0) || repeats(1), i.item_id);
  }
  for (const i of bankOf('D5')) {
    assert.ok(i.options.every(o => !i.artists.includes(o.id) || i.gone.includes(o.id)), i.item_id);
    if (i.level_code === 'V3') { assert.equal(i.after.length, 5); assert.ok(i.after.every(who => who && !i.gone.includes(who))); i.artists.filter(w => !i.gone.includes(w)).forEach((who, k) => assert.notEqual(i.after.indexOf(who), k)); }
  }
  for (const i of bankOf('D6')) {
    const options = i.cards.map(c => c.id), fits = seq => [1, 2, 3].some(p => seq.every((x, k) => x === seq[k % p]));
    const tries = i.expected.reduce(list => list.flatMap(a => options.map(o => [...a, o])), [[]]).filter(a => { const rest = [...a]; return fits(i.row.map(x => x ?? rest.shift())); });
    assert.deepEqual(tries, [i.expected], i.item_id);
  }
  const files = [...bankOf('D2').map(i => snackSrc(i.object)), ...['rose', 'bleue', 'jaune'].map(guestSrc), ...['H', 'C', 'S'].flatMap(t => ['r', 'b', 'j'].map(c => costumeSrc(t + c))), ...allM08Items().filter(i => i.artists).flatMap(i => [...i.artists, ...i.options.map(o => o.id)]).map(artistSrc), ...bankOf('D4').map(i => artistSrc(i.object)), MILA_M08.puzzleImage];
  for (const f of new Set(files)) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f);
});

test('réponses jugées partie par partie, écart expliqué', () => {
  const errors = (i, a) => evaluateAnswer(i, a).relations.map(r => r.error), say = (i, a) => m08Correction(i, { answer: a, ...evaluateAnswer(i, a) });
  const carpet = byId('D1-07'), snack = byId('D2-09'), rail = byId('D3-01'), row = byId('D4-01'), two = byId('D4-13'), stage = byId('D5-19');
  assert.deepEqual(errors(carpet, ['r', 'j']), ['élément absent de la suite', 'autre élément de la suite']);
  assert.equal(say(carpet, ['r', 'b']), 'Il n’y a pas de rouge dans ce tapis. Jaune, bleu. Jaune, bleu. Jaune, bleu.');
  assert.equal(evaluateAnswer(carpet, ['j', null]).evaluable, false);
  assert.deepEqual(evaluateAnswer(snack, { rose: 0, bleue: 4 }).relations.map(r => r.correct), [null, false]);
  assert.equal(say(snack, { rose: 2, bleue: 2 }), 'La licorne bleue a deux fraises. Il lui en faut trois.');
  assert.equal(say(snack, { rose: 0, bleue: 3 }), 'La licorne rose n’a pas de fraise. Il lui en faut deux.');
  assert.deepEqual(errors(rail, { Hr: 'case-2-1', Cr: 'case-1-1' }), ['couleur', 'sorte']);
  assert.equal(evaluateAnswer(rail, { Hr: 'case-1-1' }).evaluable, false);
  assert.equal(say(byId('D3-04'), { Sr: 'case-1-1', Sj: 'case-2-2' }), 'Les chaussons rouges vont avec les chaussons.');
  assert.equal(say(row, ['1', '3', '4', '2']), 'Elle est plus grande que celle-ci, et plus petite que celle-là.');
  assert.equal(say(byId('D4-18'), ['2', '5', '4', '3', '1']), 'Il est plus petit que celui-ci, et plus grand que celui-là.');
  assert.deepEqual(evaluateAnswer(two, ['1', '2', '3', '5', '4']).relations.map(r => r.correct), [true, false]);
  assert.equal(evaluateAnswer(row, ['3', '1', '2', '4']).evaluable, false);
  assert.deepEqual(evaluateAnswer(stage, ['tortue', 'canard']).relations.map(r => r.correct), [true, false]);
  assert.ok(evaluateAnswer(stage, [...stage.gone].reverse()).correct);
  // Les répartitions des missions précédentes gardent leur jugement d'origine.
  assert.equal(evaluateAnswer(MILA_MISSIONS[2].challenges[1].bank[0], MILA_MISSIONS[2].challenges[1].bank[0].expected).relations, undefined);
});

test('paliers déclarés ; montée après une réussite dans les défis 2, 4 et 5 seulement', () => {
  for (const c of M08_CHALLENGES) for (const [id, s] of Object.entries(c.skills)) {
    assert.ok(c.bank.some(i => i.skill === id), id);
    for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
    if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
  }
  for (const i of bank) assert.ok(MILA_NOTION_LABELS[i.primary_objective], i.primary_objective);
  assert.deepEqual(M08_CHALLENGES.map(c => c.climbAfter || 2), [2, 1, 2, 1, 1, 2]);
  assert.ok(MILA_MISSIONS.slice(0, 7).every(m => m.challenges.every(c => !c.climbAfter)));
  const once = (mission, d) => { const p = freshMilaProfile(), i = mission.challenges.find(c => c.id === d).bank[0]; p.history.attempts.push({ mission_id: mission.id, item_id: i.item_id, mode: 'independent_action', notion: i.primary_objective, target: i.target, modality: i.modality || 'manipulation', at: '2026-12-25T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true }); return computeSkills(p, mission, mission.challenges.find(c => c.id === d)).skills; };
  assert.deepEqual([once(MILA_M08, 'D1').S2.open, once(MILA_M08, 'D2').G2.open, once(MILA_M08, 'D3').T2.open, once(MILA_M08, 'D4').I2.open, once(MILA_M08, 'D5').V2.open, once(MILA_M08, 'D6').L2.open], [false, true, false, true, true, false]);
  assert.equal(once(MILA_M07, 'D6').G2.open, false);
  assert.equal(M07_CHALLENGES.length, 6);
});

test('chaque item s’affiche à chaque phase, sans donnée manquante ni chiffre', () => {
  const RENDER = { fill_row: 'fillRow', distribute: 'distribute', place_many: 'placeMany', select_one: 'selectOne', place: 'place', insert: 'insert', vanish: 'vanish' };
  for (const c of M08_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'retry', 'final', 'success']) for (const started of [false, true]) {
    const answer = phase === 'success' ? right(item) : wrong(item), live = ['first', 'retry'].includes(phase);
    const cur = { phase, optionOrder: item.options?.map(o => o.id), cardOrder: (item.mechanic_id === 'insert' ? item.cards.filter(x => item.late.includes(x.id)) : item.pieces || item.cards || item.options || []).map(x => x.id), answers: phase === 'first' ? [] : [{ answer, ...evaluateAnswer(item, answer) }] };
    const work = { itemId: item.item_id, hidden: started, opening: started, picked: [], selected: started && item.pieces ? item.pieces[0].id : null, placements: started && item.pieces ? right(item) : {}, counts: Object.fromEntries((item.destinations || []).map(d => [d.id, started ? 1 : 0])), fill: started && item.row ? item.expected : (item.expected?.map?.(() => null) || []), order: item.row || [] };
    const html = M08_VIEW[RENDER[item.mechanic_id]](item, cur, { challengeId: c.id, esc: String, star: '★', work, locked: () => !live, phaseClass: () => '', reserve: art => art }), text = M08_VIEW.correctionText(item, cur) + (M08_VIEW.instruction(item, cur, work) || '');
    assert.ok(!/undefined|NaN|null|\[object/.test(html + text), `${item.item_id} ${phase}`);
    assert.ok(!/>[^<]*\d[^<]*</.test(html) && !/\d/.test(text), item.item_id);
  }
});

test('première partie : 18 exercices distincts, départs prévus par la fiche', () => {
  const starts = p => Object.fromEntries(playMission(p, () => Math.random() < .7).filter(s => !s.demo).filter((s, i) => i % 3 === 0).map(s => [s.challenge, s.item.level_code]));
  for (let k = 0; k < 30; k++) assert.deepEqual(starts(freshMilaProfile()), { D1: 'S1', D2: 'G1', D3: 'T1', D4: 'I1', D5: 'V1', D6: 'L1' });
  // « Constituer deux » déjà réussi : le goûter commence à trois licornes, démonstration comprise.
  const p = freshMilaProfile();
  p.history.attempts.push({ mission_id: 'mila-m03', item_id: 'x', mode: 'independent_action', notion: 'num.make', target: 'n=2', modality: 'manipulation', session_id: 's', at: '2026-12-23T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true });
  const seen = playMission(p).filter(s => s.challenge === 'D2');
  assert.deepEqual([seen[0].demo, seen[1].item.level_code], [true, 'G2']);
  const all = playMission(freshMilaProfile()).filter(s => !s.demo);
  assert.equal(new Set(all.map(s => s.item.item_id)).size, 18);
});

test('parties successives : tous les paliers accessibles, toujours terminables', () => {
  const p = freshMilaProfile(), reached = new Set();
  for (let k = 0; k < 30; k++) playMission(p).filter(x => !x.demo).forEach(x => reached.add(`${x.challenge} ${x.item.skill}`));
  for (const c of M08_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile(), low = new Set();
  for (let k = 0; k < 10; k++) { const s = playMission(q, () => false).filter(x => !x.demo); assert.equal(s.length, 18); s.forEach(x => low.add(`${x.challenge} ${x.item.level_code}`)); }
  for (const c of M08_CHALLENGES) assert.ok(low.has(`${c.id} R`), c.id);
});

test('sifflet : gagné une fois, jamais porté tout seul, échangé avec le collier de perles', () => {
  const p = freshMilaProfile();
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) { assert.ok(!p.rewards.equipment.magicWhistle); assert.equal(awardMilaPiece(p, MILA_M08, s.result.challengeId), true); }
  assert.ok(isMissionComplete(p, MILA_M08) && p.rewards.equipment.magicWhistle && !p.rewards.equipped.magicWhistle);
  assert.equal(awardMilaPiece(p, MILA_M08, 'D1'), false);
  p.rewards.equipment.pearlNecklace = true;
  const wear = id => toggleGadget(p.rewards, MILA_GADGETS, id);
  wear('pearlNecklace'); wear('magicWhistle');
  assert.deepEqual([!!p.rewards.equipped.magicWhistle, !!p.rewards.equipped.pearlNecklace, p.rewards.equipment.pearlNecklace], [true, false, true]);
});

test('révision et export : exercices de M08 repris et lisibles', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 8; k++) playMission(p, () => k % 2 === 0);
  assert.equal(selectReview(p, MILA_MISSIONS).filter(x => x.missionId === 'mila-m08').length, 8);
  const items = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id.startsWith('M08'));
  assert.ok(!/undefined|\[object/.test(JSON.stringify(items)));
  const carpet = items.find(i => i.defi_id === 'D1' && i.reussite_premier_essai === false), stage = items.find(i => i.type_mini_jeu === 'vanish');
  assert.ok(carpet.tentatives[0].reponse.every(name => Object.values('rbjvoi'.split('').map(elementName)).includes(name)));
  assert.ok(carpet.details_selection.parties_premier_essai.some(x => x.erreur));
  assert.ok(stage.propositions.length >= 3 && stage.notion_principale === 'log.recall');
});
