import { MISSION_03, M03_ORAL_INITIALS } from './mission-03.mjs';
import { getZooQuestions } from './zoo-plan.mjs';
import { evaluateCardChoices, renderCardChoices } from './card-view.mjs';
import { scoreOrderedTiles } from './card-exercises.mjs';
import { planMission03 } from './readiness.mjs';
import { updateZooSecondaryEvidence } from './zoo-evidence.mjs';
import { initialImageObjective } from './initial-sound.mjs';
import { zooCaseAvailable } from '../case-policy.mjs';

const $ = selector => document.querySelector(selector);
const html = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const randomize = list => [...list].sort(() => Math.random() - .5);
const sounds = {a:'aaa',m:'mmmm',i:'iii',l:'llll'};
const sprite3 = {lama:[0,0],lapin:[1,0],limace:[2,0],lit:[3,0],lune:[0,1],lion:[1,1],loup:[2,1],licorne:[3,1],lampe:[0,2],avocat:[1,2],lavabo:[2,2]};
const sprite2 = new Set(['igloo','iguane','image','micro','pirate','maman','magie','malade','minute','mitaine']);
const emoji = {maison:'🏠',mouton:'🐑',moto:'🏍️',marteau:'🔨',avion:'✈️',arbre:'🌳',ananas:'🍍',abeille:'🐝'};
const art = word => {const key=word.toLowerCase();if(sprite3[key]){const [col,row]=sprite3[key];return `<span class="zoo-art zoo-new" style="background-position:${col*100/3}% ${row*50}%" aria-hidden="true"></span>`;}if(sprite2.has(key))return `<span class="zoo-art m2-art ${html(key)}" aria-hidden="true"></span>`;return `<span class="zoo-emoji" aria-hidden="true">${emoji[key]||'❔'}</span>`;};
const parent = content => `<details class="parent-note" open><summary>👨‍👩‍👧 Pour l’adulte</summary><p>${content}</p></details>`;
const button = (label, attr, disabled=false) => `<button class="primary visual-validate" ${attr} ${disabled?'disabled':''}>${label}</button>`;
const binoculars = '<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M30 14h12v17h16V14h12l15 33H15z" fill="#25bdc3" stroke="#15346d" stroke-width="6"/><circle cx="29" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="71" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="29" cy="51" r="11" fill="#3279b7"/><circle cx="71" cy="51" r="11" fill="#3279b7"/></svg>';
export const ZOO_BINOCULARS = binoculars;

