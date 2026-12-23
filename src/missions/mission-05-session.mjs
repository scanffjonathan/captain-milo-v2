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
  if (!pieces.includes(challenge.id)) { pieces.push(challenge.id); (session.gained ||= []).push(challenge.id); }
  session.chaseWins[challenge.id]=true;
  return true;
}

export function recordM05Result(session, correct, {interpretable=true}={}) {
  const item=session.questions[session.itemIndex];
  session.answeredItems ||= [];
  if (session.feedback || !item || session.answeredItems.includes(item.id)) return false;
  session.answeredItems.push(item.id);
  session.hadAnswer ||= interpretable;
  // Une lecture non interprétable n'est ni une réussite ni une erreur.
  if (interpretable && !correct) session.challengeCorrect=false;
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
  session.retrying=false;
  session.deferred=items.length===0;
}

// Deuxième essai après l'explication : il ne modifie ni la réussite du défi ni
// la liste des questions évaluées.
export function retryM05Item(session) {
  const {feedback}=session;
  if (!feedback || feedback.correct || feedback.interpretable===false || feedback.retried) return false;
  session.feedback=null;
  session.retrying=true;
  return true;
}
export function recordM05Retry(session, correct) {
  if (!session.retrying) return false;
  session.retrying=false;
  session.feedback={correct:!!correct,interpretable:true,retried:true};
  return true;
}
// Lecture non jugée : la question redevient un premier essai.
export function askM05Again(session) {
  if (session.feedback?.interpretable!==false) return false;
  const item=session.questions[session.itemIndex];
  session.answeredItems=session.answeredItems.filter(id=>id!==item.id);
  session.previousTargets?.pop();
  item.asks=(item.asks||0)+1;
  session.feedback=null;
  return true;
}

export function advanceM05Session(session) {
  if (!session.deferred && !session.feedback) return false;
  if (!session.deferred && session.itemIndex+1<session.questions.length) {
    session.itemIndex++;
    session.feedback=null;
    return true;
  }
  // En reprise, seuls les défis manqués de la file sont joués.
  session.challengeIndex=!session.replay?session.challengeIndex+1:session.queue.length?session.queue.shift():M05_CHALLENGES.length;
  session.questions=[];
  session.feedback=null;
  session.deferred=false;
  session.completed=session.challengeIndex>=M05_CHALLENGES.length;
  return true;
}
