import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { walkGarden } from '../src/mila/mila-mechanics-m07.mjs';
import { M07_CHALLENGES, allM07Items, POT } from '../src/mila/missions/m07-data.mjs';
import { foodName } from '../src/mila/missions/m06-data.mjs';
import { wordSrc, personSrc } from '../src/mila/missions/m07-art.mjs';
import { M07_VIEW, m07Correction } from '../src/mila/missions/m07-view.mjs';
import { MILA_M07 } from '../src/mila/missions/m07.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, isMissionComplete, loadMilaProfile, saveMilaProfile, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { unlockCompanion, getCompanion, companionOk } from '../src/companions/companion.mjs';
import { COMPANION_GADGETS, companionPicture, ownedCompanionGadgets, toggleCompanionGadget, wornCompanionGadgets } from '../src/companions/companion-gadgets.mjs';
import { selectReview } from '../src/mila/mila-review.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const HERO = 'wonder-mila', bank = M07_CHALLENGES.flatMap(c => c.bank);
const byId = id => allM07Items().find(i => i.item_id === `M07-${id}`);
const bankOf = d => M07_CHALLENGES.find(c => c.id === d).bank;
const invert = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
const permutations = l => l.length < 2 ? [l] : l.flatMap((x, i) => permutations([...l.slice(0, i), ...l.slice(i + 1)]).map(r => [x, ...r]));

const right = i => ({ path: () => i.expected, place_many: () => invert(i.expected), distribute_kinds: () => i.expected, taps: () => i.expected, fix_pattern: () => ({ place: i.expected.place, choice: i.automatic ? null : i.expected.choice }) }[i.mechanic_id])();
const wrong = i => ({
  path: () => ['↑', '←', '→', '↓'].map(a => Array(i.slots).fill(a)).find(a => !evaluateAnswer(i, a).correct),
  place_many: () => {
    if (i.scene === 'windows') { const [who, zone] = Object.entries(right(i))[0]; return { ...right(i), [who]: i.zones.map(z => z.id).find(z => z !== zone && !i.expected[z]) }; }
    return permutations(i.zones.map(z => z.id)).map(p => Object.fromEntries(i.pieces.map((x, k) => [x.id, p[k]]))).find(a => !evaluateAnswer(i, a).correct);
  },
  distribute_kinds: () => { const [k, n] = Object.entries(i.expected[POT])[0]; return { [POT]: { ...i.expected[POT], [k]: n + 1 } }; },
  taps: () => i.expected + 1, fix_pattern: () => ({ place: i.expected.place === 1 ? 2 : i.expected.place - 1, choice: null })
}[i.mechanic_id])();

/* Lignes des tableaux de la fiche : la source de vérité des banques. */
const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_07_Le_chateau_endormi_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim()); return [c[0], c.slice(1)]; }));

function play(state, profile, ok = () => true) {
  const cur = ensureCurrent(state, MILA_M07), item = findItem(MILA_M07, cur.itemId), good = cur.demo || ok(item);
  answerCurrent(state, MILA_M07, good ? right(item) : wrong(item));
  assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
  if (!good) { retryCurrent(state); answerCurrent(state, MILA_M07, right(item)); }
  return { item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M07) };
}
function playMission(profile, ok) {
  const state = startMissionSession(profile, MILA_M07), seen = [];
  while (!state.finished) seen.push({ challenge: state.challenge.id, ...play(state, profile, ok) });
  return seen;
}
const skillsOf = (p, id) => computeSkills(p, MILA_M07, M07_CHALLENGES.find(c => c.id === id)).skills;
/* Trajets de n flèches qui réussissent. */
function trips(i, keep = a => evaluateAnswer(i, a).correct) {
  let list = [[]];
  for (let k = 0; k < i.slots; k++) list = list.flatMap(a => ['→', '←', '↑', '↓'].map(m => [...a, m]));
  return list.filter(keep).map(a => a.join(' '));
}

