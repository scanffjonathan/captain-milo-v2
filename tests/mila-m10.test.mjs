import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { validateBank, evaluateAnswer, arrangeCards } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M10_CHALLENGES, allM10Items, shelfCount, digitOf, furnitureName } from '../src/mila/missions/m10-data.mjs';
import { M09_CHALLENGES, things } from '../src/mila/missions/m09-data.mjs';
import { THING_FILES } from '../src/mila/missions/m09-art.mjs';
import { M10_VIEW, m10Correction } from '../src/mila/missions/m10-view.mjs';
import { MILA_M10 } from '../src/mila/missions/m10.mjs';
import { computeSkills } from '../src/mila/mila-ladder.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, beginItem, confirmAlone } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, isMissionComplete, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';
import { unlockCompanion } from '../src/companions/companion.mjs';
import { COMPANION_GADGETS, companionPicture, ownedCompanionGadgets, toggleCompanionGadget, wornCompanionGadgets } from '../src/companions/companion-gadgets.mjs';
import { selectReview } from '../src/mila/mila-review.mjs';
import { milaSource, MILA_NOTION_LABELS } from '../src/feedback/export-mila.mjs';

const HERO = 'wonder-mila', bank = M10_CHALLENGES.flatMap(c => c.bank), bankOf = d => M10_CHALLENGES.find(c => c.id === d).bank;
const byId = id => allM10Items().find(i => i.item_id === `M10-${id}`);
const invert = o => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const right = i => ({ select_one: () => i.accepted_answers[0], place: () => i.accepted_answers[0], distribute: () => i.expected, place_many: () => invert(i.expected), order: () => i.expected }[i.mechanic_id])();
const wrong = i => ({
  select_one: () => i.options.map(o => o.id).find(id => id !== i.accepted_answers[0]), place: () => i.zones.map(z => z.id).find(id => id !== i.accepted_answers[0]),
  distribute: () => ({ ...i.expected, 'chambre-1': i.expected['chambre-1'] + 1 }),
  place_many: () => { const good = right(i), [first] = Object.keys(good), free = i.zones.map(z => z.id).find(z => !i.expected[z]), [a, b] = Object.entries(good); return free ? { ...good, [first]: free } : { ...good, [a[0]]: b[1], [b[0]]: a[1] }; },
  order: () => (i.fixed ? [i.expected[0], ...i.expected.slice(1).reverse()] : [...i.expected].reverse())
}[i.mechanic_id])();

const sheet = readFileSync(new URL('../docs/pedagogie/Wonder_Mila_Mission_10_La_maison_de_poupees_v1_0.md', import.meta.url), 'utf8');
const rows = Object.fromEntries(sheet.split('\n').filter(l => /^\| D\d-\d\d /.test(l)).map(l => { const c = l.split('|').slice(1, -1).map(x => x.trim().replaceAll('\'', '’')); return [c[0], c.slice(1)]; }));
const yes = i => (i.dots ? 'oui' : 'non'), plural = thing => things(thing, 2).split(' ')[1], COLORS = { r: 'rouge', b: 'bleu', j: 'jaune' }, KINDS = { C: 'chaise', L: 'lampe', S: 'coussin' };

/* `alone` : réponse de l'adulte après une réussite (true, false, ou rien). */
function playMission(profile, ok = () => true, alone) {
  const state = startMissionSession(profile, MILA_M10), seen = [];
  while (!state.finished) {
    const challenge = state.challenge.id, cur = ensureCurrent(state, MILA_M10), item = findItem(MILA_M10, cur.itemId), good = cur.demo || ok(item);
    answerCurrent(state, MILA_M10, good ? right(item) : wrong(item));
    assert.equal(cur.phase, good ? 'success' : 'correction', item.item_id);
    if (!good) { retryCurrent(state); answerCurrent(state, MILA_M10, right(item)); }
    if (alone !== undefined) confirmAlone(state, alone);
    seen.push({ challenge, item, demo: cur.demo, result: completeCurrent(state, profile, MILA_M10) });
  }
  return seen;
}

