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

test('les visites font tourner le réservoir R17 et priorisent une difficulté récente',async()=>{
 const {planM05Challenge}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('lmptszrdfjvbnauio');
 const seen=new Set();
 for(let visit=0;visit<12;visit++)for(const item of planM05Challenge(p,0,{visit}).items)for(const letter of item.target.toLowerCase())seen.add(letter);
 for(const graph of 'lmptszrdfjvbnauio')assert.ok(seen.has(graph),`son ${graph} absent`);
 p.history=[{target:'ZI',primaryObjective:'SYL_ENC.CV',correct:false},{target:'ZI',primaryObjective:'SYL_ENC.CV',correct:false}];
 assert.equal(planM05Challenge(p,0).items[0].target,'ZI');
});

test('les groupes consonantiques restent différés sans prérequis de structure',async()=>{
 const {m05WordsForProfile}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('lmptszrdfjvbnauio');p.parentSyllableFamilies=Object.fromEntries([...'lmptszrdfjvbn'].map(letter=>[letter,true]));
 assert.ok(!m05WordsForProfile(p).includes('PLI'));
});

test('des difficultés récentes réduisent les propositions sans retirer l’écrit',async()=>{
 const {m05PrefixOptions}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('amilpt');
 p.history=[{target:'PA',correct:false},{target:'PA',correct:false}];
 const balloon=m05BalloonChoices(p,'PA');
 const gates=m05PrefixOptions(p,'PA');
 assert.equal(balloon.choices.length,3);
 assert.equal(gates.choices.length,4);
 assert.ok(gates.expected.length>=1 && gates.choices.some(word=>!gates.expected.includes(word)));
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

test('LA et MA reconnus sans aide rendent LAMA essayable en livraison sans créer de lecture', async()=>{
 const {m05DeliveryItems,m05WordsForProfile,m05ItemAvailable}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('aml');
 const choice=code=>({primaryObjective:'SYL_ENC.CV',secondaryNotions:[`syl.${code}.encode`],target:code.toUpperCase(),correct:true,firstCorrect:true,nearModel:false,mode:'automatic'});
 p.history=[choice('la'),choice('ma')];
 const before=JSON.stringify(p);
 const images=['lama','lapin','lion','loup','limace'];
 const items=m05DeliveryItems(p,images);
 assert.deepEqual(items.map(item=>item.target),['LAMA']);
 assert.equal(items[0].mode,'auto_silent_target');
 assert.equal(m05ItemAvailable(p,items[0],{availableImages:images}),true);
 assert.deepEqual(m05WordsForProfile(p),[]);
 assert.equal(JSON.stringify(p),before);
 assert.deepEqual(m05DeliveryItems(p,images.filter(x=>x!=='lapin')),[]);
 p.parentDeclarations.l='unknown';assert.deepEqual(m05DeliveryItems(p,images),[]);
 p.parentDeclarations.l='known';
 p.history.push(...[1,2].map(()=>({primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.la.read'],validation:'parent',correct:false})));
 assert.deepEqual(m05DeliveryItems(p,images),[]);
});

test('une réussite de syllabe aidée ou après correction ne rend pas la livraison admissible',async()=>{
 const {m05DeliveryItems}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('aml');
 const entry=code=>({primaryObjective:'SYL_ENC.CV',secondaryNotions:[`syl.${code}.encode`],correct:true,mode:'automatic'});
 const images=['lama','lapin','lion','loup','limace'];
 for(const assisted of [{help:true},{nearModel:true},{firstCorrect:false}]){
  p.history=[{...entry('la'),...assisted},entry('ma')];
  assert.deepEqual(m05DeliveryItems(p,images),[]);
 }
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

test('les images fournies activent les séries accessibles et tournent entre visites', async()=>{
 const {STADIUM_DELIVERY_IMAGES,stadiumImageArt}=await import('../src/missions/stadium-game.mjs');
 const {m05DeliveryItems,planM05Challenge}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('lmptszrdfjvbnauio');p.parentSyllableFamilies=Object.fromEntries([...'lmptszrdfjvbn'].map(letter=>[letter,true]));
 const deliveries=m05DeliveryItems(p,STADIUM_DELIVERY_IMAGES);
 assert.deepEqual(deliveries.map(item=>item.target),['LAMA','PUMA','LAVABO','TUBA','SALAMI','MILO']);
 const seen=new Set();for(let visit=0;visit<6;visit++)for(const item of planM05Challenge(p,5,{availableImages:STADIUM_DELIVERY_IMAGES,visit}).items)seen.add(item.target);
 assert.deepEqual(seen,new Set(deliveries.map(item=>item.target)));
 for(const name of STADIUM_DELIVERY_IMAGES)assert.doesNotMatch(stadiumImageArt(name),/❔|zoo-emoji/);
 for(const item of deliveries)for(const name of item.images)assert.ok(STADIUM_DELIVERY_IMAGES.includes(name),name);
});

test('les livraisons BUS FIL MUR exigent une preuve de lecture CVC entière et autonome',async()=>{
 const {m05DeliveryItems,m05ItemAvailable}=await import('../src/missions/mission-05-plan.mjs');
 const {STADIUM_DELIVERY_IMAGES}=await import('../src/missions/stadium-game.mjs');
 const p=profile('lmptszrdfjvbnauio');p.parentSyllableFamilies=Object.fromEntries([...'lmptszrdfjvbn'].map(letter=>[letter,true]));
 const targets=()=>m05DeliveryItems(p,STADIUM_DELIVERY_IMAGES).map(item=>item.target);
 for(const word of ['BUS','FIL','MUR'])assert.ok(!targets().includes(word));
 p.history.push({target:'FIL',primaryObjective:'SYL_READ.CVC',correct:true,validation:'parent',help:true});
 assert.ok(!targets().includes('FIL'));
 p.history.push({target:'FIL',primaryObjective:'SYL_READ.CVC',correct:true,validation:'parent'});
 assert.ok(targets().includes('FIL'));
 const fil=m05DeliveryItems(p,STADIUM_DELIVERY_IMAGES).find(item=>item.target==='FIL');
 assert.ok(m05ItemAvailable(p,fil,{availableImages:STADIUM_DELIVERY_IMAGES}));
 assert.ok(!m05ItemAvailable(p,fil,{availableImages:STADIUM_DELIVERY_IMAGES.filter(x=>x!=='micro')}));
 assert.ok(!targets().includes('BUS'));assert.ok(!targets().includes('MUR'));
 p.history.push({target:'FIL',primaryObjective:'SYL_READ.CVC',correct:false,validation:'parent'},{target:'FIL',primaryObjective:'SYL_READ.CVC',correct:false,validation:'parent'});
 assert.ok(!targets().includes('FIL'));
});

test('le commentaire MOT reste pédagogique et ne devient jamais une étiquette de porte', async()=>{
 const {m05PrefixOptions}=await import('../src/missions/mission-05-plan.mjs');
 const p=profile('lmptszrdfjvbnauio');
 for(const prefix of ['MO','PO','LO']){
  const item=m05PrefixOptions(p,prefix);assert.ok(item);
  assert.ok(item.choices.every(word=>!/[()]/.test(word)));
 }
 assert.ok(m05PrefixOptions(p,'MO').choices.includes('MOT'));
 assert.ok(!m05PrefixOptions(p,'MO').choices.includes('MOTO'));
});
