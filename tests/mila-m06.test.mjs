import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M06_CHALLENGES, allM06Items, shapeName, placeName, thingName, foodName, foods, fitsClues, walkArrows, BANDS, MOVES } from '../src/mila/missions/m06-data.mjs';
import { M06_ASSET_FILES } from '../src/mila/missions/m06-art.mjs';
import { M06_VIEW, m06Correction } from '../src/mila/missions/m06-view.mjs';
import { MILA_M06 } from '../src/mila/missions/m06.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { getCompanion } from '../src/companions/companion.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const bank = M06_CHALLENGES.flatMap(c => c.bank);
const byId = id => allM06Items().find(i => i.item_id === `M06-${id}`);
const bankOf = d => M06_CHALLENGES.find(c => c.id === d).bank;

function pose(item, expected) {
  const used = new Set(), out = {};
  for (const [zone, kind] of Object.entries(expected)) { const p = item.pieces.find(x => x.kind === kind && !used.has(x.id)); used.add(p.id); out[p.id] = zone; }
  return out;
}
const right = i => ({
  place_many: () => pose(i, i.expected), distribute_kinds: () => i.expected, sequence: () => i.expected,
  path: () => i.expected
}[i.mechanic_id] || (() => i.accepted_answers[0]))();
const wrong = i => ({
  place_many: () => {
    const [zone, kind] = Object.entries(i.expected)[0];
    if (!i.complete) return { [i.pieces.find(p => p.kind !== kind).id]: zone };
    const free = i.zones.map(z => z.id).filter(z => !i.expected[z]), zones = [free[0], ...Object.keys(i.expected)];
    return Object.fromEntries(i.pieces.map((p, k) => [p.id, zones[k]]));
  },
  distribute_kinds: () => { const b = Object.keys(i.expected).find(x => Object.keys(i.expected[x]).length), k = Object.keys(i.expected[b])[0]; return { ...i.expected, [b]: { ...i.expected[b], [k]: i.expected[b][k] + 1 } }; },
  sequence: () => [...i.expected].reverse(),
  path: () => (i.path_mode === 'follow' ? i.expected.slice(0, -1).concat(i.expected.length === 2 ? ['A2'] : []) : i.path_mode === 'build' ? Object.keys(MOVES).map(m => Array(i.slots).fill(m)).find(a => !evaluateAnswer(i, a).correct) : muddy(i))
}[i.mechanic_id] || (() => i.options.map(o => o.id).find(id => !i.accepted_answers.includes(id))))();
/* Trajet qui passe par une flaque. */
function muddy(i) {
  const [w, h] = i.grid, all = []; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) all.push('ABCDE'[x] + (y + 1));
  const near = (a, b) => Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(a[1] - b[1]) === 1;
  const walk = path => path.at(-1) === i.goal ? (path.some(c => i.mud.includes(c)) ? path : null) : all.filter(c => near(c, path.at(-1)) && !path.includes(c)).reduce((r, c) => r || walk([...path, c]), null);
  return walk([i.start]);
}
/* Tous les trajets de n flèches qui réussissent. */
function solutions(i) {
  let list = [[]];
  for (let k = 0; k < i.slots; k++) list = list.flatMap(a => Object.keys(MOVES).map(m => [...a, m]));
  return list.filter(a => evaluateAnswer(i, a).correct).map(a => a.join(' '));
}
/* Longueur du plus court trajet sans flaque. */
function shortest(i) {
  const [w, h] = i.grid, seen = new Set([i.start]); let edge = [i.start], n = 0;
  while (edge.length && !edge.includes(i.goal)) {
    n++;
    edge = edge.flatMap(c => Object.values(MOVES).map(([x, y]) => [c.charCodeAt(0) - 65 + x, +c[1] + y])).filter(([x, y]) => x >= 0 && y >= 1 && x < w && y <= h).map(([x, y]) => 'ABCDE'[x] + y).filter(c => !i.mud.includes(c) && !seen.has(c) && seen.add(c));
  }
  return edge.length ? n : null;
}

/* Lignes des tableaux de la fiche : la source de vérité des banques. */
const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_06_La_licorne_timide_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim()); return [c[0], c.slice(1)]; }));
const typo = s => s.replaceAll('\'', '’');