test('banques M10 valides et identiques aux lignes de la fiche', () => {
  assert.deepEqual(validateBank(allM10Items()), []);
  assert.equal(bank.length, 153);
  assert.deepEqual(bank.map(i => i.item_id.slice(4)), Object.keys(rows));
  for (const i of bank) {
    const id = i.item_id.slice(4), r = rows[id], d = id.slice(0, 2);
    assert.equal(r[0], i.level_code, id);
    if (d === 'D1') assert.deepEqual([Object.values(i.expected).join(' ; '), yes(i), `${i.reserve} ${plural(i.object)}`, String(i.reserve - sum(i.expected))], r.slice(1), id);
    if (d === 'D2') assert.deepEqual([`${i.cols} × ${i.rows}`, 'à gauche', i.object, '—'], r.slice(1), id);
    if (d === 'D3') assert.deepEqual([i.parent_instruction, i.model ? String(i.model) : '—', i.options.map(o => o.count).join(', '), i.tricky ? 'oui' : 'non', String(shelfCount(i.accepted_answers[0]))], r.slice(1), id);
    if (d === 'D4') {
      const where = i.furniture ? `${furnitureName(i.furniture)} : ligne ${i.accepted_answers[0].at(-1)}` : Object.entries(right(i)).map(([x, z]) => `${furnitureName(x)} : ligne ${z.at(-3)}, colonne ${z.at(-1)}`).join(' ; ');
      assert.deepEqual([i.rows.map(c => COLORS[c]).join(', '), i.columns.map(c => KINDS[c]).join(', ') || '—', (i.furniture ? [i.furniture] : i.pieces.map(p => p.id)).map(furnitureName).join(', '), where], r.slice(1), id);
    }
    if (d === 'D5') assert.deepEqual([i.object, i.parent_instruction, i.pictures.join(', '), i.fixed ? 'oui' : 'non', i.stranger || '—', i.expected.join('-')], r.slice(1), id);
    if (d === 'D6') assert.deepEqual([things(i.object, i.from).replace(/^\S+/, i.from), i.change > 0 ? 'un de plus' : 'un de moins', i.parent_instruction, i.options.map(o => digitOf(o.id)).join(', '), yes(i), String(digitOf(i.accepted_answers[0]))], r.slice(1), id);
  }
});

test('règles de construction : 4 au plus, vrai reste, modèles différents, une case par meuble', () => {
  for (const i of allM10Items()) {
    const shown = [...(i.parts && i.reserve ? Object.values(i.expected) : []), ...(i.options || []).map(o => o.count || digitOf(o.id)), i.model || 1, i.from || 1];
    assert.ok(shown.every(n => n >= 1 && n <= 4), i.item_id);
    if (i.options) assert.ok(i.options.length >= 3 || i.level_code === 'R', i.item_id);
  }
  for (const i of bank) { assert.equal(!!i.dots, ['N2', 'R'].includes(i.level_code) && ['D1', 'D6'].includes(i.item_id.slice(4, 6)), i.item_id); if (i.dots) assert.ok(!/digit/.test(i.primary_objective), i.item_id); }
  for (const i of bankOf('D1')) assert.ok(i.reserve - sum(i.expected) >= 3, i.item_id);
  for (const code of ['P2', 'P3', 'P4', 'P5', 'P6', 'R']) { const list = bankOf('D2').filter(i => i.level_code === code).map(i => `${i.cols}${i.rows}${i.object.split(', ').sort()}`); assert.equal(new Set(list).size, list.length, code); }
  for (const i of bankOf('D4').filter(x => x.pieces)) for (const p of i.pieces) assert.equal(i.zones.filter(z => z.kind === p.id).length, 1, i.item_id);
  for (const i of bankOf('D6')) assert.equal(digitOf(i.accepted_answers[0]), i.from + i.change, i.item_id);
  for (const f of [...['danseuse', 'pirate', 'astronaute', 'jardinier', 'princesse', 'plante', 'introduction', 'puzzle'].map(x => `m10/${x}`), ...bankOf('D5').flatMap(i => i.cards.map(c => `m10/${c.picture}`)), THING_FILES.tasse, THING_FILES.assiette]) assert.ok(existsSync(new URL(`../public/mila/${f}.webp`, import.meta.url)), f);
});

test('présentation : chiffres jamais dans l’ordre, histoire jamais donnée rangée', () => {
  for (const i of bankOf('D6')) for (let k = 0; k < 20; k++) { const { optionOrder } = beginItem({ prevCorrectIndex: null }, i, Math.random); assert.equal(optionOrder.length, i.options.length); assert.notDeepEqual(optionOrder, [...optionOrder].sort(), i.item_id); }
  for (const i of bankOf('D5')) for (let k = 0; k < 10; k++) { const order = arrangeCards(i); assert.equal(order.length, i.cards.length - (i.fixed ? 1 : 0)); if (!i.fixed) assert.notDeepEqual(order.slice(0, i.expected.length), i.expected, i.item_id); }
});