test('banques M07 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM07Items()), []);
  assert.equal(bank.length, 159);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  for (const i of bank) {
    const id = i.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0], i.level_code, id);
    if (d === 'D1') {
      assert.deepEqual([i.grid.join(' × '), i.start, i.stops.map((c, k) => `${i.stop_names[k]} ${c}`).join(', puis '), i.goal, i.mud.join(', ') || '—'], r.slice(1, 6), id);
      assert.deepEqual(new Set(trips(i)), new Set(r[6].split(' ou ')), id);
    }
    if (d === 'D2') assert.deepEqual([`${i.cols} × ${i.rows}`, Object.entries(i.expected).map(([z, w]) => `${w} ${z.slice(-2)}`).join(', '), i.pieces.map(p => p.id).filter(p => !Object.values(i.expected).includes(p)).join(', ') || '—'], r.slice(1), id);
    if (d === 'D3') assert.deepEqual([i.recipe.map(x => `${x.count} ${foodName(x.food)}`).join(' ; '), i.dots ? 'oui' : 'non', i.kinds.map(k => k.id).filter(k => !i.expected[POT][k]).map(foodName).join(', ')], r.slice(1), id);
    if (d === 'D4') {
      const order = s => Array.from({ length: i.beds }, (_, k) => s[`lit-${k + 1}`] || '(vide)').join(' – ');
      assert.deepEqual([String(i.beds), i.parent_instruction, i.sleeper ? `${i.sleeper.who}, lit ${i.sleeper.zone.slice(-1)}` : '—'], r.slice(1, 4), id);
      assert.deepEqual(new Set(i.solutions.map(order)), new Set(r[4].split(' ou ')), id);
    }
    if (d === 'D5') assert.deepEqual([i.word, i.syllables.join('-'), String(i.expected)], r.slice(1), id);
    if (d === 'D6') assert.deepEqual([i.motif, i.garland.join(' '), String(i.expected.place), i.expected.choice, i.choices.map(c => c.id).join(', ')], r.slice(1), id);
  }
});

test('règles de construction : étape utile, modèles et ordres uniques, correction unique', () => {
  // Sans l'étape, au moins un trajet de même longueur atteint aussi la porte.
  for (const i of bankOf('D1')) assert.ok(trips(i, a => { const w = walkGarden({ ...i, stops: [] }, a); return w.stop === null && walkGarden(i, a).stop !== null; }).length, i.item_id);
  const models = bankOf('D2').map(i => `${i.level_code} ${Object.entries(i.expected).sort().join()}`);
  assert.equal(new Set(models).size, models.length);
  for (const i of bankOf('D4')) {
    assert.equal(i.solutions.length, i.sleeper ? 1 : 2, i.item_id);
    if (!i.sleeper) assert.deepEqual(Object.values(i.solutions[0]).sort(), Object.values(i.solutions[1]).sort());
  }
  for (const i of bankOf('D6')) {
    const regular = seq => [2, 3].some(p => new Set(seq.slice(0, p)).size > 1 && seq.every((x, k) => x === seq[k % p]));
    assert.ok(!regular(i.garland), i.item_id);
    const fixes = i.garland.flatMap((_, k) => ['r', 'b', 'j', 'v', 'E', 'C', 'F', 'L'].filter(x => x !== i.garland[k] && regular(i.garland.map((y, n) => (n === k ? x : y)))).map(x => `${k + 1}${x}`));
    assert.deepEqual(fixes, [`${i.expected.place}${i.expected.choice}`], i.item_id);
  }
  for (const f of [...allM07Items().filter(i => i.word).map(i => wordSrc(i.word)), ...['roi', 'reine', 'cuisinier', 'chat', 'dragon', 'lapin'].map(personSrc), MILA_M07.puzzleImage]) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f);
});

test('paliers : prérequis, replis, démonstrations et notions déclarés', () => {
  for (const c of M07_CHALLENGES) for (const [id, s] of Object.entries(c.skills)) {
    assert.ok(c.bank.some(i => i.skill === id), id);
    for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
    if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
  }
  for (const i of bank) assert.ok(MILA_NOTION_LABELS[i.primary_objective], i.primary_objective);
});

