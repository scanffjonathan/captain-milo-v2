import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer, arrangeCards, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M05_CHALLENGES, allM05Items, STORIES } from '../src/mila/missions/m05-data.mjs';
import { SPRITES, src } from '../src/mila/missions/m05-art.mjs';
import { M05_VIEW, m05Correction } from '../src/mila/missions/m05-view.mjs';
import { MILA_M05 } from '../src/mila/missions/m05.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, toggleMilaGadget, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const bank = M05_CHALLENGES.flatMap(c => c.bank);
const byId = id => allM05Items().find(i => i.item_id === `M05-${id}`);
const right = i => ({ place_two: () => Object.fromEntries(i.relations.map(r => [r.object, r.zones[0]])), distribute: () => i.expected, order: () => i.expected }[i.mechanic_id] || (() => i.accepted_answers[0]))();
const wrong = i => ({
  place_two: () => Object.fromEntries(i.objects.map(o => [o, null])),
  distribute: () => ({ coffre: i.initial ? i.reserve : i.expected.coffre + 1 }),
  order: () => (i.fixed ? [i.expected[0], i.expected[2], i.expected[1]] : [...i.expected].reverse())
}[i.mechanic_id] || (() => (i.options || i.zones).map(o => o.id).find(id => !i.accepted_answers.includes(id))))();

/* Lignes des tableaux de la fiche : la source de vérité des banques. */
const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_05_Le_collier_de_la_sirene_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim()); return [c[0], c.slice(1)]; }));
const typo = s => s.replaceAll('\'', '’');
const NAMES = { ruban: 'ruban', 'étoile de mer': 'etoile' };
const plain = s => NAMES[s] || s;

function play(state, profile, ok = () => true, rng = Math.random) {
  const cur = ensureCurrent(state, MILA_M05, { rng }), item = findItem(MILA_M05, cur.itemId), good = cur.demo || ok(item);
  answerCurrent(state, MILA_M05, good ? right(item) : wrong(item));
  assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
  if (!good) { retryCurrent(state); answerCurrent(state, MILA_M05, right(item)); }
  return { item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M05) };
}
function playMission(profile, ok, rng) {
  const state = startMissionSession(profile, MILA_M05), seen = [];
  while (!state.finished) seen.push({ challenge: state.challenge.id, ...play(state, profile, ok, rng) });
  return seen;
}
const past = (p, notion, target, modality, extra = {}) => p.history.attempts.push({ track: 'wonder-mila', mission_id: 'mila-m03', item_id: 'x', mode: 'independent_action', notion, target, modality, session_id: 's', at: '2026-12-22T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true, ...extra });
const proof = (p, id, ok = true) => { const i = byId(id); past(p, i.primary_objective, i.target, i.mechanic_id === 'select_one' ? 'recognition' : 'manipulation', { mission_id: 'mila-m05', item_id: i.item_id, first_correct: ok }); };
const skillsOf = (p, id) => computeSkills(p, MILA_M05, M05_CHALLENGES.find(c => c.id === id)).skills;

test('banques M05 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM05Items()), []);
  assert.equal(bank.length, 126);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  for (const item of bank) {
    const id = item.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0].split('/')[0], item.level_code, id);
    if (d === 'D1') assert.deepEqual([item.object, item.parent_instruction, item.options.map(o => o.id).join(','), item.accepted_answers[0]], [r[1], typo(r[2]), r[3], r[4]], id);
    if (d === 'D2') assert.deepEqual([item.object, item.initial?.coffre || 0, item.reserve - (item.initial?.coffre || 0), item.parent_instruction, item.expected.coffre], [plain(r[1]), +r[2], +r[3], r[4], +r[5]], id);
    if (d === 'D3' && item.mechanic_id === 'order') assert.deepEqual([item.object, item.fixed || '—', item.parent_instruction, item.expected.join('-')], [plain(r[1]), r[2], r[3], r[4]], id);
    if (d === 'D3' && item.mechanic_id !== 'order') assert.deepEqual([item.object, item.parent_instruction, item.options.map(o => o.id).join(','), item.accepted_answers[0]], [plain(r[1]), r[2], r[3], r[4]], id);
    if (d === 'D4') {
      assert.deepEqual([item.marks.join(', '), item.parent_instruction], [r[1], typo(r[2])], id);
      const zone = s => ({ 'bout gauche': 'left', 'bout droit': 'right' }[s] || s.replace('intervalle ', 'gap').replace('sur ', 'on'));
      const expected = Object.fromEntries(r[3].split(' ; ').map(x => { const [who, z] = x.split(' : '); return [plain(who), z.split(' ou ').map(zone)]; }));
      assert.deepEqual(item.relations ? Object.fromEntries(item.relations.map(x => [x.object, x.zones])) : { [item.object.id]: item.accepted_answers }, expected, id);
    }
    if (d === 'D5') assert.deepEqual([item.target.split('support=')[1], item.sequence.map(b => b?.id || '_').join(' '), item.options.map(o => o.id).join(','), item.accepted_answers[0]], [r[0].split('/')[1], r[1], r[2], r[3]], id);
    if (d === 'D6') assert.deepEqual([STORIES[item.object].said, item.parent_instruction, item.expected?.join('-') || item.accepted_answers[0]], [typo(sheet.split('\n').find(l => l.startsWith(`| ${r[1]} |`)).split('|')[5].trim()), typo(r[2]), r[3]], id);
  }
});

