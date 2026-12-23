import { graphReadiness, graphWasTaught, syllableConstructionDifficulty, syllableReadiness } from './readiness.mjs';
import { M05_CV, M05_PREFIX_GROUPS, M05_WORD_POOLS } from './mission-05-content.mjs';
import { openingSyllables, recentWordUse } from './word-opening.mjs';

// Une déclaration parentale rend la correspondance utilisable sans créer de preuve.
const ready = (profile, graph) => graphReadiness(profile, graph, 'decode') && graphReadiness(profile, graph, 'encode');
const recentDifficulty=(profile,target)=>{
  const recent=(profile.history||[]).filter(entry=>String(entry.target||'').toUpperCase()===target && entry.interpretable!==false && !entry.help && !entry.nearModel).slice(-2);
  return recent.length===2 && recent.every(entry=>entry.correct===false);
};

// Le choix est fourni par la sauvegarde dès qu'il a été arrêté, y compris null
// (session sans nouveauté), afin de ne pas enseigner un second son à la reprise.
export function selectM05Novelty(profile, lockedChoice) {
  if (lockedChoice !== undefined) return lockedChoice;
  if (!['a','m','i','l'].every(g => ready(profile,g))) return null;
  if (['ma','mi'].some(code => syllableConstructionDifficulty(profile,code))) return null;
  for (const graph of ['p','t','f']) {
    if (!ready(profile,graph)) return graph;
  }
  return null;
}

// On ne crée que les choix prévus par la fiche, et uniquement avec des sons
// disponibles. Une nouveauté enseignée est admise pour l'entraînement guidé.
export function m05BalloonChoices(profile, code, { novelty = null, presented = false } = {}) {
  const item=M05_CV.find(entry=>entry.code===code);
  if (!item) return null;
  const available=graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph));
  const allowed=value=>[...value.toLowerCase()].every(available);
  if (!allowed(code)) return null;
  const choices=[code,...item.distractors.filter(allowed)].slice(0,recentDifficulty(profile,code)?3:6);
  if (choices.length<2) return null;
  return { id:`M05.D01.${code}.choose`, type:'choice', mechanic:'syllable_choice', objective:'SYL_ENC.CV', target:code, expected:code, choices, mode:'auto_oral_prompt' };
}

// Les structures VC/CVC/CCV ne sont pas déduites des graphèmes seuls.
// Cette première banque active se limite aux mots dont les blocs CV peuvent
// être vérifiés individuellement. Les autres mots restent différés.
const WORD_BLOCKS = Object.freeze({LAMA:['LA','MA'], AMI:['A','MI'], MILO:['MI','LO'], PAPA:['PA','PA'], PAPI:['PA','PI'], PUMA:['PU','MA'], TATA:['TA','TA'], TUBA:['TU','BA'], JUDO:['JU','DO'], LAVABO:['LA','VA','BO'], SALAMI:['SA','LA','MI']});
export const M05_OPENABLE_WORDS = Object.freeze(Object.entries(WORD_BLOCKS).map(([word,syllables])=>({word,syllables})));
const PREFIX_CONTRASTS = [
 'MA MI LA LI','MO LO MA MI','PA PI MA LA MI LI','PO MO LO PA','PU PI PA TU',
 'TA TI PA SA PI','TU PU JU TI','FA FI VA SA','FU JU PU FI','SA SI TA FA',
 'ZI ZU SI JU','RA RI LA LI','DA DI TA TI','DO MO LO DA','JU PU TU ZU',
 'VA VI FA FI','BA BI PA PI','BU PU TU BI','NA NI MA MI'
].map(line=>line.split(' '));

export function m05WordAvailable(profile, word, {novelty=null,presented=false}={}) {
  const blocks=WORD_BLOCKS[word];
  if (!blocks) return false;
  const allowed=graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph));
  if (![...word.toLowerCase()].every(allowed)) return false;
  // BO est autorisé par la fiche uniquement dans LAVABO ; une réussite sur
  // la syllabe ou une déclaration de famille reste nécessaire.
  return blocks.every(block=>block.length===1 || syllableReadiness(profile,block.toLowerCase(),'read'));
}

