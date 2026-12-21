import test from 'node:test';
import assert from 'node:assert/strict';
import { startM05, presentM05, answerM05, continueM05 } from '../src/missions/mission-05-engine.mjs';
import { unlockStadiumBootsIfComplete } from '../src/missions/stadium-reward.mjs';

const profile=known=>({parentDeclarations:Object.fromEntries([...known].map(g=>[g,'known'])),notions:{},history:[],sessions:[],rewards:{missions:{m04:{pieces:['old']}}}});

test('la nouveauté et la partie reprennent sans créer une nouvelle session',()=>{
 const p=profile('amil');
 const session=startM05(p,()=> 'one');
 assert.equal(session.novelty,'p');
 assert.equal(session.needsIntro,true);
 assert.equal(answerM05(p,session,true),null);
 assert.equal(presentM05(p,session),true);
 const restored=JSON.parse(JSON.stringify(p));
 const resumed=startM05(restored,()=> 'two');
 assert.equal(resumed.id,'one');
 assert.equal(resumed.presented,true);
 assert.equal(restored.sessions.length,1);
 assert.equal(restored.rewards.missions.m04.pieces[0],'old');
});

test('une partie peut différer des défis sans fabriquer de réponses ni de pièces',()=>{
 const p=profile('');
 const session=startM05(p,()=> 'one');
 for(let i=0;i<6;i++){
  assert.equal(session.deferred,true);
  assert.equal(continueM05(p,session),true);
 }
 assert.equal(session.completed,true);
 assert.equal(p.history.length,0);
 assert.equal(p.rewards.missions.m05,undefined);
 assert.ok(p.sessions[0].finishedAt);
});

test('une nouveauté déjà choisie ne change pas lors des parties suivantes',()=>{
 const p=profile('amil');
 const session=startM05(p,()=> 'one');
 session.completed=true;
 p.parentDeclarations.p='known';
 assert.equal(startM05(p,()=> 'two').novelty,'p');
});

test('un défi n’attribue sa pièce qu’après toutes ses réponses et garde les erreurs',()=>{
 const p=profile('amilp');
 let session=startM05(p,()=> 'one');
 if(session.needsIntro)presentM05(p,session);
 assert.ok(session.questions.length>1);
 const count=session.questions.length;
 for(let i=0;i<count;i++){
  assert.ok(answerM05(p,session,true));
  assert.equal(p.rewards.missions.m05?.pieces?.length||0,i===count-1?1:0);
  session=JSON.parse(JSON.stringify(session));
  p.m05Progress=session;
  assert.equal(continueM05(p,session),true);
 }
 assert.deepEqual(p.rewards.missions.m05.pieces,['M05.D01']);
 assert.equal(session.challengeIndex,1);
 assert.deepEqual(p.rewards.missions.m04.pieces,['old']);
});

test('les crampons exigent les six défis distincts cumulés sans modifier les autres gadgets',()=>{
 const rewards={missions:{m05:{pieces:['M05.D01','M05.D02','M05.D03','M05.D04','M05.D05','M05.D05']}},equipment:{cape:true},equipped:{cape:true}};
 assert.equal(unlockStadiumBootsIfComplete(rewards),false);
 rewards.missions.m05.pieces.push('M05.D06');
 assert.equal(unlockStadiumBootsIfComplete(rewards),true);
 assert.equal(unlockStadiumBootsIfComplete(rewards),false);
 assert.deepEqual(rewards.equipment,{cape:true,stadiumBoots:true});
 assert.deepEqual(rewards.equipped,{cape:true});
});

test('un profil admissible peut terminer les six défis et recevoir un seul gadget',()=>{
 const p=profile('amiloptub');
 p.parentSyllableFamilies={l:true,m:true,p:true,t:true,b:true};
 const session=startM05(p,()=> 'six',['lama','lapin','lion','loup','limace','puma','captain_milo','docteur_panne','pirate','robot']);
 if(session.needsIntro)presentM05(p,session);
 while(!session.completed){
  assert.equal(session.deferred,false,`défi ${session.challengeIndex+1} différé`);
  assert.ok(answerM05(p,session,true));
  assert.equal(continueM05(p,session),true);
 }
 assert.deepEqual(p.rewards.missions.m05.pieces,['M05.D01','M05.D02','M05.D03','M05.D04','M05.D05','M05.D06']);
 assert.equal(p.rewards.equipment.stadiumBoots,true);
 assert.deepEqual(p.rewards.missions.m04.pieces,['old']);
});

test('une déclaration retirée pendant la pause diffère la question devenue inaccessible',()=>{
 const p=profile('amilptf');
 const session=startM05(p,()=> 'one');
 const questionIds=session.questions.map(item=>item.id);
 const removed=session.questions[0].target[0].toLowerCase();
 p.parentDeclarations[removed]='unknown';
 const resumed=startM05(p,()=> 'two');
 assert.equal(resumed.deferred,true);
 assert.deepEqual(resumed.questions.map(item=>item.id),questionIds);
 assert.equal(p.rewards.missions.m05,undefined);
 assert.equal(continueM05(p,resumed),true);
 assert.equal(resumed.challengeIndex,1);
});

