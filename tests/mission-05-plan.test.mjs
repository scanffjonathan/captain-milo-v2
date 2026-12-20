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

test('une série de portiques ne mélange pas plusieurs lignes de contrastes',async()=>{
 const {m05PrefixOptions}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilopt');
 const item=m05PrefixOptions(p,'MA');
 const codes=item.choices.filter(word=>!item.expected.includes(word)).map(word=>word.slice(0,2));
 const allowed=[['MI','LA','LI'],['MO','LO','MI'],['PA','PI','LA','MI','LI']];
 assert.ok(allowed.some(row=>codes.every(code=>row.includes(code))));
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

test('la planification reporte les défis sans inventer des prérequis', async()=>{
 const {planM05Challenge}=await import('../src/missions/mission-05-plan.mjs');
 const minimal=profile('am');
 const ballons=planM05Challenge(minimal,0);
 assert.equal(ballons.deferred,false);
 assert.equal(ballons.items[0].target,'MA');
 assert.equal(ballons.items[0].guided,true);
 assert.equal(planM05Challenge(minimal,3).deferred,true);
 assert.equal(planM05Challenge(minimal,5).deferred,true);
 const empty=profile('');
 for(let i=0;i<6;i++)assert.equal(planM05Challenge(empty,i).deferred,true);
});
test('les activités ont des identifiants distincts et évitent les mots indisponibles', async()=>{
 const {planM05Challenge}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilp');p.parentSyllableFamilies={a:true,m:true,l:true,p:true};
 for(let i=0;i<6;i++){
   const plan=planM05Challenge(p,i,{availableImages:['lama','lapin','lion','loup','limace']});
   assert.equal(new Set(plan.items.map(item=>item.id)).size,plan.items.length);
   for(const item of plan.items)assert.notEqual(item.target,'PUMA');
 }
});