// Les trois mots CVC illustrés ne deviennent admissibles qu'après preuve de
// lecture de ce mot/syllabe entier ; une famille CV déclarée ne suffit pas.
export function m05DeliveryWordAvailable(profile, word, options={}) {
  if (!['BUS','FIL','MUR'].includes(word)) {
    const blocks=WORD_BLOCKS[word];
    if (!blocks) return false;
    const allowed=graph=>ready(profile,graph) || (graph===options.novelty && options.presented && graphWasTaught(profile,graph));
    if (![...word.toLowerCase()].every(allowed)) return false;
    return blocks.every(block=>{
      if (block.length===1) return true;
      const code=block.toLowerCase();
      // Une difficulté récente en lecture prime sur une ancienne réussite
      // de reconnaissance : le premier essai doit rester accessible.
      const recentReads=(profile.history||[]).filter(entry=>entry.interpretable!==false && !entry.help && !entry.nearModel && entry.primaryObjective?.startsWith('SYL_READ') && (entry.secondaryNotions||[]).includes(`syl.${code}.read`) && (entry.validation==='parent' || ['parent_oral','oral_parent'].includes(entry.mode))).slice(-2);
      if (recentReads.length===2 && recentReads.every(entry=>!entry.correct)) return false;
      // Autoriser un essai de compréhension ne crée pas une preuve de lecture
      // orale ; les observations de chaque modalité restent séparées.
      const independentEncoding=(profile.history||[]).some(entry=>entry.correct===true && entry.firstCorrect!==false && entry.interpretable!==false && !entry.help && !entry.nearModel && entry.primaryObjective==='SYL_ENC.CV' && (entry.secondaryNotions||[]).includes(`syl.${code}.encode`) && entry.validation!=='parent' && !['parent_oral','oral_parent'].includes(entry.mode));
      return syllableReadiness(profile,code,'read') || (independentEncoding && syllableReadiness(profile,code,'encode'));
    });
  }
  const allowed=graph=>ready(profile,graph) || (graph===options.novelty && options.presented && graphWasTaught(profile,graph));
  if (![...word.toLowerCase()].every(allowed)) return false;
  const notion=profile.notions?.[`syl.${word.toLowerCase()}.read`];
  const evidence=(profile.history||[]).filter(entry=>String(entry.target||'').toUpperCase()===word && entry.interpretable!==false && !entry.help && !entry.nearModel && (entry.primaryObjective==='SYL_READ.CVC' || entry.primaryObjective==='WORD_READ.1syl') && (entry.validation==='parent' || entry.mode==='parent_oral')).slice(-2);
  if(evidence.length===2 && evidence.every(entry=>entry.correct===false))return false;
  return evidence.some(entry=>entry.correct===true && entry.firstCorrect!==false) || ['acquise','consolidée'].includes(notion?.status);
}

export function m05PrefixOptions(profile, target, {novelty=null,presented=false}={}) {
  const permitted=code=>[...code.toLowerCase()].every(graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph)));
  if (!permitted(target)) return null;
  const targetGroup=M05_PREFIX_GROUPS.find(group=>group.code===target);
  if (!targetGroup) return null;
  // Ne pas fusionner plusieurs lignes : seules les combinaisons prévues par
  // une même ligne de la banque fermée constituent une série admissible.
  const rows=PREFIX_CONTRASTS.filter(group=>group.includes(target))
    .map(group=>group.filter(code=>code!==target && permitted(code)))
    .sort((a,b)=>b.length-a.length);
  const contrasts=rows[0]||[];
  const other=contrasts.flatMap(code=>M05_PREFIX_GROUPS.find(group=>group.code===code)?.words||[]);
  const reduced=recentDifficulty(profile,target);
  const targets=targetGroup.words.slice(0,reduced?2:3);
  const choices=[...targets,...other.slice(0,Math.max(1,(reduced?4:6)-targets.length))];
  if (choices.length<2 || !other.length) return null;
  return {id:`M05.D02.${target}.${[...choices].sort().join('-')}`,type:'prefix',mechanic:'word_prefix_selection',objective:'WORD_PREFIX.initial',target,expected:targets,choices,mode:'auto_oral_prompt'};
}

export function m05WordsForProfile(profile, options={}) {
  return Object.keys(WORD_BLOCKS).filter(word=>m05WordAvailable(profile,word,options));
}
export function m05WordBlocks(word) { return WORD_BLOCKS[word] ? [...WORD_BLOCKS[word]] : null; }

// Vérification d'un item sauvegardé après une modification du profil parent.
export function m05ItemAvailable(profile,item,{novelty=null,presented=false,availableImages=[]}={}) {
  const allowed=graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph));
  const allowedCode=code=>[...code.toLowerCase()].every(allowed);
  const options={novelty,presented};
  if(item.isWord && !(item.type==='comprehension'?m05DeliveryWordAvailable(profile,item.target,options):m05WordAvailable(profile,item.target,options)))return false;
  if(!item.isWord && !allowedCode(item.target))return false;
  if(item.type==='choice')return item.choices.every(allowedCode);
  if(item.type==='prefix')return item.choices.every(word=>allowedCode(word.slice(0,2)));
  if(item.type==='wordChoice')return item.choices.every(word=>m05WordAvailable(profile,word,options));
  if(item.type==='build')return item.tiles.every(tile=>allowedCode(tile.value));
  if(item.type==='comprehension')return item.images.every(image=>availableImages.includes(image));
  return item.type==='read';
}


