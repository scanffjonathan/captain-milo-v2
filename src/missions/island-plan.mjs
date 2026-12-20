import { M04_SYLLABLES, M04_PREFIX_BANK, M04_MIXED_PREFIX_BANK, M04_FIND_BANK, M04_SORT_BANK, M04_SEQUENCES, M04_TRANSFORMS, M04_WORDS, planIslandProfile, islandItemChoices } from './mission-04.mjs';
import { M03_MIXED_PREFIX_ITEMS, M03_SEQUENCE_ITEMS } from './mission-03.mjs';

const pick=(arr,n)=>arr[((n%arr.length)+arr.length)%arr.length];
const wordsToCards=(words,expected)=>words.map((word,i)=>({id:`${i}-${word}`,word,presentation:'word',expected:expected.includes(word)}));
const selId={MO:1,LI:2,LO:3,MA:4,MI:5,LA:6};
const decId={MO:1,LI:2,LO:3,MA:4,MI:5,LA:6};
const lireId={LAMA:1,AMI:2,MILO:3,MO:4,LO:5,MI:6,LA:7,LI:8,MA:9};
const codesFor=(profile, oPresented)=>islandItemChoices(profile,{oPresented});
const codeChoices=available=>{
 if(available.length===6)return [...M04_SYLLABLES];
 if(available.includes('MO') && !available.includes('LA'))return ['MA','MI','MO','A','I','O'];
 if(available.includes('LA'))return ['MA','MI','LA','LI','A','I'];
 return ['MA','MI','A','I'];
};
const chooseCode=(code,available)=>({id:`M04-SEL${selId[code]}`,type:'choice',mechanic:'spoken_syllable_choice',objective:'SYL_ENC.CV',target:code,expected:code,choices:codeChoices(available),secondary:[`syl.${code.toLowerCase()}.encode`]});
const readCode=(code,final=false)=>({id:final?`M04-LIRE${lireId[code]}`:`M04-DEC${decId[code]}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:code,secondary:[`syl.${code.toLowerCase()}.read`],mode:'parent_oral'});
const buildCode=(code,available,guided=false)=>({id:code==='MA'&&available.length===1?'M04-CON-R1':`M04-CON${{MO:1,LO:2,LI:3,MA:4,MI:5,LA:6}[code]}`,type:'build',mechanic:'syllable_builder',objective:'SYL_ENC.CV',target:code,expected:[...code],choices:available.includes('MO')?['M','L','A','I','O']:['M','A','I','N','L'],secondary:[`syl.${code.toLowerCase()}.encode`],guided});
const defer=()=>({id:'M04-REPORT',type:'deferred',message:'Pour continuer, révisez d’abord les sons A et M avec votre enfant dans les missions précédentes, puis revenez à la mission.'});
const readyAll=(p,values)=>values.every(x=>p.ready[x]);
const normalized=value=>String(value||'').trim().toUpperCase();
const transformPair=(from,target)=>[normalized(from),normalized(target)].sort().join('→');
const previousPair=a=>{const original=M04_TRANSFORMS.find(item=>item.id===a.id);const from=a.from||original?.from;return from?transformPair(from,a.target||original.target):null;};
// Ne pas présenter O comme une nouveauté si la partie a été interrompue avant
// cette présentation et que le parent le déclare désormais connu.
export function skipKnownIslandSoundIntro(game,profile){
 if(!game.needsIntro||profile.parentDeclarations?.o!=='known')return false;
 game.needsIntro=false;game.introducedO=false;return true;
}
export function hasRepeatedIslandManipulation(previous,upcoming){
 const built=new Set(),pairs=new Set();
 for(const a of previous){if(a.type==='build'&&!a.isWord)built.add(normalized(a.target));if(a.type==='transform'){const pair=previousPair(a);if(pair)pairs.add(pair);}}
 for(const a of upcoming){
  if(a.type==='build'&&!a.isWord){const target=normalized(a.target);if(built.has(target))return true;built.add(target);}
  if(a.type==='transform'){const pair=previousPair(a);if(pair&&pairs.has(pair))return true;if(pair)pairs.add(pair);}
 }
 return false;
}

export function planIslandChallenge(profile,step,visit=0,{oPresented=false,previousActivities=[]}={}) {
 const p=planIslandProfile(profile), available=codesFor(profile,oPresented), known=available.filter(code=>p.ready[code]);
 const full=available.length===6, four=['MA','MI','LA','LI'].every(x=>available.includes(x));
 if(!available.length)return [defer()];
 const accessible=known.length?known:available;
 const cycle=(list,count,offset=0)=>Array.from({length:Math.min(count,list.length)},(_,i)=>pick(list,visit+i+offset));
 if(step===0){
  if(available.length===1)return [buildCode(available[0],available,true),readCode(available[0])];
  let targets=oPresented&&full?['MO','LI','LO','MA']:cycle(available,Math.min(4,available.length));
  const due=available.flatMap(code=>['read','encode'].map(direction=>({code,date:profile.notions?.[`syl.${code.toLowerCase()}.${direction}`]?.nextReview}))).filter(item=>item.date&&Date.parse(item.date)<=Date.now()).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
  if(due.length&&!oPresented)targets=[due[0].code,...targets.filter(code=>code!==due[0].code)].slice(0,targets.length);
  const reads=targets.length===2?[targets[0]]:targets.slice(2);
  return [...targets.slice(0,2).map(code=>chooseCode(code,available)),...reads.map(code=>readCode(code))];
 }
 if(step===1){
  const recent=(profile.history||[]).filter(entry=>entry.missionId==='mission.04.treasure_island' && ['WORD_PREFIX.phoneme','PH_POS.end'].includes(entry.primaryObjective) && entry.interpretable!==false && !entry.help && !entry.nearModel).slice(-2);
  if(recent.length===2 && recent.every(entry=>entry.correct===false) && recent[0].primaryObjective===recent[1].primaryObjective && recent[0].target===recent[1].target){
   const final=recent[1].primaryObjective==='PH_POS.end';
   const id=final&&full&&p.oFunctional?'M04-TRI2':four?'M04-TRI1':'M04-TRI4';
   const sort=M04_SORT_BANK.find(item=>item.id===id);
   if(sort.bins.every(bin=>bin==='O'?p.oFunctional:p.graphs[bin.toLowerCase()]))return [{...sort,bank:M04_SORT_BANK.filter(candidate=>candidate.position===sort.position && candidate.bins.join()===sort.bins.join()),type:'sort',mechanic:'image_sort',objective:sort.position==='final'?'PH_POS.end':'initial_map.multi',mode:'automatic'}];
  }
  let eligible=M04_FIND_BANK.filter(item=>item.id==='M04-REP6'||(item.id==='M04-REP1'&&four)||(item.id==='M04-REP2'&&four)||(['M04-REP3','M04-REP4','M04-REP5'].includes(item.id)&&full&&p.oFunctional));
  if(!p.graphs.i||!p.graphs.m||!p.graphs.a)eligible=[];
  if(!eligible.length)return [buildCode(pick(accessible,visit),available,true)];
  return cycle(eligible,Math.min(3,eligible.length)).map(item=>({...item,type:'cards',mechanic:'card_multiselect',objective:item.position==='final'?'PH_POS.end':'WORD_PREFIX.phoneme',cards:wordsToCards(item.words,item.expected),targetType:'phoneme',targetMode:'spoken',mode:'automatic'}));
 }
 if(step===2){
  const transformations=M04_TRANSFORMS.filter(item=>available.includes(item.from)&&available.includes(item.target));
  const targets=oPresented&&full?['MO','LO']:cycle(available,Math.min(2,available.length));
  const built=new Set(previousActivities.filter(a=>a.type==='build'&&!a.isWord).map(a=>normalized(a.target)));
  const ordered=[...targets,...available.filter(code=>!targets.includes(code))];
  const builders=ordered.filter(code=>!built.has(normalized(code))).slice(0,Math.min(2,available.length)).map(code=>buildCode(code,available,available.length===1||!p.ready[code]));
  const pairs=new Set(previousActivities.filter(a=>a.type==='transform').map(previousPair).filter(Boolean));
  const variants=[];
  let last=normalized(builders.at(-1)?.target||previousActivities.at(-1)?.target);
  for(let i=0;i<transformations.length&&variants.length<3;i++){
   const item=pick(transformations,visit+i+1),pair=transformPair(item.from,item.target);
   if(pairs.has(pair)||normalized(item.target)===last)continue;
   pairs.add(pair);last=normalized(item.target);
   variants.push({...item,type:'transform',mechanic:'syllable_transform',objective:item.from[0]===item.target[0]?'SYL_MAN.replace_vowel':'SYL_MAN.replace_consonant',choices:available.includes('MO')?['M','L','A','I','O']:['M','A','I','N','L'],expected:[...item.target],secondary:[`syl.${item.target.toLowerCase()}.encode`]});
  }
  return builders.length||variants.length?[...builders,...variants]:[readCode(pick(accessible,visit))];
 }
 if(step===3){
  const recent=(profile.history||[]).filter(entry=>entry.missionId==='mission.04.treasure_island' && entry.primaryObjective==='WORD_PREFIX.code' && entry.interpretable!==false && !entry.help && !entry.nearModel).slice(-2);
  if(four && readyAll(p,['MA','MI','LA','LI']) && recent.length===2 && recent.every(entry=>entry.correct===false) && recent[0].target===recent[1].target){
   const mixed=M04_MIXED_PREFIX_BANK.find(item=>item.target===String(recent[0].target).toLowerCase());
   if(mixed){const item={...mixed,type:'cards',mechanic:'card_multiselect',objective:'WORD_PREFIX.code',cards:mixed.rows.map(([word,presentation],i)=>({id:`${i}-${word}`,word,presentation,expected:mixed.expected.includes(word)})),targetType:'prefix',targetMode:'spoken',mode:'automatic'};const bank=[item,...M03_MIXED_PREFIX_ITEMS.filter(candidate=>candidate.target===item.target).map(candidate=>({...candidate,type:'cards',targetType:'prefix',targetMode:'spoken'}))];return [{...item,bank}];}
  }
  let bank=M04_PREFIX_BANK.filter(item=>{const index=Number(item.id.match(/\d+$/)?.[0]);if(index>=9)return readyAll(p,['MA','MI']);if(index>=5)return full&&readyAll(p,M04_SYLLABLES);return four&&readyAll(p,['MA','MI','LA','LI']);});
  if(!bank.length)return [available.length===1?buildCode(available[0],available,true):chooseCode(pick(accessible,visit),available)];
  return cycle(bank,Math.min(3,bank.length)).map(item=>({...item,type:'cards',mechanic:'card_multiselect',objective:'WORD_PREFIX.code',cards:wordsToCards(item.words,item.expected),targetType:'prefix',targetMode:'spoken',mode:'automatic',secondary:[`prefix.${item.target}`]}));
 }
 if(step===4){
  const bank=[...M04_SEQUENCES,...M03_SEQUENCE_ITEMS].filter(item=>item.choices.every(choice=>choice.split('–').every(code=>available.includes(code)&&p.ready[code])));
  if(!bank.length)return [available.length===1?buildCode(available[0],available,true):chooseCode(pick(accessible,visit),available)];
  return cycle(bank,Math.min(4,bank.length)).map((item,index)=>{
   if(full&&visit%2===1&&index===0){const expected=item.target.split('–'),choices=[...M04_SYLLABLES];if(expected[0]===expected[1])choices.push(expected[0]);return {...item,type:'build',mechanic:'sequence_builder',objective:'SYL_SEQ.two_CV',expected,choices,target:item.target,mode:'automatic'};}
   return {...item,type:'choice',mechanic:'spoken_sequence_choice',objective:'SYL_SEQ.two_CV',expected:item.target,mode:'automatic'};
  });
 }
 if(step===5){
  const syllabicFull=full&&readyAll(p,M04_SYLLABLES);
  const can={lama:available.includes('LA')&&available.includes('MA')&&p.ready.LA&&p.ready.MA,ami:available.includes('MI')&&p.ready.MI&&p.graphs.a,Milo:available.includes('LO')&&available.includes('MI')&&p.ready.MI&&p.ready.LO};
  const bank=M04_WORDS.filter(item=>can[item.target]&&((item.id==='M04-MOT1'||item.id==='M04-MOT2'||item.id==='M04-MOT3')?syllabicFull:true));
  if(!bank.length)return [buildCode(pick(accessible,visit),available,true)];
  return cycle(bank,Math.min(3,bank.length)).map(item=>({...item,type:'build',mechanic:'word_builder',objective:'WORD_BUILD.2syl',secondary:[`word.${item.target.toLowerCase()}.build`],tiles:item.choices.map((value,i)=>({id:`${item.id}-${i}`,value})),isWord:true,mode:'automatic'}));
 }
 if(step===6){
  const candidates=[];
  if(available.includes('LA')&&available.includes('MA')&&p.ready.LA&&p.ready.MA&&!previousActivities.some(a=>a.isWord&&String(a.target).toUpperCase()==='LAMA')){
   const bank=[['COMP1',['lapin','lama','lion','loup','mouton']],['COMP2',['lapin','limace','lama','lune','lion','iguane']]].map(([id,words])=>({id:`M04-${id}`,type:'comprehension',mechanic:'word_to_image',objective:'WORD_COMP.same_initial',target:'LAMA',expected:'lama',cards:words.map((word,i)=>({id:`${i}-${word}`,word,presentation:'image',expected:word==='lama'})),isWord:true,mode:'automatic'}));
   candidates.push({...pick(bank,visit),bank});
  }
  for(const [word,allowed] of [['LAMA',available.includes('LA')&&p.ready.LA&&p.ready.MA],['AMI',available.includes('MI')&&p.ready.MI&&p.graphs.a],['MILO',available.includes('LO')&&p.ready.MI&&p.ready.LO]])if(allowed&&!previousActivities.some(a=>a.isWord&&String(a.target).toUpperCase()===word))candidates.push({id:`M04-LIRE${lireId[word]}`,type:'read',mechanic:'oral_reading',objective:'WORD_READ.2syl',target:word==='MILO'?'Milo':word,isWord:true,mode:'parent_oral',secondary:[`word.${word.toLowerCase()}.read`]});
  if(available.includes('LO')&&p.ready.MI&&p.ready.LO&&p.ready.LA&&p.ready.MA){const words=['LAMA','AMI','MILO'],target=pick(words,visit);candidates.push({id:`M04-RECH${words.indexOf(target)+1}`,type:'wordChoice',mechanic:'spoken_word_choice',objective:'WORD_RECOG.heard',target,expected:target,choices:words,isWord:true,mode:'automatic'});}
  const reads=cycle(known,Math.min(candidates.length?2:3,known.length)).map(code=>readCode(code,true));
  return [...(candidates.length?[pick(candidates,visit)]:[]),...reads].length?[...(candidates.length?[pick(candidates,visit)]:[]),...reads]:[readCode(pick(accessible,visit),true)];
 }
 throw new Error('Défi inconnu');
}
