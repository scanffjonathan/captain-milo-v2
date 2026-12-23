// Joue des parties de Milo avec les vrais planificateurs et le vrai suivi, sans
// écran. La règle « modèle déjà vu dans la partie » reprend celle des écrans.
import { freshProfile, record } from '../../src/store.js';
import { planR17Session, planR17Challenge } from '../../src/missions/r17-plan.mjs';
import { startM05, presentM05, answerM05, continueM05 } from '../../src/missions/mission-05-engine.mjs';
import { STADIUM_DELIVERY_IMAGES } from '../../src/missions/stadium-game.mjs';

export function installStorage(){
 const values=new Map();
 globalThis.localStorage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};
}
let counter=0;
const isWord=item=>!!item.isWord;

function playIsland(profile,missionIndex,succeeds){
 const key=`m0${missionIndex+1}`,visit=profile.sessions.filter(session=>session.mission===key).length,plan=planR17Session(profile,missionIndex);
 const id=`partie-${++counter}`,played=[],previousActivities=[],seenCodes=[];
 profile.sessions.push({id,mission:key});
 for(let step=0;step<7;step++){
  const items=planR17Challenge(profile,step,visit+missionIndex*3,{novelty:plan.novelty,presented:!!plan.novelty,previousActivities,missionKey:key,sessionId:id});
  for(const item of items){
   if(item.type==='deferred')continue;
   const target=String(item.target),nearModel=!!(plan.novelty&&target.toLowerCase().includes(plan.novelty))||seenCodes.includes(target)||!!item.guided,correct=succeeds(item);
   record(profile,{sessionId:id,missionId:key,itemId:item.id,primaryObjective:item.objective,secondaryNotions:item.secondary||[],target,correct,firstCorrect:correct,nearModel,mode:item.mode||'automatic',validation:item.mode==='parent_oral'?'parent':'automatic'});
   previousActivities.push({type:item.type,id:item.id,target:item.target,from:item.from,isWord:isWord(item)});
   if(['choice','build','transform'].includes(item.type))seenCodes.push(...target.split('–'));
   played.push({mission:key,step,type:item.type,target,isWord:isWord(item),nearModel,correct});
  }
 }
 return played;
}

function playStadium(profile,succeeds){
 const session=startM05(profile,()=>`partie-${++counter}`,STADIUM_DELIVERY_IMAGES),played=[];
 if(session.needsIntro)presentM05(profile,session);
 while(!session.completed){
  const item=session.questions[session.itemIndex];
  if(item){
   const step=session.challengeIndex,correct=succeeds(item);
   answerM05(profile,session,correct);
   const nearModel=!!item.guided,secondaryNotions=!item.isWord&&/^SYL_(READ|ENC)\./.test(item.objective)?[`syl.${item.target.toLowerCase()}.${item.objective.startsWith('SYL_READ')?'read':'encode'}`]:[];
   record(profile,{sessionId:session.id,missionId:'mission.05.stadium',itemId:item.id,primaryObjective:item.objective,secondaryNotions,target:item.target,correct,firstCorrect:correct,help:!!item.guided,nearModel,mode:item.mode,validation:item.type==='read'?'parent':'automatic'});
   played.push({mission:'m05',step,type:item.type,target:item.target,isWord:isWord(item),nearModel,correct});
  }
  continueM05(profile,session);
 }
 return played;
}

export function simulateRounds(rounds,{profile=freshProfile(),succeeds=()=>true,missions=[0,1,2,3,4]}={}){
 const games=[];
 for(let round=0;round<rounds;round++)for(const mission of missions)games.push(mission===4?playStadium(profile,succeeds):playIsland(profile,mission,succeeds));
 return {profile,games,items:games.flat()};
}