test('jardin : porte fermée sans la clé, écart expliqué', () => {
  const one = byId('D1-01'), two = byId('D1-19'), say = (i, a) => m07Correction(i, { answer: a, ...evaluateAnswer(i, a) });
  assert.equal(evaluateAnswer(one, ['↑', null, '→']).evaluable, false);
  assert.match(say(one, ['↑', '→', '↑']), /sans la clé : la porte reste fermée/);
  assert.match(say(one, ['↓', '↑', '→']), /sort du jardin/);
  assert.match(say(one, ['↑', '↑', '↑']), /sort du jardin/);
  assert.match(say(one, ['→', '→', '→']), /n’arrive pas jusqu’à la porte/);
  assert.match(say(two, ['→', '↑', '→', '→', '↓']), /fleur avant la clé/);
});

test('fenêtres et chambres : miroir, oubli, personnage en trop, indice nommé', () => {
  const i = byId('D2-05'), w9 = byId('D2-12'), errors = (x, a) => evaluateAnswer(x, a).relations.map(r => r.error);
  assert.deepEqual(errors(i, { chat: 'fenetre-C1', dragon: 'fenetre-B1' }), ['gauche et droite inversées', 'place', 'oubli']);
  assert.equal(evaluateAnswer(i, {}).evaluable, false);
  assert.equal(evaluateAnswer(i, { chat: 'fenetre-A1' }).correct, false);
  assert.equal(errors(w9, { ...right(w9), chat: 'fenetre-A1' }).at(-1), 'en trop');
  const beds = M07_CHALLENGES.find(c => c.id === 'D4').retired.find(i => i.item_id === 'M07-D4-06');
  for (const s of beds.solutions) assert.ok(evaluateAnswer(beds, invert(s)).correct);
  const bad = { reine: 'lit-1', roi: 'lit-2', chat: 'lit-3', cuisinier: 'lit-4' }, r = evaluateAnswer(beds, bad);
  assert.deepEqual(r.relations.map(x => x.correct), [false, true]);
  assert.match(m07Correction(beds, { answer: bad, ...r }), /Le roi dort entre la reine et le cuisinier\.$/);
  assert.equal(evaluateAnswer(beds, { roi: 'lit-1' }).evaluable, false);
});

test('chambres : jamais plus de trois lits, les exercices retirés restent décrits dans l’export', () => {
  const d4 = M07_CHALLENGES.find(c => c.id === 'D4');
  assert.ok([...d4.bank, ...d4.demo].every(i => i.beds === 3));
  assert.deepEqual(Object.keys(d4.skills), ['B1', 'N1', 'R']);
  assert.equal(d4.retired.length, 12);
  assert.ok(d4.retired.every(i => i.beds === 4 && !d4.bank.some(b => b.item_id === i.item_id)));
});

test('cuisine : le chiffre seul prouve num.digit.quantity, l’écart est dit', () => {
  for (const i of bankOf('D3')) assert.equal(i.primary_objective, i.dots ? 'num.make' : 'num.digit.quantity');
  const i = byId('D3-16'), say = pot => m07Correction(i, { answer: { [POT]: pot }, ...evaluateAnswer(i, { [POT]: pot }) });
  assert.equal(say({ pomme: 2, fraise: 1 }), 'C’est un 3. Tu as mis deux pommes, il en manque une.');
  assert.equal(say({ pomme: 4, fraise: 1 }), 'C’est un 3. Tu as mis quatre pommes, il y en a une de trop.');
  assert.equal(say({ pomme: 3 }), 'C’est un 1. Il faut une fraise.');
  assert.equal(say({ pomme: 3, fraise: 1, oeuf: 2 }), 'Il n’y a pas d’œuf dans la recette.');
});

test('mot magique : S1 ouvre S2 sans jamais compter comme une réussite autonome', () => {
  const p = freshMilaProfile();
  const first = playMission(p).filter(s => s.challenge === 'D5' && !s.demo).map(s => s.item.level_code);
  assert.deepEqual(first, ['S1', 'S1', 'S2']);
  const tries = p.history.attempts.filter(a => a.challenge_id === 'D5' && a.level_code === 'S1');
  assert.ok(tries.every(a => a.status === 'guided'));
  assert.ok(skillsOf(p, 'D5').S2.open);
  const s1 = Object.values(computeNotionStates(p.history.attempts)).find(s => s.target === 'carrés visibles');
  assert.deepEqual([s1.autonomous, s1.state], [0, 'decouverte']);
  // Une réussite aidée par le parent ne fait pas avancer.
  const q = freshMilaProfile();
  for (let k = 0; k < 2; k++) q.history.attempts.push({ ...tries[k], parent_help: true });
  assert.equal(skillsOf(q, 'D5').S2.open, false);
  assert.equal(byId('D5-09').correction, 'É-lé-phant : trois morceaux.');
});