function play(state, profile, ok = () => true) {
  const cur = ensureCurrent(state, MILA_M06), item = findItem(MILA_M06, cur.itemId), good = cur.demo || ok(item);
  answerCurrent(state, MILA_M06, good ? right(item) : wrong(item));
  assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
  if (!good) { retryCurrent(state); answerCurrent(state, MILA_M06, right(item)); }
  return { item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M06) };
}
function playMission(profile, ok) {
  const state = startMissionSession(profile, MILA_M06), seen = [];
  while (!state.finished) seen.push({ challenge: state.challenge.id, ...play(state, profile, ok) });
  return seen;
}
const past = (p, notion, target, modality, extra = {}) => p.history.attempts.push({ track: 'wonder-mila', mission_id: 'mila-m03', item_id: 'x', mode: 'independent_action', notion, target, modality, session_id: 's', at: '2026-12-22T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true, ...extra });
const skillsOf = (p, id) => computeSkills(p, MILA_M06, M06_CHALLENGES.find(c => c.id === id)).skills;

test('banques M06 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM06Items()), []);
  assert.equal(bank.length, 151);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  for (const i of bank) {
    const id = i.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0], i.level_code, id);
    if (d === 'D1') assert.deepEqual([i.parent_instruction, i.pieces.map(p => p.kind).join(','), i.zones.map(z => z.kind).join(','), Object.entries(i.expected).map(([z, k]) => `${k} sur ${z.slice(-2)}`).join(' ; ')], [typo(r[1]), r[2], r[3], r[4]], id);
    if (d === 'D2') {
      const content = b => Object.entries(i.expected[b]).map(([k, n]) => `${n} ${foodName(k)}${n > 1 ? 's' : ''}`).join(', ') || 'vide';
      assert.deepEqual([i.parent_instruction, i.kinds.map(k => foodName(k.id)).join(', ')], [typo(r[1]), r[2]], id);
      assert.deepEqual(new Set(r[3].split(' ; ')), new Set(['vert', 'jaune'].map(b => `bol ${b} : ${content(b)}`)), id);
    }
    if (d === 'D3') assert.deepEqual([i.parent_instruction, i.options.map(o => placeName(o.id)).join(', '), placeName(i.accepted_answers[0])], [typo(r[1]), r[2], r[3]], id);
    if (d === 'D4') {
      assert.deepEqual([i.grid.join(' × '), i.parent_instruction, i.start, i.goal || '—', i.mud.join(', ') || '—', i.arrows.join(' ') || '—'], [r[1], typo(r[2]), r[3], r[4], r[5], r[6]], id);
      if (i.path_mode === 'follow') { assert.equal(i.expected.at(-1), r[7], id); assert.equal(new Set(i.expected).size, i.arrows.length + 1, id); assert.equal(walkArrows(i, i.arrows).cells.at(-1), r[7], id); }
      if (i.path_mode === 'build') assert.deepEqual(new Set(solutions(i)), new Set(r[7].split(' ou ')), id);
      if (i.path_mode === 'walk') { assert.equal(shortest(i), +/(\d+) cases/.exec(r[7])[1], id); assert.equal(i.expected.length - 1, shortest(i), id); }
    }
    if (d === 'D5') {
      const color = { rouge: 'r', bleu: 'b', jaune: 'j' }, thing = { ruban: 'R', brosse: 'B', couverture: 'C' };
      assert.deepEqual([i.rows, i.columns, i.parent_instruction], [r[1].split(', ').map(x => color[x]), r[2] === '—' ? [] : r[2].split(', ').map(x => thing[x]), typo(r[3])], id);
      assert.equal((i.options || i.pieces).map(x => thingName(x.kind || x.id)).join(', '), r[4], id);
      const said = i.hole ? thingName(i.accepted_answers[0]) : i.columns.length ? Object.entries(i.expected).map(([z, k]) => `${thingName(k)} : ligne ${z[5]}, colonne ${z[7]}`).join(' ; ') : `ligne ${Object.keys(i.expected)[0][5]}`;
      assert.equal(said, r[5], id);
    }
    if (d === 'D6') assert.deepEqual([i.expected.map(b => BANDS[b]).join(', '), i.cards.map(c => c.id).filter(c => !i.expected.includes(c)).map(b => BANDS[b]).join(', ')], [r[1], r[2]], id);
  }
});