// Une sélection de casier n'est proposée qu'avec un contraste de même début.
export function m05LockerOptions(profile, target, options={}) {
  const pool=M05_WORD_POOLS.find(row=>row.words.includes(target) && row.words.some(word=>word!==target && word.slice(0,2)===target.slice(0,2) && m05WordAvailable(profile,word,options)));
  if (!pool || !m05WordAvailable(profile,target,options)) return null;
  const candidates=pool.words.filter(word=>word!==target && m05WordAvailable(profile,word,options));
  const close=candidates.filter(word=>word.slice(0,2)===target.slice(0,2));
  const choices=[target,...close,...candidates.filter(word=>!close.includes(word))].slice(0,recentDifficulty(profile,target)?3:6);
  return {id:`M05.D04.${pool.id}.${target}`,type:'wordChoice',mechanic:'written_word_recognition',objective:'WORD_RECOG.heard',target,expected:target,choices,mode:'auto_oral_prompt',isWord:true};
}

// Variante B de la fiche : les lettres répétées restent des tuiles distinctes.
export function m05BuildWord(profile, target, options={}) {
  if (!m05WordAvailable(profile,target,options)) return null;
  const letters=[...target];
  const extras=[...'LMAIOPTFUBDRSZJVN'].filter(letter=>!letters.includes(letter) && ready(profile,letter.toLowerCase())).slice(0,3);
  const tiles=[...letters,...extras].map((value,index)=>({id:`tile-${index}`,value}));
  return {id:`M05.D03.letters.${target}`,type:'build',mechanic:'word_builder',objective:['LAVABO','SALAMI'].includes(target)?'WORD_BUILD.3plus':'WORD_BUILD.2syl',target,expected:letters,tiles,mode:'auto_oral_prompt',isWord:true};
}


// Les images d'une série sont indivisibles : si une illustration manque,
// l'item est différé et aucune compréhension n'est imputée.
const DELIVERY_ITEMS=[
 {id:'C1',word:'LAMA',images:['lama','lapin','lion','loup','limace'],objective:'WORD_COMP.same_initial'},
 {id:'C2',word:'PUMA',images:['puma','lama','lion','loup','lapin'],objective:'WORD_COMP.distinct_images'},
 {id:'C3',word:'LAVABO',images:['lavabo','lit','lapin','marteau','micro'],objective:'WORD_COMP.same_initial'},
 {id:'C4',word:'TUBA',images:['tuba','piano','micro','vélo','moto'],objective:'WORD_COMP.distinct_images'},
 {id:'C5',word:'SALAMI',images:['salami','avocat','ananas','melon','riz'],objective:'WORD_COMP.distinct_images'},
 {id:'C6',word:'BUS',images:['bus','moto','vélo','avion','bateau'],objective:'WORD_COMP.distinct_images'},
 {id:'C7',word:'FIL',images:['fil','tuba','marteau','micro','ballon'],objective:'WORD_COMP.distinct_images'},
 {id:'C8',word:'MUR',images:['mur','maison','arbre','lampe','lit'],objective:'WORD_COMP.distinct_images'},
 {id:'C9',word:'MILO',images:['captain_milo','docteur_panne','pirate','robot','lama'],objective:'WORD_COMP.distinct_images'}
];
export function m05DeliveryItems(profile, availableImages, options={}) {
  const available=new Set(availableImages);
  return DELIVERY_ITEMS.filter(item=>m05DeliveryWordAvailable(profile,item.word,options) && item.images.every(image=>available.has(image))).map(item=>({
    id:`M05.D06.${item.id}`,type:'comprehension',mechanic:'word_image_match',objective:item.objective,
    target:item.word,expected:item.word,images:[...item.images],answer:item.images[0],mode:'auto_silent_target',isWord:true
  }));
}

const M05_CHALLENGES = Object.freeze([
 {id:'M05.D01',title:"Les ballons d'entraînement"},
 {id:'M05.D02',title:'Les portiques du stade'},
 {id:'M05.D03',title:'Les maillots mélangés'},
 {id:'M05.D04',title:'Les casiers fermés'},
 {id:'M05.D05',title:"Le tableau d'affichage"},
 {id:'M05.D06',title:'La livraison au bord du terrain'}
]);
export { M05_CHALLENGES };

