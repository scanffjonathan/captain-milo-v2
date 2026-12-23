import { DEFAULT_SIMPLE_SOUNDS } from '../default-sounds.mjs';
import { graphReadiness, graphWasTaught, syllableReadiness } from './readiness.mjs';
import { R17_CODES, R17_WORDS, R17_SOUNDS, R17_SEQUENCES } from './r17-content.mjs';
import { M03_INITIAL_HUNTS } from './mission-03.mjs';
import { prepareInitialCards } from './initial-sound.mjs';
import { openingSyllables, recentWordUse } from './word-opening.mjs';
import { M05_OPENABLE_WORDS } from './mission-05-plan.mjs';

// Une syllabe lue ici sert aussi aux mots propres au stade, et inversement.
const OPENABLE_WORDS=[...R17_WORDS,...M05_OPENABLE_WORDS.filter(({word})=>!R17_WORDS.some(item=>item.word===word))];

const pick=(items,index)=>items[((index%items.length)+items.length)%items.length];
const hasGraph=(profile,graph)=>{
 const declared=profile.parentSoundDeclarationDetails?.[graph],taught=profile.r17TaughtGraphs?.[graph];
 if(profile.parentDeclarations?.[graph]==='unknown'&&!taught)return false;
 if(declared?.value==='unknown'&&declared.source==='parent'&&(!taught||typeof taught!=='string'||Date.parse(taught)<=Date.parse(declared.updatedAt)))return false;
 if(graphReadiness(profile,graph,'decode')&&graphReadiness(profile,graph,'encode'))return true;
 if(!profile.r17TaughtGraphs?.[graph])return false;
 const recent=(profile.history||[]).filter(e=>e.interpretable!==false&&!e.help&&!e.nearModel&&/^SYL_(ENC|READ|MAN)\./.test(e.primaryObjective||'')&&String(e.target||'').toLowerCase().includes(graph)).slice(-2);
 return !(recent.length===2&&recent.every(e=>e.correct===false));
};
const codeAllowed=(code,graphs)=>code.graphs.every(graph=>graphs.has(graph));

// Ne modifie jamais le profil ni les preuves. Une déclaration rend la
// correspondance utilisable sans l'inscrire comme une réussite observée.
export function planR17Session(profile, missionIndex=0){
 const known=DEFAULT_SIMPLE_SOUNDS.filter(graph=>hasGraph(profile,graph));
 const knownSet=new Set(known);
 const candidates=DEFAULT_SIMPLE_SOUNDS.filter(graph=>!knownSet.has(graph)&&R17_CODES.some(item=>item.graphs.includes(graph)&&item.graphs.every(other=>other===graph||knownSet.has(other))));
 const imageGraphs=['l','m','a','i'];
 const zooImageNovelty=missionIndex===2&&!imageGraphs.some(graph=>knownSet.has(graph))?candidates.find(graph=>imageGraphs.includes(graph)):null;
 const novelty=zooImageNovelty||(candidates.length?pick(candidates,missionIndex):null);
 return {known,novelty,noveltyData:novelty?R17_SOUNDS[novelty]:null,reason:novelty?(graphWasTaught(profile,novelty)?'revision':'discovery'):'review'};
}

export function r17ItemAvailable(profile,item,{novelty=null,presented=false}={}){
 if(item.type==='deferred')return true;
 const allowed=new Set(DEFAULT_SIMPLE_SOUNDS.filter(graph=>hasGraph(profile,graph)));
 if(novelty&&presented)allowed.add(novelty);
 const parts=item.type==='cards'?[item.target]:[item.target,item.from,...(item.choices||[])];
 if(parts.filter(Boolean).some(value=>[...String(value).toLowerCase()].some(char=>/[a-z]/.test(char)&&!allowed.has(char))))return false;
 if(item.objective==='SYL_SEQ.two_CV'&&[item.target,...item.choices].some(code=>code.split('–').some(part=>!syllableReadiness(profile,part.toLowerCase(),'read'))))return false;
 if(item.isWord){const word=R17_WORDS.find(entry=>entry.id===item.id);if(!word||!word.syllables.every(code=>code.length===1||syllableReadiness(profile,code.toLowerCase(),'read')))return false;}
 return true;
}

