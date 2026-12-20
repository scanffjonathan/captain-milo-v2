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

test('la banque de mots demande les graphèmes et les blocs syllabiques', async()=>{
 const {m05WordsForProfile,m05WordBlocks}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilptu');
 assert.deepEqual(m05WordsForProfile(p),[]);
 p.parentSyllableFamilies={m:true,l:true,p:true,t:true};
 const words=m05WordsForProfile(p);
 assert.ok(words.includes('LAMA'));
 assert.ok(words.includes('PAPA'));
 assert.ok(words.includes('PUMA'));
 assert.ok(!words.includes('TUBA'));
 assert.deepEqual(m05WordBlocks('PAPA'),['PA','PA']);
 assert.equal(m05WordBlocks('POT'),null);
});
test('les portiques respectent le groupe initial et filtrent les contrastes', async()=>{
 const {m05PrefixOptions}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilp');
 const item=m05PrefixOptions(p,'PI');
 assert.ok(item.expected.includes('PISTE'));
 assert.ok(!item.expected.includes('PAPI'));
 assert.ok(item.choices.includes('PAPI'));
 assert.equal(m05PrefixOptions(profile('am'),'PI'),null);
});

test('la reconnaissance propose un contraste de début dans un pool autorisé', async()=>{
 const {m05LockerOptions}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilp'); p.parentSyllableFamilies={m:true,l:true,p:true};
 const item=m05LockerOptions(p,'PAPA');
 assert.ok(item.choices.includes('PAPI'));
 assert.equal(item.objective,'WORD_RECOG.heard');
 assert.equal(m05LockerOptions(profile('am'),'PAPA'),null);
});
test('la construction respecte les lettres répétées sans créer de tuiles illisibles', async()=>{
 const {m05BuildWord}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilp'); p.parentSyllableFamilies={m:true,l:true,p:true};
 const item=m05BuildWord(p,'PAPA');
 assert.equal(item.tiles.filter(tile=>tile.value==='P').length,2);
 assert.equal(item.tiles.filter(tile=>tile.value==='A').length,2);
 assert.equal(new Set(item.tiles.map(tile=>tile.id)).size,item.tiles.length);
 assert.ok(item.tiles.every(tile=>'AMILP'.includes(tile.value)));
 assert.equal(m05BuildWord(p,'POT'),null);
});

test('la livraison reporte une série si une de ses images manque', async()=>{
 const {m05DeliveryItems}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilpu'); p.parentSyllableFamilies={m:true,l:true,p:true};
 const images=['lama','lapin','lion','loup','limace'];
 assert.deepEqual(m05DeliveryItems(p,images).map(item=>item.target),['LAMA']);
 assert.deepEqual(m05DeliveryItems(p,images.filter(image=>image!=='lapin')),[]);
 assert.deepEqual(m05DeliveryItems(p,[...images,'puma']).map(item=>item.target),['LAMA','PUMA']);
});
