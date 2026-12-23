import { syllableReadiness } from './readiness.mjs';

const autonomous=entry=>entry.interpretable!==false&&!entry.help&&!entry.nearModel;

// Un mot reste fermé tant qu'une de ses syllabes n'est ni lue ni déclarée.
// Renvoie les syllabes à faire lire pour ouvrir ces mots, la plus utile d'abord :
// celle du mot le plus proche de s'ouvrir. Une syllabe manquée passe après les
// autres, pour ne pas reproposer la même difficulté à chaque partie.
export function openingSyllables(profile,words,{canUse,exclude=[]}){
 const excluded=new Set(exclude),found=new Map();
 for(const {word,syllables} of words){
  if(![...word.toLowerCase()].every(canUse))continue;
  const missing=[...new Set(syllables)].filter(code=>code.length>1&&!syllableReadiness(profile,code.toLowerCase(),'read'));
  for(const code of missing)if(!excluded.has(code))found.set(code,Math.min(found.get(code)??Infinity,missing.length));
 }
 const failures=new Map();
 (profile.history||[]).forEach((entry,index)=>{
  if(autonomous(entry)&&entry.primaryObjective==='SYL_READ.CV')failures.set(String(entry.target||'').toUpperCase(),entry.correct===false?index:-1);
 });
 return [...found].map(([code,missing])=>({code,missing,failure:failures.get(code)??-1})).sort((a,b)=>a.failure-b.failure||a.missing-b.missing).map(item=>item.code);
}

// Nombre d'exercices sur chaque mot dans les deux parties précédentes.
export function recentWordUse(profile,sessionId=null){
 const sessions=[],uses=new Map(),history=profile.history||[];
 for(let i=history.length-1;i>=0;i--){
  const entry=history[i];
  if(!entry.sessionId||entry.sessionId===sessionId)continue;
  if(!sessions.includes(entry.sessionId)){if(sessions.length===2)break;sessions.push(entry.sessionId);}
  if(!/^WORD_(?!PREFIX)/.test(entry.primaryObjective||''))continue;
  const word=String(entry.target||'').toUpperCase();
  uses.set(word,(uses.get(word)||0)+1);
 }
 return word=>uses.get(word)||0;
}
