import test from 'node:test';
import assert from 'node:assert/strict';
import {createM05Session,creditM05Challenge,recordM05Result,prepareM05Challenge,advanceM05Session} from '../src/missions/mission-05-session.mjs';

test('la progression est unique par défi et les pièces se cumulent entre sessions',()=>{
 const rewards={missions:{m04:{pieces:['old']}}};
 const s=createM05Session('test');s.questions=[{id:'one'},{id:'two'}];
 assert.equal(creditM05Challenge(s,rewards),false);
 assert.equal(recordM05Result(s,true),true);
 assert.equal(creditM05Challenge(s,rewards),false);
 s.itemIndex=1;s.feedback=null;recordM05Result(s,true);
 assert.equal(creditM05Challenge(s,rewards),true);
 assert.equal(creditM05Challenge(s,rewards),true);
 assert.deepEqual(rewards.missions.m05.pieces,['M05.D01']);
 assert.deepEqual(rewards.missions.m04.pieces,['old']);
 assert.deepEqual(Object.keys(s.chaseWins),['M05.D01']);
});
test('une erreur, un report ou une réponse non interprétable ne donnent pas de pièce',()=>{
 for(const result of [{correct:false,interpretable:true},{correct:false,interpretable:false}]){
  const s=createM05Session('test');s.questions=[{id:'one'}];
  recordM05Result(s,result.correct,result);
  assert.equal(creditM05Challenge(s,{}),false);
 }
 const deferred=createM05Session('test');assert.equal(creditM05Challenge(deferred,{}),false);
});
test('une réponse déjà validée ne peut pas être enregistrée deux fois',()=>{
 const s=createM05Session('test');s.questions=[{id:'one'}];
 assert.equal(recordM05Result(s,false),true);
 assert.equal(recordM05Result(s,true),false);
 assert.equal(s.challengeCorrect,false);
});

test('la dernière question ne donne pas une pièce avant sa réponse',()=>{
 const s=createM05Session('test');s.questions=[{id:'one'},{id:'two'}];
 recordM05Result(s,true);s.itemIndex=1;s.feedback=null;
 assert.equal(creditM05Challenge(s,{}),false);
});

test('la reprise conserve le défi et interdit de passer une question sans réponse',()=>{
 const session=createM05Session('test');
 prepareM05Challenge(session,[{id:'one'},{id:'two'}]);
 assert.equal(advanceM05Session(session),false);
 recordM05Result(session,true);
 let resumed=JSON.parse(JSON.stringify(session));
 assert.equal(advanceM05Session(resumed),true);
 assert.equal(resumed.itemIndex,1);
 assert.deepEqual(resumed.answeredItems,['one']);
 assert.equal(advanceM05Session(resumed),false);
 recordM05Result(resumed,true);
 assert.equal(creditM05Challenge(resumed,{}),true);
 assert.equal(advanceM05Session(resumed),true);
 assert.equal(resumed.challengeIndex,1);
});

test('un défi différé peut être passé sans pièce et sans réponse fictive',()=>{
 const session=createM05Session('test');
 prepareM05Challenge(session,[]);
 assert.equal(creditM05Challenge(session,{}),false);
 assert.equal(advanceM05Session(session),true);
 assert.equal(session.challengeIndex,1);
 assert.deepEqual(session.answeredItems,[]);
});
