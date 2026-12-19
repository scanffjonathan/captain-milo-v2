import { M03_PHONEME_ITEMS, M03_INITIAL_HUNTS, M03_INITIAL_WRITTEN_ITEMS, M03_ORAL_TRACE_ITEMS, M03_LABELLED_PREFIX_ITEMS, M03_MIXED_PREFIX_ITEMS, M03_WRITTEN_PREFIX_ITEMS, M03_FALLBACK_PREFIX_ITEMS, M03_TRANSFORMS, M03_SEQUENCE_ITEMS, M03_WORD_BUILD_ITEMS } from './mission-03.mjs';
import { planMission03, syllableReadiness, syllableWasPracticed, syllableConstructionDifficulty, graphWasTaught, graphMastered } from './readiness.mjs';
import { prepareInitialCards } from './initial-sound.mjs';
import { initialImagesOnly } from './card-exercises.mjs';

const pick = (items, index = 0) => items[((index % items.length) + items.length) % items.length];
const card = (word, index, expected, presentation = 'image') => ({ id:`${index}-${word}`, word, presentation, expected:expected.includes(word) });
const autoGraph = (graph, direction) => M03_PHONEME_ITEMS.find(item => item.target === graph && item.direction === direction);
const support = item => [...new Set(item.cards.map(card => card.presentation))].sort().join('+');
const reviewGraph = graph => ({ ...autoGraph(graph, 'encode'), id:`M03-REV-${graph.toUpperCase()}`, choices:graph === 'm' ? ['i','a','m','n','o'] : graph === 'i' ? ['M','A','I','N','O'] : ['m','i','a','n','o'], type:'graph' });
// Trois présentations distinctes permettent au suivi de reconnaître une
// acquisition répétée, y compris lorsque la mission est rejouée.
function graphVariant(item, visit, lTaught) {
  const variant = ((visit % 3) + 3) % 3;
  if (item.direction === 'decode') {
    const upper = item.target.toUpperCase(), lower = item.target.toLowerCase();
    return { ...item, id:`${item.id}-v${variant + 1}`, graph:[upper, lower, `${upper} ${lower}`][variant] };
  }
  const familiarSets = [
    ['A','M','I','N','O'], ['A','M','I','L','O'], ['A','M','I','L','N'],
  ];
  const prerequisiteSets = [
    ['A','M','I','N','O'], ['A','M','I','N','T'], ['A','M','I','O','T'],
  ];
  const options = (lTaught || item.target === 'l' ? familiarSets : prerequisiteSets)[variant].filter(value => value !== item.target.toUpperCase());
  const values = [item.target.toUpperCase(), ...options].slice(0, 5);
  const lower = variant === 1;
  // Ne jamais juxtaposer un l minuscule à i ou I.
  const safe = lower && values.includes('L') && values.includes('I') ? values.map(value => value === 'L' && item.target !== 'l' ? 'N' : value === 'I' && item.target === 'l' ? 'N' : value) : values;
  const choices = safe.map(value => lower ? value.toLowerCase() : value);
  const graph = lower ? item.target.toLowerCase() : item.target.toUpperCase();
  return { ...item, id:`${item.id}-v${variant + 1}`, graph, expected:graph, choices };
}
function graphReviewQuestions(profile, graph, visit) {
  const focus=graph.focus, questions=[];
  if (!graphMastered(profile, focus, 'encode')) questions.push(graphVariant({ ...(focus === 'l' ? autoGraph(focus, 'encode') : reviewGraph(focus)), type:'graph', introduce:graph.reason === 'l_not_ready' ? graph.introduceL : graph.reason === 'prerequisite' && !graphWasTaught(profile,focus) }, visit, graphWasTaught(profile,'l')));
  if (!graphMastered(profile, focus, 'decode')) questions.push(graphVariant({ ...autoGraph(focus, 'decode'), type:'graph' }, visit, graphWasTaught(profile,'l')));
  return questions;
}
// Viser 50/30/20 lorsque les catégories existent, sans faire passer une seule
// observation pour une acquisition. Repli souple si une catégorie est vide.
function cumulativeCode(profile, codes, visit) {
  const due=codes.flatMap(code=>['read','encode'].map(direction=>({code,date:profile.notions?.[`syl.${code}.${direction}`]?.nextReview}))).filter(item=>item.date&&Date.parse(item.date)<=Date.now()).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
  if(due.length)return due[0].code;
  const rank = code => {
    const statuses=['read','encode'].map(direction=>profile.notions?.[`syl.${code}.${direction}`]?.status);
    if(statuses.some(status=>['acquise','consolidée'].includes(status)))return 'acquired';
    if(statuses.some(status=>['acquisition','découverte'].includes(status))||syllableReadiness(profile,code,'read')||syllableReadiness(profile,code,'encode'))return 'learning';
    return 'new';
  };
  const desired=visit%10<5?'acquired':visit%10<8?'learning':'new';
  const eligible=codes.filter(code=>rank(code)===desired);return pick(eligible.length?eligible:codes,visit);
}

