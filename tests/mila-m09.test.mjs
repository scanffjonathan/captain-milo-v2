import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M09_CHALLENGES, allM09Items, drawings, things, doorNumber } from '../src/mila/missions/m09-data.mjs';
import { M07_CHALLENGES } from '../src/mila/missions/m07-data.mjs';
import { THING_FILES, spotsOf } from '../src/mila/missions/m09-art.mjs';
import { M09_VIEW, m09Correction } from '../src/mila/missions/m09-view.mjs';
import { MILA_M09 } from '../src/mila/missions/m09.mjs';
import { walkGarden } from '../src/mila/mila-mechanics-m07.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, beginItem, confirmAlone } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, isMissionComplete, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { selectReview } from '../src/mila/mila-review.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const bank = M09_CHALLENGES.flatMap(c => c.bank), bankOf = d => M09_CHALLENGES.find(c => c.id === d).bank;
const byId = id => allM09Items().find(i => i.item_id === `M09-${id}`);
const invert = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const words = n => (n ? words(n - 1).flatMap(w => ['→', '←', '↑', '↓'].map(a => [...w, a])) : [[]]);

const right = i => ({ select_one: () => i.accepted_answers[0], distribute: () => i.expected, path: () => i.expected, place_many: () => invert(i.expected), fix_pattern: () => i.expected, fill_row: () => i.expected }[i.mechanic_id])();
const wrong = i => ({
  select_one: () => i.options.map(o => o.id).find(id => id !== i.accepted_answers[0]),
  distribute: () => ({ ...i.expected, 'colis-1': i.expected['colis-1'] + 1 }),
  path: () => words(i.slots).find(a => walkGarden(i, a).stop !== null),
  place_many: () => { const [red, blue] = Object.entries(right(i)); return { [red[0]]: blue[1], [blue[0]]: red[1] }; },
  fix_pattern: () => ({ place: i.expected.place, choice: i.choices.map(c => c.id).find(id => id !== i.expected.choice) }),
  fill_row: () => [i.cards.map(c => c.id).find(c => c !== i.expected[0]), ...i.expected.slice(1)]
}[i.mechanic_id])();

const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_09_Le_courrier_des_fees_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim().replaceAll('\'', '’')); return [c[0], c.slice(1)]; }));
const numbers = i => i.options.map(o => doorNumber(o.id)).join(', '), yes = i => (i.dots ? 'oui' : 'non');

function playMission(profile, ok = () => true) {
  const state = startMissionSession(profile, MILA_M09), seen = [];
  while (!state.finished) {
    const challenge = state.challenge.id, cur = ensureCurrent(state, MILA_M09), item = findItem(MILA_M09, cur.itemId), good = cur.demo || ok(item);
    answerCurrent(state, MILA_M09, good ? right(item) : wrong(item));
    assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
    if (!good) { retryCurrent(state); answerCurrent(state, MILA_M09, right(item)); }
    seen.push({ challenge, item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M09) });
  }
  return seen;
}

test('banques M09 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM09Items()), []);
  assert.equal(bank.length, 141);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  for (const i of bank) {
    const id = i.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0], i.level_code, id);
    if (d === 'D1') assert.deepEqual([i.drawn.map(g => `${g.count} ${drawings(g.kind, g.count).split(' ')[1]}`).join(' et '), i.parent_instruction, numbers(i), yes(i), String(doorNumber(i.accepted_answers[0]))], r.slice(1), id);
    if (d === 'D2') assert.deepEqual([Object.values(i.expected).join(' ; '), yes(i), `${i.reserve} ${things(i.object, 2).split(' ')[1]}`, String(i.reserve - sum(i.expected))], r.slice(1), id);
    if (d === 'D3') {
      const good = words(i.slots).filter(a => walkGarden(i, a).stop === null);
      assert.deepEqual([i.grid.join(' × '), i.start, i.tour ? `1 en ${i.stops[0]}, 2 en ${i.stops[1]}, 3 en ${i.goal}` : `lettre ${i.stops[0]}, maison ${i.goal}`, i.mud.join(' ') || '—'], r.slice(1, 5), id);
      assert.deepEqual(good.map(a => a.join(' ')).sort(), r[5].split(' ou ').sort(), id);
      for (let n = 1; n < i.slots; n++) assert.ok(!words(n).some(a => walkGarden(i, a).stop === null), `${id} : trajet plus court`);
    }
    if (d === 'D4') assert.deepEqual([i.parent_instruction, (i.options || i.zones).map(o => doorNumber(o.id)).join(', '), yes(i), i.pieces ? Object.entries(right(i)).sort().reverse().map(([c, z]) => `${c} ${doorNumber(z)}`).join(', ') : String(doorNumber(i.accepted_answers[0]))], r.slice(1), id);
    if (d === 'D5') assert.deepEqual([i.motif, i.garland.join(' '), String(i.expected.place), i.expected.choice, i.choices.map(c => c.id).join(', ')], r.slice(1), id);
    if (d === 'D6') assert.deepEqual([i.row.map(x => x || '_').join(' '), i.cards.map(c => c.id).join(', '), yes(i), i.expected.join(' puis ')], r.slice(1), id);
  }
});

