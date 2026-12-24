import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANION_GADGETS } from '../src/companions/companion-gadgets.mjs';
import { freshMilaProfile, awardMilaPiece, toggleMilaGadget, completeMilaPuzzle, loadMilaProfile, saveMilaProfile, MILA_STORAGE_KEY, MILA_GADGETS, MILA_SHELVES, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const mission = { id: 'mila.test', challenges: [{ id: 'A' }, { id: 'B' }, { id: 'C' }], gadget: 'tiara' };
const memory = () => { const data = {}; return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v; }, data }; };

test('une pièce par défi, sans doublon ni défi inconnu', () => {
  const p = freshMilaProfile();
  assert.equal(awardMilaPiece(p, mission, 'A'), true);
  assert.equal(awardMilaPiece(p, mission, 'A'), false);
  assert.equal(awardMilaPiece(p, mission, 'Z'), false);
  assert.deepEqual(p.rewards.missions['mila.test'].pieces, ['A']);
});

test('le gadget se débloque quand tous les défis sont cumulés, sur plusieurs tentatives', () => {
  const p = freshMilaProfile();
  awardMilaPiece(p, mission, 'A'); awardMilaPiece(p, mission, 'B');
  assert.equal(!!p.rewards.equipment.tiara, false);
  assert.equal(completeMilaPuzzle(p, mission), false);
  awardMilaPiece(p, mission, 'C');
  assert.equal(p.rewards.equipment.tiara, true);
  assert.equal(completeMilaPuzzle(p, mission), true);
  // Gagné mais pas porté : l'équipement se fait seulement dans le repaire.
  assert.deepEqual(p.rewards.equipped, {});
});

test('seul un gadget gagné peut être équipé ou retiré', () => {
  const p = freshMilaProfile();
  assert.equal(toggleMilaGadget(p, 'wand'), false);
  assert.equal(p.rewards.equipped.wand, undefined);
  p.rewards.equipment.wand = true;
  assert.equal(toggleMilaGadget(p, 'wand'), true);
  assert.equal(toggleMilaGadget(p, 'wand'), false);
});

test('le profil de Mila est séparé et résiste à une sauvegarde absente ou corrompue', () => {
  const s = memory();
  assert.deepEqual(loadMilaProfile(s).rewards.missions, {});
  s.setItem(MILA_STORAGE_KEY, '{oups');
  assert.deepEqual(loadMilaProfile(s).rewards.equipment, {});
  const p = freshMilaProfile(); p.rewards.equipment.wand = true; saveMilaProfile(p, s);
  assert.equal(loadMilaProfile(s).rewards.equipment.wand, true);
  assert.equal(MILA_STORAGE_KEY === 'captain-milo-profile-v1', false);
});

test('les missions déclarées utilisent des gadgets connus et des défis uniques', () => {
  for (const m of MILA_MISSIONS) {
    // La mission 6 fait gagner la licorne, la 7 un gadget pour elle : une seule récompense par mission.
    assert.equal([m.gadget, m.companion, m.companionGadget].filter(Boolean).length, 1, m.id);
    assert.ok(m.companion || MILA_GADGETS[m.gadget] || COMPANION_GADGETS[m.companionGadget], m.id);
    assert.equal(new Set(m.challenges.map(c => c.id)).size, m.challenges.length);
  }
});

test('chaque gadget a sa place dans l’armoire, la tête en haut', () => {
  assert.equal(MILA_SHELVES[0], 'head');
  for (const [id, gadget] of Object.entries(MILA_GADGETS)) assert.ok(MILA_SHELVES.includes(gadget.shelf), id);
  assert.equal(MILA_GADGETS.tiara.shelf, 'head');
});
