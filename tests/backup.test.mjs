import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildBackup, parseBackup, backupFileName, summarizeProfile, deviceIsNewer, restoreProfiles, writeRaw, BACKUP_PROFILES } from '../src/backup/backup.mjs';
import { freshProfile, record, STORAGE_KEY } from '../src/store.js';
import { freshMilaProfile, MILA_STORAGE_KEY } from '../src/mila/mila-profile.mjs';
import { awardMilaPiece, loadMilaProfile, MILA_MISSIONS } from '../src/mila/mila-rewards.mjs';

const memory = () => { const data = {}; return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); }, removeItem: k => { delete data[k]; }, data }; };
globalThis.localStorage ??= memory();

function played() {
  const milo = freshProfile();
  milo.rewards = { missions: { m01: { pieces: [0, 1], puzzleCompleted: false } }, equipment: { cape: true }, equipped: { cape: true } };
  record(milo, { sessionId: 's1', itemId: 'x', primaryObjective: 'gp.a.a', correct: true });
  const mila = freshMilaProfile();
  mila.child.firstName = 'Zoé';
  awardMilaPiece(mila, MILA_MISSIONS[0], MILA_MISSIONS[0].challenges[0].id);
  mila.history.attempts.push({ at: '2026-12-20T10:00:00.000Z' });
  return { 'captain-milo': milo, 'wonder-mila': mila };
}
const text = (profiles = played()) => JSON.stringify(buildBackup(profiles, new Date('2026-12-23T09:00:00Z')));

test('aller-retour exact des deux profils sur un appareil vierge', () => {
  const profiles = played(), storage = memory();
  const { backup, error } = parseBackup(text(profiles));
  assert.equal(error, undefined);
  restoreProfiles(backup.profils, storage, () => {});
  assert.deepEqual(JSON.parse(storage.data[STORAGE_KEY]), JSON.parse(JSON.stringify(profiles['captain-milo'])));
  assert.deepEqual(loadMilaProfile(storage), JSON.parse(JSON.stringify(profiles['wonder-mila'])));
});

test('restaurer un seul profil laisse l’autre intact, et l’annulation remet tout', () => {
  const storage = memory(); storage.setItem(STORAGE_KEY, 'milo-actuel'); storage.setItem(MILA_STORAGE_KEY, 'mila-actuelle');
  const { backup } = parseBackup(text());
  const previous = restoreProfiles({ 'wonder-mila': backup.profils['wonder-mila'] }, storage, () => {});
  assert.equal(storage.data[STORAGE_KEY], 'milo-actuel');
  assert.notEqual(storage.data[MILA_STORAGE_KEY], 'mila-actuelle');
  writeRaw(previous, storage);
  assert.equal(storage.data[MILA_STORAGE_KEY], 'mila-actuelle');
});

test('mémoire pleine ou relecture impossible : l’état précédent revient en entier', () => {
  const { backup } = parseBackup(text());
  const full = memory(); full.setItem(STORAGE_KEY, 'milo'); full.setItem(MILA_STORAGE_KEY, 'mila');
  const set = full.setItem; full.setItem = (k, v) => { if (k === MILA_STORAGE_KEY && v !== 'mila') throw new Error('quota'); set(k, v); };
  assert.throws(() => restoreProfiles(backup.profils, full, () => {}));
  assert.deepEqual(full.data, { [STORAGE_KEY]: 'milo', [MILA_STORAGE_KEY]: 'mila' });
  const empty = memory(); let calls = 0;
  assert.throws(() => restoreProfiles(backup.profils, empty, () => { if (!calls++) throw new Error('lecture'); }));
  assert.deepEqual(empty.data, {});
  assert.equal(calls, 2);
});

test('fichiers refusés avec un message, sans exception', () => {
  const change = fn => { const data = JSON.parse(text()); fn(data); return JSON.stringify(data); };
  for (const bad of ['', 'bonjour', text().slice(0, -40), 'null', '[]', '{}', change(d => { d.date = 'hier'; }), change(d => { d.profils = {}; }),
    change(d => { d.profils['captain-milo'].history = {}; }), change(d => { d.profils['captain-milo'].rewards.missions.m01 = {}; }), change(d => { d.profils['wonder-mila'] = []; }), change(d => { d.profils['wonder-mila'].history.attempts = 'x'; })])
    assert.ok(parseBackup(bad).error, bad.slice(0, 60));
  assert.match(parseBackup(change(d => { d.version = 2; })).error, /plus récente/);
  assert.match(parseBackup(change(d => { d.profils['wonder-mila'].version = 99; })).error, /plus récente/);
  const report = readFileSync(new URL('../docs/exemples-export/DONNEES-DE-TEST-export-captain-milo.json', import.meta.url), 'utf8');
  assert.match(parseBackup(report).error, /export pédagogique/);
});

test('anciens profils acceptés : récompenses historiques de Milo, profil Mila v1', () => {
  const old = { 'captain-milo': { version: 1, notions: {}, history: [], sessions: [], rewards: { lights: 0, puzzle: 0 } }, 'wonder-mila': { version: 1, rewards: { missions: {}, equipment: {}, equipped: {} } } };
  assert.ok(parseBackup(text(old)).backup);
});

test('résumé et comparaison : un appareil plus récent que le fichier est signalé', () => {
  const p = played(), mila = summarizeProfile('wonder-mila', p['wonder-mila']);
  assert.deepEqual(mila, { pieces: 1, answers: 1, lastActivity: Date.parse('2026-12-20T10:00:00.000Z'), companion: null });
  assert.equal(summarizeProfile('captain-milo', p['captain-milo']).pieces, 2);
  const none = summarizeProfile('wonder-mila', freshMilaProfile());
  assert.equal(none.lastActivity, null);
  assert.equal(deviceIsNewer(none, mila), false);
  assert.equal(deviceIsNewer(mila, none), true);
  assert.equal(deviceIsNewer(mila, mila), false);
});

test('nom de fichier partageable et profils couverts', () => {
  assert.match(backupFileName('2026-12-23T09:00:00Z'), /^sauvegarde-captain-milo-2026-12-23-\d\dh\d\d\.txt$/);
  assert.deepEqual(Object.values(BACKUP_PROFILES).map(p => p.key), [STORAGE_KEY, MILA_STORAGE_KEY]);
});