function planR17Item(profile,step,visit=0,{novelty=null,presented=false,previousActivities=[],missionKey='',sessionId=null}={}){
 const graphs=new Set(DEFAULT_SIMPLE_SOUNDS.filter(graph=>hasGraph(profile,graph)));
 if(novelty&&presented)graphs.add(novelty);
 const codes=R17_CODES.filter(item=>codeAllowed(item,graphs));
 if(!codes.length)return [{id:'R17-REPORT',type:'deferred',message:'Pour continuer, indiquez les sons connus dans l’espace parent ou présentez une correspondance simple avec votre enfant.'}];
 if(step===1){
  const targets=['l','m','a','i'].filter(graph=>graphs.has(graph));
  if(targets.length){const target=pick(targets,visit),bank=M03_INITIAL_HUNTS.filter(item=>item.target===target);return [prepareInitialCards(profile,bank,'phoneme',visit)];}
  if(missionKey==='m03')return [{id:'R17-REPORT-IMAGES',type:'deferred',message:'Pour ce défi illustré, présentez d’abord un son pour lequel les images sont disponibles, puis revenez au zoo.'}];
 }
 const previous=new Set(previousActivities.map(a=>String(a.target||'').toUpperCase()));
 const fresh=codes.filter(item=>!previous.has(item.code));
 const pool=fresh.length?fresh:codes;
 const noveltyCodes=novelty&&presented?pool.filter(item=>item.graphs.includes(novelty)):[];
 const due=pool.filter(item=>['read','encode'].some(direction=>{const date=profile.notions?.[`syl.${item.code.toLowerCase()}.${direction}`]?.nextReview;return date&&Date.parse(date)<=Date.now();}));
 const recentByCode=pool.filter(item=>{const recent=(profile.history||[]).filter(entry=>entry.interpretable!==false&&!entry.help&&!entry.nearModel&&/^SYL_(ENC|READ|MAN)\./.test(entry.primaryObjective||'')&&String(entry.target||'').toUpperCase()===item.code).slice(-2);return recent.length===2&&recent.every(entry=>entry.correct===false);});
 const selectedPool=step===0&&noveltyCodes.length?noveltyCodes:recentByCode.length?recentByCode:due.length?due:pool;
 const target=pick(selectedPool,visit+step).code,reason=selectedPool===noveltyCodes?'decouverte':selectedPool===recentByCode?'difficulte':selectedPool===due?'revision_echue':'revision';
 const others=codes.map(item=>item.code).filter(code=>code!==target);
 // Les distracteurs sont des codes disponibles ; jamais des graphèmes inconnus.
 const similar=others.sort((a,b)=>((b[0]===target[0])+(b[1]===target[1]))-((a[0]===target[0])+(a[1]===target[1])));
 const recent=(profile.history||[]).filter(e=>e.interpretable!==false&&!e.help&&!e.nearModel&&e.primaryObjective==='SYL_ENC.CV').slice(-2);
 const difficult=recent.length===2&&recent.every(e=>e.correct===false);
 const choices=[target,...similar.slice(0,difficult?2:5)];
 const choice={id:`R17-SEL-${target}`,type:'choice',mechanic:'spoken_syllable_choice',objective:'SYL_ENC.CV',target,expected:target,choices,secondary:[`syl.${target.toLowerCase()}.encode`],mode:'automatic',selectionReason:reason};
 const readCode=(code,selectionReason)=>({id:`R17-LIRE-${code}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:code,secondary:[`syl.${code.toLowerCase()}.read`],mode:'parent_oral',selectionReason});
 const read=readCode(target,reason);
 const build={id:`R17-CON-${target}`,type:'build',mechanic:'syllable_builder',objective:'SYL_ENC.CV',target,expected:[...target],choices:[...new Set([...target,...choices.flatMap(code=>[...code])])].slice(0,7),secondary:[`syl.${target.toLowerCase()}.encode`],mode:'automatic',selectionReason:reason};
 if(step===0)return [choices.length>1?choice:build];
 if(step===1||step===4)return [build];
 if(step===2){
  const source=codes.find(item=>item.code!==target&&[...item.code].filter((char,i)=>char!==target[i]).length===1&&!previousActivities.some(a=>a.type==='transform'&&[String(a.from).toUpperCase(),String(a.target).toUpperCase()].sort().join()=== [item.code,target].sort().join()));
  if(source)return [{...build,id:`R17-TRF-${source.code}-${target}`,type:'transform',mechanic:'syllable_transform',objective:source.code[0]===target[0]?'SYL_MAN.replace_vowel':'SYL_MAN.replace_consonant',from:source.code}];
  return [choices.length>1?choice:read];
 }
 if(step===3){
  const bank=R17_SEQUENCES.filter(item=>item.parts.every(code=>R17_CODES.some(entry=>entry.code===code&&codeAllowed(entry,graphs))&&syllableReadiness(profile,code.toLowerCase(),'read')));
  if(bank.length>=2){const targetSeq=pick(bank,visit),options=[targetSeq,...bank.filter(item=>item.code!==targetSeq.code).slice(0,5)];return [{id:targetSeq.id,type:'choice',mechanic:'spoken_sequence_choice',objective:'SYL_SEQ.two_CV',target:targetSeq.code,expected:targetSeq.code,choices:options.map(item=>item.code),mode:'automatic'}];}
  return [choices.length>1?choice:read];
 }
 if(step===5||step===6){
  // Une syllabe déjà vue dans la partie, ou portant le son qui vient d'être
  // présenté, serait enregistrée comme lue d'après modèle et n'ouvrirait rien.
  const seen=previousActivities.flatMap(a=>String(a.target||'').toUpperCase().split('–'));
  const [opening]=openingSyllables(profile,OPENABLE_WORDS,{canUse:graph=>graphs.has(graph),exclude:[...seen,...codes.filter(item=>novelty&&presented&&item.graphs.includes(novelty)).map(item=>item.code)]});
  const openingRead=opening?readCode(opening,'ouverture_mot'):null;
  const eligible=R17_WORDS.filter(word=>word.graphs.every(graph=>graphs.has(graph))&&word.syllables.every(code=>code.length===1||syllableReadiness(profile,code.toLowerCase(),'read'))&&!previous.has(word.word)&&(step!==5||word.word.length<=4));
  if(eligible.length){
   const uses=recentWordUse(profile,sessionId),least=Math.min(...eligible.map(item=>uses(item.word)));
   const word=pick(eligible.filter(item=>uses(item.word)===least),visit+step);
   if(step===5){const target=word.word,extras=[...graphs].map(x=>x.toUpperCase()).filter(x=>!target.includes(x)).slice(0,2);return [{id:word.id,type:'build',mechanic:'word_builder',objective:'WORD_BUILD.2syl',target,expected:[...target],choices:[...target,...extras],isWord:true,secondary:[`word.${target.toLowerCase()}.build`],mode:'automatic'},...(openingRead?[openingRead]:[])];}
   return [{id:word.id,type:'read',mechanic:'oral_reading',objective:word.syllables.length>=3?'WORD_READ.3plus':'WORD_READ.2syl',target:word.word,isWord:true,secondary:[`word.${word.word.toLowerCase()}.read`],mode:'parent_oral'}];
  }
  if(openingRead)return [openingRead];
 }
 return [read];
}

export function planR17Challenge(profile,step,visit=0,options={}){
 const first=planR17Item(profile,step,visit,options);
 if(first[0].type==='deferred'||first[0].type==='cards'||step>=5)return first;
 const history=[...(options.previousActivities||[])],result=[];
 for(let i=0;i<3;i++){
  const [item]=i===0?first:planR17Item(profile,step,visit+i,{...options,previousActivities:history});
  if(result.some(old=>old.type===item.type&&old.target===item.target&&old.from===item.from))break;
  result.push(item);history.push(item);
 }
 return result;
}