test('réponses jugées partie par partie, écart expliqué', () => {
  const errors = (id, a) => evaluateAnswer(byId(id), a).relations.map(r => r.error), say = (id, a) => { const i = byId(id); return m10Correction(i, { answer: a, ...evaluateAnswer(i, a) }); };
  assert.equal(say('D1-02', { 'chambre-1': 2 }), 'C’est un 3. Tu as mis deux livres, il en manque un.');
  assert.deepEqual(evaluateAnswer(byId('D1-14'), { 'chambre-1': 1 }).relations.map(r => r.correct), [true, null]);
  // Gauche et droite inversées, à part d'une place voisine et d'une erreur d'étage.
  assert.deepEqual(errors('D2-34', { danseuse: 'place-C1', pirate: 'place-A1' }), ['gauche et droite inversées', 'gauche et droite inversées']);
  assert.deepEqual(errors('D2-34', { danseuse: 'place-A1', pirate: 'place-B1' }), [null, 'place voisine']);
  assert.deepEqual(errors('D2-16', { danseuse: 'place-B1', pirate: 'place-B2' }), ['gauche et droite inversées', null]);
  assert.deepEqual(errors('D2-16', { danseuse: 'place-A2', pirate: 'place-A1' }), ['haut et bas inversés', 'autre étage et autre côté']);
  assert.equal(say('D2-35', { astronaute: 'place-A1', princesse: 'place-C1' }), 'La princesse est au milieu. Ici aussi.');
  assert.equal(say('D2-16', { danseuse: 'place-B1', pirate: 'place-B2' }), 'La danseuse est en haut, à côté de la plante. Ici aussi.');
  assert.equal(evaluateAnswer(byId('D2-34'), { danseuse: 'place-A1' }).evaluable, false);
  assert.equal(say('D3-05', 'etagere-4'), 'Regarde ce qui dépasse. Là, il y a quatre livres. Ici, il y a un livre : c’est là qu’il y en a le moins.');
  assert.equal(say('D3-16', 'etagere-1'), 'Là, il y a une tasse. Deux tasses en haut, deux ici : il y en a autant.');
  assert.deepEqual([errors('D4-01', { Lj: 'case-2-2' }), errors('D4-01', { Lj: 'case-1-1' }), errors('D4-01', { Lj: 'case-2-1' })], [['couleur'], ['sorte'], ['couleur et sorte']]);
  assert.equal(say('D4-01', { Lj: 'case-2-2' }), 'La lampe jaune va sur la ligne jaune.');
  assert.equal(say('D4-02', { Sr: 'case-2-1' }), 'Le coussin rouge va avec les coussins.');
  assert.deepEqual(errors('D5-13', ['1', 'extra', '3', '4']), [null, 'image d’une autre histoire', null, null]);
  assert.match(say('D5-13', ['1', 'extra', '3', '4']), /^Cette image vient d’une autre histoire\. D’abord /);
  assert.equal(evaluateAnswer(byId('D5-13'), ['1', '2', '3']).evaluable, false);
  assert.equal(evaluateAnswer(byId('D5-13'), ['1', '2', '3', '4']).correct, true);
  assert.equal(say('D6-05', 'chiffre-3'), 'Avant, il y en avait trois. On en a enlevé un. On compte : un, deux. C’est le 2.');
  assert.equal(say('D6-05', 'chiffre-1'), 'Ça, c’est le 1. On compte : un, deux. C’est le 2.');
});