export function getZooQuestions(profile, challenge, visit = 0, { previousActivities = [] } = {}) {
  const plan = planMission03(profile), graph = plan.graph;
  const prerequisites = graph.reason !== 'prerequisite';
  const focus = graph.focus;
  const lReady = graph.lReady === true;
  const familiar = ['ma','mi'];
  const practiced = code => !syllableConstructionDifficulty(profile,code) && (syllableReadiness(profile,code,'read') || syllableReadiness(profile,code,'encode') || syllableWasPracticed(profile,code));
  const familiarPair = familiar.every(practiced);
  const canFour = lReady && familiar.every(code => plan.readyCodes.includes(code));
  const permitted = canFour ? ['ma','mi','la','li'] : familiar;
  const target = cumulativeCode(profile,permitted,visit);
  if (challenge === 0) {
    if (prerequisites) {
      if (familiarPair) {
        const code=pick(familiar,visit).toUpperCase();
        return [{id:`M03-OUVERTURE-FUS-${code}`,type:'fusion',mechanic:'oral_fusion',objective:'FUS.CV',target:code,mode:'parent_oral'}];
      }
      const activities = getZooQuestions(profile, 2, visit).filter(item => ['build', 'transform'].includes(item.type));
      const selected = activities.find(item=>item.type==='build');
      return [selected || activities[0]];
    }
    const sound = focus === 'i' ? 'i' : focus === 'a' ? 'a' : 'm';
    const pool = M03_INITIAL_HUNTS.filter(item => item.target === sound);
    const activity=prepareInitialCards(profile,pool,'phoneme',visit);
    const intro=!graphWasTaught(profile,sound) ? [{...autoGraph(sound,'encode'),type:'graphIntro',introduce:true}] : [];
    return [...intro,activity];
  }
  if (challenge === 1) {
    if (lReady && prerequisites && visit % 3 !== 0) {
      const pool=M03_INITIAL_WRITTEN_ITEMS.filter(item => item.target === (visit % 2 ? 'm' : 'l')).map(initialImagesOnly);
      const selected=pick(pool,Math.floor(visit/2));
      return [...graphReviewQuestions(profile,graph,visit),{...selected,type:'cards',bank:pool.filter(item=>support(item)===support(selected)),targetType:'phoneme',targetMode:'written'}];
    }
    const sound = lReady ? 'l' : focus === 'i' ? 'i' : focus === 'a' ? 'a' : 'm';
    const items = M03_INITIAL_HUNTS.filter(item => item.target === sound);
    return [...graphReviewQuestions(profile,graph,visit),prepareInitialCards(profile,items,'phoneme',visit)];
  }
  if (challenge === 2) {
    if (!prerequisites) return [{...graphReviewQuestions(profile,graph,visit)[0],practiceOnly:true}];
    const first = pick(familiar,Math.floor(visit/2)).toUpperCase();
    const buildTarget = canFour && visit % 2 ? pick(['LA','LI'],Math.floor(visit/2)) : first;
    const transform = M03_TRANSFORMS.find(item=>item.id===(first==='MA'?'M03-TRF1':'M03-TRF8'));
    const transformQuestion = item => ({ ...item, type:'transform', requiredGraphs:canFour?item.requiredGraphs:['a','m','i'], choices:(canFour?['M','A','I','L','N']:['M','A','I','N','O']).map(value => item.from === item.from.toLowerCase() ? value.toLowerCase() : value), expected:item.target.split('') });
    const unread = canFour ? ['la','li'].filter(code=>!plan.readyCodes.includes(code)) : [];
    const independent = unread.length ? [{id:`M03-TRANSFERT-${pick(unread,visit).toUpperCase()}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:pick(unread,visit).toUpperCase(),secondary:[`syl.${pick(unread,visit)}.read`],mode:'parent_oral'}] : [];
    const previousBuild=previousActivities.some(item=>item.type==='build'&&String(item.target||'').length===2);
    const includeBuild=!previousBuild && (!familiarPair || !practiced(buildTarget.toLowerCase()));
    const build={ id:`M03-CONS-${buildTarget}`, type:'build', mechanic:'syllable_builder', objective:'SYL_ENC.CV', target:buildTarget, expected:buildTarget.split(''), choices:canFour?['M','A','I','L','N']:['M','A','I','N','O'], guided:!practiced(buildTarget.toLowerCase()), secondary:[`syl.${buildTarget.toLowerCase()}.encode`] };
    const alternatives=[transform, M03_TRANSFORMS.find(item=>item.id===(canFour?(first==='MA'?'M03-TRF2':'M03-TRF5'):(first==='MA'?'M03-TRF8':'M03-TRF1')))];
    const unused=alternatives.filter(item=>!previousActivities.some(previous=>previous.type==='transform'&&String(previous.from).toLowerCase()===item.from.toLowerCase()&&String(previous.target).toLowerCase()===item.target.toLowerCase()));
    const items = [ ...independent, ...(familiarPair?[]:includeBuild?[build]:[]), ...(unused.length?[transformQuestion(pick(unused,visit))]:[]), ...(familiarPair&&includeBuild?[build]:[]) ];
    if (visit % 3 === 0 && !previousActivities.some(item=>item.type==='fusion')) items.push({id:`M03-FUS-${buildTarget}`,type:'fusion',mechanic:'oral_fusion',objective:'FUS.CV',target:buildTarget,mode:'parent_oral'});
    if (!items.length) items.push(previousActivities.some(item=>item.type==='fusion')
      ? {id:`M03-LIRE-${buildTarget}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:buildTarget,secondary:[`syl.${buildTarget.toLowerCase()}.read`],mode:'parent_oral'}
      : {id:`M03-FUS-${buildTarget}`,type:'fusion',mechanic:'oral_fusion',objective:'FUS.CV',target:buildTarget,mode:'parent_oral'});
    return items;
  }
  if (challenge === 3) {
    if (!prerequisites) {const pool=M03_INITIAL_HUNTS.filter(item => item.target === focus);return [{ ...prepareInitialCards(profile,pool,'phoneme',visit), practiceOnly:true }];}
    if(canFour && visit%5===1) {
      const words={ma:['maman','magie'],mi:['micro','mitaine'],la:['lama','lapin'],li:['limace','lit']};
      const word=pick(words[target],Math.floor(visit/5));
      const ids={lama:'TRACE8',limace:'TRACE9',micro:'TRACE10',maman:'TRACE11',lapin:'TRACE12',lit:'TRACE13',magie:'TRACE14',mitaine:'TRACE15'};
      return [{id:`M03-${ids[word]}`,type:'imageCode',mechanic:'oral_syllable_to_code',objective:'OR_SYL_INIT.match',target,word,expected:target.toUpperCase(),choices:['LA','LI','MA','MI','A','I'],mode:'automatic'}];
    }
    if (plan.allowWrittenFallback) {
      const pool = lReady && plan.allowWrittenNew
        ? [...M03_WRITTEN_PREFIX_ITEMS, ...M03_MIXED_PREFIX_ITEMS, ...M03_LABELLED_PREFIX_ITEMS].filter(item => item.target === target)
        : [...M03_WRITTEN_PREFIX_ITEMS, ...M03_FALLBACK_PREFIX_ITEMS].filter(item => item.target === pick(familiar,visit) && !item.requiredGraphs.includes('l'));
      if (pool.length) {const selected=pick(pool,visit);return [{ ...selected, type:'cards', bank:pool.filter(item=>support(item)===support(selected)), targetType:'prefix',targetMode:'written' }];}
    }
    if (lReady) {
      const pool = M03_ORAL_TRACE_ITEMS.filter(item => item.target === target);
      if (pool.length) return [prepareInitialCards(profile,pool,'syllable',visit)];
    }
    const oral = [
      {id:'M03-TRACE-MA1',target:'ma',words:['maman','micro','avion','moto','igloo'],expected:['maman']},
      {id:'M03-TRACE-MA2',target:'ma',words:['malade','minute','micro','moto','iguane'],expected:['malade']},
      {id:'M03-TRACE-MI1',target:'mi',words:['micro','magie','moto','maman','igloo'],expected:['micro']},
      {id:'M03-TRACE-MI2',target:'mi',words:['micro','mitaine','malade','maman','avion'],expected:['micro','mitaine']},
    ].filter(item=>item.target===pick(familiar,visit)).map(item=>({id:item.id,type:'cards',mechanic:'card_multiselect',objective:'OR_SYL_INIT.match',target:item.target,targetType:'syllable',mode:'automatic',cards:item.words.map((word,i)=>card(word,i,item.expected))}));
    return [prepareInitialCards(profile,oral,'syllable',Math.floor(visit/2))];
  }
  if (challenge === 4) {
    if (!prerequisites) return [{...graphReviewQuestions(profile,graph,visit)[0],practiceOnly:true}];
    if (plan.allowDoubleSequence && visit % 2) return [{ ...pick(M03_SEQUENCE_ITEMS,Math.floor(visit/2)), type:'choice', spoken:true }];
    const code = (canFour ? (pick(familiar,Math.floor(visit/2))==='ma'?'la':'li') : pick(permitted,visit)).toUpperCase();
    return [{id:`M03-CODE-${code}`,type:'choice',mechanic:'spoken_syllable_choice',objective:'SYL_ENC.CV',target:code,expected:code,choices:canFour?['MA','MI','LA','LI','A','I']:['MA','MI','A','I','M'],secondary:[`syl.${code.toLowerCase()}.encode`],spoken:true}];
  }
  if (challenge === 5) {
    if (plan.allowLama && plan.allowAmi && visit % 2) return [{ ...M03_WORD_BUILD_ITEMS.find(item => item.id === (visit % 4 === 1?'M03-MOT1':'M03-MOT3')), type:'build', choices:null }];
    if (plan.allowAmi) return [{ ...M03_WORD_BUILD_ITEMS.find(item => item.id === (lReady?'M03-MOT2':'M03-MOT4')), type:'build', choices:null }];
    if (plan.allowLama) return [{ ...M03_WORD_BUILD_ITEMS.find(item => item.id === 'M03-MOT3'), type:'build', choices:null }];
    return [{ id:'M03-DEFER-WORD', type:'deferred', message:'On reviendra aux mots après avoir entraîné les sons et les syllabes.' }];
  }
  if (challenge === 6) {
    if (plan.allowLama && visit % 2 === 0) {const pool=[{id:'M03-COMP1',words:['lama','lapin','lion','loup','mouton']},{id:'M03-COMP2',words:['lapin','lama','lion','limace','iguane','mouton']}].map(item=>({...item,type:'comprehension',mechanic:'word_to_image',objective:'WORD_COMP.same_initial',target:'LAMA',expected:'lama',mode:'automatic'}));return [{...pick(pool,Math.floor(visit/2)),bank:pool}];}
    if (plan.allowLama && visit % 6 === 5) {const code=pick(plan.readyCodes,Math.floor(visit/2));return [{id:`M03-LIRE-${code.toUpperCase()}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:code.toUpperCase(),secondary:[`syl.${code}.read`],mode:'parent_oral'}];}
    if (plan.allowLama && plan.allowAmi && visit % 4 === 3) return [{ id:'M03-LIRE6',type:'read',mechanic:'oral_reading',objective:'WORD_READ.2syl',target:'AMI',secondary:['word.ami.read'],mode:'parent_oral',isWord:true }];
    if (plan.allowLama) return [{ id:'M03-LIRE5',type:'read',mechanic:'oral_reading',objective:'WORD_READ.2syl',target:'LAMA',secondary:['word.lama.read'],mode:'parent_oral',isWord:true }];
    if (plan.allowAmi && visit % 2) return [{ id:'M03-LIRE6',type:'read',mechanic:'oral_reading',objective:'WORD_READ.2syl',target:'AMI',secondary:['word.ami.read'],mode:'parent_oral',isWord:true }];
    const code = plan.readyCodes[0];
    if (code) return [{ id:`M03-LIRE-${code.toUpperCase()}`,type:'read',mechanic:'oral_reading',objective:'SYL_READ.CV',target:code.toUpperCase(),secondary:[`syl.${code}.read`],mode:'parent_oral' }];
    return [{ id:'M03-DEFER-READ',type:'deferred',message:'On reviendra à la lecture quand les sons et les syllabes seront prêts.' }];
  }
  throw new Error('Défi inconnu');
}