test('règles de construction : aucun 5, points aux paliers prévus, vrai reste, correction unique', () => {
  for (const i of allM09Items()) {
    const shown = [...(i.options || i.zones || []).map(o => doorNumber(o.id)), ...(i.parts ? Object.values(i.expected) : []), ...(i.scene === 'street' ? i.cards.map(c => +c.id) : []), ...(i.drawn || []).map(g => g.count)];
    assert.ok(shown.every(n => n >= 1 && n <= 4), i.item_id);
  }
  for (const i of bank) {
    assert.equal(!!i.dots, ['P2', 'C3', 'R'].includes(i.level_code) && !['path', 'fix_pattern'].includes(i.mechanic_id), i.item_id);
    if (i.dots) assert.ok(!/^num\.digit/.test(i.primary_objective), i.item_id);
  }
  for (const i of bankOf('D2')) assert.ok(i.reserve - sum(i.expected) >= 3, i.item_id);
  for (const i of bankOf('D1')) assert.equal(new Set(spotsOf(i).map(s => s.at.join())).size, i.drawn.reduce((s, g) => s + g.count, 0), i.item_id);
  const old = new Set(M07_CHALLENGES[5].bank.map(i => i.garland.join('')));
  const regular = seq => [2, 3].some(p => new Set(seq.slice(0, p)).size > 1 && seq.every((x, k) => x === seq[k % p]));
  for (const i of bankOf('D5')) {
    assert.ok(!old.has(i.garland.join('')) && !regular(i.garland), i.item_id);
    const fixes = i.garland.flatMap((_, at) => [...'rbjvECFL'].filter(x => x !== i.garland[at] && regular(i.garland.map((y, k) => (k === at ? x : y)))).map(x => `${at + 1}${x}`));
    assert.deepEqual(fixes, [`${i.expected.place}${i.expected.choice}`], i.item_id);
  }
  for (const f of Object.values(THING_FILES).concat('m09/maison', 'm09/colis', 'm09/lettre', 'm09/lettre-rouge', 'm09/lettre-bleue', 'm09/introduction', 'm09/puzzle')) assert.ok(existsSync(new URL(`../public/mila/${f}.webp`, import.meta.url)), f);
});

test('portes numérotées : jamais affichées dans l’ordre', () => {
  for (const i of bank.filter(x => x.scene === 'doors')) for (let k = 0; k < 20; k++) {
    const cur = beginItem({ prevCorrectIndex: null }, i, Math.random), order = cur.optionOrder || cur.cardOrder;
    assert.equal(order.length, (i.options || i.zones).length);
    assert.notDeepEqual(order, [...order].sort(), i.item_id);
  }
});

