import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SLOTS, MILO_GADGETS, toggleGadget, keepOnePerSlot } from '../src/gadget-slots.mjs';
import { MILA_GADGETS, freshMilaProfile, loadMilaProfile, saveMilaProfile } from '../src/mila/mila-rewards.mjs';
import { COMPANION_GADGETS } from '../src/companions/companion-gadgets.mjs';
import { COMPANION_SHELVES, companionClosetHtml } from '../src/companions/companion-closet.mjs';
import { unlockCompanion, setCompanionName, getCompanion } from '../src/companions/companion.mjs';

const G = { bandana: { slot: 'head' }, helmet: { slot: 'head' }, cape: { slot: 'back' } };

test('chaque gadget déclare son endroit du corps, et chaque endroit a son étagère chez l’animal', () => {
  for (const [id, g] of Object.entries({ ...MILO_GADGETS, ...MILA_GADGETS, ...COMPANION_GADGETS })) assert.ok(SLOTS.includes(g.slot), id);
  for (const g of Object.values(COMPANION_GADGETS)) assert.ok(COMPANION_SHELVES.flat().includes(g.slot));
  const buttons = [...readFileSync(new URL('../src/main.js', import.meta.url), 'utf8').matchAll(/data-gadget="(\w+)"/g)].map(m => m[1]);
  assert.ok(buttons.length >= 5);
  for (const id of buttons) assert.ok(MILO_GADGETS[id], id);
});

test('mettre un gadget range celui du même endroit, sans le perdre ni toucher aux autres', () => {
  const r = { equipment: { bandana: true, helmet: true, cape: true }, equipped: { bandana: true, cape: true } };
  assert.equal(toggleGadget(r, G, 'helmet'), true);
  assert.deepEqual(r, { equipment: { bandana: true, helmet: true, cape: true }, equipped: { bandana: false, helmet: true, cape: true } });
  assert.equal(toggleGadget(r, G, 'helmet'), false);
  assert.equal(r.equipped.bandana, false);
  assert.equal(toggleGadget({ equipment: {}, equipped: {} }, G, 'helmet'), false);
});

test('ancien profil avec deux gadgets au même endroit : un seul reste porté, tous restent gagnés', () => {
  const r = { equipment: { bandana: true, helmet: true, cape: true }, equipped: { bandana: true, helmet: true, cape: true } };
  assert.equal(keepOnePerSlot(r, G), true);
  assert.deepEqual(r.equipped, { bandana: false, helmet: true, cape: true });
  assert.deepEqual(r.equipment, { bandana: true, helmet: true, cape: true });
  assert.equal(keepOnePerSlot(r, G), false);
  assert.equal(keepOnePerSlot(undefined, G), false);
  // Les cinq gadgets actuels de Mila tiennent ensemble : rien ne lui est retiré.
  const store = new Map(), s = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }, p = freshMilaProfile();
  for (const id of ['tiara', 'wand', 'starCape', 'fairyBracelet', 'pearlNecklace']) p.rewards.equipment[id] = p.rewards.equipped[id] = true;
  saveMilaProfile(p, s);
  assert.deepEqual(loadMilaProfile(s).rewards.equipped, p.rewards.equipped);
});

test('armoire de l’animal : absente sans animal, vide au début, puis gadget sur son étagère', () => {
  const p = freshMilaProfile(), hero = 'wonder-mila';
  assert.equal(companionClosetHtml(p, hero), '');
  unlockCompanion(p, hero); setCompanionName(p, hero, 'Étoile');
  assert.match(companionClosetHtml(p, hero), /Étoile/);
  assert.doesNotMatch(companionClosetHtml(p, hero), /data-companion-gadget/);
  getCompanion(p, hero).equipment.bell = true;
  assert.match(companionClosetHtml(p, hero), /data-shelf="head neck"><button[^>]*data-companion-gadget="bell" aria-pressed="false"/);
});
