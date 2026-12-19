import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreCardSelection, scoreOrderedTiles } from '../src/missions/card-exercises.mjs';
import { MISSION_03, M03_SEQUENCE_ITEMS, M03_TRANSFORMS, M03_WRITTEN_PREFIX_ITEMS, M03_MIXED_PREFIX_ITEMS, M03_ORAL_TRACE_ITEMS } from '../src/missions/mission-03.mjs';
import { graphReadiness, planGraphReview, planMission03, syllableReadiness, syllableWasPracticed } from '../src/missions/readiness.mjs';
import { renderCardChoices, evaluateCardChoices } from '../src/missions/card-view.mjs';
import { getZooQuestions } from '../src/missions/zoo-plan.mjs';
import { updateZooSecondaryEvidence } from '../src/missions/zoo-evidence.mjs';
import { hasInitialSoundDifficulty, initialImageObjective } from '../src/missions/initial-sound.mjs';

test('les séries de préfixes gardent des pièges réguliers et un repli sans L', () => {
  for (const item of M03_WRITTEN_PREFIX_ITEMS) {
    assert.ok(item.cards.length >= 5);
    assert.ok(item.cards.some(card => card.expected));
    assert.ok(item.cards.some(card => !card.expected));
    for (const card of item.cards) {
      assert.equal(card.expected, card.word.toLowerCase().startsWith(item.target), `${item.id}: ${card.word}`);
      assert.ok(!['maison','lampe','lion','lait','laine','main','miel'].includes(card.word.toLowerCase()));
    }
  }
  for (const id of ['M03-ECR17', 'M03-ECR18']) assert.ok(!M03_WRITTEN_PREFIX_ITEMS.find(x => x.id === id).requiredGraphs.includes('l'));
});

test('les séquences ont chacune une seule solution parmi six codes de même longueur', () => {
  assert.equal(MISSION_03.challenges.length, 7);
  for (const item of M03_SEQUENCE_ITEMS) {
    assert.equal(new Set(item.choices).size, 6);
    assert.equal(item.choices.filter(choice => choice === item.expected).length, 1);
    assert.ok(item.choices.every(choice => /^(MA|MI|LA|LI)–(MA|MI|LA|LI)$/.test(choice)));
  }
  assert.deepEqual(new Set(M03_TRANSFORMS.map(x => x.objective)), new Set(['SYL_MAN.replace_vowel','SYL_MAN.replace_consonant']));
});

test('les séries mixtes répartissent les réponses entre images et mots', () => {
  for (const item of M03_MIXED_PREFIX_ITEMS) {
    assert.ok(item.cards.some(card => card.expected && card.presentation === 'image'));
    assert.ok(item.cards.some(card => card.expected && card.presentation === 'word'));
    assert.equal(new Set(item.cards.map(card => card.word.toLowerCase())).size, item.cards.length);
  }
});

test('les pièges phonologiques ne sont pas confondus avec les premières lettres', () => {
  const expected = id => M03_ORAL_TRACE_ITEMS.find(item => item.id === id).cards.filter(card => card.expected).map(card => card.word);
  assert.ok(!expected('M03-TRACE2').includes('lion'));
  assert.ok(!expected('M03-TRACE5').includes('lampe'));
  assert.ok(!expected('M03-TRACE3').includes('maison'));
});

test('la correction distingue omissions et intrus sans accepter une sélection vide', () => {
  const cards = M03_WRITTEN_PREFIX_ITEMS[0].cards;
  assert.equal(scoreCardSelection(cards, []), null);
  const target = cards.find(card => card.expected), intruder = cards.find(card => !card.expected);
  const result = scoreCardSelection(cards, [target.id, intruder.id]);
  assert.equal(result.correct, false);
  assert.deepEqual(result.falsePositives, [intruder.id]);
  assert.equal(result.omissions.length, cards.filter(card => card.expected).length - 1);
});