test('règles de construction : dimensions, transformations, motifs, images, paliers', () => {
  for (const i of M05_CHALLENGES[0].bank) {
    const most = ['long', 'haut'].includes(i.target) ? Math.max : Math.min, sizes = i.options.map(o => o.size), good = i.options.find(o => o.id === i.accepted_answers[0]);
    assert.equal(good.size, most(...sizes)); assert.equal(sizes.filter(s => s === good.size).length, 1, i.item_id);
  }
  for (const i of M05_CHALLENGES[1].bank.filter(x => x.initial)) assert.ok(i.initial.coffre <= 3 && i.expected.coffre <= 3 && i.expected.coffre > 0);
  for (const i of [...M05_CHALLENGES[4].bank, ...M05_CHALLENGES[4].demo]) {
    const seen = i.sequence.map(b => b?.id ?? null), full = seen.map(x => x ?? i.accepted_answers[0]), period = /pattern=AB,/.test(i.target) ? 2 : 3;
    assert.ok(full.every((x, k) => k < period || x === full[k - period]), i.item_id);
    let complete = 0; for (let k = 0; k + period <= seen.length; k += period) if (!seen.slice(k, k + period).includes(null)) complete++;
    assert.ok(complete >= 2, i.item_id); // motif visible au moins deux fois
    assert.equal(i.primary_objective, seen.at(-1) === null ? 'mot.continue' : 'mot.complete_gap');
    if (/AAB/.test(i.target)) assert.ok(full[0] === full[1] && full[1] !== full[2]);
    if (/ABB/.test(i.target)) assert.ok(full[0] !== full[1] && full[1] === full[2]);
  }
  for (const f of [...Object.keys(SPRITES).map(src), MILA_M05.puzzleImage, './mila/m05/introduction.webp']) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f);
  assert.ok(allM05Items().every(i => !/\d/.test(i.parent_instruction) && !/\d/.test(i.correction)));
  for (const c of M05_CHALLENGES) {
    for (const n of c.notions) assert.ok(MILA_NOTION_LABELS[n.notion], n.notion);
    for (const [id, s] of Object.entries(c.skills)) {
      assert.ok(c.bank.some(i => i.skill === id), id);
      for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
      if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
    }
    assert.ok(c.bank.every(i => c.skills[i.skill]));
  }
});

test('ajouter et enlever : rien de changé n’est pas une réponse', () => {
  const add = byId('D2-08'), take = byId('D2-12');
  assert.equal(evaluateAnswer(add, { coffre: 2 }).evaluable, false);
  assert.equal(evaluateAnswer(add, { coffre: 3 }).correct, true);
  assert.equal(evaluateAnswer(add, { coffre: 1 }).correct, false);
  assert.equal(evaluateAnswer(take, { coffre: 2 }).correct, true);
  assert.equal(evaluateAnswer(take, { coffre: 4 }).correct, false);
  assert.equal(m05Correction(take, { answer: { coffre: 4 } }), 'Il y avait trois perles. On en enlève une : il reste deux perles.');
  assert.equal(m05Correction(byId('D2-02'), { answer: { coffre: 1 } }), 'Tu as mis un coquillage. Il en faut deux.');
  assert.equal(m05Correction(byId('D2-01'), { answer: { coffre: 0 } }), 'Le coffre est encore vide. Il en faut une.');
});

