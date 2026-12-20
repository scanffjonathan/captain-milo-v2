import test from 'node:test';
import assert from 'node:assert/strict';
import { MISSION_04, M04_PREFIX_BANK, M04_FIND_BANK, M04_SEQUENCES, M04_WORDS, planIslandProfile } from '../src/missions/mission-04.mjs';
import { planIslandChallenge, hasRepeatedIslandManipulation } from '../src/missions/island-plan.mjs';
const profile=(graphs={},families={})=>({parentDeclarations:graphs,parentSyllableFamilies:families,notions:{},history:[...Object.entries(graphs).filter(([,value])=>value==='known').map(([g])=>({primaryObjective:`gp.${g}.${g}`,validation:'parent',correct:true,help:false,nearModel:false})),...Object.keys(families).filter(g=>families[g]&&graphs[g]==='known').flatMap(g=>['a','i','o'].filter(v=>graphs[v]==='known').map(v=>({primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${g}${v}.read`],validation:'parent',correct:true,help:false,nearModel:false})))],sessions:[]});

test('la mission et ses banques gardent les identifiants et réponses de la fiche',()=>{
 assert.equal(MISSION_04.challenges.length,7);assert.equal(new Set(MISSION_04.challenges.map(x=>x.id)).size,7);
 for(const row of [...M04_PREFIX_BANK,...M04_FIND_BANK]){assert.ok(row.words.length>=5);assert.ok(row.expected.every(word=>row.words.includes(word)));}
 for(const row of M04_SEQUENCES){assert.equal(row.choices.length,6);assert.equal(new Set(row.choices).size,6);assert.ok(row.choices.includes(row.target));}
 for(const row of M04_WORDS){assert.equal(row.expected.join('').toLowerCase(),row.target.toLowerCase());}
});
test('O ne peut être introduit si un prérequis manque',()=>{
 const p=profile({a:'known',m:'known',i:'known'});assert.equal(planIslandProfile(p).canIntroduceO,false);
 for(let step=0;step<7;step++)for(const item of planIslandChallenge(p,step))assert.ok(!['MO','LO'].includes(String(item.target).toUpperCase()));
 assert.equal(planIslandProfile(profile({a:'known',m:'known',i:'known',l:'known'})).canIntroduceO,true);
});
test('une déclaration parentale seule ne remplace pas une observation',()=>{
 const p={parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},notions:{},history:[]};
 assert.equal(planIslandProfile(p).canIntroduceO,true);
 assert.notEqual(planIslandChallenge(p,0)[0].type,'deferred');
 assert.deepEqual(p.history,[]);assert.deepEqual(p.notions,{});
});
test('les sept défis ont un repli écrit et ne créent pas de preuve de son isolé',()=>{
 const profiles=[profile(),profile({a:'known',m:'known'}),profile({a:'known',m:'known',i:'known'}),profile({a:'known',m:'known',i:'known',l:'known'}),profile({a:'known',m:'known',i:'known',l:'known',o:'known'},{m:true,l:true})];
 for(const p of profiles)for(let visit=0;visit<8;visit++)for(let step=0;step<7;step++)for(const item of planIslandChallenge(p,step,visit)){
  assert.ok(['deferred','choice','wordChoice','read','build','transform','cards','sort','comprehension'].includes(item.type));
  assert.ok(!String(item.objective||'').startsWith('GP_'));
  if(item.type==='choice'||item.type==='wordChoice')assert.ok(item.choices.includes(item.expected));
  if(item.type==='cards'){assert.ok(item.cards.some(c=>c.expected));assert.ok(item.cards.some(c=>!c.expected));}
  if(item.type==='transform')assert.equal([...item.from].filter((c,i)=>c!==item.target[i]).length,1);
 }
});

test('la déclaration des familles ne rend pas O nouveau automatiquement disponible',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known'},{m:true,l:true});
 let state=planIslandProfile(p);assert.equal(state.canIntroduceO,true);assert.equal(state.ready.MO,false);assert.equal(state.ready.LO,false);
 p.notions['gp.o.o']={status:'découverte'};state=planIslandProfile(p);assert.equal(state.ready.MO,false);assert.equal(state.ready.LO,false);
 p.history.push({primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.mo.read'],correct:true,help:false,nearModel:false,interpretable:true,validation:'parent'});
 state=planIslandProfile(p);assert.equal(state.ready.MO,true);assert.equal(state.ready.LO,false);
 assert.equal(p.notions['GP_DEC.gp.o.o'],undefined);
});
test('une difficulté de repérage ciblée propose un tri imagé, sans inventer de preuve phonémique',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known',o:'known'},{m:true,l:true});
 const errors=()=>({missionId:'mission.04.treasure_island',primaryObjective:'PH_POS.end',target:'o',correct:false,interpretable:true,help:false,nearModel:false});
 p.history.push(errors(),errors());const item=planIslandChallenge(p,1)[0];assert.equal(item.id,'M04-TRI2');assert.equal(item.type,'sort');assert.ok(item.bank.some(x=>x.id==='M04-TRI3'));
 p.history.at(-1).target='a';assert.notEqual(planIslandChallenge(p,1)[0].type,'sort');
});
test('les familles déclarées ne contournent pas des graphèmes indisponibles',()=>{
 const p=profile({a:'known',m:'known',i:'known'},{m:true,l:true});
 for(let step=0;step<7;step++)for(const item of planIslandChallenge(p,step)){
  if(item.isWord)assert.notEqual(String(item.target).toLowerCase(),'lama');
  if(item.type==='choice')assert.ok(item.choices.every(c=>!c.includes('O')));
 }
});

test('la construction des codes doubles dispose de deux cartes identiques',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known',o:'known'},{m:true,l:true});
 const item=planIslandChallenge(p,4,5)[0];assert.equal(item.type,'build');assert.equal(item.objective,'SYL_SEQ.two_CV');assert.deepEqual(item.expected,['LO','LO']);assert.equal(item.choices.filter(x=>x==='LO').length,2);
});
test('une correspondance acquise devient à revoir après deux erreurs autonomes',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known'});p.notions['gp.a.a']={status:'acquise'};
 p.history.push(...[false,false].map(correct=>({primaryObjective:'gp.a.a',validation:'parent',correct,nearModel:false,help:false})));
 assert.equal(planIslandProfile(p).graphs.a,false);
});

test('une difficulté de fusion récente reporte la présentation de O',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known'},{m:true,l:true});
 p.history.push(...[false,false].map(correct=>({primaryObjective:'SYL_ENC.CV',secondaryNotions:['syl.mi.encode'],target:'MI',correct,nearModel:false,help:false})));
 assert.equal(planIslandProfile(p).fragile,true);assert.equal(planIslandProfile(p).canIntroduceO,false);
});

test('le pont ne redemande pas une construction déjà réalisée, indépendamment de la casse',()=>{
 const previous=[{type:'build',target:'ma'}];
 const limited=profile({a:'known',m:'known'});
 const fallback=planIslandChallenge(limited,2,0,{previousActivities:previous});
 assert.deepEqual(fallback.map(x=>x.type),['read']);
 assert.equal(fallback[0].target,'MA');
 const p=profile({a:'known',m:'known',i:'known'});
 for(let visit=0;visit<8;visit++){
  const items=planIslandChallenge(p,2,visit,{previousActivities:previous});
  assert.ok(items.some(x=>x.type==='build'&&x.target==='MI'));
  assert.equal(hasRepeatedIslandManipulation(previous,items),false);
 }
});

test('les transformations inverses ne sont pas répétées, y compris dans une ancienne partie',()=>{
 const p=profile({a:'known',m:'known',i:'known',l:'known',o:'known'},{m:true,l:true});
 const previous=[{type:'transform',id:'M04-TRF8',target:'la'}];
 assert.equal(hasRepeatedIslandManipulation(previous,[{type:'transform',id:'M04-TRF12',from:'LA',target:'MA'}]),true);
 for(const candidate of [p,profile({a:'known',m:'known',i:'known'}),profile({a:'known',m:'known',i:'known',l:'known'})]){
  for(let visit=0;visit<12;visit++){
   const items=planIslandChallenge(candidate,2,visit,{previousActivities:previous});
   assert.equal(hasRepeatedIslandManipulation(previous,items),false);
   for(const item of items.filter(x=>x.type==='transform'))assert.equal([...item.from].filter((c,i)=>c!==item.target[i]).length,1);
  }
 }
});
