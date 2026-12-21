import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBank, arrangeOptions, correctIndex, computeNotionStates } from '../src/mila/mila-engine.mjs';
import { freshMilaProfile } from '../src/mila/mila-profile.mjs';
import { M02_CHALLENGES, allM02Items, relationOf, nextInPattern } from '../src/mila/missions/m02-data.mjs';
import { MILA_M02 } from '../src/mila/missions/m02.mjs';
import { MILA_M01 } from '../src/mila/missions/m01.mjs';
import { d4Zones, d5Zones } from '../src/mila/missions/m02-art.mjs';
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, pickItem, demoNeeded } from '../src/mila/mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const seq = values => { let i = 0; return () => values[i++ % values.length]; };
const opts = { rng: seq([0.1, 0.7, 0.4, 0.9]), perChallenge: 3 };
const right = item => item.accepted_answers[0];
const wrong = item => (item.mechanic_id === 'place' ? item.zones : item.options).map(o => o.id).find(id => !item.accepted_answers.includes(id));
const byId = id => allM02Items().find(i => i.item_id === id);

function play(state, profile, how = 'ok') {
  const cur = ensureCurrent(state, MILA_M02, opts);
  const item = findItem(MILA_M02, cur.itemId);
  if (how === 'ok') answerCurrent(state, MILA_M02, right(item));
  else {
    answerCurrent(state, MILA_M02, wrong(item));
    retryCurrent(state);
    answerCurrent(state, MILA_M02, how === 'ko' ? right(item) : wrong(item));
  }
  return { item, result: completeCurrent(state, profile, MILA_M02, opts) };
}
/* Avance jusqu'au défi voulu en réussissant tout. */
function reach(state, p, challengeId) {
  let guard = 0;
  while (state.challenge.id !== challengeId && guard++ < 60) play(state, p);
}