test('règles de construction : distracteurs, indices tous utiles, bols, trajets', () => {
  for (const i of bankOf('D1').filter(x => !x.fallback)) for (const [zone, kind] of Object.entries(i.expected)) {
    const others = i.pieces.map(p => p.kind).filter(k => k !== kind), stones = i.zones.map(z => z.kind).filter(k => k !== zone.slice(-2)), aim = zone.slice(-2);
    assert.ok(others.some(k => k[0] === kind[0]) && others.some(k => k[1] === kind[1]), `${i.item_id} ${shapeName(kind)}`);
    assert.ok(stones.some(k => k[0] === aim[0] || k[1] === aim[1]), i.item_id);
  }
  for (const i of [...bankOf('D3'), ...M06_CHALLENGES[2].demo]) {
    assert.deepEqual(i.options.map(o => o.id).filter(o => fitsClues(o, i.clues)), i.accepted_answers, i.item_id);
    if (i.level_code !== 'DEMO') for (const clue of i.clues) assert.ok(i.options.filter(o => fitsClues(o.id, i.clues.filter(c => c !== clue))).length > 1, `${i.item_id} ${clue}`);
  }
  for (const i of bankOf('D2')) for (const bowl of Object.values(i.expected)) assert.ok(Object.values(bowl).reduce((a, b) => a + b, 0) <= 5);
  for (const i of bankOf('D4').filter(x => x.path_mode === 'walk')) assert.ok(evaluateAnswer(i, i.expected).correct && muddy(i), i.item_id);
  // Jamais l'ordre d'un vrai arc-en-ciel : il se saurait sans regarder.
  for (const i of bankOf('D6')) { const real = i.expected.map(b => 'rojvbi'.indexOf(b)); assert.ok(real.length < 3 || !(real.every((x, k) => !k || x > real[k - 1]) || real.every((x, k) => !k || x < real[k - 1])), i.item_id); }
  assert.ok(allM06Items().every(i => !/\d/.test(i.parent_instruction) && !/\d/.test(i.correction)));
  for (const f of [...Object.values(M06_ASSET_FILES), MILA_M06.puzzleImage]) assert.ok(existsSync(new URL(`../public/${f}`, import.meta.url)), f);
});

test('paliers : prérequis, replis, démonstrations et notions déclarés', () => {
  for (const c of M06_CHALLENGES) {
    for (const n of c.notions) assert.ok(MILA_NOTION_LABELS[n.notion], n.notion);
    for (const [id, s] of Object.entries(c.skills)) {
      assert.ok(c.bank.some(i => i.skill === id), id);
      for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
      if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
    }
    assert.ok(c.bank.every(i => c.skills[i.skill] && MILA_NOTION_LABELS[i.primary_objective]));
  }
});

test('pont : forme, couleur, place, oubli et pièce en trop distingués', () => {
  const one = byId('D1-01'), two = byId('D1-10'), twin = byId('D1-20');
  assert.equal(evaluateAnswer(one, {}).evaluable, false);
  assert.equal(evaluateAnswer(one, { Cb: 'pierre-Tv' }).relations[0].error, 'couleur');
  assert.equal(evaluateAnswer(one, { Or: 'pierre-Tv' }).relations[0].error, 'forme');
  assert.equal(evaluateAnswer(one, { Tj: 'pierre-Tv' }).relations[0].error, 'forme et couleur');
  assert.equal(evaluateAnswer(one, { Cr: 'pierre-Lv' }).relations[0].error, 'place');
  let r = evaluateAnswer(two, { Tb: 'pierre-Or' });
  assert.deepEqual([r.correct, r.relations.map(x => x.correct)], [false, [true, null]]);
  assert.equal(m06Correction(two, { answer: { Tb: 'pierre-Or' }, ...r }), 'Il manque le carré jaune sur le rectangle vert.');
  const say = (i, a) => m06Correction(i, { answer: a, ...evaluateAnswer(i, a) });
  assert.equal(say(one, { Cb: 'pierre-Tv' }), 'Sur le triangle vert, il faut le carré rouge, pas le carré bleu.');
  assert.equal(say(one, { Cr: 'pierre-Lv' }), 'Pose le carré rouge sur le triangle vert, pas sur le rectangle vert.');
  assert.equal(say(one, { Cr: 'pierre-Tv', Cb: 'pierre-Tb' }), 'Il ne fallait pas poser le carré bleu.');
  r = evaluateAnswer(one, { Cr: 'pierre-Tv', Cb: 'pierre-Tb' });
  assert.deepEqual([r.correct, r.relations.at(-1).error], [false, 'en trop']);
  // Les deux carrés rouges sont interchangeables.
  assert.ok(evaluateAnswer(twin, { Cr2: 'pierre-Tv', Cr: 'pierre-Lb', Oj: 'pierre-Tb' }).correct);
});