test('guirlande : place et remplacement jugés séparément', () => {
  const i = byId('D6-07'), r = byId('D6-26');
  assert.deepEqual(evaluateAnswer(i, { place: 1, choice: null }).relations.map(x => x.correct), [false, null]);
  assert.deepEqual(evaluateAnswer(i, { place: 2, choice: 'r' }).relations.map(x => x.correct), [true, false]);
  assert.equal(evaluateAnswer(i, { place: 2, choice: null }).evaluable, false);
  assert.ok(evaluateAnswer(i, { place: 2, choice: 'v' }).correct);
  assert.ok(evaluateAnswer(r, { place: 3, choice: null }).correct);
});

test('chaque item s’affiche à chaque phase, sans donnée manquante ni chiffre hors des recettes', () => {
  const RENDER = { place_many: 'placeMany', distribute_kinds: 'distributeKinds', path: 'path', taps: 'taps', fix_pattern: 'fixPattern' };
  const wrongs = i => i.mechanic_id === 'fix_pattern' && !i.automatic ? [wrong(i), { place: i.expected.place, choice: i.choices.map(c => c.id).find(c => c !== i.expected.choice) }] : [wrong(i)];
  for (const c of M07_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'retry', 'final', 'success']) for (const started of [false, true]) for (const bad of wrongs(item)) {
    const answer = phase === 'success' ? right(item) : bad, cur = { phase, cardOrder: (item.pieces || item.kinds || item.choices || []).map(x => x.id), answers: phase === 'first' ? [] : [{ answer, ...evaluateAnswer(item, answer) }] };
    const work = { itemId: item.item_id, hidden: started, selected: null, placements: started && item.pieces ? right(item) : {}, bowls: { [POT]: {} }, arrows: Array(item.slots || 0).fill(null), taps: started ? 2 : 0, tapped: started, place: started ? item.expected.place : null };
    const html = M07_VIEW[RENDER[item.mechanic_id]](item, cur, { challengeId: c.id, esc: String, star: '★', work }), text = M07_VIEW.correctionText(item, cur) + (M07_VIEW.instruction(item, cur, work) || '');
    assert.ok(!/undefined|NaN|null|\[object/.test(html + text), `${item.item_id} ${phase}`);
    if (c.id !== 'D3') assert.ok(!/>[^<]*\d[^<]*</.test(html) && !/\d/.test(text), item.item_id);
    if (item.word) assert.ok(!html.includes(`>${item.word}<`));
  }
});

test('première partie : 18 exercices distincts, aucun palier haut sans preuve', () => {
  for (let k = 0; k < 40; k++) {
    const seen = playMission(freshMilaProfile(), () => Math.random() < 0.7).filter(s => !s.demo);
    assert.equal(seen.length, 18); assert.equal(new Set(seen.map(s => s.item.item_id)).size, 18);
    assert.deepEqual(Object.fromEntries(seen.filter((s, i) => i % 3 === 0).map(s => [s.challenge, s.item.level_code])), { D1: 'T3', D2: 'W4', D3: 'C1', D4: 'B1', D5: 'S1', D6: 'G1' });
    assert.ok(seen.every(s => !['T5', 'T6', 'W9', 'M6', 'C3', 'C5', 'N2', 'S3', 'S4', 'G3', 'G4'].includes(s.item.level_code)));
  }
});