test('la reprise conserve les questions et actualise les illustrations disponibles sans toucher aux récompenses',()=>{
 const p=profile('amilp');const session=startM05(p,()=> 'one',['lama']);
 const before=JSON.stringify(session.questions), rewards=JSON.stringify(p.rewards);
 const restored=JSON.parse(JSON.stringify(p));
 const resumed=startM05(restored,()=> 'two',['lama','lapin','micro']);
 assert.equal(resumed.id,'one');assert.deepEqual(resumed.images,['lama','lapin','micro']);
 assert.equal(JSON.stringify(resumed.questions),before);assert.equal(JSON.stringify(restored.rewards),rewards);
 assert.equal(restored.sessions.length,1);
 assert.deepEqual(startM05(restored,()=> 'three').images,['lama','lapin','micro']);
});

test('la reprise corrige l’ancienne étiquette sans perdre sélection, réponses ou récompenses',()=>{
 const p=profile('amilopt');const session=startM05(p,()=> 'one');
 session.needsIntro=false;session.deferred=false;session.challengeIndex=1;session.itemIndex=0;
 session.questions=[{id:'identifiant-historique',type:'prefix',target:'MO',expected:['MOT (jamais MOTO imposé)'],choices:['MOT (jamais MOTO imposé)','LOT']}];
 session.selected=['MOT (jamais MOTO imposé)'];session.answeredItems=[];session.feedback=null;
 const before=JSON.stringify(p.rewards);const resumed=startM05(p,()=> 'two');
 assert.deepEqual(resumed.questions[0].choices,['MOT','LOT']);assert.deepEqual(resumed.questions[0].expected,['MOT']);assert.deepEqual(resumed.selected,['MOT']);
 assert.equal(resumed.questions[0].id,'identifiant-historique');assert.equal(JSON.stringify(p.rewards),before);assert.equal(resumed.deferred,false);
});

test('la reprise réévalue un défi reporté sans question après modification du profil', async()=>{
 const {prepareNextM05}=await import('../src/missions/mission-05-engine.mjs');
 const p=profile('aml');p.parentSyllableFamilies={};
 const images=['lama','lapin','lion','loup','limace'];
 const session=startM05(p,()=> 'one',images);
 session.needsIntro=false;session.presented=true;session.challengeIndex=5;session.previousTargets=[];
 session.chaseWins={'M05.D01':true};prepareNextM05(p,session);
 assert.equal(session.deferred,true);assert.equal(session.questions.length,0);
 const rewards=JSON.stringify(p.rewards);const priorHistory=JSON.stringify(p.history);
 p.parentSyllableFamilies={l:true,m:true};
 const resumed=startM05(p,()=> 'two',images);
 assert.equal(resumed.id,'one');assert.equal(resumed.deferred,false);
 assert.deepEqual(resumed.questions.map(x=>x.target),['LAMA']);
 assert.deepEqual(resumed.chaseWins,{'M05.D01':true});assert.equal(JSON.stringify(p.rewards),rewards);
 assert.equal(JSON.stringify(p.history),priorHistory);assert.equal(p.sessions.length,1);
});

test('les syllabes reconnues débloquent la reprise et la pièce après livraison réussie',async()=>{
 const {prepareNextM05}=await import('../src/missions/mission-05-engine.mjs');
 const p=profile('aml');const images=['lama','lapin','lion','loup','limace'];
 const session=startM05(p,()=> 'one',images);
 session.needsIntro=false;session.presented=true;session.challengeIndex=5;
 prepareNextM05(p,session);assert.equal(session.deferred,true);
 p.history=['la','ma'].map(code=>({primaryObjective:'SYL_ENC.CV',secondaryNotions:[`syl.${code}.encode`],correct:true,mode:'automatic'}));
 const resumed=startM05(p,()=> 'unused',images);
 assert.equal(resumed.deferred,false);assert.equal(resumed.questions[0].target,'LAMA');
 assert.equal(p.rewards.missions.m05,undefined);
 assert.ok(answerM05(p,resumed,true));
 assert.deepEqual(p.rewards.missions.m05.pieces,['M05.D06']);
 assert.equal(p.history.length,2);
});

test('une question déjà montrée et devenue inadmissible ne change pas à la reprise',()=>{
 const p=profile('amilptf');const session=startM05(p,()=> 'one');
 const ids=session.questions.map(x=>x.id);const removed=session.questions[0].target[0].toLowerCase();
 p.parentDeclarations[removed]='unknown';startM05(p,()=> 'two');assert.equal(session.deferred,true);
 p.parentDeclarations[removed]='known';const resumed=startM05(p,()=> 'three');
 assert.equal(resumed.deferred,true);assert.deepEqual(resumed.questions.map(x=>x.id),ids);
});