test('goûter : quantité, bol et aliment oublié distingués', () => {
  const i = byId('D2-07');
  assert.equal(evaluateAnswer(i, { vert: {}, jaune: {} }).evaluable, false);
  const errors = a => evaluateAnswer(i, a).relations.map(r => r.error);
  assert.deepEqual(errors({ vert: { fraise: 2, pomme: 1 }, jaune: { oeuf: 1 } }), [null, null, null]);
  assert.deepEqual(errors({ vert: { fraise: 3, pomme: 1 }, jaune: { oeuf: 1 } }), ['quantité', null, null]);
  assert.deepEqual(errors({ vert: { fraise: 2, pomme: 1 }, jaune: {} }), [null, null, 'oubli']);
  assert.deepEqual(errors({ vert: { fraise: 2, pomme: 1, oeuf: 1 }, jaune: {} }), [null, null, 'en trop', 'autre bol']);
  assert.equal(foods('oeuf', 3), 'trois œufs');
  const say = a => m06Correction(i, { answer: a, ...evaluateAnswer(i, a) });
  assert.equal(say({ vert: { fraise: 2 }, jaune: { oeuf: 1 } }), 'Il manque une pomme dans le bol vert.');
  assert.equal(say({ vert: { fraise: 3, pomme: 1 }, jaune: { oeuf: 1 } }), 'Il y a une fraise de trop dans le bol vert.');
});

test('chemin et arc-en-ciel : réponse incomplète refusée, erreur expliquée', () => {
  const build = byId('D4-22'), walk = byId('D4-01'), rainbow = byId('D6-13');
  assert.equal(evaluateAnswer(build, ['↓', '→', null, '↑']).evaluable, false);
  assert.ok(evaluateAnswer(build, ['↓', '→', '→', '↑']).correct);
  assert.match(m06Correction(build, { answer: ['→', '→', '→', '→'] }), /^Ici, Mila marche dans la flaque\./);
  assert.match(m06Correction(build, { answer: ['↑', '→', '→', '→'] }), /^Ici, Mila sort du chemin\./);
  assert.equal(evaluateAnswer(walk, walk.expected.slice(0, -1)).evaluable, false);
  assert.equal(evaluateAnswer(walk, muddy(walk)).correct, false);
  // Flèches suivies case par case : s'arrêter trop tôt ou changer d'ordre est une erreur, sauter une case est impossible.
  const follow = byId('D4-08');
  assert.deepEqual([['D3', 'C3', 'C2', 'B2'], ['D3', 'C3'], ['D3', 'D2', 'C2', 'B2']].map(a => evaluateAnswer(follow, a).correct), [true, false, false]);
  assert.equal(evaluateAnswer(follow, ['D3', 'B2']).evaluable, false);
  assert.match(m06Correction(follow, { answer: ['D3', 'C3'] }), /^Il reste des flèches à suivre\./);
  assert.equal(evaluateAnswer(rainbow, ['r', 'j', 'b', 'v', null]).evaluable, false);
  assert.equal(evaluateAnswer(rainbow, ['r', 'b', 'j', 'v', 'o']).correct, false);
});

