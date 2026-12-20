import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { MISSION_05 } from '../src/missions/mission-05.mjs';
import { M05_CHALLENGES } from '../src/missions/mission-05-plan.mjs';

test('M05 réutilise ses six défis et ses illustrations distinctes', () => {
  assert.equal(MISSION_05.id, 'mission.05.stadium');
  assert.equal(MISSION_05.challenges, M05_CHALLENGES);
  assert.deepEqual(MISSION_05.challenges.map(c => c.id), Array.from({length: 6}, (_, i) => `M05.D0${i + 1}`));
  assert.notEqual(MISSION_05.introductionImage, MISSION_05.puzzleImage);
  for (const asset of [MISSION_05.introductionImage, MISSION_05.puzzleImage]) assert.ok(existsSync(`public/${asset.slice(2)}`));
  assert.notDeepEqual(readFileSync(`public/${MISSION_05.introductionImage.slice(2)}`), readFileSync(`public/${MISSION_05.puzzleImage.slice(2)}`));
});
