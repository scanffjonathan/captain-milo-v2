import test from 'node:test';
import assert from 'node:assert/strict';
import { errorHelp, feedbackHtml, firstMissHelp, struck, readingBlocks, spokenBlocks } from '../src/missions/error-help.mjs';
import { startM05, answerM05, continueM05, replayM05, m05ReplayOffer, missedM05Challenges } from '../src/missions/mission-05-engine.mjs';
import { retryM05Item, recordM05Retry, askM05Again } from '../src/missions/mission-05-session.mjs';
import { STADIUM_DELIVERY_IMAGES as IMAGES } from '../src/missions/stadium-game.mjs';
import { miloSource } from '../src/feedback/export-milo.mjs';
import { getReadWords } from '../src/reading-library.mjs';
import { installStorage } from './helpers/milo-simulation.mjs';
import { freshProfile } from '../src/store.js';

installStorage();
let n=0;const id=()=>`s${++n}`;
const families=profile=>{profile.parentSyllableFamilies=Object.fromEntries([...'lmptsbjdv'].map(letter=>[letter,true]));return profile;};
const pieces=profile=>profile.rewards?.missions?.m05?.pieces||[];
// `fail(challengeIndex,itemIndex)` : première réponse fausse, puis nouvel essai réussi.
function play(profile,session,fail=()=>false){
 while(!session.completed){
  if(!session.deferred){
   const wrong=fail(session.challengeIndex,session.itemIndex);
   answerM05(profile,session,!wrong);
   if(wrong){assert.ok(retryM05Item(session));assert.ok(recordM05Retry(session,true));}
  }
  continueM05(profile,session);
 }
}

test('découpage montré et dit après une erreur',()=>{
 assert.deepEqual(readingBlocks('SALAMI'),['SA','LA','MI']);
 assert.deepEqual(readingBlocks('LA'),['L','A']);
 assert.equal(spokenBlocks('LA'),'llll… aaa… la');
 assert.equal(spokenBlocks('PAPI'),'pa… pi… papi');
 assert.equal(spokenBlocks('MA–MI'),'ma… mi');
});

test('la lettre qui diffère est repérée, sans HTML injecté',()=>{
 const {html}=errorHelp({type:'choice',target:'LA'},'LI');
 assert.match(html,/L<u>I<\/u>/);assert.match(html,/L<u>A<\/u>/);
 assert.doesNotMatch(errorHelp({type:'comprehension',target:'LAMA'},'<img>').html,/<img>/i);
});

test('premier raté : seule la partie fausse est barrée, la solution attend le second',()=>{
 assert.equal(struck('TA','TU'),'T<s>A</s>');assert.equal(struck('LAMA','LAVABO'),'<s>LAMA</s>');
 const items=[[{type:'choice',target:'LA'},'LI'],[{type:'wordChoice',target:'PAPA'},'PAPI'],[{type:'choice',target:'MA–MI'},'MA–LI'],[{type:'build',target:'LAMA',expected:[...'LAMA']},[...'LAMI']],[{type:'transform',from:'LA',target:'LI'},[...'LU']],[{type:'comprehension',target:'LAMA'},'LAPIN'],[{type:'prefix',target:'MA',expected:['MARIN']},['LIMACE']],[{type:'cards',target:'m',cards:[{id:'a',word:'moto',expected:true},{id:'b',word:'lit'}]},['b']]];
 for(const [item,response] of items){
  const first=feedbackHtml({feedback:{correct:false,interpretable:true,response},item,prefix:'x'}),help=firstMissHelp(item,response);
  assert.doesNotMatch(first,/Il fallait|wanted|MARIN|moto/,item.type);
  if(item.target.length>1)assert.ok(!first.replace(/<[^>]*>/g,'').includes(item.target),item.type);
  if(item.target.length>1)assert.ok(!help.adult.includes(item.target),item.type);
  if(!['prefix','cards'].includes(item.type)){assert.match(first,/<s>/);assert.match(feedbackHtml({feedback:{correct:false,interpretable:true,retried:true,response},item,prefix:'x'}),/Il fallait/);}
 }
 assert.doesNotMatch(firstMissHelp({type:'comprehension',target:'LAMA'},'<img>').html,/<img>/i);
});

test('un seul nouvel essai, et aucune mention d’erreur si la lecture est non interprétable',()=>{
 const item={type:'read',target:'PAPA'};
 assert.match(feedbackHtml({feedback:{correct:false,interpretable:true},item,prefix:'x'}),/data-x-retry/);
 assert.match(feedbackHtml({feedback:{correct:false,interpretable:true,retried:true},item,prefix:'x'}),/data-x-next/);
 const skipped=feedbackHtml({feedback:{correct:false,interpretable:false},item,prefix:'x'});
 assert.match(skipped,/data-x-again/);assert.match(skipped,/data-x-next/);assert.doesNotMatch(skipped,/data-x-retry/);
});

