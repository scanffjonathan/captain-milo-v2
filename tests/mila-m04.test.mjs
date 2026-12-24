import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M04_CHALLENGES, allM04Items } from '../src/mila/missions/m04-data.mjs';
import { SPRITES } from '../src/mila/missions/m04-art.mjs';
import { solvePlaceTwo, placeTwoCorrection } from '../src/mila/missions/m04-view.mjs';
import { MILA_M04 } from '../src/mila/missions/m04.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, toggleMilaGadget, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { milaSource } from '../src/feedback/export-mila.mjs';

const byId = id => allM04Items().find(i => i.item_id === `M04-${id}`);
const right = item => (item.mechanic_id === 'place_two' ? solvePlaceTwo(item) : item.accepted_answers[0]);
const wrong = item => (item.mechanic_id === 'place_two' ? { [item.objects[0]]: null, [item.objects[1]]: null } : (item.options || item.zones).map(o => o.id).find(id => !item.accepted_answers.includes(id)));

/* Lignes des tableaux de la fiche : la source de vérité des banques. */
const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_04_L_atelier_des_fees_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim()); return [c[0], c.slice(1)]; }));
const typo = s => s.replaceAll('\'', '’');

/* Joue un item ; `ok(item)` décide du premier essai. */
function play(state, profile, ok = () => true, rng = Math.random) {
  const cur = ensureCurrent(state, MILA_M04, { rng });
  const item = findItem(MILA_M04, cur.itemId), good = cur.demo || ok(item);
  answerCurrent(state, MILA_M04, good ? right(item) : wrong(item));
  if (!good) { retryCurrent(state); answerCurrent(state, MILA_M04, right(item)); }
  return { item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M04) };
}
function playMission(profile, ok, rng) {
  const state = startMissionSession(profile, MILA_M04), seen = [];
  while (!state.finished) seen.push({ challenge: state.challenge.id, ...play(state, profile, ok, rng) });
  return seen;
}
/* Session placée directement sur un défi. */
function at(profile, id) {
  const state = startMissionSession(profile, MILA_M04);
  while (state.challenge.id !== id) play(state, profile);
  return state;
}
const proof = (profile, itemId, ok = true, extra = {}) => {
  const item = byId(itemId);
  profile.history.attempts.push({ track: 'wonder-mila', mission_id: 'mila-m04', item_id: item.item_id, mode: item.mode, notion: item.primary_objective, target: item.target, modality: item.mechanic_id.startsWith('place') ? 'manipulation' : 'recognition', session_id: 's', at: '2026-12-22T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: ok, ...extra });
};
const skillsOf = (profile, id) => computeSkills(profile, MILA_M04, M04_CHALLENGES.find(c => c.id === id)).skills;

test('banques M04 valides et identiques aux 117 lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM04Items()), []);
  const bank = M04_CHALLENGES.flatMap(c => c.bank);
  assert.equal(Object.keys(rows).length, 117);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  const shapes = { O: 'rond', C: 'carre', T: 'triangle' }, colors = { r: 'rouge', b: 'bleu', j: 'jaune', v: 'vert' };
  for (const item of bank) {
    const id = item.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0].split('/')[0], item.level_code, id);
    if (d === 'D1') {
      assert.deepEqual(item.options.map(o => o.id), r[1].split(', ').map(x => x.slice(0, 2)), id);
      assert.equal(item.accepted_answers[0], r[2].slice(0, 2), id);
      assert.deepEqual(item.options.filter(o => o.rotate).map(o => [o.id, o.rotate]), [...r[1].matchAll(/(\w\w) tourné de (\d+)/g)].map(m => [m[1], +m[2]]), id);
      for (const o of item.options) assert.deepEqual([o.shape, o.color], [shapes[o.id[0]], colors[o.id[1]]]);
    } else if (d === 'D2') {
      assert.equal(item.sequence.map(b => b.id).join(' ') + ' _', r[1], id);
      assert.equal(item.options.map(o => o.id).join(','), r[2], id);
      assert.equal(item.accepted_answers[0], r[3], id);
      assert.ok(item.skill.endsWith(r[0].split('/')[1]), id);
    } else if (d === 'D3') {
      assert.equal(item.parent_instruction, typo(r[1]), id);
      assert.equal(item.options.map(o => o.id).join(', '), r[2], id);
      assert.equal(item.accepted_answers[0], r[3], id);
    } else if (d === 'D4') {
      assert.ok(item.parent_instruction.startsWith(`Montre-moi le groupe où il y a ${r[1]}.`), id);
      assert.equal(item.options.map(o => o.id).join(' / '), r[2], id);
      assert.equal(item.accepted_answers[0], r[3], id);
    } else if (d === 'D5') {
      assert.equal(item.parent_instruction, r[2], id);
      assert.equal(evaluateAnswer(item, right(item)).correct, true, id);
      const facing = r[1].match(/profil (droite|gauche)/)?.[1];
      assert.equal(typeof item.facing === 'object' ? Object.values(item.facing)[0] : item.facing, facing && (facing === 'droite' ? 'D' : 'G'), id);
    } else {
      assert.equal(item.parent_instruction, r[2], id);
      assert.equal(item.options.map(o => o.id).join(item.options[0].row ? ' / ' : ','), r[3], id);
      assert.equal(item.accepted_answers[0], r[4], id);
    }
  }
});

