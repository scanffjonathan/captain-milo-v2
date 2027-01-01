import test from 'node:test';
import assert from 'node:assert/strict';
import { VICTORIES, drawVictory, poseAt } from '../src/hero-show.mjs';
import { wornGadgets } from '../src/victory-show.mjs';
import { MILA_GADGETS } from '../src/mila/mila-rewards.mjs';

// Contexte de dessin factice : compte les tracés et refuse toute coordonnée invalide.
function fakeContext() {
  const ctx = { draws: 0 };
  return new Proxy(ctx, {
    get: (o, k) => k in o ? o[k] : (...args) => { for (const a of args) if (typeof a === 'number') assert.ok(Number.isFinite(a), `${String(k)} : ${a}`); if (k === 'fill' || k === 'stroke') o.draws++; },
    set: (o, k, v) => { if (typeof v === 'number') assert.ok(Number.isFinite(v), String(k)); o[k] = v; return true; },
  });
}
const GADGETS = { milo: ['cape', 'shield', 'islandHelmet', 'binoculars', 'stadiumBoots', 'lasso', 'hammer', 'wingedHelmet', 'starShield', 'dragonWings'], mila: Object.keys(MILA_GADGETS) };
const draw = (hero, t, gadgets = {}, extra = {}) => { const ctx = fakeContext(); drawVictory(ctx, hero, t, { W: 1000, gadgets, clock: t, ...extra }); return ctx.draws; };

test('les deux chorégraphies se dessinent à chaque instant, avec et sans gadgets', () => {
  for (const hero of ['milo', 'mila']) {
    const all = Object.fromEntries(GADGETS[hero].map(id => [id, true]));
    for (let t = 0; t <= VICTORIES[hero].duration; t += .1) for (const reduced of [false, true]) { draw(hero, t, {}, { reduced }); draw(hero, t, all, { reduced }); }
  }
});

test('chaque gadget de héros est dessiné sur le pantin', () => {
  for (const hero of ['milo', 'mila']) for (const id of GADGETS[hero]) assert.notEqual(draw(hero, 0, { [id]: true }), draw(hero, 0), `${id} n’est pas dessiné par src/hero-show.mjs`);
});

test('la chorégraphie suit les étapes du créateur', () => {
  const milo = t => poseAt('milo', t), mila = t => poseAt('mila', t);
  assert.ok(milo(1.2).rAb > 160 && milo(1.2).lAb > 160, 'bras vers le ciel');
  assert.ok(milo(3).lift > 300 && milo(3).yaw > 720, 'envol en tournant');
  assert.equal(Math.round(milo(4.3).roll), -360, 'salto');
  assert.equal(Math.round(milo(5.7).roll), -720, 'roulade');
  assert.equal(milo(8).thumb, 1);
  assert.ok(mila(1.7).lHip > mila(1.7).rHip, 'jambe gauche devant');
  assert.ok(mila(2.6).lHip < mila(2.6).rHip, 'jambe gauche derrière');
  assert.ok(mila(4.5).lift > 300 && mila(4.5).rAb === 90, 'tourbillon, bras à l’horizontale');
  assert.ok(mila(6.6).rLeg > 80 && mila(6.6).lLeg > 80, 'grand écart');
  assert.equal(mila(9.8).thumb, 1);
});

test('seuls les gadgets gagnés et sélectionnés sont portés', () => {
  assert.deepEqual(wornGadgets({ equipment: { cape: true, shield: true }, equipped: { cape: true, shield: false, binoculars: true } }), { cape: true });
  assert.deepEqual(wornGadgets(undefined), {});
});
