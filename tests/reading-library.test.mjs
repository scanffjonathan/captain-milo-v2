import test from 'node:test';
import assert from 'node:assert/strict';
import { getReadWords } from '../src/reading-library.mjs';

const base={correct:true,firstCorrect:true,help:false,nearModel:false,interpretable:true,timestamp:'2026-01-01T10:00:00Z'};
const oral={...base,missionId:'mission.03.zoo',miniGame:'oral_reading',primaryObjective:'WORD_READ.2syl',target:'LAMA',validation:'parent'};
const matching={...base,missionId:'mission.03.zoo',miniGame:'word_to_image',primaryObjective:'WORD_COMP.same_initial',target:'LAMA',expected:'lama',response:'lama',validation:'automatic'};
const legacyBuild={...base,missionId:'mission.03.zoo',miniGame:'word_builder',itemId:'M03-MOT1',primaryObjective:'WORD_BUILD.2syl',target:'lama',expected:['LA','MA'],response:['LA','MA'],validation:'automatic'};
const words = entries => getReadWords(entries).map(item=>item.word);

test('la bibliothèque regroupe les lectures, choix, compréhensions et constructions sans doublons ni statut',()=>{
  const choice={...base,readingEvidence:{kind:'word_choice',word:'MOTO'},expected:'MOTO',response:'moto'};
  const imageChoice={...base,readingEvidence:{kind:'image_to_word',word:'Été'},expected:'ÉTÉ',response:'été'};
  assert.deepEqual(words([oral,matching,legacyBuild,{...oral,target:'AMI'},choice,imageChoice]),['ami','été','lama','moto']);
  assert.deepEqual(getReadWords([oral,matching,legacyBuild]),[{word:'lama'}]);
});

test('les anciennes constructions complètes des quatre items du zoo sont retrouvées',()=>{
  const items=[legacyBuild,{...legacyBuild,itemId:'M03-MOT2',target:'ami',expected:['A','MI'],response:['A','MI'],nearModel:true},{...legacyBuild,itemId:'M03-MOT3',expected:['l','a','m','a'],response:['l','a','m','a']},{...legacyBuild,itemId:'M03-MOT4',target:'ami',expected:['a','m','i'],response:['a','m','i']}];
  assert.deepEqual(words(items),['ami','lama']);
  assert.deepEqual(words([{...legacyBuild,response:['LA','MI']},{...legacyBuild,itemId:'M03-AUTRE'}, {...legacyBuild,expected:['LA','MI']}]),[]);
});

test('une construction de mot explicitement enregistrée se distingue des codes et préfixes',()=>{
  const build={...base,readingEvidence:{kind:'word_build',word:'LAMA'},target:'LAMA',expected:['LA','MA'],response:['LA','MA'],solutionRevealedBeforeResponse:false};
  assert.deepEqual(words([build]),['lama']);
  assert.deepEqual(words([{...build,response:['MA','LA']},{...build,target:'AMI'},{...build,readingEvidence:null}, {...base,primaryObjective:'SYL_ENC.CV',target:'MA',expected:['M','A'],response:['M','A']}]),[]);
});

test('le prénom du héros conserve sa majuscule sans doublon',()=>{
  const build={...base,missionId:'mission.04.treasure_island',readingEvidence:{kind:'word_build',word:'Milo'},target:'Milo',expected:['MI','LO'],response:['MI','LO'],solutionRevealedBeforeResponse:false};
  assert.deepEqual(getReadWords([build,{...build,target:'MILO',readingEvidence:{kind:'word_build',word:'MILO'}}]),[{word:'Milo'}]);
});

test('un nouvel essai peut compter seulement quand la solution n’a pas été révélée',()=>{
  const retry={...legacyBuild,firstCorrect:false,attempts:2,help:true,nearModel:true};
  assert.deepEqual(words([retry]),[]);
  assert.deepEqual(words([{...retry,solutionRevealedBeforeResponse:true}]),[]);
  assert.deepEqual(words([{...retry,solutionRevealedBeforeResponse:false}]),['lama']);
  assert.deepEqual(words([{...oral,solutionRevealedBeforeResponse:true}]),[]);
});

test('une exposition, un préfixe, une erreur ou une preuve incomplète ne sont pas ajoutés',()=>{
  const choice={...base,readingEvidence:{kind:'word_choice',word:'Moto'},expected:'MOTO',response:'maman'};
  const rows=[choice,{...base,primaryObjective:'WORD_PREFIX.CV',target:'ma',cardResults:[{word:'maman',presentation:'word',selected:true}]},{...base,primaryObjective:'PH_INIT.m',response:'moto'}, {...base,primaryObjective:'WORD_BUILD.2syl',target:'LAMA'}, {...oral,correct:false},{...oral,nearModel:true},{...oral,nearModel:undefined},{...oral,help:true},{...oral,interpretable:false},{...oral,validation:'automatic'},{...matching,response:'lapin'}, {...matching,expected:'lapin'}, {...oral,target:'<b>lama</b>'}];
  assert.deepEqual(getReadWords(rows),[]);
});