test('règles de construction : F2, périodes D2, Q1/Q2/Q3, rangées D6, images présentes', () => {
  const ofLevel = l => M04_CHALLENGES.flatMap(c => c.bank).filter(i => i.level_code === l);
  for (const i of ofLevel('F2')) {
    const a = i.options.find(o => o.id === i.accepted_answers[0]), others = i.options.filter(o => o !== a);
    assert.equal(others.filter(o => o.shape === a.shape).length, 1); assert.equal(others.filter(o => o.color === a.color).length, 1);
  }
  for (const i of [...M04_CHALLENGES[1].bank, ...M04_CHALLENGES[1].demo]) {
    const s = [...i.sequence.map(b => b.id), i.accepted_answers[0]], period = /AB,/.test(i.target) && !/AAB|ABB/.test(i.target) ? 2 : 3;
    assert.ok(s.length > period * 2, i.item_id); assert.ok(s.every((x, k) => k < period || x === s[k - period]), i.item_id);
    if (/AAB/.test(i.target)) assert.ok(s[0] === s[1] && s[1] !== s[2]);
    if (/ABB/.test(i.target)) assert.ok(s[0] !== s[1] && s[1] === s[2]);
  }
  const count = (o, obj) => o.groups.find(g => g.object === obj)?.count || 0, totalOf = o => o.groups.reduce((a, g) => a + g.count, 0);
  for (const i of M04_CHALLENGES[3].bank) {
    const n = +i.target.slice(2);
    assert.equal(i.options.length, i.level_code === 'R' ? 2 : 3);
    assert.deepEqual(i.options.filter(o => count(o, i.object) === n).map(o => o.id), i.accepted_answers);
    if (i.level_code === 'Q2') { const o = i.options.filter(x => x.id !== i.accepted_answers[0]); assert.ok(o.some(x => count(x, i.object) && count(x, i.object) !== n) && o.some(x => !count(x, i.object) && totalOf(x) === n)); }
    if (i.level_code === 'Q3') assert.equal(new Set(i.options.map(totalOf)).size, 1);
  }
  for (const i of [...ofLevel('G3O'), ...ofLevel('G3D')]) assert.equal(new Set(i.options.map(o => o.id)).size, 3);
  for (const name of [...Object.keys(SPRITES), ...['rond', 'carre', 'triangle'].flatMap(s => ['rouge', 'bleu', 'jaune', 'vert'].map(c => `${s}-${c}`)), 'introduction', 'puzzle']) assert.ok(existsSync(new URL(`../public/mila/m04/${name}.webp`, import.meta.url)), name);
  assert.ok(allM04Items().every(i => !/\d/.test(i.parent_instruction)));
  // Chaque palier cité existe et chaque palier a des items.
  for (const c of M04_CHALLENGES) for (const [id, s] of Object.entries(c.skills)) {
    assert.ok(c.bank.some(i => i.skill === id), id);
    for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
    if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
  }
  assert.ok(M04_CHALLENGES.every(c => c.bank.every(i => c.skills[i.skill])));
});