export function createZooController(hooks) {
  const { getProfile, save, record, setDiscovery, setScreen, rerender, puzzleShapes, introView, caseToggle, caseClass, toggleCase, getCase } = hooks;
  let game=null, puzzle=null, lastTouch=null;
  document.addEventListener('click',event=>{if(lastTouch&&event.isTrusted&&event.detail!==0&&performance.now()-lastTouch.time<800&&Math.hypot(event.clientX-lastTouch.x,event.clientY-lastTouch.y)<8){lastTouch=null;event.preventDefault();event.stopImmediatePropagation();}},true);
  const rewards = () => { const p=getProfile();p.rewards ||= {};p.rewards.missions ||= {};p.rewards.missions.m03 ||= {pieces:[],puzzleCompleted:false};p.rewards.equipment ||= {};p.rewards.equipped ||= {};return p.rewards; };
  const q = () => game.questions[game.questionIndex];
  const counts = () => MISSION_03.challenges.length;
  const show = screen => {setScreen(screen);rerender();};
  function prepareQuestion(item) {
    const prepared={...item};
    if(item.cards)prepared.cards=randomize(item.cards);
    if(item.choices)prepared.choices=randomize(item.choices);
    if(item.tiles)prepared.tiles=randomize(item.tiles);
    else if(item.type==='build')prepared.tiles=randomize(item.choices.map((value,i)=>({id:`tile-${i}`,value})));
    if(item.type==='comprehension')prepared.cards=randomize(item.words.map((word,i)=>({id:`${i}-${word}`,word,presentation:'image',expected:word===item.expected})));
    return prepared;
  }
  function prepareChallenge() {
    const planned=getZooQuestions(getProfile(),game.step,game.visit,{previousActivities:game.previousActivities});
    if(game.step===2&&planned[0]?.id.startsWith('M03-TRANSFERT-')){const ready=planMission03(getProfile()).readyCodes;const unseen=['la','li'].find(code=>!ready.includes(code)&&!game.seenCodes.has(code.toUpperCase()));if(unseen)Object.assign(planned[0],{id:`M03-TRANSFERT-${unseen.toUpperCase()}`,target:unseen.toUpperCase(),secondary:[`syl.${unseen}.read`]});}
    game.questions=planned.map(prepareQuestion);
    game.questionIndex=0;game.challengeCorrect=true;game.hadAnswer=false;game.feedback=null;game.selected=[];game.tiles=[];game.replacement=null;game.changed=null;game.announced=false;game.help=false;game.retryCount=0;game.justAwarded=false;
  }
  function start() {
    const p=getProfile(),visit=(p.sessions||[]).filter(s=>s.mission==='m03').length;
    const session={id:crypto.randomUUID(),missionId:MISSION_03.id,mission:'m03',startedAt:new Date().toISOString(),plan:MISSION_03.challenges.map(c=>c.id),chaseWins:{}};
    p.sessions ||= [];p.sessions.push(session); rewards();save(p);
    game={session,visit,step:0,recentGraphs:new Set(),seenCodes:new Set(),buildShownWords:new Set(),previousActivities:[]};prepareChallenge();show('m3game');
  }
  function log(item, correct, extra={}) {
    const target=String(item.target||'').toUpperCase();
    const nearModel=!!extra.nearModel || !!item.guided || !!game.retryCount || (['graph','cards'].includes(item.type) && game.recentGraphs.has(item.target)) || (['read','fusion','build','transform','choice','imageCode'].includes(item.type) && game.seenCodes.has(target)) || ((item.isWord||item.type==='build')&&game.buildShownWords.has(target));
    const readingEvidence=item.type==='read'&&item.isWord?{kind:'oral',word:item.target}:item.type==='comprehension'?{kind:'word_to_image',word:item.target}:null;
    const entry=record(getProfile(),{displayCase:zooCaseAvailable(item)?getCase():'origine',sessionId:game.session.id,missionId:MISSION_03.id,challengeId:MISSION_03.challenges[game.step].id,miniGame:item.mechanic||item.type,itemId:item.id,primaryObjective:item.objective,secondaryNotions:item.secondary||[],target:item.target,asset:item.word||null,expected:item.expected??null,options:item.cards?.map(card=>({id:card.id,word:card.word,presentation:card.presentation,expected:card.expected}))||item.tiles||item.choices||[],prerequisites:item.requiredGraphs||[],correct,firstCorrect:game.retryCount?false:correct,attempts:game.retryCount+1,help:!!game.retryCount,mode:item.mode||'automatic',validation:item.mode==='parent_oral'?'parent':'automatic',correctionShown:true,...extra,nearModel,readingEvidence});
    updateZooSecondaryEvidence(getProfile(),entry);save(getProfile());
  }
  function awardChallenge() {if(!game.challengeCorrect||!game.hadAnswer||game.questionIndex!==game.questions.length-1)return;const r=rewards(),id=MISSION_03.challenges[game.step].id;game.justAwarded=!r.missions.m03.pieces.includes(id);if(game.justAwarded)r.missions.m03.pieces.push(id);game.session.chaseWins[id]=true;if(r.missions.m03.pieces.length>=counts())r.equipment.binoculars=true;save(getProfile());}
  function answer(correct, message, extra={}) {const item=q();log(item,correct,extra);if(['build','transform','fusion'].includes(item.type))game.previousActivities.push({type:item.type,from:item.from,target:item.target});if(item.type==='transform'&&item.from)game.seenCodes.add(String(item.from).toUpperCase());game.hadAnswer=true;if(!correct||item.practiceOnly)game.challengeCorrect=false;game.feedback={correct,message};if(item.type==='build'&&item.target?.length>2)game.buildShownWords.add(item.target.toUpperCase());if(item.type==='imageCode'){game.buildShownWords.add(item.word.toUpperCase());game.seenCodes.add(item.target.toUpperCase());}if(item.type==='cards')for(const card of item.cards){game.buildShownWords.add(card.word.toUpperCase());const syllable=M03_ORAL_INITIALS[card.word.toLowerCase()];if(['ma','mi','la','li'].includes(syllable))game.seenCodes.add(syllable.toUpperCase());}if(['build','transform','choice'].includes(item.type))String(item.target).toUpperCase().split('–').forEach(code=>game.seenCodes.add(code));awardChallenge();rerender();}
  function advance() {
    if(game.questionIndex+1<game.questions.length){game.questionIndex++;game.feedback=null;game.selected=[];game.tiles=[];game.changed=null;game.replacement=null;game.announced=false;game.help=false;game.retryCount=0;rerender();return;}
    game.step++;if(game.step>=counts()){game.session.finishedAt=new Date().toISOString();save(getProfile());show('m3complete');return;}prepareChallenge();rerender();
  }
  function cardGrid(item) {
    const highlightLength=['prefix','syllable','phoneme'].includes(item.targetType)?(item.targetType==='phoneme'?1:2):0;
    return `<div class="zoo-grid">${renderCardChoices({cards:item.cards,selectedIds:game.selected,reveal:!!game.feedback,imageFor:art,cardClass:'zoo-card',dataAttribute:'data-zoo-card',highlightLength,feedbackLabels:true})}</div>`;
  }
  function cardPrompt(item) {
    const names=item.cards.filter(c=>c.presentation!=='word').map(c=>c.word.toLowerCase()).join(', ');
    const instructions=item.targetMode==='oral'
      ? `Révision ciblée : dites « Écoute ${item.targetType==='phoneme'?sounds[item.target]:html(item.target)}. Trouve les images qui commencent par ce son. »`
      : `Invitez l’enfant à lire ${item.targetType==='phoneme'?'la lettre':'la syllabe'} affichée, puis à trouver les cartes correspondantes. Ne prononcez pas le son ou la syllabe recherchée.`;
    return parent(`${instructions}${names?`<small class="pedagogy">Si nécessaire, nommez les images sans accentuer leur début : ${html(names)}.</small>`:''}${item.cards.some(c=>c.presentation==='word')?'<small class="pedagogy">Ne lisez pas les cartes contenant uniquement du texte.</small>':''}${item.cards.some(c=>c.presentation==='image_word')?'<small class="pedagogy">Pour les images légendées, l’enfant cherche le début écrit du mot.</small>':''}`);
  }
  function cardInstruction(item) {
    const images=item.cards.some(card=>card.presentation==='image');
    const words=item.cards.some(card=>card.presentation!=='image');
    return images&&words?'les images et les mots qui commencent pareil':images?'les images qui commencent pareil':'les mots écrits qui commencent pareil';
  }
  function choiceGrid(item, attr) {return `<div class="letter-row zoo-choice-row">${item.choices.map(value=>`<button class="${item.type==='graph'?'letter-btn':'code-btn'}" ${attr}="${html(value)}">${html(value)}</button>`).join('')}</div>`;}
  const oralControls = () => game.feedback ? '' : '<div class="parent-validation"><button data-zoo-oral="true">✓ Correct</button><button data-zoo-oral="false">↻ À revoir</button><button data-zoo-skip>Pas interprétable</button></div>';
  function childQuestion(item) {
    const done=!!game.feedback;
    if(item.type==='deferred')return `<p class="child-copy">${html(item.message)}</p>${button('Continuer ➜','data-zoo-defer')}`;
    if(item.type==='graph'||item.type==='graphIntro'){
      if(item.introduce&&!game.announced)return `<p class="child-copy">Écoute le son avec ton parent.</p>${parent(`Présentez le son : « ${item.graph.toUpperCase()} fait ${sounds[item.target]}, comme dans ${item.target==='l'?'lune, lapin, lama':item.target==='a'?'avion, arbre':item.target==='m'?'maman, moto':'igloo, iguane'}. » Faites écouter et répéter sans dire le nom de la lettre à la place du son.`)}${button('Son présenté ✓','data-zoo-present')}`;
      if(item.direction==='decode')return `<div class="hero-letter">${html(item.graph)}</div><p class="child-copy">${item.graph.includes(' ')?'Quel son font ces lettres ?':'Quel son fait cette lettre ?'}</p>${parent(`Demandez le son sans le donner. Réponse attendue pour l’adulte : /${item.target}/.`)}${oralControls()}`;
      return `<p class="child-copy">Quelle lettre fait ce son ?</p>${parent(`Dites : « Quelle lettre fait ${sounds[item.target]} ? » Prononcez le son, pas le nom de la lettre.`)}${choiceGrid(item,'data-zoo-graph')}`;
    }
    if(item.type==='cards')return `${item.targetMode==='oral'?'<p class="child-copy">Écoute et trouve les bonnes images.</p>':`<div class="zoo-target-row"><span class="target-letter zoo-initial-target">${html(item.target.toUpperCase())}</span><p class="child-copy">Lis ${item.targetType==='phoneme'?'la lettre':'la syllabe'}, puis trouve ${cardInstruction(item)}.</p></div>`}${cardPrompt(item)}${!done&&item.bank?.length>1?`<button class="refresh-images" data-zoo-refresh>↻ Changer ${item.cards.some(c=>c.presentation!=='word')?'les images':'les cartes'}</button>`:''}${!done&&item.cards.some(c=>c.presentation==='image_word')?`<button class="refresh-images" data-zoo-help ${game.help?'disabled':''}>${game.help?'Aide demandée ✓':'Demander de l’aide'}</button>`:''}${cardGrid(item)}${!done?button('J’ai fini ✓','data-zoo-submit',!game.selected.length):''}`;
    if(item.type==='choice')return `<p class="child-copy">Choisis le code entendu.</p>${parent(`Dites : « Trouve le code ${html(item.target.toLowerCase().replace('–','… '))}. » Ne montrez pas la réponse.`)}${choiceGrid(item,'data-zoo-choice')}`;
    if(item.type==='imageCode')return `<p class="child-copy">Choisis le code du premier morceau.</p>${parent(`Nommez l’image : « ${html(item.word)} ». Demandez : « Quel code fait son premier morceau ? »`)}<div class="zoo-single-picture">${art(item.word)}${done?`<b class="shown-word"><u>${html(item.word.slice(0,2))}</u>${html(item.word.slice(2))}</b>`:''}</div>${choiceGrid(item,'data-zoo-choice')}`;
    if(item.type==='build'||item.type==='transform'){
      const transform=item.type==='transform';const slots=transform?(game.changed||item.from.split('')):game.tiles.map(id=>item.tiles.find(tile=>tile.id===id)?.value);const target=String(item.target).toLowerCase();const words=transform?'Glisse ou touche une carte, puis la case à remplacer.':'Glisse les cartes dans les cases, dans l’ordre.';
      const source=transform?item.choices.map((value,index)=>({id:`t${index}`,value})):item.tiles;
      return `<p class="child-copy">${words}</p>${parent(`${transform?'Dites : « Transforme ce code en':'Dites : « Fabrique'} ${html(target)}. »${item.guided?' Montrez comment assembler les sons : c’est un essai accompagné.':''}`)}${item.mechanic==='word_builder'&&target==='lama'?`<div class="zoo-build-picture">${art('lama')}</div>`:''}<div class="zoo-build"><div class="generator"><div class="slots zoo-slots">${Array.from({length:transform?2:item.expected.length},(_,i)=>`<button class="slot" data-zoo-slot="${i}" aria-label="Emplacement ${i+1}">${html(slots[i]||'?')}</button>`).join('')}</div></div><div class="letter-row zoo-tiles">${source.map(tile=>`<button class="letter-btn tile ${game.tiles.includes(tile.id)||game.replacement===tile.value?'selected':''}" data-zoo-tile="${html(tile.id)}" data-value="${html(tile.value)}">${html(tile.value)}</button>`).join('')}</div></div>${!done?button('Vérifier ✓','data-zoo-build-check',transform?!game.changed||game.changed.join('')===item.from:game.tiles.length!==item.expected.length):''}`;
    }
    if(item.type==='fusion')return `<p class="child-copy">Écoute les sons et assemble-les.</p>${parent(`Dites : « Écoute ${sounds[item.target[0].toLowerCase()]}… ${sounds[item.target[1].toLowerCase()]}. Mets ces sons ensemble. » Attendu pour l’adulte : /${html(item.target.toLowerCase())}/. Ne prononcez pas la syllabe entière avant la réponse.`)}${oralControls()}`;
    if(item.type==='comprehension')return `<div class="target-letter syllable-target">${html(item.target)}</div><p class="child-copy">Lis le mot, puis touche le bon animal.</p>${parent('Ne prononcez pas le mot et ne nommez pas les images avant le choix.')}${!done?'<button class="refresh-images" data-zoo-refresh>↻ Changer les images</button>':''}${cardGrid(item)}`;
    if(item.type==='read')return `<div class="hero-letter">${html(item.target)}</div><p class="child-copy">${item.isWord?'Lis ce mot.':'Lis ce code.'}</p>${parent(`Demandez « Lis ce ${item.isWord?'mot':'code'} » sans prononcer la réponse, puis validez la lecture orale.`)}${oralControls()}`;
    return '';
  }
  function gameView() {
    const item=q(),r=rewards().missions.m03,wins=Object.keys(game.session.chaseWins).length,position=Math.round(wins/counts()*76);const retry=game.feedback&&!game.feedback.correct&&!game.retryCount&&['build','transform'].includes(item.type);const next=game.feedback?`${game.justAwarded?'<span class="puzzle-fly" aria-hidden="true">🧩</span>':''}<div class="feedback-message ${game.feedback.correct?'success':'try'}">${game.feedback.message}</div>${retry?button('Réessayer ↻','data-zoo-retry'):button('Continuer ➜','data-zoo-next')}`:'';const canChangeCase=zooCaseAvailable(item);
    return `<main class="game-shell m2-shell zoo-shell${caseClass(canChangeCase)}"><header class="game-top"><button class="icon-btn" id="leave" aria-label="Quitter">⌂</button><span class="exercise-count">${game.step+1}/${counts()}</span><span class="piece-live">🧩 ${r.pieces.length}/${counts()}</span><div class="chase" aria-label="Captain Milo retrouve les animaux"><span class="start-point">Départ</span><div class="road"></div><img class="chase-milo" src="./captain-milo-running.png" alt="Captain Milo court" style="left:${position}%"/><span class="zoo-goal zoo-art zoo-new" style="background-position:0 0" role="img" aria-label="Lama à retrouver"></span></div><button class="icon-btn" id="parent" aria-label="Espace parent">👨‍👩‍👧</button>${caseToggle(canChangeCase)}</header><aside class="exercise-milo ${game.feedback?(game.feedback.correct?'success':'try'):'neutral'}"><img src="${game.feedback?(game.feedback.correct?'./captain-milo-success.png':'./captain-milo-try.png'):'./captain-milo-standing.png'}" alt="Captain Milo"/></aside><section class="challenge zoo-challenge"><h2 class="zoo-title">${html(MISSION_03.challenges[game.step].title)}</h2>${childQuestion(item)}${next}</section></main>`;
  }
  function completeView() {const r=rewards().missions.m03;return `<main class="complete"><h1>Mission du zoo terminée !</h1><p>Tu as aidé Captain Milo à retrouver les animaux.</p><div class="piece-counter">🧩 ${r.pieces.length}/${counts()} pièces du puzzle</div>${r.pieces.length>=counts()?`<section class="gadget-unlock"><span class="zoo-unlock">${binoculars}</span><div><b>Nouvel équipement : les jumelles d’explorateur</b><small>À retrouver dans le repaire de Milo.</small></div></section>`:'<p class="small">Rejoue la mission pour relever les défis restants.</p>'}<img src="./captain-milo-standing.png" alt="Captain Milo"/><button class="primary" id="zoo-home">Retour aux missions</button></main>`;}
  function puzzleView() {
    const r=rewards().missions.m03,shapes=puzzleShapes(counts());if(r.puzzleCompleted&&!puzzle?.replay)return `<main class="puzzle-screen"><button class="quiet-btn" id="zoo-home">← Missions</button><h1>Le puzzle du zoo</h1><p>Histoire retrouvée !</p><figure class="completed-puzzle"><img src="./mission-03-puzzle.png" alt="Captain Milo retrouve les animaux du zoo"/><figcaption>Milo a aidé les animaux à retrouver leurs enclos.</figcaption></figure><button class="primary" data-zoo-replay>Refaire le puzzle</button></main>`;
    const order=puzzle.order;const piece=s=>`<button draggable="true" class="m2-puzzle-piece" data-zoo-piece="${s.id}" aria-label="Pièce de puzzle"><svg viewBox="${s.box}" aria-hidden="true"><defs><clipPath id="zoo-piece-${s.id}"><path d="${s.path}"/></clipPath></defs><image href="./mission-03-puzzle.png" width="720" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#zoo-piece-${s.id})"/></svg></button>`;return `<main class="puzzle-screen"><button class="quiet-btn" id="zoo-home">← Missions</button><h1>Le puzzle du zoo</h1><p>Replace les pièces pour retrouver l’histoire.</p><div class="puzzle-layout"><div class="puzzle-pieces puzzle-side">${order.slice(0,Math.ceil(order.length/2)).map(i=>piece(shapes[i])).join('')}</div><div class="puzzle-board zoo-puzzle-board"><svg class="puzzle-outlines" viewBox="0 0 720 400" aria-hidden="true">${shapes.map(s=>`<path d="${s.path}"/>`).join('')}</svg>${shapes.map(s=>`<div class="m2-puzzle-slot ${puzzle.placed.includes(s.id)?'filled':''}" data-zoo-puzzle-slot="${s.id}" style="--piece-clip:${s.clip}"></div>`).join('')}</div><div class="puzzle-pieces puzzle-side">${order.slice(Math.ceil(order.length/2)).map(i=>piece(shapes[i])).join('')}</div></div><p class="small">Glisse une pièce, ou touche-la puis touche son contour.</p></main>`;
  }
  function openPuzzle(replay=false){puzzle={replay,order:randomize(Array.from({length:counts()},(_,i)=>i)),placed:[],selected:null};show('m3puzzle');}
  function view(screen){if(screen==='m3intro')return introView();if(screen==='m3game')return gameView();if(screen==='m3complete')return completeView();if(screen==='m3puzzle')return puzzleView();return '';}
  function onPress(el,handler){if(!el)return;let start=null;el.addEventListener('pointerdown',event=>{if(event.pointerType==='touch')start={id:event.pointerId,x:event.clientX,y:event.clientY};});el.addEventListener('pointercancel',()=>{start=null;});el.addEventListener('pointerup',event=>{const box=el.getBoundingClientRect();if(event.pointerType==='touch'&&!el.disabled&&start?.id===event.pointerId&&Math.hypot(event.clientX-start.x,event.clientY-start.y)<12&&event.clientX>=box.left&&event.clientX<=box.right&&event.clientY>=box.top&&event.clientY<=box.bottom){lastTouch={time:performance.now(),x:event.clientX,y:event.clientY};start=null;handler(event);}else start=null;});el.addEventListener('click',event=>{if(!el.disabled)handler(event);});}
  function bind(screen) {
    onPress($('#zoo-home')||$('#leave'),()=>show('home'));onPress($('#parent'),()=>show('dashboard'));
    if(screen==='m3intro'){onPress($('#intro-back'),()=>show('home'));onPress($('#intro-start'),start);return;}
    if(screen==='m3puzzle'){
      onPress($('[data-zoo-replay]'),()=>openPuzzle(true));const place=(id,slot)=>{if(String(id)!==slot.dataset.zooPuzzleSlot||puzzle.placed.includes(+id))return;puzzle.placed.push(+id);puzzle.order=puzzle.order.filter(x=>x!==+id);puzzle.selected=null;if(puzzle.placed.length===counts()){rewards().missions.m03.puzzleCompleted=true;save(getProfile());puzzle.replay=false;}rerender();};
      document.querySelectorAll('[data-zoo-piece]').forEach(el=>{onPress(el,()=>{puzzle.selected=el.dataset.zooPiece;document.querySelectorAll('[data-zoo-piece]').forEach(b=>b.classList.toggle('selected',b===el));});el.addEventListener('dragstart',e=>e.dataTransfer.setData('zoo-piece',el.dataset.zooPiece));});document.querySelectorAll('[data-zoo-puzzle-slot]').forEach(el=>{onPress(el,()=>{if(puzzle.selected!==null)place(puzzle.selected,el);});el.addEventListener('dragover',e=>e.preventDefault());el.addEventListener('drop',e=>{e.preventDefault();place(e.dataTransfer.getData('zoo-piece'),el);});});return;
    }
    if(screen!=='m3game')return;
    document.querySelectorAll('[data-case]').forEach(el=>onPress(el,()=>toggleCase(el.dataset.case)));
    onPress($('[data-zoo-next]'),advance);onPress($('[data-zoo-defer]'),advance);
    onPress($('[data-zoo-retry]'),()=>{game.retryCount++;game.feedback=null;game.tiles=[];game.changed=null;game.replacement=null;rerender();});
    if(game.feedback)return;
    onPress($('[data-zoo-present]'),()=>{const p=getProfile(),item=q();p.m03TaughtGraphs ||= {};p.m03TaughtGraphs[item.target]=true;setDiscovery(p,`gp.${item.target}.${item.target}`);game.recentGraphs.add(item.target);if(item.type==='graphIntro'){advance();return;}game.announced=true;rerender();});
    document.querySelectorAll('[data-zoo-graph]').forEach(el=>onPress(el,()=>{const item=q(),correct=el.dataset.zooGraph===item.expected;answer(correct,`<p>${correct?'Bravo !':'Voici la bonne lettre :'} <b>${html(item.expected)}</b></p>`,{response:el.dataset.zooGraph});}));
    document.querySelectorAll('[data-zoo-oral]').forEach(el=>onPress(el,()=>{const item=q(),correct=el.dataset.zooOral==='true';answer(correct,`<p>${correct?'Bravo !':'À revoir ensemble.'}</p>`);}));
    onPress($('[data-zoo-skip]'),()=>{log(q(),false,{interpretable:false});game.challengeCorrect=false;advance();});
    document.querySelectorAll('[data-zoo-card]').forEach(el=>onPress(el,()=>{const item=q(),id=el.dataset.zooCard;if(item.type==='comprehension'){const card=item.cards.find(c=>c.id===id),correct=card.expected;game.selected=[id];answer(correct,`<p>${correct?'Bravo !':'Voici le lama.'}</p>`,{response:card.word,nearModel:game.buildShownWords.has('LAMA')});return;}game.selected=game.selected.includes(id)?game.selected.filter(x=>x!==id):[...game.selected,id];rerender();}));
    onPress($('[data-zoo-submit]'),()=>{const item=q(),result=evaluateCardChoices(item,game.selected,{help:game.help});if(!result)return;answer(result.correct,`<p>${result.correct?'Bravo, tu as trouvé !':'Regardons les bonnes réponses ensemble.'}</p>`,{response:[...game.selected],omissions:result.omissions,falsePositives:result.falsePositives,cardResults:result.cardResults.map(card=>({...card,target:item.target,help:game.help,objective:card.presentation==='image'?initialImageObjective(item):item.objective})),presentation:new Set(item.cards.map(card=>card.presentation)).size>1?'mixed':item.cards[0].presentation,help:game.help,nearModel:item.cards.some(card=>card.presentation==='image_word')});});
    onPress($('[data-zoo-help]'),()=>{game.help=true;rerender();});
    onPress($('[data-zoo-refresh]'),()=>{const item=q(),previous=new Set(item.cards.map(card=>card.word.toLowerCase()));const next=item.bank.filter(candidate=>candidate.id!==item.id).sort((a,b)=>{const overlap=candidate=>(candidate.cards||candidate.words.map(word=>({word}))).filter(card=>previous.has(card.word.toLowerCase())).length;return overlap(a)-overlap(b);})[0];if(!next)return;game.questions[game.questionIndex]=prepareQuestion({...next,type:item.type,bank:item.bank,targetType:item.targetType,targetMode:item.targetMode,practiceOnly:item.practiceOnly});game.selected=[];game.help=false;rerender();});
    document.querySelectorAll('[data-zoo-choice]').forEach(el=>onPress(el,()=>{const item=q(),correct=el.dataset.zooChoice===item.expected;answer(correct,`<p>${correct?'Bravo !':'Le bon code est :'} <b>${html(item.expected)}</b></p>`,{response:el.dataset.zooChoice});}));
    function selectTile(id,value,slotIndex=null){const item=q();if(item.type==='transform'){if(slotIndex===null)game.replacement=value;else{game.changed=[...(game.changed||item.from.split(''))];game.changed[slotIndex]=value;game.replacement=null;}}else if(!game.tiles.includes(id)&&game.tiles.length<item.expected.length&&(slotIndex===null||slotIndex===game.tiles.length)){game.tiles.push(id);}rerender();}
    document.querySelectorAll('[data-zoo-tile]').forEach(el=>{el.addEventListener('click',event=>{if(event.detail===0)selectTile(el.dataset.zooTile,el.dataset.value);});el.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;const startX=event.clientX,startY=event.clientY,id=el.dataset.zooTile,value=el.dataset.value;let moved=false;const ghost=el.cloneNode(true);ghost.classList.add('m2-drag-ghost');document.body.appendChild(ghost);
      const move=e=>{if(e.pointerId!==event.pointerId)return;if(Math.hypot(e.clientX-startX,e.clientY-startY)>8)moved=true;ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';};
      const cleanup=()=>{window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',finish);window.removeEventListener('pointercancel',cancel);ghost.remove();};
      const finish=e=>{if(e.pointerId!==event.pointerId)return;cleanup();const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-zoo-slot]');const index=slot?Number(slot.dataset.zooSlot):null;if(!moved||slot)setTimeout(()=>selectTile(id,value,moved?index:null),0);};
      const cancel=e=>{if(e.pointerId===event.pointerId)cleanup();};move(event);window.addEventListener('pointermove',move);window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',cancel);
    });});
    document.querySelectorAll('[data-zoo-slot]').forEach(el=>onPress(el,()=>{const item=q(),index=+el.dataset.zooSlot;if(item.type==='transform'){if(game.replacement===null)return;game.changed=[...(game.changed||item.from.split(''))];game.changed[index]=game.replacement;game.replacement=null;}else if(game.tiles[index])game.tiles.splice(index,1);rerender();}));
    onPress($('[data-zoo-build-check]'),()=>{const item=q();if(item.type==='transform'){if(!game.changed||game.changed.join('')===item.from)return;const correct=game.changed.join('')===item.target;answer(correct,`<p>${correct?'Bravo !':'Le bon code est :'} <b>${html(item.target)}</b></p>`,{response:[...game.changed]});return;}const result=scoreOrderedTiles(item.tiles,game.tiles,item.expected);if(!result)return;answer(result.correct,`<p>${result.correct?'Bravo !':'La bonne réponse est :'} <b>${html(item.expected.join(''))}</b></p>`,{response:result.answer});});
  }
  return { view,bind,openPuzzle,rewards,binoculars };
}