test('flèches réussies en M06 : le jardin commence au palier deux, démonstration comprise', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 2; k++) p.history.attempts.push({ track: HERO, mission_id: 'mila-m06', item_id: 'x', mode: 'independent_action', notion: 'esp.path', target: 'prévoir', modality: 'manipulation', session_id: 's', at: '2026-12-23T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true });
  const seen = playMission(p);
  assert.deepEqual([seen[0].demo, seen[1].item.level_code], [true, 'T4']);
});

test('parties successives : tous les paliers accessibles, toujours terminables', () => {
  const p = freshMilaProfile(), reached = new Set();
  for (let k = 0; k < 40; k++) { const s = playMission(p).filter(x => !x.demo); s.forEach(x => reached.add(`${x.challenge} ${x.item.skill}`)); assert.ok(s.filter(x => x.item.skill === 'S4').length <= 1); }
  for (const c of M07_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile(), low = new Set();
  for (let k = 0; k < 15; k++) { const s = playMission(q, () => false).filter(x => !x.demo); assert.equal(s.length, 18); s.forEach(x => low.add(`${x.challenge} ${x.item.level_code}`)); }
  for (const d of ['D1', 'D2', 'D3', 'D4', 'D6']) assert.ok(low.has(`${d} R`), d);
  for (let k = 0; k < 40; k++) assert.equal(playMission(q, () => Math.random() < 0.5).filter(s => !s.demo).length, 18);
});

test('collier : gagné une fois, jamais porté tout seul, gardé si la licorne arrive après', () => {
  const p = freshMilaProfile(), gadgets = JSON.stringify(p.rewards.equipment);
  unlockCompanion(p, HERO);
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) { assert.deepEqual(ownedCompanionGadgets(p, HERO), []); assert.equal(awardMilaPiece(p, MILA_M07, s.result.challengeId), true); }
  assert.ok(isMissionComplete(p, MILA_M07));
  assert.deepEqual([ownedCompanionGadgets(p, HERO), wornCompanionGadgets(p, HERO), JSON.stringify(p.rewards.equipment)], [['bell'], [], gadgets]);
  assert.match(companionPicture(p, HERO, 'x'), /^<img class="x"/);
  assert.equal(toggleCompanionGadget(p, HERO, 'bell'), true);
  assert.match(companionPicture(p, HERO, 'x'), /^<svg class="x"[^]*L1\.webp/);
  assert.ok(companionOk(HERO, getCompanion(p, HERO)));
  // Mission 7 finie avant la mission 6 : le collier attend, puis vient avec la licorne.
  const store = new Map(), s = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
  const early = freshMilaProfile(); MILA_M07.challenges.forEach(c => awardMilaPiece(early, MILA_M07, c.id));
  assert.equal(getCompanion(early, HERO), null); assert.deepEqual(ownedCompanionGadgets(early, HERO), []);
  const m06 = MILA_MISSIONS.find(m => m.companion); m06.challenges.forEach(c => awardMilaPiece(early, m06, c.id));
  assert.deepEqual(ownedCompanionGadgets(early, HERO), ['bell']);
  // Ancienne sauvegarde : rendu à la lecture.
  delete early.rewards.companion.equipment.bell; saveMilaProfile(early, s);
  assert.equal(loadMilaProfile(s).rewards.companion.equipment.bell, true);
  for (const g of Object.values(COMPANION_GADGETS).filter(gadget => gadget.hero === 'wonder-mila' && gadget.poses)) assert.deepEqual(Object.keys(g.poses), ['L1', 'L2', 'L3', 'L4', 'L5', 'L6']);
});

test('révision et export : exercices de M07 repris et lisibles', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 8; k++) playMission(p, () => k % 2 === 0);
  assert.equal(selectReview(p, MILA_MISSIONS).filter(x => x.missionId === 'mila-m07').length, 8);
  const items = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id.startsWith('M07'));
  assert.ok(!/undefined|\[object/.test(JSON.stringify(items)));
  const of = type => items.find(i => i.type_mini_jeu === type);
  assert.match(String(of('taps').reponse_attendue), /^\d coups? de baguette$/);
  assert.match(String(of('fix_pattern').reponse_attendue), /^élément \d touché, remplacé par /);
  assert.ok(items.flatMap(i => i.details_selection?.parties_premier_essai || []).every(x => x.objet && x.endroit));
});
