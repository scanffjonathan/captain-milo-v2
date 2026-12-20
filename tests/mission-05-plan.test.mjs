import test from 'node:test';
import assert from 'node:assert/strict';
import { selectM05Novelty, m05BalloonChoices } from '../src/missions/mission-05-plan.mjs';
const profile=(known)=>({parentDeclarations:Object.fromEntries([...known].map(g=>[g,'known'])), history:[]});

test('la nouveauté suit P puis T puis F et se fige à la reprise',()=>{
  assert.equal(selectM05Novelty(profile('amil')), 'p');
  assert.equal(selectM05Novelty(profile('amilp')), 't');
  assert.equal(selectM05Novelty(profile('amilpt')), 'f');
  assert.equal(selectM05Novelty(profile('amilptf')), null);
  assert.equal(selectM05Novelty(profile('am')), null);
  assert.equal(selectM05Novelty(profile('amilpt'), 'p'), 'p');
  assert.equal(selectM05Novelty(profile('amil'), null), null);
});
test('les ballons excluent les graphèmes indisponibles et les distracteurs non prévus',()=>{
  const p=profile('amilp');
  const item=m05BalloonChoices(p,'PA');
  assert.deepEqual(item.choices,['PA','PI','MA','LA']);
  assert.equal(m05BalloonChoices(p,'PU'), null);
  assert.equal(m05BalloonChoices(profile('am'),'MA'), null);
  assert.equal(m05BalloonChoices(p,'XX'), null);
});