test('rangement : complet seulement, premier objet fixe, rangée inversée signalée', () => {
  const anchored = byId('D3-01'), free = byId('D3-05');
  assert.equal(evaluateAnswer(free, ['P', null, 'G']).evaluable, false);
  assert.equal(evaluateAnswer(anchored, ['G', 'M', 'P']).evaluable, false);
  assert.equal(evaluateAnswer(anchored, ['P', 'M', 'G']).correct, true);
  assert.equal(evaluateAnswer(free, ['G', 'M', 'P']).correct, false);
  assert.match(m05Correction(free, { answer: ['G', 'M', 'P'] }), /^C’est bien rangé, mais on commence par le plus petit\.$/);
  assert.match(m05Correction(free, { answer: ['P', 'G', 'M'] }), /du plus petit au plus grand/);
  for (let k = 0; k < 200; k++) assert.notDeepEqual(arrangeCards(free), free.expected);
  assert.deepEqual(new Set(Array.from({ length: 200 }, () => arrangeCards(anchored).join(''))), new Set(['MG', 'GM']));
});

test('récif : bon intervalle parmi plusieurs, deux côtés, consigne double relation par relation', () => {
  assert.equal(evaluateAnswer(byId('D4-12'), 'gap2').correct, true);
  assert.equal(evaluateAnswer(byId('D4-12'), 'gap1').correct, false);
  assert.ok(evaluateAnswer(byId('D4-05'), 'left').correct && evaluateAnswer(byId('D4-05'), 'gap1').correct && !evaluateAnswer(byId('D4-05'), 'right').correct);
  const two = byId('D4-16');
  let r = evaluateAnswer(two, { poisson: 'gap1', crabe: 'on2' });
  assert.deepEqual([r.correct, r.relations.map(x => x.correct)], [false, [true, false]]);
  assert.equal(m05Correction(two, r), 'Regarde, le crabe va sur le rocher.');
  r = evaluateAnswer(two, { poisson: null, crabe: 'on3' });
  assert.deepEqual(r.relations.map(x => x.correct), [null, true]);
  assert.equal(evaluateAnswer(two, { poisson: 'gap1', crabe: 'on3' }).correct, true);
});

test('chaque item s’affiche à chaque phase, sans donnée manquante ni chiffre écrit', () => {
  const esc = s => String(s), slotId = i => `s${i}`;
  for (const c of M05_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'success']) {
    const cur = { phase, optionOrder: item.options?.map(o => o.id), cardOrder: item.mechanic_id === 'order' ? arrangeCards(item) : null, answers: phase === 'first' ? [] : [{ answer: phase === 'success' ? right(item) : wrong(item) }] };
    const ctx = { challengeId: c.id, esc, slotId, star: '★', phaseClass: () => '', locked: () => phase !== 'first', reserve: a => a, shownZone: phase === 'first' ? null : item.accepted_answers?.[0], last: cur.answers[0], row: item.cards?.map((_, i) => (i ? null : item.fixed || null)), work: item.mechanic_id === 'distribute' ? { counts: { coffre: item.initial?.coffre || 0 } } : { placements: Object.fromEntries((item.objects || []).map(o => [o, null])), selected: null } };
    const html = M05_VIEW[{ place: 'place', place_two: 'placeTwo', distribute: 'distribute', order: 'order' }[item.mechanic_id] || 'selectOne'](item, cur, ctx);
    assert.ok(!/undefined|NaN|null/.test(html), `${item.item_id} ${phase}`);
    assert.ok(!/>[^<]*\d[^<]*</.test(html), item.item_id);
  }
});

test('première partie : 18 items distincts ; nouveautés fermées sans preuve', () => {
  for (let k = 0; k < 40; k++) {
    const p = freshMilaProfile(), seen = playMission(p, () => Math.random() < 0.7).filter(s => !s.demo);
    assert.equal(seen.length, 18); assert.equal(new Set(seen.map(s => s.item.item_id)).size, 18);
    assert.ok(seen.every(s => !['L3', 'H2', 'X4', 'X5', 'DA', 'D', 'B3', 'TAAB', 'TABB'].includes(s.item.level_code)));
    const first = Object.fromEntries(seen.filter((s, i) => i % 3 === 0).map(s => [s.challenge, s.item.level_code]));
    assert.deepEqual([first.D1, first.D2, first.D3, first.D5, first.D6], ['L1', 'C1', 'T3A', 'AB', 'B2']);
  }
});