test('les deux A de LAMA sont utilisables dans n’importe quel ordre sans dupliquer une carte', () => {
  const tiles = [{id:'l',value:'L'},{id:'a1',value:'A'},{id:'m',value:'M'},{id:'a2',value:'A'}];
  assert.equal(scoreOrderedTiles(tiles, ['l','a2','m','a1'], ['L','A','M','A']).correct, true);
  assert.equal(scoreOrderedTiles(tiles, ['l','a1','m','a1'], ['L','A','M','A']), null);
  assert.equal(scoreOrderedTiles(tiles, ['l','m','a1','a2'], ['L','A','M','A']).correct, false);
});

test('la reconnaissance de son et la production orale restent deux preuves distinctes', () => {
  const profile = { parentDeclarations:{}, m03TaughtGraphs:{a:true,m:true,i:true}, notions:{}, history:[] };
  for (const graph of ['a','m','i']) profile.history.push({ primaryObjective:`gp.${graph}.${graph}`, correct:true, validation:'automatic' });
  assert.equal(graphReadiness(profile, 'i', 'encode'), true);
  assert.equal(graphReadiness(profile, 'i', 'decode'), false);
  assert.deepEqual(planGraphReview(profile), { focus:'a', introduceL:false, reason:'prerequisite' });
  for (const graph of ['a','m','i']) profile.history.push({ primaryObjective:`gp.${graph}.${graph}`, correct:true, validation:'parent', nearModel:graph === 'i' });
  assert.equal(planGraphReview(profile).focus, 'i');
  profile.history.push({ primaryObjective:'gp.i.i', correct:true, validation:'parent' });
  assert.deepEqual(planGraphReview(profile), { focus:'l', introduceL:true, lReady:false, reason:'l_not_ready' });
});

test('une erreur isolée conserve la disponibilité, deux erreurs autonomes déclenchent une révision', () => {
  const profile={parentDeclarations:{a:'known'},notions:{},history:[]};
  const entry={primaryObjective:'gp.a.a',validation:'automatic'};
  profile.history.push({...entry,correct:true},{...entry,correct:false});
  assert.equal(graphReadiness(profile,'a','encode'),true);
  profile.history.push({...entry,correct:false});
  assert.equal(graphReadiness(profile,'a','encode'),false);
  profile.history.push({...entry,correct:true,nearModel:true});
  assert.equal(graphReadiness(profile,'a','encode'),false);
  profile.history.push({...entry,correct:true});
  assert.equal(graphReadiness(profile,'a','encode'),true);
});

test('les déclarations parentales adaptent les exercices sans créer de preuve observée', () => {
  const profile={parentDeclarations:{a:'known',m:'known',i:'known'},parentSyllableFamilies:{m:true},notions:{},history:[],sessions:[]};
  assert.equal(graphReadiness(profile,'i','encode'),true);
  assert.equal(graphReadiness(profile,'i','decode'),true);
  assert.equal(syllableReadiness(profile,'ma'),true);
  assert.equal(syllableReadiness(profile,'mi'),true);
  assert.equal(syllableReadiness(profile,'la'),false);
  assert.equal(getZooQuestions(profile,0,0)[0].type,'read');
  assert.deepEqual(profile.notions,{});
  assert.deepEqual(profile.history,[]);
  profile.history.push(...[false,false].map(correct=>({primaryObjective:'gp.i.i',validation:'automatic',correct})));
  assert.equal(graphReadiness(profile,'i','encode'),false);
  assert.equal(getZooQuestions(profile,0,0)[0].type,'cards');
  assert.equal(getZooQuestions(profile,1,0)[0].target,'i');
});

