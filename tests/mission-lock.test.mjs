import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isMissionOpen, isMissionFinished } from '../src/mission-lock.mjs';
import { missionCard } from '../src/mission-card.mjs';
import { MILA_MISSIONS, freshMilaProfile, awardMilaPiece } from '../src/mila/mila-rewards.mjs';
import { startMissionSession, ensureCurrent, completeCurrent } from '../src/mila/mila-mission-session.mjs';

const milo = Array.from({ length: 9 }, (_, i) => ({ key: `m0${i + 1}`, id: `mission.0${i + 1}`, challenges: Array.from({ length: 6 }, (_, c) => ({ id: `D${c}` })) }));
const miloProfile = () => ({ history: [], sessions: [], rewards: { missions: {} } });
const open = (profile, missions) => missions.map((_, i) => i + 1).filter(n => isMissionOpen(profile, missions, n));

test('profil neuf : seule la première mission est ouverte, chez Milo et chez Mila', () => {
  assert.deepEqual(open(miloProfile(), milo), [1]);
  assert.deepEqual(open(freshMilaProfile(), MILA_MISSIONS), [1]);
});

test('Milo : une mission jouée jusqu’au bout sans aucune pièce ouvre la suivante, une mission quittée non', () => {
  const profile = miloProfile(), session = { id: 's', mission: 'm01', missionId: 'mission.01', startedAt: 'x' };
  profile.sessions.push(session);
  assert.deepEqual(open(profile, milo), [1]);
  session.finishedAt = 'y';
  assert.deepEqual(open(profile, milo), [1, 2]);
});

test('Milo : les missions 7 à 9 s’ouvrent une par une après la mission 6', () => {
  const profile = miloProfile();
  milo.slice(0, 6).forEach(m => profile.sessions.push({ mission: m.key, missionId: m.id, finishedAt: 'x' }));
  assert.deepEqual(open(profile, milo), [1, 2, 3, 4, 5, 6, 7]);
  profile.sessions.push({ mission: 'm07', missionId: 'mission.07', finishedAt: 'x' });
  assert.equal(isMissionOpen(profile, milo, 8), true);
  assert.equal(isMissionOpen(profile, milo, 9), false);
});

test('la révision du compagnon ne termine aucune mission', () => {
  const profile = miloProfile();
  profile.sessions.push({ mission: 'revision', missionId: 'milo-revision', finishedAt: 'x' });
  assert.deepEqual(open(profile, milo), [1]);
});

test('ancien profil de Mila : mission 1 sans fin enregistrée, 2 à 6 terminées, la 7 est ouverte', () => {
  const profile = freshMilaProfile();
  MILA_MISSIONS.slice(0, 6).forEach((m, i) => profile.history.sessions.push({ id: `s${i}`, missionId: m.id, startedAt: 'x', ...(i ? { finishedAt: 'y' } : {}) }));
  assert.deepEqual(open(profile, MILA_MISSIONS), [1, 2, 3, 4, 5, 6, 7]);
});

test('Mila : toutes les pièces suffisent, même sans fin enregistrée ; une mission commencée reste ouverte', () => {
  const profile = freshMilaProfile();
  MILA_MISSIONS[0].challenges.forEach(c => awardMilaPiece(profile, MILA_MISSIONS[0], c.id));
  assert.equal(isMissionFinished(profile, MILA_MISSIONS[0]), true);
  assert.deepEqual(open(profile, MILA_MISSIONS), [1, 2]);
  profile.history.sessions.push({ id: 'z', missionId: MILA_MISSIONS[3].id, startedAt: 'x' });
  assert.deepEqual(open(profile, MILA_MISSIONS), [1, 2, 4]);
});

test('Mila : une vraie partie finie avec des erreurs partout ouvre la mission 2', () => {
  const profile = freshMilaProfile(), mission = MILA_MISSIONS[0], state = startMissionSession(profile, mission);
  while (!state.finished) {
    assert.equal(isMissionOpen(profile, MILA_MISSIONS, 2), false);
    ensureCurrent(state, mission).phase = 'final';
    completeCurrent(state, profile, mission, { perChallenge: mission.itemsPerChallenge });
  }
  assert.equal(isMissionOpen(profile, MILA_MISSIONS, 2), true);
});

test('chaque carte porte son numéro et le blocage suit la liste complète de chaque héros', () => {
  assert.match(missionCard({ number: '07', title: 't', image: 'i', pieces: 0, total: 6, playAttr: '', puzzleAttr: '' }), /data-mission="7"/);
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.match(main, /lockMissionTiles\(\$\('#app'\),inMila\?mila\.getProfile\(\):profile,inMila\?MILA_MISSIONS:MILO_EXPORT_MISSIONS\)/);
  // Toute carte de Milo doit avoir sa ligne dans la liste, dans l'ordre.
  const list = main.slice(main.indexOf('const MILO_EXPORT_MISSIONS=['), main.indexOf('const exportPanel='));
  const keys = [...list.matchAll(/key:'(m\d+)'/g)].map(m => m[1]);
  assert.deepEqual(keys, keys.map((_, i) => `m${String(i + 1).padStart(2, '0')}`));
  const cards = [...main.matchAll(/missionCard\(\{number:(\d+)/g)].map(m => Number(m[1]));
  assert.ok(cards.length && cards.every(n => n <= keys.length), 'carte sans mission dans MILO_EXPORT_MISSIONS');
});
