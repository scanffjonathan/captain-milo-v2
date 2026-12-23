import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { COMPANIONS, getCompanion, unlockCompanion, unlockCompanionIfComplete, needsCompanionName, setCompanionName, cleanCompanionName, isReviewOpen, canEarnTreat, earnTreat, giveTreat } from '../src/companions/companion.mjs';
import { SHOWS } from '../src/companions/companion-show.mjs';
import { buildBackup, parseBackup, restoreProfiles, summarizeProfile, deviceIsNewer } from '../src/backup/backup.mjs';
import { freshProfile, load, STORAGE_KEY } from '../src/store.js';
import { freshMilaProfile, MILA_STORAGE_KEY } from '../src/mila/mila-profile.mjs';
import { loadMilaProfile, awardMilaPiece, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const HEROES = { 'captain-milo': freshProfile, 'wonder-mila': freshMilaProfile };
const memory = () => { const data = {}; return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); }, removeItem: k => { delete data[k]; }, data }; };
const day = (d, h = 10) => new Date(2027, 0, d, h);
const mission = hero => ({ id: COMPANIONS[hero].missionId, challenges: [{ id: 'a' }, { id: 'b' }] });
const withPet = (hero, name) => { const p = HEROES[hero](); unlockCompanion(p, hero, day(1)); if (name) setCompanionName(p, hero, name, day(1)); return p; };

for (const hero of Object.keys(HEROES)) {
  test(`${hero} : sans mission 6, aucun animal, aucune révision, rien d'écrit`, () => {
    const p = HEROES[hero](), before = JSON.stringify(p);
    assert.equal(getCompanion(p, hero), null);
    assert.equal(needsCompanionName(p, hero), false);
    assert.equal(isReviewOpen(p, hero), false);
    assert.equal(earnTreat(p, hero), false);
    assert.equal(giveTreat(p, hero), false);
    assert.equal(setCompanionName(p, hero, 'PIPO'), null);
    assert.equal(unlockCompanionIfComplete(p, hero, undefined), false);
    assert.equal(JSON.stringify(p), before);
  });

  test(`${hero} : animal gagné avec toutes les pièces de la mission 6, une seule fois`, () => {
    const p = HEROES[hero](), m = mission(hero);
    p.rewards.missions ||= {};
    p.rewards.missions[m.id] = { pieces: ['a'] };
    assert.equal(unlockCompanionIfComplete(p, hero, m), false);
    p.rewards.missions[m.id].pieces.push('b');
    assert.equal(unlockCompanionIfComplete(p, hero, { ...m, id: 'm05' }), false);
    assert.equal(unlockCompanionIfComplete(p, hero, m), true);
    assert.ok(needsCompanionName(p, hero) && isReviewOpen(p, hero));
    setCompanionName(p, hero, 'Rubi'); earnTreat(p, hero, day(2));
    const kept = JSON.stringify(p.rewards.companion);
    assert.equal(unlockCompanionIfComplete(p, hero, m), false);
    assert.equal(JSON.stringify(p.rewards.companion), kept);
  });

  test(`${hero} : une friandise par jour, gardée jusqu'à ce qu'elle soit donnée`, () => {
    const p = withPet(hero);
    assert.equal(earnTreat(p, hero, day(2, 9)), true);
    assert.equal(canEarnTreat(p, hero, day(2, 23)), false);
    assert.equal(earnTreat(p, hero, day(2, 23)), false);
    assert.equal(earnTreat(p, hero, day(3, 0)), true);
    assert.equal(giveTreat(p, hero, day(3)), true);
    assert.deepEqual(getCompanion(p, hero).treats, { available: 1, given: 1, lastEarnedOn: '2027-01-03' });
    giveTreat(p, hero); assert.equal(giveTreat(p, hero), false);
    assert.equal(getCompanion(p, hero).treats.available, 0);
  });

  test(`${hero} : noms proposés valides, image présente`, () => {
    for (const name of COMPANIONS[hero].names) assert.equal(cleanCompanionName(name), name);
    assert.ok(existsSync(`public/${COMPANIONS[hero].image}`));
  });
}

