import test from 'node:test';
import assert from 'node:assert/strict';
import { hasMixedCase, visualCaseAvailable, zooCaseAvailable } from '../src/case-policy.mjs';

test('les choix de casse sont masqués quand la comparaison des casses fait partie de la consigne',()=>{
  assert.equal(hasMixedCase(['L','l','M']),true);
  assert.equal(hasMixedCase(['L','M','I']),false);
  assert.equal(visualCaseAvailable({choices:['MAMAN','LAPIN'],prompt:'Touche les mots où tu vois A ou a.'}),false);
  assert.equal(visualCaseAvailable({choices:['M','A','O'],prompt:'Touche la lettre A.'}),true);
  assert.equal(zooCaseAvailable({type:'graph',direction:'decode',graph:'L l'}),false);
  assert.equal(zooCaseAvailable({type:'cards',caseSensitive:true}),false);
  assert.equal(zooCaseAvailable({type:'graph',direction:'decode',graph:'L'}),true);
});

test('les exercices sans lettres visibles avant correction proposent aussi le choix de casse',()=>{
  for(const item of [{type:'fusion'},{type:'deferred'},{type:'cards',targetMode:'oral',cards:[{presentation:'image'}]},{type:'graph',direction:'encode',graph:'L'}]) assert.equal(zooCaseAvailable(item),true);
});