test('une erreur corrigée au nouvel essai ne donne ni pièce ni gadget ; le défi rejoué sans erreur les donne',()=>{
 const profile=families(freshProfile()),session=startM05(profile,id,IMAGES);
 play(profile,session,(challenge,item)=>challenge===2&&item===0);
 assert.equal(pieces(profile).length,5);assert.ok(!pieces(profile).includes('M05.D03'));
 assert.ok(!profile.rewards.equipment?.stadiumBoots);
 assert.deepEqual(missedM05Challenges(profile,IMAGES),[2]);
 assert.deepEqual(m05ReplayOffer(profile,IMAGES),{count:1,pending:false});
 // Nouvelle erreur pendant la reprise : toujours rien.
 const again=replayM05(profile,id,IMAGES,{sameGame:true});
 assert.equal(again.id,session.id);assert.equal(again.challengeIndex,2);
 assert.deepEqual(m05ReplayOffer(profile,IMAGES),{count:1,pending:true});
 play(profile,again,()=>true);
 assert.equal(pieces(profile).length,5);
 // Plus tard, dans une nouvelle partie, sans erreur.
 const later=replayM05(profile,id,IMAGES);
 assert.notEqual(later.id,session.id);
 play(profile,later);
 assert.equal(pieces(profile).length,6);assert.equal(profile.rewards.equipment.stadiumBoots,true);
 assert.equal(m05ReplayOffer(profile,IMAGES),null);
});

test('une mission entière en cours n’est jamais remplacée par la reprise d’un défi',()=>{
 const profile=families(freshProfile());
 play(profile,startM05(profile,id,IMAGES),challenge=>challenge===0);
 const full=startM05(profile,id,IMAGES);
 assert.equal(m05ReplayOffer(profile,IMAGES),null);
 assert.equal(startM05(profile,id,IMAGES),full);
});

test('les questions rejouées juste après évitent celles qui viennent d’être corrigées',()=>{
 const profile=families(freshProfile()),session=startM05(profile,id,IMAGES),seen=session.questions.map(item=>item.target);
 play(profile,session,challenge=>challenge===0);
 const again=replayM05(profile,id,IMAGES,{sameGame:true});
 assert.ok(again.questions.every(item=>!seen.includes(item.target)));
});

test('une lecture non interprétable ne retire pas la pièce, mais n’en donne pas à elle seule',()=>{
 for(const [skipped,expected] of [[index=>index===2,true],[()=>true,false]]){
  const profile=families(freshProfile()),session=startM05(profile,id,IMAGES);
  while(session.challengeIndex<4){answerM05(profile,session,true);continueM05(profile,session);}
  assert.equal(session.questions.length,3);
  for(let i=0;i<3;i++){
   answerM05(profile,session,!skipped(i),{interpretable:!skipped(i)});
   assert.equal(pieces(profile).includes('M05.D05')&&skipped(i),false);
   continueM05(profile,session);
  }
  assert.equal(pieces(profile).includes('M05.D05'),expected);
 }
});

test('« Relire » redonne un vrai premier essai',()=>{
 const profile=families(freshProfile()),session=startM05(profile,id,IMAGES),item=session.questions[0];
 answerM05(profile,session,false,{interpretable:false});
 assert.ok(askM05Again(session));assert.equal(session.feedback,null);
 assert.ok(answerM05(profile,session,true));
 assert.equal(session.previousTargets.filter(target=>target===item.target).length,1);
 assert.equal(session.challengeCorrect,true);
});

test('le nouvel essai figure dans l’export sans devenir une réussite autonome ni un mot lu',()=>{
 const profile=freshProfile();
 profile.history.push({id:'e1',timestamp:'2026-12-23T10:00:00.000Z',sessionId:'s',missionId:'mission.05.stadium',challengeId:'M05.D04',itemId:'i',primaryObjective:'WORD_RECOG.heard',target:'PAPA',expected:'PAPA',response:'PAPI',correct:false,firstCorrect:false,attempts:1,help:false,nearModel:false,interpretable:true,solutionRevealedBeforeResponse:false,readingEvidence:{kind:'word_choice',word:'PAPA'},retry:{attempts:2,timestamp:'2026-12-23T10:00:09.000Z',correct:true,response:'PAPA',solutionRevealedBeforeResponse:true,trace:{responseMs:900}}});
 const [item]=miloSource(profile).items;
 assert.deepEqual(item.tentatives.map(t=>[t.numero,t.reponse,t.correcte,t.temps_ms]),[[1,'PAPI',false,null],[2,'PAPA',true,900]]);
 assert.equal(item.reussite_premier_essai,false);assert.equal(item.statut,'reussite_plusieurs_tentatives');
 assert.equal(item.aides.correction_montree_avant_reessai,true);
 assert.deepEqual(getReadWords(profile.history),[]);
});