test('D5 simple : les deux côtés acceptés, sur et sous distincts, sens du repère recalculé', () => {
  const ok = (id, zone) => evaluateAnswer(byId(id), zone);
  assert.ok(ok('D5-03', 'left').correct && ok('D5-03', 'right').correct && !ok('D5-03', 'under').correct && !ok('D5-03', 'on').correct);
  assert.ok(ok('D5-01', 'on').correct && !ok('D5-01', 'under').correct);
  assert.ok(ok('D5-07', 'right').correct && !ok('D5-07', 'left').correct && !ok('D5-07', 'over').correct);
  assert.ok(ok('D5-09', 'left').correct && !ok('D5-09', 'right').correct);
  assert.ok(ok('D5-08', 'right').correct && ok('D5-10', 'left').correct);
  assert.equal(ok('D5-01', null).evaluable, false); // hors scène : geste annulé
});

test('D5 double : état final, incomplet, repère déplacé après, miroir', () => {
  const e2 = byId('D5-13');
  assert.equal(evaluateAnswer(e2, { poussin: 'on', chat: 'under' }).correct, true);
  let r = evaluateAnswer(e2, { poussin: 'on', chat: 'on' });
  assert.deepEqual([r.correct, r.relations.map(x => x.correct)], [false, [true, false]]);
  r = evaluateAnswer(e2, { poussin: null, chat: 'under' });
  assert.deepEqual([r.evaluable, r.correct, r.relations.map(x => x.correct)], [true, false, [null, true]]);
  assert.equal(evaluateAnswer(byId('D5-17'), { poussin: 'on', chat: 'left' }).correct, true);
  assert.equal(evaluateAnswer(byId('D5-17'), { poussin: 'on', chat: 'right' }).correct, true);
  const e4 = byId('D5-21'); // chat tête à droite, chien derrière = à gauche
  assert.equal(evaluateAnswer(e4, { chat: 'rug2', chien: 'rug1' }).correct, true);
  assert.equal(evaluateAnswer(e4, { chat: 'rug1', chien: 'left' }).correct, true);
  // Même place du chien, chat déplacé ensuite : la relation change.
  assert.equal(evaluateAnswer(e4, { chat: 'rug3', chien: 'rug2' }).correct, true);
  assert.equal(evaluateAnswer(e4, { chat: 'rug1', chien: 'rug2' }).correct, false);
  // Chat hors tapis : seule cette relation est fausse. Chat absent : non interprétable.
  assert.deepEqual(evaluateAnswer(e4, { chat: 'right', chien: 'rug2' }).relations.map(x => x.correct), [false, true]);
  assert.deepEqual(evaluateAnswer(e4, { chat: null, chien: 'rug2' }).relations.map(x => x.correct), [null, null]);
  const mirror = byId('D5-23'); // chat tête à gauche : derrière = à droite
  assert.equal(evaluateAnswer(mirror, { chat: 'rug2', poussin: 'rug3' }).correct, true);
  assert.equal(evaluateAnswer(mirror, { chat: 'rug2', poussin: 'rug1' }).correct, false);
  // La correction est toujours juste et garde ce qui était bien placé.
  for (const item of M04_CHALLENGES[4].bank.filter(i => i.mechanic_id === 'place_two')) {
    const zones = [null, ...item.zones.map(z => z.id)];
    for (const a of zones) for (const b of zones) {
      if (item.capacity === 1 && a && a === b) continue;
      const answer = { [item.objects[0]]: a, [item.objects[1]]: b }, solved = solvePlaceTwo(item, answer);
      assert.equal(evaluateAnswer(item, solved).correct, true);
      if (evaluateAnswer(item, answer).correct) assert.deepEqual(solved, answer);
    }
  }
  assert.equal(placeTwoCorrection(e2, evaluateAnswer(e2, { poussin: 'on', chat: 'left' }).relations), 'Regarde, le chat va sous la table.');
});

test('première partie : 6 défis de 3 items au palier de départ, sans remise', () => {
  for (let k = 0; k < 40; k++) {
    const p = freshMilaProfile(), seen = playMission(p, () => Math.random() < 0.7), evaluated = seen.filter(s => !s.demo);
    assert.equal(evaluated.length, 18);
    assert.equal(new Set(evaluated.map(s => s.item.item_id)).size, 18);
    for (const { item } of evaluated) assert.ok(['F1', 'F2', 'F1T', 'AB', 'AAB', 'ABB', 'N1', 'Q1', 'E1', 'G1', 'G2', 'R'].includes(item.level_code), item.item_id);
    // La suite montrée en démonstration n'est pas évaluée dans la même partie.
    if (seen.some(s => s.item.item_id === 'M04-D2-DEMO-AB')) assert.ok(!evaluated.some(s => s.item.item_id === 'M04-D2-01'));
  }
});