test('banques M02 conformes à la fiche : valides, identifiants M02-, sans fixture', () => {
  assert.deepEqual(validateBank(allM02Items()), []);
  assert.deepEqual(M02_CHALLENGES.map(c => c.id), ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']);
  assert.deepEqual(M02_CHALLENGES.map(c => c.bank.length), [12, 12, 13, 12, 12, 11]);
  assert.deepEqual(M02_CHALLENGES.map(c => c.mechanic), ['select_one', 'select_one', 'select_one', 'place', 'place', 'select_one']);
  assert.deepEqual(M02_CHALLENGES.map(c => c.items), [3, 3, 3, 4, 3, 3]); // 19 items
  assert.ok(allM02Items().every(i => i.item_id.startsWith('M02-') && !i.fixture && i.content_version === 1));
  assert.ok(MILA_MISSIONS.includes(MILA_M02) && MILA_MISSIONS.includes(MILA_M01));
  assert.equal(MILA_M02.gadget, 'wand');
  assert.notEqual(MILA_M02.gadget, MILA_M01.gadget);
  // Aucune consigne ni option ne demande de lire un chiffre.
  assert.ok(allM02Items().every(i => !/\d/.test(i.parent_instruction) && (i.options || i.zones).every(o => !/\d/.test(o.label || ''))));
});

test('D1 : une seule bonne carte ; N1 même orientation, N2 même côté et orientation inversée', () => {
  for (const item of M02_CHALLENGES[0].bank) {
    const wanted = item.primary_objective === 'esp.front' ? 'front' : 'behind';
    assert.deepEqual(item.options.filter(o => relationOf(o.facing, o.mobileSide) === wanted).map(o => o.id), item.accepted_answers, item.item_id);
    const [a, b] = item.options;
    if (item.level_code === 'N2') { assert.equal(a.mobileSide, b.mobileSide); assert.notEqual(a.facing, b.facing); }
    else { assert.equal(a.facing, b.facing); assert.notEqual(a.mobileSide, b.mobileSide); }
  }
  assert.equal(right(byId('M02-D1-07')), 'cardG');
  assert.equal(right(byId('M02-D1-08')), 'cardD');
  assert.equal(right(byId('M02-D1-09')), 'cardD');
  assert.equal(right(byId('M02-D1-10')), 'cardG');
  assert.equal(byId('M02-D1-03').parent_instruction, 'Montre-moi l’image où le chat est derrière le poney.');
  // Les deux orientations sont présentes au niveau N1.
  assert.deepEqual(new Set(M02_CHALLENGES[0].bank.filter(i => i.level_code === 'N1').map(i => i.layout)), new Set(['G', 'D']));
});

test('D2, D3, D5, D6 : réponses et consignes de la fiche', () => {
  assert.equal(right(byId('M02-D2-03')), 'inside');
  assert.equal(byId('M02-D2-04').parent_instruction, 'Montre-moi le lapin en dehors du panier.');
  assert.equal(byId('M02-D2-07').near, true);
  assert.equal(right(byId('M02-D3-03')), 'n3');
  assert.deepEqual(byId('M02-D3-07').options.map(o => o.count), [1, 2, 3]);
  assert.equal(byId('M02-D3-10').layout, 'transfer');
  assert.ok(!byId('M02-D3-12').options.some(o => o.count === 3)); // R : jamais 3
  assert.equal(byId('M02-D3-02').parent_instruction, 'Montre-moi le groupe où il y a deux canetons.');
  assert.deepEqual(byId('M02-D5-07').zones.map(z => z.id), ['on', 'under', 'next']);
  assert.equal(byId('M02-D5-04').parent_instruction, 'Mets le chat sous la table.');
  assert.ok(M02_CHALLENGES[4].bank.every(i => !/au-dessus/.test(i.correction)));
  const fiche = ['rouge', 'jaune', 'bleu', 'vert', 'jaune', 'vert', 'jaune', 'rouge', 'vert', 'bleu', 'jaune'];
  assert.deepEqual(M02_CHALLENGES[5].bank.map(right), fiche);
  assert.ok(M02_CHALLENGES[5].bank.every(i => nextInPattern(i.sequence) === right(i) && i.options.length === (i.level_code === 'N2' ? 3 : 2)));
  assert.ok(M02_CHALLENGES[5].bank.every(i => i.parent_instruction === 'Quel fanion vient juste après ? Montre-moi celui qui manque.'));
});

test('zones de dépôt : larges, distinctes, sans chevauchement, côté de la tête pour « devant »', () => {
  const overlap = (a, b) => a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height;
  for (const item of [...M02_CHALLENGES[3].bank, ...M02_CHALLENGES[4].bank]) {
    const zones = item.landmark !== undefined ? d4Zones(item) : d5Zones(item);
    assert.equal(zones.length, item.zones.length);
    for (const z of zones) assert.ok(z.width > 15 && z.height > 15 && z.left >= 0 && z.left + z.width <= 100.5, item.item_id);
    for (let i = 0; i < zones.length; i++) for (let j = i + 1; j < zones.length; j++) assert.ok(!overlap(zones[i], zones[j]), `${item.item_id} ${zones[i].id}/${zones[j].id}`);
    if (item.facing) {
      const front = zones.find(z => z.id === 'front');
      assert.equal(front.left > 50, item.facing === 'D', item.item_id); // tête à droite → devant à droite
    }
  }
});

test('mélange v1.5 : la bonne position peut se répéter d’un item à l’autre', () => {
  const item = byId('M02-D2-01');
  const positions = [0.1, 0.1, 0.9, 0.9].map(r => correctIndex(item, arrangeOptions(item, { rng: () => r })));
  assert.equal(positions[0], positions[1]);
  assert.notEqual(positions[1], positions[2]);
});

test('parcours complet : 19 items, D4 en deux sous-séries, démos non créditées, pièces et baguette', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M02);
  const evaluated = {};
  let guard = 0;
  while (!state.finished && guard++ < 80) {
    const { item, result } = play(state, p);
    if (item.mode !== 'discovery') (evaluated[item.item_id.split('-')[1]] ||= []).push(item);
    if (result.challengeDone) awardMilaPiece(p, MILA_M02, result.challengeId);
  }
  assert.ok(state.finished);
  assert.equal(Object.values(evaluated).flat().length, 19);
  assert.deepEqual(Object.fromEntries(Object.entries(evaluated).map(([k, v]) => [k, v.length])), { D1: 3, D2: 3, D3: 3, D4: 4, D5: 3, D6: 3 });
  // Profil neuf : démonstrations des relations nouvelles, la seconde de D4 juste avant les dedans/dehors.
  const order = p.history.attempts.map(a => a.item_id);
  const demos = p.history.attempts.filter(a => a.mode === 'discovery');
  assert.deepEqual(demos.map(a => a.item_id), ['M02-D1-DEMO-01', 'M02-D2-DEMO-01', 'M02-D3-DEMO-01', 'M02-D4-DEMO-01', 'M02-D4-DEMO-02', 'M02-D6-DEMO-01']);
  assert.ok(demos.every(a => a.status === 'guided'));
  assert.equal(order.indexOf('M02-D4-DEMO-02'), order.indexOf(evaluated.D4[1].item_id) + 1);
  assert.deepEqual(evaluated.D4.map(i => i.primary_objective).slice(0, 2).sort(), ['esp.behind', 'esp.front']);
  assert.deepEqual(evaluated.D4.map(i => i.primary_objective).slice(2).sort(), ['esp.inside', 'esp.outside']);
  for (const [c, pair] of [['D1', ['esp.behind', 'esp.front']], ['D2', ['esp.inside', 'esp.outside']], ['D5', ['esp.on', 'esp.under']]]) {
    assert.deepEqual([...new Set(evaluated[c].map(i => i.primary_objective))].sort(), pair, c);
  }
  assert.equal(new Set(evaluated.D3.map(i => i.target)).size, 3); // 1, 2 et 3
  const ids = p.history.attempts.map(a => a.item_id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(missionRewards(p, MILA_M02.id).pieces, ['D1', 'D2', 'D3', 'D4', 'D5', 'D6']);
  assert.equal(p.rewards.equipment.wand, true);
  assert.equal(p.rewards.equipment.tiara, undefined); // M01 non touchée
  // Relations désormais observées : plus de démonstration à la partie suivante.
  const again = startMissionSession(p, MILA_M02);
  assert.equal(ensureCurrent(again, MILA_M02, opts).demo, false);
});