test('la lecture M02 suivant le modèle apparaît comme entraînement et pas comme lecture autonome', () => {
  const profile={parentDeclarations:{},notions:{},history:[{missionId:'mission.02.robots',miniGame:'m2read',primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.mi.read'],correct:true,validation:'parent',nearModel:false}]};
  assert.equal(syllableReadiness(profile,'mi','read'),false);
  profile.history.push({missionId:'mission.03.zoo',miniGame:'oral_reading',primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.mi.read'],correct:true,validation:'parent',nearModel:false});
  assert.equal(syllableReadiness(profile,'mi','read'),true);
});

test('un acquis des missions précédentes reste utilisable sans inventer une direction non observée', () => {
  const profile={parentDeclarations:{},notions:{'gp.i.i':{status:'acquise'}},history:[{primaryObjective:'gp.i.i',validation:'automatic',correct:true}]};
  assert.equal(graphReadiness(profile,'i','encode'),true);
  assert.equal(graphReadiness(profile,'i','decode'),false);
  profile.history.push({primaryObjective:'gp.i.i',validation:'parent',correct:true,nearModel:true});
  assert.equal(graphReadiness(profile,'i','decode'),false);
});

test('le premier défi remplace les questions de sons acquis et révise les sons fragiles', () => {
  const profile={parentDeclarations:{},notions:{},history:[],sessions:[]};
  for (const graph of ['a','m','i','l']) for (const direction of ['ENC','DEC']) {
    profile.notions[`GP_${direction}.gp.${graph}.${graph}`]={status:'acquise'};
  }
  for (const code of ['ma','mi','la','li']) profile.notions[`syl.${code}.read`]={status:'acquise'};
  for (let visit=0;visit<6;visit++) assert.equal(getZooQuestions(profile,0,visit)[0].type,'read');
  profile.notions['GP_ENC.gp.i.i'].status='acquisition';
  assert.notEqual(getZooQuestions(profile,0,0)[0].type,'graph');
  let questions=getZooQuestions(profile,1,0);
  assert.equal(questions[0].type,'cards');
  assert.equal(questions[0].target,'i');
  profile.notions['GP_ENC.gp.i.i'].status='acquise';
  profile.history.push(...[false,false].map(correct=>({primaryObjective:'GP_ENC.gp.m.m',validation:'automatic',correct})));
  questions=getZooQuestions(profile,1,0);
  assert.equal(questions[0].target,'m');
  assert.equal(questions[0].direction,'encode');
  profile.history=[];
  profile.notions['GP_DEC.gp.a.a'].status='acquisition';
  for (const step of [2,4]) assert.equal(getZooQuestions(profile,step,0)[0].targetMode,'written');
});

test('une difficulté de correspondance déclenche une révision écrite ciblée', () => {
  const profile={parentDeclarations:{a:'known',m:'known',i:'known'},m03TaughtGraphs:{l:true},notions:{},history:[...[false,false].map(correct=>({primaryObjective:'GP_ENC.gp.l.l',validation:'automatic',correct}))]};
  const variants=Array.from({length:3},(_,visit)=>getZooQuestions(profile,1,visit));
  assert.equal(new Set(variants.map(items=>items[0].id)).size,3);
  for (const [question,...rest] of variants) {
    assert.equal(question.type,'graph'); assert.equal(question.direction,'encode');
    assert.ok(question.choices.includes(question.expected));
    assert.ok(!(question.choices.includes('l') && question.choices.some(value=>value.toLowerCase()==='i')));
    assert.equal(rest[0].targetMode,'written');
  }
  profile.history=[];
  assert.ok(!getZooQuestions(profile,1,0).some(item=>item.type==='graph'));
});

test('une ancienne observation sans enseignement confirmé ne devient pas un prérequis', () => {
  const profile={parentDeclarations:{a:'unknown'},notions:{'gp.a.a':{status:'acquisition'}},history:[{primaryObjective:'gp.a.a',validation:'automatic',correct:true}]};
  assert.equal(graphReadiness(profile,'a','encode'),false);
  profile.m03TaughtGraphs={a:true};
  assert.equal(graphReadiness(profile,'a','encode'),true);
});

test('les cartes mixtes cachent le nom des images avant correction et gardent les supports en trace', () => {
  const item = M03_MIXED_PREFIX_ITEMS[0];
  const render = reveal => renderCardChoices({cards:item.cards, imageFor:() => '<span aria-hidden="true">image</span>', reveal});
  const before = render(false);
  assert.ok(!before.includes('>marteau</b>'));
  assert.ok(before.includes('>MAMAN</b>'));
  assert.ok(render(true).includes('>marteau</b>'));
  const result = evaluateCardChoices(item, item.cards.filter(card => card.expected).map(card => card.id));
  assert.equal(result.correct, true);
  assert.deepEqual(new Set(result.cardResults.map(card => card.presentation)), new Set(['image','word']));
  const intruder=item.cards.find(card=>!card.expected);
  const feedback=renderCardChoices({cards:item.cards,selectedIds:[intruder.id],imageFor:()=>'',reveal:true,feedbackLabels:true});
  assert.ok(feedback.includes('À retrouver'));
  assert.ok(feedback.includes('Intrus'));
});

test('dans le défi des animaux, les images ne révèlent pas leur mot avant la réponse',()=>{
  const profile={parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},parentSyllableFamilies:{m:true,l:true},notions:{},history:[],sessions:[]};
  for (const visit of [4,8]) {
    const item=getZooQuestions(profile,1,visit).find(question=>question.type==='cards');
    assert.ok(['M03-INIT-E1','M03-INIT-E1B'].includes(item.id));
    assert.ok(item.cards.every(card=>card.presentation==='image'));
    assert.equal(item.objective,'READ_INIT.image.phoneme');
    assert.ok(item.bank.every(candidate=>candidate.target===item.target&&candidate.cards.every(card=>card.presentation==='image')));
    const before=renderCardChoices({cards:item.cards,imageFor:()=>'<span>image</span>'});
    assert.ok(!before.includes('class="shown-word"'));
    const after=renderCardChoices({cards:item.cards,imageFor:()=>'<span>image</span>',reveal:true});
    assert.equal((after.match(/class="shown-word"/g)||[]).length,item.cards.length);
    assert.equal(evaluateCardChoices(item,item.cards.filter(card=>card.expected).map(card=>card.id)).correct,true);
  }
  const mixed=getZooQuestions(profile,3,2).find(question=>question.type==='cards');
  assert.ok(mixed.cards.some(card=>card.presentation==='image'));
  assert.ok(mixed.cards.some(card=>card.presentation==='word'));
  const later=Array.from({length:20},(_,visit)=>getZooQuestions(profile,3,visit)).flat().find(item=>item.cards?.some(card=>card.presentation==='image_word'));
  assert.ok(later,'les exercices ciblant les débuts de mots écrits restent disponibles');
});

test('la planification reporte LAMA et les nouvelles syllabes sans prérequis', () => {
  const profile = {parentDeclarations:{},m03TaughtGraphs:{a:true,m:true,i:true}, notions:{}, history:[]};
  const read = code => ({primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${code}.read`],correct:true,validation:'parent'});
  profile.history.push(read('ma'),read('mi'));
  assert.equal(planMission03(profile).allowLama, false);
  assert.equal(planMission03(profile).allowWrittenFallback, false);
  for (const graph of ['a','m','i']) for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:`gp.${graph}.${graph}`,correct:true,validation});
  const fallback = planMission03(profile);
  assert.equal(fallback.allowWrittenFallback, true);
  assert.equal(fallback.allowWrittenNew, false);
  assert.equal(fallback.allowLama, false);
  profile.parentDeclarations.l = 'known';
  for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:'gp.l.l',correct:true,validation});
  profile.history.push(read('la'),read('li'));
  assert.equal(planMission03(profile).allowLama, true);
  assert.equal(planMission03(profile).allowDoubleSequence, true);
});

test('les défis de repli ne demandent pas de lire LAMA ni les syllabes avec L', () => {
  const profile = {parentDeclarations:{}, notions:{}, history:[], sessions:[]};
  const challenges = Array.from({length:7}, (_, index) => getZooQuestions(profile,index));
  assert.equal(challenges[0][0].target,'a');
  assert.equal(challenges[0][0].type,'graphIntro');
  assert.equal(challenges[0][1].type,'cards');
  assert.equal(challenges[0][1].targetMode,'written');
  assert.equal(challenges[1][0].introduce,true);
  for (const step of [5,6]) { assert.equal(challenges[step][0].type,'cards'); assert.equal(challenges[step][0].targetMode,'written'); }
  assert.ok(challenges.every(items => items.length > 0));
});

test('les cibles sont écrites sur les séries d’images et une difficulté réduit le nombre de choix sans supprimer l’écrit',()=>{
  const profile={parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},parentSyllableFamilies:{m:true,l:true},notions:{},history:[],sessions:[]};
  for(let visit=0;visit<10;visit++) for(const step of [1,3]) {
    for(const item of getZooQuestions(profile,step,visit).filter(item=>item.type==='cards')) {
      assert.equal(item.targetMode,'written');
      assert.ok(item.target);
      assert.equal(initialImageObjective(item),`READ_INIT.image.${item.targetType==='phoneme'?'phoneme':'syllable'}`);
      if(item.bank) for(const candidate of item.bank) assert.equal(candidate.target,item.target);
    }
  }
  profile.history.push(...[false,false].map(correct=>({primaryObjective:'READ_INIT.image.phoneme',target:'l',correct})));
  assert.equal(hasInitialSoundDifficulty(profile,'l','phoneme'),false);
  assert.equal(getZooQuestions(profile,1,0).at(-1).targetMode,'written');
  profile.history.push(...[false,false].map(correct=>({primaryObjective:'PH_INIT.l',target:'l',correct})));
  assert.equal(hasInitialSoundDifficulty(profile,'l','phoneme'),true);
  const review=getZooQuestions(profile,1,0).at(-1);
  assert.equal(review.targetMode,'written');
  assert.equal(review.objective,'READ_INIT.image.phoneme');
  assert.equal(review.cards.length,3);
  assert.ok(review.bank.every(item=>item.targetMode==='written' && item.objective==='READ_INIT.image.phoneme'));
  profile.history.push({primaryObjective:'PH_INIT.l',target:'l',correct:true});
  assert.equal(hasInitialSoundDifficulty(profile,'l','phoneme'),false);
  assert.equal(getZooQuestions(profile,1,0).at(-1).targetMode,'written');
});

test('la difficulté phonologique reste propre à la cible et ignore les réponses aidées',()=>{
  const profile={history:[
    {primaryObjective:'OR_SYL_INIT.mi',correct:false},
    {primaryObjective:'OR_SYL_INIT.match',target:'mi',correct:false,help:true},
    {primaryObjective:'OR_SYL_INIT.match',target:'ma',correct:false},
    {primaryObjective:'OR_SYL_INIT.match',target:'mi',correct:false,nearModel:true},
    {primaryObjective:'OR_SYL_INIT.match',target:'mi',correct:false,interpretable:false},
  ]};
  assert.equal(hasInitialSoundDifficulty(profile,'mi','syllable'),false);
  profile.history.push({primaryObjective:'OR_SYL_INIT.match',target:'mi',correct:false});
  assert.equal(hasInitialSoundDifficulty(profile,'mi','syllable'),true);
  assert.equal(hasInitialSoundDifficulty(profile,'ma','syllable'),false);
});

test('la transformation de consonne est proposée quand toutes les lectures nécessaires sont observées', () => {
  const profile = {parentDeclarations:{a:'known',m:'known',i:'known',l:'known'}, notions:{}, history:[], sessions:[]};
  for (const graph of ['a','m','i','l']) for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:`gp.${graph}.${graph}`,correct:true,validation});
  for (const code of ['ma','mi','la','li']) profile.history.push({primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${code}.read`],correct:true,validation:'parent'});
  const transforms = Array.from({length:8},(_,visit)=>getZooQuestions(profile,2,visit)).flat().filter(item=>item.type==='transform');
  assert.ok(transforms.some(item => item.objective === 'SYL_MAN.replace_consonant'));
  assert.ok(transforms.some(item => item.objective === 'SYL_MAN.replace_vowel'));
  assert.equal(getZooQuestions(profile,6)[0].type,'comprehension');
  assert.ok(Array.from({length:8},(_,visit)=>getZooQuestions(profile,2,visit)).flat().every(item=>item.type!=='build'));
  assert.deepEqual([0,1,3].map(visit=>getZooQuestions(profile,5,visit)[0].id),['M03-MOT2','M03-MOT1','M03-MOT3']);
  assert.deepEqual([1,3,5].map(visit=>getZooQuestions(profile,6,visit)[0].objective),['WORD_READ.2syl','WORD_READ.2syl','WORD_READ.2syl']);
  profile.notions['syl.mi.read']={status:'acquise',nextReview:'2000-01-01T00:00:00.000Z'};
  assert.equal(getZooQuestions(profile,3,0)[0].target,'mi');
  assert.equal(new Set(Array.from({length:6},(_,i)=>getZooQuestions(profile,4,2*i+1)[0].id)).size,6);
  for(let visit=0;visit<10;visit++)for(const step of [1,3]){const item=getZooQuestions(profile,step,visit)[0];if(item.bank){const signature=cards=>[...new Set(cards.map(card=>card.presentation))].sort().join('+');for(const candidate of item.bank){assert.equal(candidate.target,item.target);assert.equal(signature(candidate.cards),signature(item.cards));}}}
});

test('une nouvelle syllabe en L peut être lue avant les modèles, sans être tenue pour déjà acquise', () => {
  const profile = {parentDeclarations:{a:'known',m:'known',i:'known',l:'known'}, notions:{}, history:[], sessions:[]};
  for (const graph of ['a','m','i','l']) for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:`gp.${graph}.${graph}`,correct:true,validation});
  for (const code of ['ma','mi']) profile.history.push({primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${code}.read`],correct:true,validation:'parent'});
  const items=getZooQuestions(profile,2,0);
  assert.equal(items[0].type,'read');
  assert.ok(['LA','LI'].includes(items[0].target));
  assert.equal(planMission03(profile).allowWrittenNew,false);
});

test('MI déjà exercé en mission 2 peut être proposé sans modèle sans devenir une lecture acquise',()=>{
  const profile={parentDeclarations:{a:'known',m:'known',i:'known'},notions:{},history:[
    {missionId:'mission.02.robots',miniGame:'m2read',primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.mi.read'],correct:true,nearModel:false,validation:'parent'},
    {missionId:'mission.02.robots',miniGame:'m2code',primaryObjective:'SYL_ENC.CV',secondaryNotions:['syl.mi.encode'],correct:true,nearModel:true,validation:'automatic'},
  ]};
  assert.equal(syllableWasPracticed(profile,'mi'),true);
  assert.equal(syllableReadiness(profile,'mi','read'),false);
  assert.equal(syllableReadiness(profile,'mi','encode'),false);
  const first=getZooQuestions(profile,0,2)[0];
  assert.equal(first.type,'read');assert.equal(first.target,'MI');
  const builder=getZooQuestions(profile,2,2).find(item=>item.type==='build');
  assert.equal(builder.target,'MI');assert.equal(builder.guided,false);
  assert.deepEqual(profile.notions,{});
  const later=getZooQuestions(profile,2,2,{previousActivities:[first,builder]});
  assert.ok(!later.some(item=>item.type==='build'));
  assert.ok(later.some(item=>item.type==='transform'));
});

test('les constructions simples ne sont pas répétées et les syllabes connues privilégient les transformations',()=>{
  const beginner={parentDeclarations:{a:'known',m:'known',i:'known'},notions:{},history:[]};
  const advanced={...beginner,parentSyllableFamilies:{m:true}};
  for(let visit=0;visit<10;visit++) {
    const first=getZooQuestions(beginner,0,visit)[0];
    assert.equal(first.type,'read');
    const later=getZooQuestions(beginner,2,visit,{previousActivities:[first,{type:'build',target:'MA'}]});
    assert.ok(!later.some(item=>item.type==='build'));
    assert.ok(later.some(item=>item.type==='transform'));
    const advancedFirst=getZooQuestions(advanced,0,visit)[0];
    assert.equal(advancedFirst.type,'read');
    const advancedLater=getZooQuestions(advanced,2,visit,{previousActivities:[advancedFirst]});
    assert.ok(!advancedLater.some(item=>item.type==='build'));
    assert.equal(advancedLater.filter(item=>item.type==='transform').length,1);
    assert.ok(!advancedLater.some(item=>item.type==='fusion'));
    assert.ok(advancedLater.filter(item=>item.type==='transform').every(item=>!item.requiredGraphs.includes('l')));
  }
});

test('sur plusieurs parties, les défis 1 à 3 restent distincts et les animaux sont toujours des images',()=>{
  const profiles=[
    {parentDeclarations:{a:'known',m:'known',i:'known'},notions:{},history:[]},
    {parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},parentSyllableFamilies:{m:true,l:true},notions:{},history:[]},
  ];
  for(const profile of profiles) for(let visit=0;visit<24;visit++) {
    const first=getZooQuestions(profile,0,visit);
    const second=getZooQuestions(profile,1,visit).filter(item=>item.type==='cards');
    assert.equal(second.length,1);
    assert.ok(second[0].cards.every(card=>card.presentation==='image'));
    assert.ok(second[0].bank.every(item=>item.cards.every(card=>card.presentation==='image')));
    assert.equal(second[0].objective,'READ_INIT.image.phoneme');
    const third=getZooQuestions(profile,2,visit,{previousActivities:first});
    assert.ok(third.length>0);
    assert.ok(!third.some(item=>first.some(previous=>['build','transform','fusion'].includes(item.type)&&item.type===previous.type)));
    assert.ok(third.filter(item=>item.type==='transform').length<=1);
  }
});

test('les difficultés récentes peuvent justifier un retour à la construction accompagnée',()=>{
  const profile={parentDeclarations:{a:'known',m:'known',i:'known'},notions:{},history:[
    {primaryObjective:'SYL_ENC.CV',secondaryNotions:['syl.mi.encode'],correct:true,nearModel:true},
    ...[false,false].map(correct=>({primaryObjective:'SYL_ENC.CV',secondaryNotions:['syl.mi.encode'],correct,nearModel:false})),
  ]};
  assert.equal(syllableWasPracticed(profile,'mi'),false);
  assert.equal(getZooQuestions(profile,2,2).find(item=>item.type==='build').guided,true);
  profile.parentSyllableFamilies={m:true};
  assert.equal(getZooQuestions(profile,2,2).find(item=>item.type==='build').guided,true);
});

test('les notions secondaires du zoo ne deviennent acquises que par des preuves autonomes et variées', () => {
  const profile={notions:{},history:[]};
  const entry={missionId:'mission.03.zoo',mode:'parent_oral',secondaryNotions:['syl.la.read'],timestamp:'2026-01-01',correct:true};
  for(let i=0;i<5;i++)updateZooSecondaryEvidence(profile,{...entry,itemId:`item-${i%3}`,sessionId:`session-${i%2}`,nearModel:true});
  assert.equal(profile.notions['syl.la.read'].status,'acquisition');
  for(let i=0;i<10;i++)updateZooSecondaryEvidence(profile,{...entry,itemId:`item-${i%3}`,sessionId:`session-${i%2}`,nearModel:false});
  assert.equal(profile.notions['syl.la.read'].status,'acquise');
  assert.equal(profile.history.length,0);
});