test('chaque item s’affiche à chaque phase, sans donnée manquante ni aide au premier essai', () => {
  const RENDER = { select_one: 'selectOne', distribute: 'distribute', place_many: 'placeMany', place: 'place', order: 'order' };
  for (const c of M10_CHALLENGES) for (const item of [...c.demo, ...c.bank]) for (const phase of ['first', 'correction', 'retry', 'final', 'success']) for (const started of [false, true]) {
    const answer = phase === 'success' ? right(item) : wrong(item), live = ['first', 'retry'].includes(phase), chosen = item.pieces?.[0].id;
    const cur = { phase, optionOrder: item.options?.map(o => o.id), cardOrder: (item.pieces || item.cards)?.map(x => x.id), answers: phase === 'first' ? [] : [{ answer, ...evaluateAnswer(item, answer) }] };
    const work = { itemId: item.item_id, selected: started ? chosen : null, changed: started, placements: {}, counts: Object.fromEntries((item.destinations || []).map(d => [d.id, started ? 1 : 0])) };
    const html = M10_VIEW[RENDER[item.mechanic_id]](item, cur, { challengeId: c.id, esc: String, star: '★', work, row: item.expected?.map?.(x => (started ? x : null)), slotId: n => `s${n}`, reserve: x => x, shownZone: null, locked: () => !live, phaseClass: () => '' }), text = M10_VIEW.correctionText(item, cur);
    assert.ok(!/undefined|NaN|null|\[object/.test(html + text), `${item.item_id} ${phase}`);
    assert.ok(!/>5</.test(html), item.item_id);
    if (live && ['D1', 'D6'].includes(c.id)) assert.equal(/class="m09-dots/.test(html), !!item.dots, item.item_id);
    if (live && item.pieces) assert.equal(/is-lit|lit-line/.test(html), phase === 'retry' && started, `${item.item_id} ${phase}`);
    // D6 : aucun chiffre ne répond avant que la main ait été touchée.
    if (live && item.change) assert.equal(/data-m01-option/.test(html), started, item.item_id);
  }
});

test('paliers : deux réussites « toute seule », rien de gagné par les missions 1 à 8', () => {
  for (const c of M10_CHALLENGES) for (const [id, s] of Object.entries(c.skills)) {
    assert.ok(c.bank.some(i => i.skill === id), id);
    for (const other of [...(s.requires || []), ...(s.fallback || [])]) assert.ok(c.skills[other], other);
    if (s.demo) assert.ok(c.demo.some(d => d.item_id === s.demo), s.demo);
  }
  for (const i of bank) assert.ok(MILA_NOTION_LABELS[i.primary_objective], i.primary_objective);
  assert.ok(M10_CHALLENGES.every(c => !c.climbAfter));
  // Toutes les notions de M10 réussies partout ailleurs, sans « toute seule » : départ inchangé.
  const p = freshMilaProfile();
  for (const m of MILA_MISSIONS.slice(0, 9)) for (const i of bank) for (let k = 0; k < 2; k++) p.history.attempts.push({ mission_id: m.id, challenge_id: 'D2', item_id: 'x', mode: 'independent_action', notion: i.primary_objective, target: i.target, modality: i.mechanic_id === 'select_one' ? 'recognition' : 'manipulation', session_id: 's', at: '2026-12-30T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true, first_relations: [{ ref: 'quantité 4', correct: true }] });
  const first = {}; for (const s of playMission(p)) if (!s.demo) first[s.challenge] ||= s.item.level_code;
  assert.deepEqual(first, { D1: 'N1', D2: 'P2', D3: 'C1', D4: 'A1', D5: 'S1', D6: 'U1' });
});

test('colis de M09 réussis « toute seule » : ils comptent pour N1 et N3, jamais avec aide', () => {
  const start = (ids, alone) => {
    const p = freshMilaProfile(), parcels = M09_CHALLENGES[1].bank;
    for (const id of ids) { const i = parcels.find(x => x.item_id === `M09-${id}`); p.history.attempts.push({ mission_id: 'mila-m09', challenge_id: 'D2', item_id: i.item_id, mode: i.mode, notion: i.primary_objective, target: i.target, modality: 'manipulation', session_id: 's', at: '2027-01-02T10:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true, first_relations: evaluateAnswer(i, i.expected).relations, alone, ...(alone ? {} : { parent_help: true }) }); }
    return computeSkills(p, MILA_M10, M10_CHALLENGES[0]).skills;
  };
  assert.deepEqual([start(['D2-01', 'D2-02'], true).N1.functional, start(['D2-01', 'D2-02'], true).N3.functional], [true, false]);
  assert.equal(start(['D2-15', 'D2-16'], true).N3.functional, true);
  assert.equal(start(['D2-11', 'D2-12'], true).N3.functional, false);
  assert.equal(start(['D2-01', 'D2-02', 'D2-15', 'D2-16'], false).N1.functional, false);
});

test('« avec aide » ne fait monter aucun palier ; seule, tous les paliers s’ouvrent', () => {
  const helped = freshMilaProfile(), low = new Set();
  for (let k = 0; k < 5; k++) playMission(helped, () => true, false).filter(s => !s.demo).forEach(s => low.add(s.item.level_code));
  assert.deepEqual([...low].sort(), ['A1', 'C1', 'N1', 'P2', 'S1', 'U1']);
  const p = freshMilaProfile(), reached = new Set();
  for (let k = 0; k < 40; k++) playMission(p, () => true, true).filter(x => !x.demo).forEach(x => reached.add(`${x.challenge} ${x.item.skill}`));
  for (const c of M10_CHALLENGES) for (const [id, def] of Object.entries(c.skills)) assert.equal(reached.has(`${c.id} ${id}`), !def.reserve, `${c.id} ${id}`);
  const q = freshMilaProfile(), fallback = new Set();
  for (let k = 0; k < 10; k++) { const s = playMission(q, () => false).filter(x => !x.demo); assert.equal(s.length, 18); s.forEach(x => fallback.add(`${x.challenge} ${x.item.level_code}`)); }
  for (const c of M10_CHALLENGES) assert.ok(fallback.has(`${c.id} R`), c.id);
  for (let k = 0; k < 20; k++) assert.equal(playMission(q, () => Math.random() < .5).filter(s => !s.demo).length, 18);
});

test('selle étoilée : gagnée une fois, jamais portée toute seule, avec le collier dans les six poses', () => {
  const p = freshMilaProfile(); unlockCompanion(p, HERO);
  for (const s of playMission(p, () => false)) if (s.result.challengeDone) { assert.deepEqual(ownedCompanionGadgets(p, HERO), []); assert.equal(awardMilaPiece(p, MILA_M10, s.result.challengeId), true); }
  assert.ok(isMissionComplete(p, MILA_M10));
  assert.deepEqual([ownedCompanionGadgets(p, HERO), wornCompanionGadgets(p, HERO)], [['starSaddle'], []]);
  assert.equal(awardMilaPiece(p, MILA_M10, 'D1'), false);
  p.rewards.companion.equipment.bell = true;
  toggleCompanionGadget(p, HERO, 'bell'); toggleCompanionGadget(p, HERO, 'starSaddle');
  assert.deepEqual(wornCompanionGadgets(p, HERO).sort(), ['bell', 'starSaddle']);
  assert.match(companionPicture(p, HERO, 'x'), /L1\.webp/);
  for (let k = 1; k <= 6; k++) assert.ok(COMPANION_GADGETS.starSaddle.drawn(`L${k}`).every(g => Number.isFinite(g.x) && g.parts.length));
});

test('révision et export : exercices de M10 repris et lisibles', () => {
  const p = freshMilaProfile();
  for (let k = 0; k < 8; k++) playMission(p, () => k % 2 === 0, true);
  assert.equal(selectReview(p, MILA_MISSIONS).filter(x => x.missionId === 'mila-m10').length, 8);
  const items = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id.startsWith('M10'));
  assert.ok(items.length && !/undefined|\[object/.test(JSON.stringify(items)));
  const failed = d => items.find(i => i.defi_id === d && i.reussite_premier_essai === false && i.details_selection);
  for (const d of ['D1', 'D2', 'D4', 'D5']) assert.ok(failed(d).details_selection.parties_premier_essai.some(x => x.erreur), d);
  assert.ok(items.some(i => i.aides.confirme_seul === true));
});

test('« Les poupées » : les anciens essais avec le modèle au-dessus restent lisibles, sans ouvrir de palier', () => {
  const d2 = M10_CHALLENGES.find(c => c.id === 'D2'), p = freshMilaProfile();
  assert.deepEqual(d2.retired.map(i => i.item_id), ['M10-D2-01', 'M10-D2-02', 'M10-D2-03', 'M10-D2-04', 'M10-D2-05']);
  assert.ok(!d2.bank.some(i => d2.retired.some(r => r.item_id === i.item_id) || /haut|bas/.test(i.parent_instruction)));
  for (const i of d2.retired) p.history.attempts.push({ mission_id: 'mila-m10', challenge_id: 'D2', item_id: i.item_id, mode: i.mode, notion: i.primary_objective, target: i.target, modality: 'manipulation', session_id: 's', at: '2027-01-01T18:00:00Z', outcome: 'completed', status: 'autonomous', first_correct: true, first_answer: i.expected, alone: true });
  const { P2 } = computeSkills(p, MILA_M10, d2).skills;
  assert.deepEqual([P2.open, P2.functional, P2.seen], [true, false, 0]);
  assert.equal(playMission(p).find(s => s.challenge === 'D2' && !s.demo).item.level_code, 'P2');
  const old = milaSource(p, { missions: MILA_MISSIONS }).items.filter(i => i.item_id === 'M10-D2-01');
  assert.equal(old.length, 1); assert.ok(!/undefined/.test(JSON.stringify(old)));
});