test('démonstration seulement pour une relation non fonctionnelle, jamais pour la mécanique seule', () => {
  const p = freshMilaProfile();
  const demo = M02_CHALLENGES[0].demo[0];
  assert.equal(demoNeeded(p, demo), true);
  // Une réussite autonome sur « devant » ne suffit pas : « derrière » reste nouvelle.
  const at = '2026-12-21T10:00:00.000Z';
  const ok = (notion, modality) => ({ track: 'wonder-mila', notion, target: 'recognize', modality, item_id: `x-${notion}`, outcome: 'completed', status: 'autonomous', first_correct: true, at, session_id: 's' });
  p.history.attempts.push(ok('esp.front', 'recognition'));
  assert.equal(demoNeeded(p, demo), true);
  p.history.attempts.push(ok('esp.behind', 'recognition'));
  assert.equal(demoNeeded(p, demo), false);
  // La reconnaissance ne dispense pas de la démonstration de placement (autre modalité).
  assert.equal(demoNeeded(p, M02_CHALLENGES[3].demo[0]), true);
});

test('erreurs : second essai guidé, repli après deux erreurs sur la même cible, pièce quand même', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M02);
  reach(state, p, 'D6');
  if (ensureCurrent(state, MILA_M02, opts).demo) play(state, p);
  play(state, p, 'ko');
  const a1 = p.history.attempts.at(-1);
  assert.equal(a1.first_correct, false);
  assert.equal(a1.revealing_help, true);
  play(state, p, 'koko');
  assert.equal(state.challenge.level, 'R');
  const { item, result } = play(state, p);
  assert.equal(item.level_code, 'R');
  assert.equal(p.history.attempts.at(-1).fallback, true);
  assert.ok(result.challengeDone && result.missionDone);
  const s = computeNotionStates(p.history.attempts)['mot.continue|pattern=AB|recognition'];
  assert.ok(s.guided >= 1);
});

test('montée N2 après deux réussites autonomes de la même cible ; T proposé avec N2', () => {
  const p = freshMilaProfile();
  const state = startMissionSession(p, MILA_M02);
  reach(state, p, 'D6');
  if (ensureCurrent(state, MILA_M02, opts).demo) play(state, p);
  play(state, p); play(state, p);
  assert.equal(ensureCurrent(state, MILA_M02, opts).itemId.includes('M02-D6-'), true);
  assert.equal(findItem(MILA_M02, state.current.itemId).level_code, 'N2');
  // D3 : une quantité au niveau N2 donne accès aux dispositions de transfert T.
  const s2 = startMissionSession(freshMilaProfile(), MILA_M02);
  s2.challengeIndex = 2; s2.challenge = { ...s2.challenge, id: 'D3', evaluated: [], demoQueue: [], levels: { '["num.count","n=3","recognition"]': { level: 'N2', ok: 0, errors: 0 } }, fallbackKey: null };
  const seen = new Set();
  for (let k = 0; k < 40; k++) seen.add(pickItem(s2, MILA_M02, { rng: () => k / 40 }).item_id);
  assert.ok(seen.has('M02-D3-10') && seen.has('M02-D3-07'));
});