test('montée après deux réussites de la même cible ; une erreur isolée ne ferme rien', () => {
  const p = freshMilaProfile();
  proof(p, 'D1-01'); assert.equal(skillsOf(p, 'D1')['F2:rond'].open, false);
  proof(p, 'D1-04'); assert.equal(skillsOf(p, 'D1')['F2:rond'].open, true);
  assert.equal(skillsOf(p, 'D1')['F2:carre'].open, false); // pas de transfert entre cibles
  proof(p, 'D1-01', false); assert.equal(skillsOf(p, 'D1')['F2:rond'].open, true);
  proof(p, 'D1-04', false); assert.equal(skillsOf(p, 'D1')['F2:rond'].open, false);
  // Couleurs non accessibles : pas de double critère.
  const q = freshMilaProfile();
  for (const d of Object.values(q.declarations)) d.status = 'indetermine';
  proof(q, 'D1-01'); proof(q, 'D1-04');
  assert.equal(skillsOf(q, 'D1')['F2:rond'].open, false);
  // Réussites aidées ou corrigées : aucune montée.
  const h = freshMilaProfile();
  proof(h, 'D1-01', true, { parent_help: true }); proof(h, 'D1-04', true, { status: 'guided' });
  assert.equal(skillsOf(h, 'D1')['F2:rond'].open, false);
  // Motifs : la preuve reste dans le même support et le même motif.
  const m = freshMilaProfile();
  proof(m, 'D2-02'); proof(m, 'D2-03');
  const s = skillsOf(m, 'D2');
  assert.ok(s['AAB:couleur'].open && s['ABB:couleur'].open && !s['AAB:forme'].open && !s['AAB:couleur'].functional);
});

test('deux erreurs : repli documenté, puis retour après une réussite au repli', () => {
  for (const [id, code] of [['D1', 'R'], ['D2', 'R']]) {
    const p = freshMilaProfile(), state = at(p, id), items = [];
    while (state.challenge?.id === id) { const { item, demo } = play(state, p, () => items.length === 2); if (!demo) items.push(item); }
    assert.equal(items[1].skill, items[0].skill);
    assert.equal(items[2].level_code, code);
    assert.equal(items[2].skill.split(':')[1], items[0].skill.split(':')[1]);
    assert.equal(skillsOf(p, id)[items[0].skill].blocked, false);
    assert.equal(p.history.attempts.at(-1).fallback, true); // le repli ne prouve pas le palier
  }
  // D4 : Q2 en difficulté revient en Q1 de la même quantité.
  const p = freshMilaProfile();
  for (const id of ['D4-02', 'D4-02']) proof(p, id);
  const state = at(p, 'D4');
  const before = p.history.attempts.length;
  proof(p, 'D4-08', false); proof(p, 'D4-08', false);
  assert.ok(p.history.attempts.length > before);
  const s = skillsOf(p, 'D4');
  assert.ok(s['Q2:2'].blocked && s['Q1:2'].functional && !s['Q3:2'].open);
  assert.ok(state.challenge.id === 'D4');
  // D5 : la consigne double revient à la relation manquée.
  const q = freshMilaProfile();
  for (const id of ['D5-01', 'D5-04', 'D5-02', 'D5-05']) proof(q, id);
  proof(q, 'D5-13', false);
  const st = at(q, 'D5');
  st.challenge.evaluated.push('M04-D5-14'); st.played.push('M04-D5-14');
  proof(q, 'D5-14', false);
  Object.assign(st.challenge.ladder, computeSkills(q, MILA_M04, M04_CHALLENGES[4]), { lastOk: false, failedSkills: ['E1:under'] });
  assert.equal(findItem(MILA_M04, ensureCurrent(st, MILA_M04).itemId).skill, 'E1:under');
});