// Le moteur appelant conserve l'ordre tiré et ne crédite pas de défi reporté.
// La banque et les prérequis sont recalculés à chaque nouveau défi, après les
// réponses précédentes ; une reprise recharge les items déjà préparés.
export function planM05Challenge(profile, index, {novelty=null,presented=false,previousTargets=[],availableImages=[],visit=0,sessionId=null}={}) {
  const options={novelty,presented};
  const allCodes=M05_CV.map(item=>item.code);
  const offset=(Math.max(0,visit)*3)%allCodes.length;
  const codes=[...allCodes.slice(offset),...allCodes.slice(0,offset)];
  const urgency=code=>{
    const recent=(profile.history||[]).filter(entry=>String(entry.target||'').toUpperCase()===code && /^(SYL_|WORD_PREFIX)/.test(entry.primaryObjective||'') && entry.interpretable!==false).slice(-2);
    const due=['read','encode'].some(direction=>{const date=profile.notions?.[`syl.${code.toLowerCase()}.${direction}`]?.nextReview;return date && Date.parse(date)<=Date.now();});
    return (recent.length===2 && recent.every(entry=>entry.correct===false)?2:0)+(due?1:0);
  };
  const prioritize=(values)=>[...values.filter(value=>!previousTargets.includes(value)),...values.filter(value=>previousTargets.includes(value))];
  const eligibleCodes=codes.filter(code=>[...code.toLowerCase()].every(graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph)))).sort((a,b)=>urgency(b)-urgency(a));
  const wordPool=m05WordsForProfile(profile,options);
  const wordOffset=wordPool.length?(Math.max(0,visit)*3)%wordPool.length:0;
  const uses=recentWordUse(profile,sessionId);
  const words=prioritize([...wordPool.slice(wordOffset),...wordPool.slice(0,wordOffset)].sort((a,b)=>uses(a)-uses(b)));
  let items=[];
  if(index===0){
    const ordered=prioritize(eligibleCodes);
    if(novelty && presented)ordered.sort((a,b)=>Number(b.toLowerCase().includes(novelty))-Number(a.toLowerCase().includes(novelty)));
    items=ordered.map(code=>m05BalloonChoices(profile,code,options)).filter(Boolean).slice(0,3);
    if(!items.length && ordered.length){
      const target=ordered[0];
      items=[{id:`M05.D01.${target}.build`,type:'build',mechanic:'syllable_builder',objective:'SYL_ENC.CV',target,expected:[...target],tiles:[...target].map((value,i)=>({id:`tile-${i}`,value})),mode:'auto_oral_prompt',guided:true}];
    }
  } else if(index===1){
    items=prioritize(eligibleCodes).map(code=>m05PrefixOptions(profile,code,options)).filter(Boolean).slice(0,3);
  } else if(index===2){
    items=words.map(word=>m05BuildWord(profile,word,options)).filter(Boolean).slice(0,3);
    if(!items.length && eligibleCodes.includes('MA'))items=[{id:'M05.D03.MA.build',type:'build',mechanic:'syllable_builder',objective:'SYL_ENC.CV',target:'MA',expected:['M','A'],tiles:[{id:'tile-0',value:'M'},{id:'tile-1',value:'A'}],mode:'auto_oral_prompt',guided:true}];
  } else if(index===3){
    items=words.map(word=>m05LockerOptions(profile,word,options)).filter(Boolean).slice(0,3);
  } else if(index===4){
    // Garder une syllabe utile à lire tant qu'un mot reste fermé, sans allonger
    // le défi ; sans mot disponible, les trois lectures préparent l'ouverture.
    const canUse=graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph));
    const opening=prioritize(openingSyllables(profile,M05_OPENABLE_WORDS,{canUse}).filter(code=>eligibleCodes.includes(code)));
    const syllableRead=code=>({id:`M05.D05.${code}.sylread`,type:'read',mechanic:'parent_read',objective:'SYL_READ.CV',target:code,mode:'parent_oral',isWord:false});
    const wordReads=words.slice(0,opening.length?2:3).map(word=>({id:`M05.D05.${word}.read`,type:'read',mechanic:'parent_read',objective:['LAVABO','SALAMI'].includes(word)?'WORD_READ.3plus':'WORD_READ.2syl',target:word,mode:'parent_oral',isWord:true}));
    items=wordReads.length
      ? [...opening.slice(0,1).map(syllableRead),...wordReads]
      : [...new Set([...opening,...prioritize(eligibleCodes)])].slice(0,3).map(syllableRead);
  } else if(index===5){
    const deliveries=m05DeliveryItems(profile,availableImages,options);
    const offset=deliveries.length?(Math.max(0,visit)*3)%deliveries.length:0;
    items=[...deliveries.slice(offset),...deliveries.slice(0,offset)].slice(0,3);
  } else throw new RangeError('Défi M05 inconnu');
  return {challenge:M05_CHALLENGES[index],items, deferred:items.length===0};
}