test('nom : nettoyé, refusé s’il est vide, trop long ou avec autre chose que des lettres', () => {
  assert.equal(cleanCompanionName('  Petit   Loup '), 'Petit Loup');
  for (const bad of ['', '   ', 'R2D2', '<b>', 'Un nom beaucoup trop long', null]) assert.equal(cleanCompanionName(bad), null);
  const p = withPet('captain-milo', 'PIPO');
  assert.equal(setCompanionName(p, 'captain-milo', '123'), null);
  assert.equal(getCompanion(p, 'captain-milo').name, 'PIPO');
});

test('Mila : l’animal manquant est rendu à la lecture et à la dernière pièce', () => {
  const m = mission('wonder-mila'); MILA_MISSIONS.push(m);
  try {
    const p = freshMilaProfile(); awardMilaPiece(p, m, 'a'); assert.equal(getCompanion(p, 'wonder-mila'), null);
    awardMilaPiece(p, m, 'b'); assert.ok(getCompanion(p, 'wonder-mila'));
    delete p.rewards.companion;
    const storage = memory(); storage.setItem(MILA_STORAGE_KEY, JSON.stringify(p));
    assert.ok(needsCompanionName(loadMilaProfile(storage), 'wonder-mila'));
    assert.ok(JSON.parse(storage.data[MILA_STORAGE_KEY]).rewards.companion);
  } finally { MILA_MISSIONS.pop(); }
});

test('sauvegarde : l’animal, son nom, ses gadgets et ses friandises reviennent à l’identique', () => {
  const profiles = { 'captain-milo': withPet('captain-milo', 'PIPO'), 'wonder-mila': withPet('wonder-mila', 'Étoile') };
  profiles['captain-milo'].rewards.companion.equipment.bandana = true;
  earnTreat(profiles['wonder-mila'], 'wonder-mila', day(2));
  const { backup, error } = parseBackup(JSON.stringify(buildBackup(profiles)));
  assert.equal(error, undefined);
  const storage = memory(); restoreProfiles(backup.profils, storage, () => {});
  globalThis.localStorage = storage;
  assert.deepEqual(load().rewards.companion, profiles['captain-milo'].rewards.companion);
  assert.deepEqual(loadMilaProfile(storage).rewards.companion, profiles['wonder-mila'].rewards.companion);
  assert.ok(storage.data[STORAGE_KEY]);
});

test('sauvegarde : ancienne sans animal acceptée, animal abîmé ou d’un autre héros refusé', () => {
  const file = change => { const profiles = { 'captain-milo': withPet('captain-milo', 'PIPO') }; change(profiles['captain-milo'].rewards); return JSON.stringify(buildBackup(profiles)); };
  assert.ok(parseBackup(file(r => { delete r.companion; })).backup);
  for (const bad of [r => { r.companion = 'chien'; }, r => { r.companion.id = 'unicorn'; }, r => { r.companion.name = '<img>'; }, r => { r.companion.treats.available = -1; }, r => { delete r.companion.treats; }, r => { delete r.companion.equipped; }, r => { r.companion.treats.lastEarnedOn = 'hier'; }])
    assert.match(parseBackup(file(bad)).error, /abîmées/);
});

test('restauration : une friandise donnée depuis la sauvegarde signale un appareil plus récent', () => {
  const saved = withPet('captain-milo', 'PIPO'); earnTreat(saved, 'captain-milo', day(2));
  const device = structuredClone(saved); giveTreat(device, 'captain-milo', day(3));
  const a = summarizeProfile('captain-milo', device), b = summarizeProfile('captain-milo', saved);
  assert.equal(b.companion.name, 'PIPO');
  assert.equal(deviceIsNewer(a, b), true); assert.equal(deviceIsNewer(b, a), false); assert.equal(deviceIsNewer(a, a), false);
});

test('chorégraphies : toutes les poses sont présentes', () => {
  for (const [kind, show] of Object.entries(SHOWS)) for (const image of show.images) assert.ok(existsSync(`public/companions/${kind}/${image}.webp`), image);
});
