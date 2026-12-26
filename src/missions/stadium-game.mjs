import { MISSION_05 } from './mission-05.mjs';
import { startM05, presentM05, answerM05, continueM05, replayM05, m05ReplayOffer, missedM05Challenges, shuffleM05Item } from './mission-05-engine.mjs';
import { recordM05Result, retryM05Item, recordM05Retry, askM05Again } from './mission-05-session.mjs';
import { errorHelp, feedbackHtml, firstMissHelp, isFirstMiss, replayLabel, struck, struckParts } from './error-help.mjs';
import { asksAutonomy, autonomyHtml, markAutonomy, markItemAutonomy, oralJudgeHtml, recordRetry, toggleAutonomy } from './autonomy.mjs';
import { victoryHtml } from '../victory.mjs';
import { playPieceAward } from '../piece-award.mjs';
import { STADIUM_BOOTS } from './stadium-reward.mjs';
import { R17_SOUNDS } from './r17-content.mjs';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Ne proposer que des objets réellement dessinés et disponibles.
const zoo={lama:[0,0],lapin:[1,0],limace:[2,0],lit:[3,0],lion:[1,1],loup:[2,1],lampe:[0,2],avocat:[1,2],lavabo:[2,2]};
const stadium={puma:[0,0],tuba:[1,0],salami:[2,0],bus:[0,1],fil:[1,1],mur:[2,1],bateau:[0,2],ballon:[1,2]};
const extra1={marteau:[0,0],moto:[1,1],ananas:[2,1]};
const extra2={melon:[0,0],riz:[1,0],avion:[2,0],maison:[0,1],arbre:[1,1]};
export const STADIUM_DELIVERY_IMAGES=Object.freeze([...Object.keys(zoo),...Object.keys(stadium),...Object.keys(extra1),...Object.keys(extra2),'micro','piano','vélo','captain_milo','docteur_panne','pirate','robot']);
export function stadiumImageArt(name){
 if(name==='captain_milo'||name==='docteur_panne'||name==='robot')return `<img class="stadium-character" src="${name==='captain_milo'?'./captain-milo-standing.webp':name==='docteur_panne'?'./docteur-panne-running.webp':'./robot-objectif.svg'}" alt=""/>`;
 if(name==='pirate'||name==='micro')return `<span class="zoo-art m2-art ${name}" aria-hidden="true"></span>`;
 if(name==='vélo'||name==='piano')return `<span class="zoo-art island-art" style="background-position:${name==='vélo'?'0 0':'100% 0'}" aria-hidden="true"></span>`;
 if(zoo[name]){const [x,y]=zoo[name];return `<span class="zoo-art zoo-new" style="background-position:${x*100/3}% ${y*50}%" aria-hidden="true"></span>`;}
 if(stadium[name]){const [x,y]=stadium[name];return `<span class="stadium-art" style="background-position:${x*50}% ${y*50}%" aria-hidden="true"></span>`;}
 const group=extra1[name]?'first':extra2[name]?'second':null;
 if(group){const [x,y]=(group==='first'?extra1:extra2)[name];return `<span class="stadium-extra-art stadium-extra-${group}" style="background-position:${x*50}% ${y*100}%" aria-hidden="true"></span>`;}
 return '<span class="zoo-emoji" aria-hidden="true">❔</span>';
}