test('réponses jugées partie par partie, écart expliqué', () => {
  const errors = (i, a) => evaluateAnswer(i, a).relations.map(r => r.error), say = (id, a) => { const i = byId(id); return m09Correction(i, { answer: a, ...evaluateAnswer(i, a) }); };
  assert.equal(say('D1-18', 'porte-2'), 'Ça, c’est pour les cœurs. Un, deux, trois. Trois étoiles : c’est cette porte.');
  assert.equal(say('D2-02', { 'colis-1': 2 }), 'C’est un 3. Tu as mis deux ballons, il en manque un.');
  assert.equal(say('D2-10', { 'colis-1': 4, 'colis-2': 0 }), 'C’est un 3. Tu as mis quatre toupies, il y en a une de trop. C’est un 1. Il faut une toupie.');
  assert.deepEqual(evaluateAnswer(byId('D2-10'), { 'colis-1': 4 }).relations.map(r => r.correct), [false, null]);
  assert.match(say('D3-11', ['→', '→', '↑', '↓']), /^Elle arrive à la 3 avant la 1\./);
  assert.match(say('D3-06', ['↑', '←', '↑', '→']), /^Ici, Mila marche dans la flaque\./);
  assert.equal(say('D4-01', 'porte-2'), 'Ça, c’est le 2. Le trois, c’est celui-ci.');
  const mail = byId('D4-08');
  assert.deepEqual(errors(mail, { rouge: 'porte-1', bleue: 'porte-4' }), ['porte de l’autre lettre', 'porte de l’autre lettre'].slice(0, 2));
  assert.equal(say('D4-08', { rouge: 'porte-4', bleue: 'porte-2' }), 'La lettre bleue est au 2. Le un, c’est celui-ci.');
  assert.equal(evaluateAnswer(mail, { rouge: 'porte-4' }).evaluable, false);
  assert.deepEqual(errors(byId('D6-04'), ['3', '2']), ['numéro à une autre place', 'numéro à une autre place']);
  assert.deepEqual(errors(byId('D6-04'), ['2', '2']), [null, 'numéro déjà dans la rue']);
  assert.equal(say('D6-04', ['2', '2']), 'Il y a deux fois le 2. On compte les maisons : un, deux, trois.');
  assert.equal(say('D5-01', { place: 1, choice: null }), 'Écoute la règle : bleu, jaune, bleu, jaune, bleu, jaune, bleu. Ici, le bleu est à sa place.');
});

test('chaque item s’affiche à chaque phase, sans donnée manquante', () => {
  const RENDER = { select_one: 'selectOne', distribute: 'distribute', path: 'path', place_many: 'placeMany', fix_pattern: 'fixPattern', fill_row: 'fillRow' };
  for (const c of M09_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'retry', 'final', 'success']) for (const started of [false, true]) {
    const answer = phase === 'success' ? right(item) : wrong(item), live = ['first', 'retry'].includes(phase);
    const cur = { phase, optionOrder: item.options?.map(o => o.id), cardOrder: (item.scene === 'doors' ? item.zones : item.choices || item.cards)?.map(x => x.id), answers: phase === 'first' ? [] : [{ answer, ...evaluateAnswer(item, answer) }] };
    const work = { itemId: item.item_id, place: started ? item.expected?.place : null, selected: null, placements: started && item.pieces ? right(item) : {}, counts: Object.fromEntries((item.destinations || []).map(d => [d.id, started ? 1 : 0])), fill: item.scene === 'street' ? item.expected.map(x => (started ? x : null)) : [], arrows: Array(item.slots || 0).fill(started ? '→' : null) };
    const html = M09_VIEW[RENDER[item.mechanic_id]](item, cur, { challengeId: c.id, esc: String, star: '★', work, locked: () => !live, phaseClass: () => '' }), text = M09_VIEW.correctionText(item, cur) + (M09_VIEW.instruction(item, cur, work) || '');
    assert.ok(!/undefined|NaN|null|\[object/.test(html + text), `${item.item_id} ${phase}`);
    // Ce qui est écrit à l'écran : jamais de 5, et des points seulement où la fiche les prévoit.
    assert.ok(!/>5</.test(html), item.item_id);
    if (live) assert.equal(/class="m09-dots "/.test(html), !!item.dots, item.item_id);
  }
});