test('extensions quatre et cinq : sur preuves, une au plus, en dernier, jamais après une erreur', () => {
  const p = freshMilaProfile();
  for (const id of ['D4-01', 'D4-04', 'D4-02', 'D4-05', 'D4-03']) proof(p, id);
  assert.equal(skillsOf(p, 'D4')['X4-Q1:4'].open, false);
  proof(p, 'D4-06');
  assert.equal(skillsOf(p, 'D4')['X4-Q1:4'].open, true);
  assert.equal(skillsOf(p, 'D4')['X5-Q1:5'].open, false);
  const run = ok => { const q = structuredClone(p), state = at(q, 'D4'), codes = []; while (state.challenge?.id === 'D4') { const { item, demo } = play(state, q, ok); if (!demo) codes.push(item.level_code); } return codes; };
  const codes = run(() => true);
  assert.match(codes[2], /^X4/); assert.equal(codes.filter(c => /^X/.test(c)).length, 1);
  assert.ok(run(() => false).every(c => !/^X/.test(c)));
});

test('parties successives sans erreur : tous les paliers deviennent accessibles, avec démonstration préalable', () => {
  const p = freshMilaProfile(), reached = new Set(), demos = new Set();
  for (let k = 0; k < 40; k++) for (const s of playMission(p)) {
    if (s.demo) { demos.add(s.item.item_id); continue; }
    const c = M04_CHALLENGES.find(x => x.id === s.challenge), def = c.skills[s.item.skill];
    if (def.demo && !reached.has(s.item.skill)) assert.ok(demos.has(def.demo), s.item.item_id);
    reached.add(s.item.skill);
  }
  for (const c of M04_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(id), !def.reserve, id);
  const states = computeNotionStates(p.history.attempts);
  assert.ok(Object.keys(states).some(k => k.startsWith('lan.instruction.two|')));
  // Aucun crédit de production d'ordre ni de comptage effectif.
  assert.ok(!Object.keys(states).some(k => /^(gra\.size\.order|num\.count)\|.*\|manipulation$/.test(k)));
});

test('toujours en difficulté : les parties restent jouables et terminables', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 15; k++) assert.equal(playMission(p, () => false).filter(s => !s.demo).length, 18);
  for (let k = 0; k < 40; k++) assert.equal(playMission(p, () => Math.random() < 0.5).filter(s => !s.demo).length, 18);
});

test('récompenses : six pièces sans doublon, bracelet gagné mais non porté, autres gadgets intacts', () => {
  const p = freshMilaProfile();
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) {
    assert.ok(!p.rewards.equipment.fairyBracelet);
    assert.equal(awardMilaPiece(p, MILA_M04, s.result.challengeId), true);
  }
  assert.ok(isMissionComplete(p, MILA_M04));
  assert.equal(missionRewards(p, 'mila-m04').pieces.length, 6);
  assert.equal(awardMilaPiece(p, MILA_M04, 'D1'), false);
  assert.equal(p.rewards.equipment.fairyBracelet, true);
  assert.ok(!p.rewards.equipped.fairyBracelet);
  assert.equal(toggleMilaGadget(p, 'fairyBracelet'), true);
  assert.ok(!p.rewards.equipment.tiara && !p.rewards.equipment.wand && !p.rewards.equipment.starCape);
  assert.equal(new Set(MILA_MISSIONS.map(m => m.gadget || m.companionGadget || m.companion)).size, MILA_MISSIONS.length);
});

test('consigne double : une tentative, état exact et relations dans l’historique et l’export', () => {
  const p = freshMilaProfile();
  for (const id of ['D5-01', 'D5-04', 'D5-02', 'D5-05']) proof(p, id);
  const state = at(p, 'D5');
  state.current = null;
  Object.assign(state.challenge.ladder, { pendingItem: 'M04-D5-13' });
  ensureCurrent(state, MILA_M04);
  answerCurrent(state, MILA_M04, { poussin: 'on', chat: null });
  assert.equal(state.current.phase, 'correction');
  retryCurrent(state); answerCurrent(state, MILA_M04, { poussin: 'on', chat: 'under' });
  completeCurrent(state, p, MILA_M04);
  const a = p.history.attempts.at(-1);
  assert.deepEqual(a.first_answer, { poussin: 'on', chat: null });
  assert.deepEqual(a.first_relations.map(r => r.correct), [true, null]);
  assert.equal(a.notion, 'lan.instruction.two'); assert.equal(a.first_correct, false); assert.equal(a.final_correct, true);
  const exported = milaSource(p, { missions: MILA_MISSIONS }).items.find(i => i.item_id === 'M04-D5-13');
  assert.deepEqual(exported.details_selection.relations_premier_essai.map(r => [r.objet, r.relation, r.correcte]), [['poussin', 'sur', true], ['chat', 'sous', null]]);
});
