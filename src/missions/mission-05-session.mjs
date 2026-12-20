import { M05_CHALLENGES } from './mission-05-plan.mjs';

// État limité à M05 : les données des autres missions restent inchangées.
export function createM05Session(id, novelty=null, startedAt=new Date().toISOString()) {
  return {id,missionId:'mission.05.stadium',novelty,startedAt,challengeIndex:0,itemIndex:0,questions:[],answeredItems:[],challengeCorrect:true,hadAnswer:false,feedback:null,chaseWins:{},completed:false};
}

// Les pièces cumulées sont stockées selon les identifiants stables de défi.
export function creditM05Challenge(session, rewards) {
  const challenge=M05_CHALLENGES[session.challengeIndex];
  if (!challenge || !session.questions.length || session.itemIndex!==session.questions.length-1 || !session.hadAnswer || !session.challengeCorrect || !session.questions.every(item=>(session.answeredItems||[]).includes(item.id))) return false;
  rewards.missions ||= {};
  rewards.missions.m05 ||= {pieces:[],puzzleCompleted:false};
  const pieces=rewards.missions.m05.pieces;
  if (!pieces.includes(challenge.id)) pieces.push(challenge.id);
  session.chaseWins[challenge.id]=true;
  return true;
}

export function recordM05Result(session, correct, {interpretable=true}={}) {
  const item=session.questions[session.itemIndex];
  session.answeredItems ||= [];
  if (session.feedback || !item || session.answeredItems.includes(item.id)) return false;
  session.answeredItems.push(item.id);
  session.hadAnswer ||= interpretable;
  if (!interpretable || !correct) session.challengeCorrect=false;
  session.feedback={correct:!!correct,interpretable};
  return true;
}

// Préserver le plan déjà présenté lors d'une reprise ; un défi sans contenu
// admissible est explicitement différé et ne peut pas obtenir de récompense.
export function prepareM05Challenge(session, items) {
  if (!Array.isArray(items)) throw new TypeError('Liste de questions attendue');
  session.questions=items;
  session.itemIndex=0;
  session.answeredItems=[];
  session.challengeCorrect=true;
  session.hadAnswer=false;
  session.feedback=null;
  session.deferred=items.length===0;
}

export function advanceM05Session(session) {
  if (!session.deferred && !session.feedback) return false;
  if (!session.deferred && session.itemIndex+1<session.questions.length) {
    session.itemIndex++;
    session.feedback=null;
    return true;
  }
  session.challengeIndex++;
  session.questions=[];
  session.feedback=null;
  session.deferred=false;
  session.completed=session.challengeIndex>=M05_CHALLENGES.length;
  return true;
}