test('paliers, montée et démonstrations conformes à la fiche', () => {
  for (const c of M09_CHALLENGES) for (const [id, s] of Object.entries(c.skills)) {
    assert.ok(c.bank.some(i => i.skill === id), id);
    for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
    if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
  }
  for (const i of bank) assert.ok(MILA_NOTION_LABELS[i.primary_objective], i.primary_objective);
  assert.deepEqual(M09_CHALLENGES.map(c => c.climbAfter || 2), [2, 1, 1, 2, 2, 1]);
  const starts = p => playMission(p).filter(s => !s.demo).filter((s, i) => i % 3 === 0).map(s => s.item.level_code);
  for (let k = 0; k < 20; k++) assert.deepEqual(starts(freshMilaProfile()), ['P1', 'C1', 'F1', 'E1', 'K1', 'O1']);
  // Trajets réussis au château (avec beaucoup d'aide) : ils ne font sauter aucun palier.
  const p = freshMilaProfile();
  for (const target of ['une étape', 'une étape, avec flaque']) p.history.attempts.push({ mission_id: 'mila-m07', item_id: 'x', mode: 'independent_action', notion: 'esp.path', target, modality: 'manipulation', session_id: 's', at: '2026-12-30T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true });
  const tour = playMission(p).filter(s => s.challenge === 'D3');
  assert.equal(tour[0].item.level_code, 'F1');
  // L'item dont la démonstration montre la réponse attend une autre partie.
  for (let k = 0; k < 20; k++) { const seen = playMission(freshMilaProfile()).map(s => s.item.item_id); if (seen.includes('M09-D4-DEMO')) assert.ok(!seen.includes('M09-D4-04')); assert.ok(!seen.includes('M09-D6-01')); }
});

test('parties successives : tous les paliers accessibles, toujours terminables', () => {
  const p = freshMilaProfile(), reached = new Set();
  for (let k = 0; k < 30; k++) playMission(p).filter(x => !x.demo).forEach(x => reached.add(`${x.challenge} ${x.item.skill}`));
  for (const c of M09_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile(), low = new Set();
  for (let k = 0; k < 10; k++) { const s = playMission(q, () => false).filter(x => !x.demo); assert.equal(s.length, 18); s.forEach(x => low.add(`${x.challenge} ${x.item.level_code}`)); }
  for (const c of M09_CHALLENGES) assert.ok(low.has(`${c.id} R`), c.id);
});

test('bottes de fée : gagnées une fois, jamais portées toutes seules', () => {
  const p = freshMilaProfile();
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) { assert.ok(!p.rewards.equipment.fairyBoots); assert.equal(awardMilaPiece(p, MILA_M09, s.result.challengeId), true); }
  assert.ok(isMissionComplete(p, MILA_M09) && p.rewards.equipment.fairyBoots && !p.rewards.equipped.fairyBoots);
  assert.equal(awardMilaPiece(p, MILA_M09, 'D1'), false);
});

test('révision et export : exercices de M09 repris et lisibles', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 8; k++) playMission(p, () => k % 2 === 0);
  assert.equal(selectReview(p, MILA_MISSIONS).filter(x => x.missionId === 'mila-m09').length, 8);
  const items = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id.startsWith('M09'));
  assert.ok(items.length && !/undefined|\[object/.test(JSON.stringify(items)));
  const street = items.find(i => i.defi_id === 'D6' && i.reussite_premier_essai === false), door = items.find(i => i.defi_id === 'D1');
  assert.ok(street.details_selection.parties_premier_essai.some(x => x.erreur));
  assert.match(door.tentatives[0].reponse, /^porte \d/);
});

test('« avec aide » ne fait monter aucun palier, garde la pièce et passe dans l’export', () => {
  const play = alone => {
    const p = freshMilaProfile(), levels = [];
    for (let k = 0; k < 4; k++) {
      const state = startMissionSession(p, MILA_M09);
      while (!state.finished) {
        const cur = ensureCurrent(state, MILA_M09), item = findItem(MILA_M09, cur.itemId);
        assert.equal(confirmAlone(state, alone), false);
        answerCurrent(state, MILA_M09, right(item));
        assert.equal(confirmAlone(state, alone), !cur.demo);
        if (!cur.demo) levels.push(item.skill);
        const done = completeCurrent(state, p, MILA_M09);
        if (done.challengeDone) awardMilaPiece(p, MILA_M09, done.challengeId);
      }
    }
    return { p, levels: new Set(levels) };
  };
  const helped = play(false), solo = play(true);
  assert.equal([...helped.levels].filter(l => /[2-5]$/.test(l)).length, 0);
  assert.ok(solo.levels.has('C5') && solo.levels.has('O5') && solo.levels.has('F4'));
  assert.ok(isMissionComplete(helped.p, MILA_M09));
  const items = p => milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => !i.difficulte.guide_par_le_parcours);
  assert.ok(items(helped.p).every(i => i.statut === 'reussite_avec_aide' && i.aides.confirme_seul === false));
  assert.ok(items(solo.p).every(i => i.statut === 'reussite_autonome' && i.aides.confirme_seul === true));
});
