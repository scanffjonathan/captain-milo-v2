import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SIMPLE_SOUNDS, setParentSoundDeclaration } from '../src/default-sounds.mjs';
import { R17_CODES, R17_WORDS } from '../src/missions/r17-content.mjs';
import { planR17Session, planR17Challenge, r17ItemAvailable } from '../src/missions/r17-plan.mjs';
import { scoreOrderedTiles } from '../src/missions/card-exercises.mjs';

const profile=(known)=>({parentDeclarations:Object.fromEntries(known.map(x=>[x,'known'])),notions:{},history:[],sessions:[]});

test('répertoire R17 statique unique et prérequis des mots explicites',()=>{
 assert.equal(new Set(R17_CODES.map(x=>x.code)).size,R17_CODES.length);
 for(const code of R17_CODES)assert.ok(code.graphs.every(g=>DEFAULT_SIMPLE_SOUNDS.includes(g)));
 for(const word of R17_WORDS){assert.equal(word.syllables.join(''),word.word);assert.deepEqual(new Set(word.graphs),new Set(word.word.toLowerCase()));}
});

test('les sons déclarés sont disponibles sans observation ni contrainte de numéro de mission',()=>{
 for(const graph of ['p','t','z'])for(let mission=0;mission<4;mission++){
  const p=profile([graph,'a','i']);const session=planR17Session(p,mission);
  assert.ok(session.known.includes(graph));assert.deepEqual(p.history,[]);
  for(let step=0;step<7;step++)for(const item of planR17Challenge(p,step)){
   for(const option of item.choices||[])assert.ok([...option.toLowerCase()].every(c=>p.parentDeclarations[c]==='known'));
  }
 }
});

test('une seule nouveauté simple est retenue et attend sa présentation',()=>{
 const p=profile(['a','i','m']);const session=planR17Session(p,0);
 assert.ok(session.novelty);assert.ok(DEFAULT_SIMPLE_SOUNDS.includes(session.novelty));
 const before=planR17Challenge(p,0,0,{novelty:session.novelty,presented:false})[0];
 assert.ok(!before.target.toLowerCase().includes(session.novelty));
 const after=planR17Challenge(p,0,0,{novelty:session.novelty,presented:true})[0];
 assert.ok(after.target.toLowerCase().includes(session.novelty));
 assert.deepEqual(p.history,[]);
 assert.equal(planR17Session(profile(DEFAULT_SIMPLE_SOUNDS)).novelty,null);
});

test('un retrait parental rend la correspondance disponible comme nouveauté puis comme entraînement',()=>{
 const p=profile(DEFAULT_SIMPLE_SOUNDS);
 setParentSoundDeclaration(p,'p',false,'2026-12-20T12:00:00.000Z');
 let session=planR17Session(p);assert.equal(session.novelty,'p');assert.ok(!session.known.includes('p'));
 p.r17TaughtGraphs={p:'2026-12-20T12:01:00.000Z'};
 session=planR17Session(p);assert.ok(session.known.includes('p'));assert.equal(session.novelty,null);
 assert.deepEqual(p.history,[]);assert.deepEqual(p.notions,{});
});

test('les séries varient leurs cibles et ne font pas de transformations inverses',()=>{
 const p=profile(DEFAULT_SIMPLE_SOUNDS);
 for(let step=0;step<5;step++){
  const items=planR17Challenge(p,step);
  assert.equal(new Set(items.map(item=>item.target)).size,items.length);
  const pairs=items.filter(item=>item.type==='transform').map(item=>[item.from,item.target].sort().join('-'));
  assert.equal(new Set(pairs).size,pairs.length);
 }
});