test('chaque item s’affiche à chaque phase, sans donnée manquante ni chiffre écrit', () => {
  const RENDER = { place_many: 'placeMany', distribute_kinds: 'distributeKinds', path: 'path', sequence: 'sequence', select_one: 'selectOne' };
  for (const c of M06_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'retry', 'final', 'success']) for (const hidden of [false, true]) {
    const cur = { phase, optionOrder: item.options?.map(o => o.id), cardOrder: (item.pieces || item.kinds || item.cards || []).map(x => x.id), answers: phase === 'first' ? [] : [{ answer: phase === 'success' ? right(item) : wrong(item), ...evaluateAnswer(item, phase === 'success' ? right(item) : wrong(item)) }] };
    const ctx = { challengeId: c.id, esc: String, slotId: i => `s${i}`, star: '★', phaseClass: () => '', locked: () => false, row: (item.expected?.map?.(() => null)), work: { hidden, selected: null, placements: {}, bowls: { vert: {}, jaune: {} }, cells: [item.start], arrows: Array(item.slots || 0).fill(null) } };
    const html = M06_VIEW[RENDER[item.mechanic_id]](item, cur, ctx) + M06_VIEW.correctionText(item, cur);
    assert.ok(!/undefined|NaN|null|\[object/.test(html), `${item.item_id} ${phase}`);
    assert.ok(!/>[^<]*\d[^<]*</.test(html), item.item_id);
  }
});

test('première partie : 18 exercices distincts, aucun palier haut sans preuve', () => {
  for (let k = 0; k < 40; k++) {
    const seen = playMission(freshMilaProfile(), () => Math.random() < 0.7).filter(s => !s.demo);
    assert.equal(seen.length, 18); assert.equal(new Set(seen.map(s => s.item.item_id)).size, 18);
    const first = Object.fromEntries(seen.filter((s, i) => i % 3 === 0).map(s => [s.challenge, s.item.level_code]));
    assert.deepEqual(first, { D1: 'P1', D2: 'G1', D3: 'Q1', D4: 'C1', D5: 'K1', D6: 'A3' });
    assert.ok(seen.every(s => !['P3', 'G3', 'Q4', 'B4', 'A5'].includes(s.item.level_code)));
  }
});

test('preuves de M03 à M05 : départ au palier deux, démonstration comprise', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 2; k++) { past(p, 'lan.instruction.two', 'x', 'manipulation'); past(p, 'num.make', 'n=3', 'manipulation'); }
  assert.ok(skillsOf(p, 'D1').P2.open && !skillsOf(p, 'D1').P3.open);
  assert.ok(skillsOf(p, 'D2').G2.open && !skillsOf(p, 'D2').G3.open);
  const seen = playMission(p), first = d => seen.filter(s => s.challenge === d);
  assert.deepEqual([first('D1')[0].demo, first('D1')[1].item.level_code], [true, 'P2']);
  assert.deepEqual([first('D2')[0].demo, first('D2')[1].item.level_code], [true, 'G2']);
});

test('parties successives : tous les paliers accessibles, toujours terminables', () => {
  const p = freshMilaProfile(), reached = new Set();
  for (let k = 0; k < 40; k++) for (const s of playMission(p)) if (!s.demo) reached.add(`${s.challenge} ${s.item.skill}`);
  for (const c of M06_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile(), low = new Set();
  for (let k = 0; k < 15; k++) { const s = playMission(q, () => false).filter(x => !x.demo); assert.equal(s.length, 18); s.forEach(x => low.add(x.item.level_code)); }
  assert.ok(low.has('R') && low.has('RC'));
  for (let k = 0; k < 40; k++) assert.equal(playMission(q, () => Math.random() < 0.5).filter(s => !s.demo).length, 18);
});

test('récompenses : six pièces sans doublon, puis la licorne et aucun gadget', () => {
  const p = freshMilaProfile(), gadgets = JSON.stringify(p.rewards.equipment);
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) {
    assert.equal(getCompanion(p, 'wonder-mila'), null);
    assert.equal(awardMilaPiece(p, MILA_M06, s.result.challengeId), true);
  }
  assert.ok(isMissionComplete(p, MILA_M06) && getCompanion(p, 'wonder-mila'));
  assert.equal(missionRewards(p, 'mila-m06').pieces.length, 6);
  assert.equal(awardMilaPiece(p, MILA_M06, 'D1'), false);
  assert.equal(JSON.stringify(p.rewards.equipment), gadgets);
});

test('export : chaque mécanique lisible, erreurs par partie de consigne', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 8; k++) playMission(p, () => k % 2 === 0);
  const items = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id.startsWith('M06'));
  assert.ok(items.length > 60);
  assert.ok(!/undefined|\[object/.test(JSON.stringify(items)));
  const parts = items.flatMap(i => i.details_selection?.parties_premier_essai || []);
  assert.ok(parts.some(x => x.correcte === false) && parts.every(x => x.objet && x.endroit));
});