// Les activités et leur historique sont raccordés à la session persistante.
export function createStadiumGame(hooks){
 const {getProfile,save,record,setDiscovery,setScreen,rerender,caseToggle,caseClass,toggleCase,getCase,openPuzzle,miloPose,tracker,mountObservation,review=null}=hooks;
 // `review` : écran prêté à la mission de révision, une question à la fois et sans pièce.
 let session=null,justAwarded=false;
 const pieceCount=()=>getProfile().rewards?.missions?.m05?.pieces?.length||0;
 const persist=()=>{if(!review)getProfile().m05Progress=session;save(getProfile());};
 const exit=screen=>{leave();if(review)review.quit(screen);else show(screen);};
 const show=screen=>{setScreen(screen);rerender();};
 const current=()=>session.questions[session.itemIndex];
 // Contexte de l'exercice affiché, pour le suivi et les observations du parent.
 const itemContext=()=>{const item=current();return {sessionId:session.id,missionId:MISSION_05.id,challengeId:MISSION_05.challenges[session.challengeIndex].id,itemId:item?.id||null,...(review?{review:true}:{}),position:[...(review?['rev',session.review.index]:[]),session.challengeIndex,session.itemIndex,...(session.replayNo?[`r${session.replayNo}`]:[]),...(item?.asks?[`a${item.asks}`]:[])].join('.'),...(session.retrying||session.feedback?.retried?{phase:'retry'}:{}),miniGame:item?.mechanic||null,primaryObjective:item?.objective||null,target:item?.target||null};};
 const leave=()=>{if(session&&!session.completed)tracker?.leave(session);};
 const choiceClass=(item,value)=>{
  if(!session.feedback)return session.selected.includes(value)?'selected':'';
  const expected=item.type==='comprehension'?item.answer:item.expected;
  const correct=Array.isArray(expected)?expected.includes(value):expected===value;
  // Premier raté : la bonne réponse n'est pas signalée.
  if(isFirstMiss(session.feedback))return !session.selected.includes(value)?'':correct?'selected':'wrong';
  return correct?'good':session.selected.includes(value)?'wrong':'';
 };
 const start=()=>{session=startM05(getProfile(),()=>crypto.randomUUID(),STADIUM_DELIVERY_IMAGES);session.selected ||= [];session.tileIds ||= [];persist();show('m5game');};
 const replay=options=>{const next=replayM05(getProfile(),()=>crypto.randomUUID(),STADIUM_DELIVERY_IMAGES,options);if(!next)return;session=next;session.selected ||= [];session.tileIds ||= [];persist();show('m5game');};
 const clearInput=()=>{session.selected=[];session.tileIds=[];};
 const retry=()=>{if(!retryM05Item(session))return;session.questions[session.itemIndex]=shuffleM05Item(current());clearInput();tracker?.clock.start(`retry-${session.entryId}`);persist();rerender();};
 const askAgain=()=>{if(!askM05Again(session))return;clearInput();persist();rerender();};
 // Deuxième essai : gardé avec la première réponse, donc sans effet sur les
 // pièces, les acquis, la bibliothèque ou l'adaptation.
 const answerRetry=(correct,response,autonomy)=>{
  if(!recordM05Retry(session,correct))return;
  session.feedback.response=response;
  recordRetry(getProfile(),session.entryId,{correct,response,autonomy,responseMs:tracker?.clock.elapsed(`retry-${session.entryId}`)??null});
  tracker?.clock.stop();persist();rerender();
 };
 const answer=(correct,response,interpretable=true,autonomy=null)=>{
  if(session.retrying){answerRetry(correct,response,autonomy);return;}
  const item=current(),corrected=(session.modelled||[]).includes(item.target);
  const before=pieceCount();
  if(review){if(!recordM05Result(session,correct,{interpretable}))return;if(interpretable&&!correct)session.modelled.push(item.target);}
  else if(!answerM05(getProfile(),session,correct,{interpretable}))return;
  justAwarded=pieceCount()>before;
  session.feedback.response=response;
  const evidence=item.isWord?({build:'word_build',read:'oral',wordChoice:'word_choice',comprehension:'word_to_image'}[item.type]):null;
  const nearModel=!!item.guided || corrected || !!(session.novelty && session.presented && session.previousTargets.length===1 && item.target.toLowerCase().includes(session.novelty));
  const syllable=!item.isWord && /^SYL_(READ|ENC)\./.test(item.objective)?[`syl.${item.target.toLowerCase()}.${item.objective.startsWith('SYL_READ')?'read':'encode'}`]:[];
  const prefixResults=item.type==='prefix'?{omissions:item.expected.filter(value=>!response.includes(value)),falsePositives:response.filter(value=>!item.expected.includes(value))}:{};
  const entry=record(getProfile(),{sessionId:session.id,missionId:MISSION_05.id,challengeId:MISSION_05.challenges[session.challengeIndex].id,itemId:item.id,miniGame:item.mechanic,primaryObjective:item.objective,secondaryNotions:syllable,target:item.target,expected:item.expected??null,response,options:item.choices||item.tiles||item.images||[],correct,firstCorrect:correct,interpretable,help:!!item.guided,nearModel,mode:item.mode,validation:item.type==='read'?'parent':'automatic',displayCase:getCase(),correctionShown:correct,solutionRevealedBeforeResponse:!!item.guided,readingEvidence:evidence?{kind:evidence,word:item.target}:null,...prefixResults,...tracker?.answered(session,itemContext()),...review?.entry(session)});
  markAutonomy(getProfile(),entry,autonomy);
  tracker?.recorded(session,entry);session.entryId=entry.id;session.autonomy=null;
  persist();rerender();
 };
 const next=()=>{if(asksAutonomy(session.feedback,current()?.type==='read'))markItemAutonomy(getProfile(),session.entryId,session.autonomy,session.feedback.retried);session.autonomy=null;if(review){review.next();return;}const before=pieceCount();if(!continueM05(getProfile(),session))return;justAwarded=pieceCount()>before;session.selected=[];session.tileIds=[];persist();show(session.completed?'m5complete':'m5game');};
 function view(){
  if(!session)return '';
  if(session.completed){
   const pieces=getProfile().rewards?.missions?.m05?.pieces?.length||0,total=MISSION_05.challenges.length,ready=pieces>=total,missed=missedM05Challenges(getProfile(),STADIUM_DELIVERY_IMAGES).length;
   return victoryHtml({figure:miloPose('success'),title:session.replay&&!ready?'Défis rejoués !':'Le stade retrouve son calme !',text:'Tu as aidé Captain Milo à préparer le match.',pieces,gained:session.gained?.length,total,reward:'les crampons éclair',rewardArt:STADIUM_BOOTS,puzzle:{image:'./mission-05-puzzle.webp',attribute:'data-stadium-puzzle',completed:getProfile().rewards?.missions?.m05?.puzzleCompleted},note:ready?'':missed?'Il manque des pièces : rejoue les défis manqués sans erreur pour les gagner.':'Tu pourras revenir pour les défis restants.',actions:`${missed?`<button class="primary" data-stadium-replay-missed>${replayLabel(missed)}</button>`:''}<button class="${ready||missed?'quiet-btn':'primary'}" data-stadium-home>Retour aux missions</button>`});
  }
  const item=current(),done=!!session.feedback,locked=session.needsIntro,total=MISSION_05.challenges.length;
  const first=isFirstMiss(session.feedback),help=done&&session.feedback.retried&&!session.feedback.correct?errorHelp(item,session.feedback.response).adult:null,hint=first?firstMissHelp(item,session.feedback.response).adult:'';
  // Premier raté : un conseil suit la consigne. Second raté : l'explication la remplace.
  const note=text=>`<details class="parent-note" open><summary>Pour l’adulte</summary><p>${help?esc(help):text+hint}</p></details>`;
  const r=getProfile().rewards?.missions?.m05?.pieces||[];
  const intro=locked?`<details class="parent-note" open><summary>Pour l’adulte</summary><p>Présentez ${esc(session.novelty.toUpperCase())} : ${esc(R17_SOUNDS[session.novelty].sound)}, comme dans ${esc(R17_SOUNDS[session.novelty].example)}. Accompagnez la première combinaison écrite.</p><button class="primary" data-stadium-present>Son présenté ✓</button></details>`:'';
  let content='';
  if(session.deferred)content=locked?'':'<p class="child-copy">Ce défi sera proposé plus tard, quand les mots nécessaires seront disponibles.</p><button class="primary" data-stadium-next>Continuer ➜</button>';
  else if(item.type==='choice'||item.type==='wordChoice')content=`<p class="child-copy">${item.type==='choice'?'Choisis le ballon qui porte la syllabe entendue.':'Choisis le casier qui porte le mot entendu.'}</p>${note(`Dites : « Trouve ${esc(item.target.toLowerCase())}. » Ne montrez pas la réponse.`)}<div class="letter-row zoo-choice-row">${item.choices.map(value=>`<button class="code-btn ${choiceClass(item,value)}" data-stadium-choice="${esc(value)}" ${locked||done?'disabled':''}><span class="stadium-label">${first&&choiceClass(item,value)==='wrong'?struck(value,item.target):esc(value)}</span></button>`).join('')}</div>`;
  else if(item.type==='prefix')content=`<p class="child-copy">Ouvre tous les portiques dont le mot commence par le son entendu.</p>${note(`Dites : « Ouvre toutes les portes où le mot commence par ${esc(item.target.toLowerCase())}. Tu n’as pas besoin de lire le reste. » Ne lisez pas les mots.`)}<div class="letter-row zoo-choice-row">${item.choices.map(value=>`<button class="code-btn ${choiceClass(item,value)}" data-stadium-choice="${esc(value)}" aria-label="${esc(value)}" aria-pressed="${session.selected.includes(value)}" ${locked||done?'disabled':''}><span class="stadium-label" style="--label-scale:${Math.min(1,7.5/Math.max(1,[...value].length)).toFixed(2)}">${first&&choiceClass(item,value)==='wrong'?struck(value,''):esc(value)}</span></button>`).join('')}</div>`;
  else if(item.type==='build')content=`<p class="child-copy">${session.challengeIndex===0?'Fabrique la syllabe sur le ballon.':item.isWord?'Répare le nom avec les lettres.':'Fabrique la syllabe pour réparer le maillot.'}</p>${note(`Dites : « Fabrique ${esc(item.target.toLowerCase())}. » ${item.guided?'Montrez comment assembler les sons.':''}`)}<div class="zoo-build"><div class="slots zoo-slots">${Array.from({length:item.expected.length},(_,i)=>{const value=item.tiles.find(tile=>tile.id===session.tileIds[i])?.value||'?';return `<button class="slot ${first&&value!==item.expected[i]?'wrong':''}" data-stadium-slot="${i}">${first?struckParts([value],[item.expected[i]]):esc(value)}</button>`;}).join('')}</div><div class="letter-row zoo-tiles">${item.tiles.map(tile=>`<button class="letter-btn tile ${session.tileIds.includes(tile.id)?'selected':''}" data-stadium-tile="${esc(tile.id)}" ${locked||done?'disabled':''}>${esc(tile.value)}</button>`).join('')}</div></div>`;
  else if(item.type==='read')content=`<div class="hero-letter case-text">${esc(item.target)}</div><p class="child-copy">Lis ce qui est écrit pour allumer le panneau.</p>${note(`Demandez à l’enfant de lire sans prononcer la réponse.`)}${done?'':oralJudgeHtml('stadium',session.retrying,locked)}`;
  else if(item.type==='comprehension')content=`<div class="target-letter syllable-target case-text">${esc(item.target)}</div><p class="child-copy">Lis le bon puis choisis l’objet à livrer.</p>${note(`Ne prononcez pas le mot. Vous pouvez nommer toutes les images sans désigner la réponse.`)}${!done&&!session.retrying?'<button class="refresh-images" data-stadium-refresh>↻ Changer les images</button>':''}<div class="zoo-grid">${item.images.map(name=>`<button class="word-card zoo-card ${choiceClass(item,name)}" data-stadium-choice="${esc(name)}" ${locked||done?'disabled':''} aria-label="${esc(name==='captain_milo'?'Milo':name==='docteur_panne'?'Docteur Panne':name)}">${stadiumImageArt(name)}${done&&(!first||choiceClass(item,name)==='wrong')?`<b class="shown-word case-text">${esc(name==='captain_milo'?'MILO':name==='docteur_panne'?'DOCTEUR PANNE':name)}</b>`:''}</button>`).join('')}</div><div class="delivery-cart" aria-hidden="true"><span class="delivery-cart-art"></span>${done&&session.feedback.correct?`<span class="delivery-cart-item">${stadiumImageArt(item.answer)}</span>`:''}</div>`;
  const canCheck=item&&!done&&!locked&&item.type!=='read'&&(item.type==='build'?session.tileIds.length===item.expected.length:session.selected.length>0);
  const action=['Envoyer au but ⚽','Ouvrir les portiques','Accrocher le maillot','Ouvrir le casier','','Livrer sur le chariot'][session.challengeIndex];
  if(!session.deferred&&item&&!done&&item.type!=='read')content+=`<button class="primary visual-validate stadium-action" data-stadium-check ${canCheck?'':'disabled'}>${esc(action)}</button>`;
  if(done)content+=feedbackHtml({feedback:session.feedback,item,prefix:'stadium',replayLater:!review&&!session.challengeCorrect&&session.itemIndex===session.questions.length-1&&!r.includes(MISSION_05.challenges[session.challengeIndex].id)});
  if(asksAutonomy(session.feedback,item?.type==='read'))content+=autonomyHtml('stadium',session.autonomy);
  const wins=Object.keys(session.chaseWins).length,chaseTotal=session.chaseTotal||total;
  return `<main class="game-shell m2-shell zoo-shell island-shell${caseClass(true)}">${review?review.header(session):`<header class="game-top"><button class="icon-btn" id="leave" data-stadium-home aria-label="Quitter">⌂</button><span class="exercise-count">${session.replay?`${session.replayCount-session.queue.length}/${session.replayCount}`:`${session.challengeIndex+1}/${total}`}</span><span class="piece-live">🧩 ${r.length}/${total}</span><div class="chase"><span class="start-point">Départ</span><div class="road"></div>${miloPose('run',{className:'chase-milo',style:`left:${Math.round(wins/chaseTotal*76)}%`})}<span class="zoo-goal">⚽</span></div><button class="icon-btn" id="parent" data-stadium-parent aria-label="Espace parent">👨‍👩‍👧</button>${caseToggle(true)}</header>`}<aside class="exercise-milo ${done?(session.feedback.correct?'success':'try'):'neutral'}">${miloPose(done?(session.feedback.correct?'success':'try'):'neutral')}</aside><section class="challenge zoo-challenge stadium-scene ${done&&session.feedback.correct?'stadium-success':first?'first-miss':''}" data-stadium-step="${session.challengeIndex}"><h2 class="zoo-title">${esc(MISSION_05.challenges[session.challengeIndex].title)}</h2>${intro}${content}</section></main>`;
 }
 function bind(){
  const on=(selector,fn)=>document.querySelector(selector)?.addEventListener('click',fn);
  on('[data-stadium-home]',()=>exit('home'));
  on('[data-stadium-parent]',()=>exit('dashboard'));
  if(tracker&&session&&!session.completed){
   if(!session.feedback&&!session.retrying&&!session.needsIntro&&!session.deferred&&current())tracker.show(session,itemContext());
   mountObservation?.({clock:tracker.clock,label:`Défi ${session.challengeIndex+1} : ${MISSION_05.challenges[session.challengeIndex].title}`,save:input=>tracker.observe(session,itemContext(),input)});
  }
  if(justAwarded){justAwarded=false;playPieceAward();}
  on('[data-stadium-puzzle]',()=>openPuzzle());
  on('[data-stadium-next]',next);
  on('[data-stadium-retry]',retry);
  on('[data-stadium-again]',askAgain);
  document.querySelectorAll('[data-stadium-autonomy]').forEach(el=>el.addEventListener('click',()=>{session.autonomy=toggleAutonomy(document,'stadium',session.autonomy,el);persist();}));
  on('[data-stadium-replay-missed]',()=>replay({sameGame:true}));
  on('[data-stadium-present]',()=>{if(presentM05(getProfile(),session)){setDiscovery(getProfile(),`gp.${session.novelty}.${session.novelty}`);persist();rerender();}});
  document.querySelectorAll('[data-case]').forEach(el=>el.addEventListener('click',()=>toggleCase(el.dataset.case)));
  if(session.completed||session.feedback||session.needsIntro)return;
  on('[data-stadium-refresh]',()=>{const item=current();item.allImages ||= [...item.images];const keep=item.answer==='lama'||item.answer==='lavabo'?'lapin':null;const alternatives=item.allImages.filter(name=>name!==item.answer&&name!==keep);item.imageVariant=((item.imageVariant||0)+1)%alternatives.length;const distractors=alternatives.filter((_,index)=>index!==item.imageVariant);item.images=[item.answer,...(keep?[keep]:[]),...distractors];for(let i=item.images.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[item.images[i],item.images[j]]=[item.images[j],item.images[i]];}session.selected=[];persist();rerender();});
  document.querySelectorAll('[data-stadium-choice]').forEach(el=>el.addEventListener('click',()=>{const value=el.dataset.stadiumChoice;session.selected=current().type==='prefix'?(session.selected.includes(value)?session.selected.filter(v=>v!==value):[...session.selected,value]):session.selected.includes(value)?[]:[value];persist();rerender();}));
  document.querySelectorAll('[data-stadium-tile]').forEach(el=>el.addEventListener('click',()=>{const id=el.dataset.stadiumTile;if(!session.tileIds.includes(id)&&session.tileIds.length<current().expected.length)session.tileIds.push(id);persist();rerender();}));
  document.querySelectorAll('[data-stadium-slot]').forEach(el=>el.addEventListener('click',()=>{session.tileIds.splice(Number(el.dataset.stadiumSlot),1);persist();rerender();}));
  document.querySelectorAll('[data-stadium-oral]').forEach(el=>el.addEventListener('click',()=>answer(el.dataset.stadiumOral!=='false',null,true,el.dataset.stadiumOral)));
  on('[data-stadium-skip]',()=>answer(false,null,false));
  on('[data-stadium-check]',()=>{const item=current();if(item.type==='build'){const response=session.tileIds.map(id=>item.tiles.find(tile=>tile.id===id).value);if(response.length===item.expected.length)answer(response.join('')===item.expected.join(''),response);return;}if(!session.selected.length)return;if(item.type==='prefix'){const expected=[...item.expected].sort(),response=[...session.selected].sort();answer(JSON.stringify(response)===JSON.stringify(expected),response);}else if(item.type==='comprehension')answer(session.selected[0]===item.answer,session.selected[0]==='captain_milo'?'MILO':session.selected[0].toUpperCase());else answer(session.selected[0]===item.expected,session.selected[0]);});
 }
 return {start,open:next=>{session=next;justAwarded=false;},view,bind,replay,replayOffer:()=>m05ReplayOffer(getProfile(),STADIUM_DELIVERY_IMAGES)};
}
