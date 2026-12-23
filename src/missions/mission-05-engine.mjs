import { selectM05Novelty, planM05Challenge, m05ItemAvailable, M05_CHALLENGES } from './mission-05-plan.mjs';
import { createM05Session, prepareM05Challenge, advanceM05Session, recordM05Result, creditM05Challenge } from './mission-05-session.mjs';
import { unlockStadiumBootsIfComplete } from './stadium-reward.mjs';

// Corrige uniquement l'annotation pédagogique affichée par erreur dans les
// questions ou sélections en cours, sans modifier identifiants ni historique.
export function repairM05PrefixLabels(session) {
  const clean=value=>value==='MOT (jamais MOTO imposé)'?'MOT':value;
  for(const item of session.questions||[]) if(item.type==='prefix') {
    if(Array.isArray(item.choices))item.choices=item.choices.map(clean);
    if(Array.isArray(item.expected))item.expected=item.expected.map(clean);
  }
  if(Array.isArray(session.selected))session.selected=session.selected.map(clean);
}

// Le choix reste associé à la mission, même après une partie terminée.
export function startM05(profile, makeId, images) {
  if (profile.m05Progress && !profile.m05Progress.completed) {
    repairM05PrefixLabels(profile.m05Progress);
    if (images) profile.m05Progress.images=images;
    const pending=profile.m05Progress;
    // Un défi sans question peut devenir admissible après une mise à jour
    // du profil. Ne jamais remplacer une question déjà présentée.
    if(pending.deferred && !pending.needsIntro && !pending.feedback && !pending.hadAnswer && !(pending.questions||[]).length) prepareNextM05(profile,pending);
    else refreshM05Pending(profile,pending);
    return profile.m05Progress;
  }
  if (!profile.m05Novelty) profile.m05Novelty=selectM05Novelty(profile);
  const session=createM05Session(makeId(), profile.m05Novelty);
  session.visit=(profile.sessions||[]).filter(entry=>entry.mission==='m05').length;
  session.needsIntro=!!session.novelty && !profile.m05Presented;
  session.presented=!!profile.m05Presented;
  session.previousTargets=[];
  session.images=images||[];
  profile.m05Progress=session;
  profile.sessions ||= [];
  profile.sessions.push({id:session.id,mission:'m05',missionId:session.missionId,startedAt:session.startedAt,chaseWins:{}});
  prepareNextM05(profile,session);
  return session;
}

export function refreshM05Pending(profile,session){
  if(session.needsIntro||session.feedback||session.deferred||session.completed)return;
  const options={novelty:session.novelty,presented:session.presented,availableImages:session.images||[]};
  if(session.questions.slice(session.itemIndex).every(item=>m05ItemAvailable(profile,item,options)))return;
  // Ne pas effacer l'historique déjà enregistré ni attribuer la pièce :
  // le défi sera repris dans une partie ultérieure avec un plan admissible.
  session.deferred=true;
  session.selected=[];
  session.tileIds=[];
}

export function prepareNextM05(profile,session) {
  if (session.completed || session.challengeIndex>=M05_CHALLENGES.length) return;
  const plan=planM05Challenge(profile,session.challengeIndex,{novelty:session.novelty,presented:session.presented,previousTargets:session.previousTargets,availableImages:session.images,visit:session.visit||0,sessionId:session.id});
  const shuffled=values=>{
    const result=[...values];
    for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  };
  prepareM05Challenge(session,plan.items.map(item=>({...item,
    ...(item.choices?{choices:shuffled(item.choices)}:{}),
    ...(item.tiles?{tiles:shuffled(item.tiles)}:{}),
    ...(item.images?{images:shuffled(item.images)}:{})
  })));
}

export function presentM05(profile,session) {
  if (!session.needsIntro || !session.novelty) return false;
  profile.r17TaughtGraphs ||= {};
  profile.r17TaughtGraphs[session.novelty]=new Date().toISOString();
  profile.m05Presented=true;
  session.presented=true;
  session.needsIntro=false;
  prepareNextM05(profile,session);
  return true;
}

export function answerM05(profile,session,correct,details={}) {
  const item=session.questions[session.itemIndex];
  if (session.needsIntro || !recordM05Result(session,correct,details)) return null;
  session.previousTargets.push(item.target);
  profile.rewards ||= {};
  creditM05Challenge(session,profile.rewards);
  unlockStadiumBootsIfComplete(profile.rewards);
  const saved=(profile.sessions||[]).find(entry=>entry.id===session.id);
  if (saved) saved.chaseWins={...session.chaseWins};
  return item;
}

export function continueM05(profile,session) {
  const oldIndex=session.challengeIndex;
  if (!advanceM05Session(session)) return false;
  if (session.completed) {
    const saved=(profile.sessions||[]).find(entry=>entry.id===session.id);
    if (saved) saved.finishedAt=new Date().toISOString();
  } else if (oldIndex!==session.challengeIndex) prepareNextM05(profile,session);
  else refreshM05Pending(profile,session);
  return true;
}