test('aucun mot autonome sans ses graphèmes et syllabes disponibles',()=>{
 const p=profile(DEFAULT_SIMPLE_SOUNDS);
 for(let i=0;i<20;i++)for(let step=0;step<7;step++)assert.notEqual(planR17Challenge(p,step,i)[0].isWord,true);
 p.parentSyllableFamilies={p:true};
 const read=planR17Challenge(p,5,0)[0];assert.equal(read.target,'PAPI');assert.equal(read.isWord,true);assert.equal(read.type,'build');assert.equal(read.choices.filter(x=>x==='P').length,2);
 delete p.parentDeclarations.i;
 assert.notEqual(planR17Challenge(p,5,0)[0].target,'PAPI');
});

test('un choix devenu indisponible après modification du profil est écarté',()=>{
 const p=profile(['p','a','i']);const [item]=planR17Challenge(p,0);
 assert.equal(r17ItemAvailable(p,item),true);
 p.parentDeclarations.p=null;
 assert.equal(r17ItemAvailable(p,item),false);
});

test('les codes doubles restent dans le répertoire autorisé et exigent les syllabes accessibles',()=>{
 const p=profile(['m','a','i']);p.parentSyllableFamilies={m:true};
 const items=planR17Challenge(p,3);
 assert.ok(items.every(item=>item.objective==='SYL_SEQ.two_CV'));
 assert.ok(items.every(item=>item.choices.every(code=>['MA–MI','MI–MA'].includes(code))));
 p.parentSyllableFamilies={};
 assert.notEqual(planR17Challenge(p,3)[0].objective,'SYL_SEQ.two_CV');
});

test('les défis illustrés restent jouables sans dévoiler les mots avant la correction',()=>{
 const p=profile(['m','a','i','l']);
 for(const missionKey of ['m01','m02','m03','m04']){
  const [item]=planR17Challenge(p,1,0,{missionKey});
  assert.equal(item.type,'cards');assert.equal(item.targetMode,'written');
  assert.ok(item.cards.every(card=>card.presentation==='image'));
  assert.equal(r17ItemAvailable(p,item),true);
 }
});

test('le zoo privilégie une nouveauté avec images si le profil ne connaît que U et P',()=>{
 const p=profile(['u','p']),session=planR17Session(p,2);
 assert.equal(session.novelty,'l');
 const [item]=planR17Challenge(p,1,0,{missionKey:'m03',novelty:session.novelty,presented:true});
 assert.equal(item.type,'cards');assert.equal(item.target,'l');
});

test('les profils partiels ne produisent ni lettre isolée ni code utilisant un son indisponible',()=>{
 for(const consonant of ['m','p','t','s','z','r','d','f','j','v','b','n','l'])for(const vowel of ['a','i','o','u']){
  const p=profile([consonant,vowel]);
  for(let step=0;step<7;step++)for(const item of planR17Challenge(p,step,1,{missionKey:'m04'})){
   assert.ok(['deferred','choice','build','transform','read','cards'].includes(item.type));
   if(item.type!=='deferred'&&item.type!=='cards')assert.ok(item.target.length>=2);
   assert.equal(r17ItemAvailable(p,item),true);
  }
 }
});

test('deux erreurs récentes ciblent la révision et diminuent les choix',()=>{
 const p=profile(['m','p','a','i','l']);
 p.history.push(...[false,false].map(correct=>({primaryObjective:'SYL_ENC.CV',target:'PI',correct,interpretable:true})));
 const [item]=planR17Challenge(p,0);
 assert.equal(item.target,'PI');assert.equal(item.selectionReason,'difficulte');assert.ok(item.choices.length<=3);
});

test('la construction d’un mot respecte les occurrences répétées',()=>{
 const p=profile(['p','a','i']);p.parentSyllableFamilies={p:true};
 const item=planR17Challenge(p,5,0)[0];assert.equal(item.target,'PAPI');
 const tiles=item.choices.map((value,i)=>({id:`tile-${i}`,value})),used=new Set();
 const selected=[...item.target].map(value=>{const tile=tiles.find(entry=>entry.value===value&&!used.has(entry.id));used.add(tile.id);return tile.id;});
 assert.equal(scoreOrderedTiles(tiles,selected,item.expected).correct,true);
 assert.equal(r17ItemAvailable(p,item),true);
});