test('les preuves de M01 à M04 ouvrent les nouveautés, sans créditer autre chose', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 2; k++) {
    past(p, 'num.make', 'n=2', 'manipulation'); past(p, 'tem.after', 'two_states', 'recognition');
    past(p, 'mot.continue', k ? 'pattern=AB' : 'pattern=AB,support=couleur', 'recognition');
    past(p, 'esp.on', 'placement', 'manipulation'); past(p, 'gra.size.order', 'ordre=croissant', 'recognition'); past(p, 'gra.size.recognize', 'size=big', 'recognition');
  }
  assert.ok(skillsOf(p, 'D2').A1.open && skillsOf(p, 'D2').S1.open && !skillsOf(p, 'D2').A2.open);
  assert.ok(skillsOf(p, 'D6').H3A.open && !skillsOf(p, 'D6').H3.open);
  assert.ok(skillsOf(p, 'D5')['T:couleur'].open && skillsOf(p, 'D5')['ABC:couleur'].open && !skillsOf(p, 'D5')['T:objet'].open);
  assert.ok(skillsOf(p, 'D4')['V:on'].functional && !skillsOf(p, 'D4').B3.open);
  assert.ok(!skillsOf(p, 'D3').T3A.functional); // reconnaître un ordre n'est pas le produire
  assert.ok(!skillsOf(p, 'D1')['L1:long'].functional); // grand n'est pas long
  proof(p, 'D5-05'); proof(p, 'D5-06');
  assert.ok(skillsOf(p, 'D5')['T:objet'].open && !skillsOf(p, 'D5').TAAB.open);
  past(p, 'mot.continue', 'pattern=AAB,support=couleur', 'recognition');
  assert.ok(skillsOf(p, 'D5').TAAB.open && !skillsOf(p, 'D5').TABB.open);
});

test('deux erreurs : repli documenté, rouvert par une réussite', () => {
  const p = freshMilaProfile();
  proof(p, 'D3-01', false); assert.equal(skillsOf(p, 'D3').T3A.blocked, false);
  proof(p, 'D3-02', false); assert.equal(skillsOf(p, 'D3').T3A.blocked, true);
  const state = startMissionSession(p, MILA_M05);
  while (state.challenge.id !== 'D3') play(state, p);
  let step = play(state, p); if (step.demo) step = play(state, p);
  assert.equal(step.item.level_code, 'R');
  assert.equal(skillsOf(p, 'D3').T3A.blocked, false);
});

test('parties successives : tous les paliers accessibles, toujours terminables', () => {
  const p = freshMilaProfile(), reached = new Set();
  for (const s of ['AAB', 'ABB']) past(p, 'mot.continue', `pattern=${s},support=couleur`, 'recognition');
  for (let k = 0; k < 40; k++) for (const s of playMission(p)) if (!s.demo) reached.add(`${s.challenge} ${s.item.skill}`);
  for (const c of M05_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile();
  for (let k = 0; k < 15; k++) assert.equal(playMission(q, () => false).filter(s => !s.demo).length, 18);
  for (let k = 0; k < 40; k++) assert.equal(playMission(q, () => Math.random() < 0.5).filter(s => !s.demo).length, 18);
  assert.ok(Object.keys(computeNotionStates(p.history.attempts)).includes('tem.order|trois images|manipulation'));
});

test('récompenses : six pièces sans doublon, collier gagné mais non porté', () => {
  const p = freshMilaProfile();
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) {
    assert.ok(!p.rewards.equipment.pearlNecklace);
    assert.equal(awardMilaPiece(p, MILA_M05, s.result.challengeId), true);
  }
  assert.ok(isMissionComplete(p, MILA_M05));
  assert.equal(missionRewards(p, 'mila-m05').pieces.length, 6);
  assert.equal(awardMilaPiece(p, MILA_M05, 'D1'), false);
  assert.ok(p.rewards.equipment.pearlNecklace && !p.rewards.equipped.pearlNecklace);
  assert.equal(toggleMilaGadget(p, 'pearlNecklace'), true);
  assert.deepEqual(Object.keys(p.rewards.equipment).filter(k => p.rewards.equipment[k]), ['pearlNecklace']);
  assert.equal(new Set(MILA_MISSIONS.map(m => m.gadget || m.companionGadget || m.companion)).size, MILA_MISSIONS.length);
});

test('export : rangement et collection de départ lisibles', () => {
  const p = freshMilaProfile(), state = startMissionSession(p, MILA_M05);
  while (state.challenge.id !== 'D3') play(state, p);
  while (findItem(MILA_M05, ensureCurrent(state, MILA_M05).itemId).mode === 'discovery') play(state, p);
  const id = state.current.itemId; state.current.runId = 'run-1';
  play(state, p, () => false);
  const out = milaSource(p, { missions: MILA_MISSIONS }).items.find(i => i.item_id === id);
  assert.deepEqual(out.reponse_attendue, ['petit', 'moyen', 'grand']);
  assert.deepEqual(out.tentatives.map(t => t.reponse), [['petit', 'grand', 'moyen'], ['petit', 'moyen', 'grand']]);
  assert.equal(out.notion_principale, 'gra.size.order');
});
