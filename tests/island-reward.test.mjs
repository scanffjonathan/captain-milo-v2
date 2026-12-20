import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSION_04 } from '../src/missions/mission-04.mjs';
import { unlockIslandHelmetIfComplete } from '../src/missions/island-reward.mjs';

test('le casque exige les sept défis distincts et conserve les autres récompenses', () => {
  const ids = MISSION_04.challenges.map(challenge => challenge.id);
  const rewards = { missions: { m04: { pieces: [...ids.slice(0, 6), ids[0]] } }, equipment: { cape: true }, equipped: { cape: true } };
  assert.equal(unlockIslandHelmetIfComplete(rewards), false);
  assert.equal(rewards.equipment.islandHelmet, undefined);
  rewards.missions.m04.pieces.push(ids[6]);
  assert.equal(unlockIslandHelmetIfComplete(rewards), true);
  assert.deepEqual(rewards.equipment, { cape: true, islandHelmet: true });
  assert.deepEqual(rewards.equipped, { cape: true });
  assert.equal(unlockIslandHelmetIfComplete(rewards), false);
});
