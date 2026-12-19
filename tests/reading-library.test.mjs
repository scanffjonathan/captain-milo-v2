import test from 'node:test';
import assert from 'node:assert/strict';
import { getReadWords } from '../src/reading-library.mjs';

const base={correct:true,firstCorrect:true,help:false,nearModel:false,interpretable:true,timestamp:'2026-01-01T10:00:00Z'};
const oral={...base,missionId:'mission.03.zoo',miniGame:'oral_reading',primaryObjective:'WORD_READ.2syl',target:'LAMA',validation:'parent'};
const matching={...base,missionId:'mission.03.zoo',miniGame:'word_to_image',primaryObjective:'WORD_COMP.same_initial',target:'LAMA',expected:'lama',response:'lama',validation:'automatic'};

test('les anciennes lectures complètes sont retrouvées et les doublons regroupés',()=>{
  const words=getReadWords([oral,matching,{...oral,target:'AMI'}, {...oral,target:'lama',timestamp:'2026-01-02T10:00:00Z'}]);
  assert.deepEqual(words.map(item=>item.word),['ami','lama']);
  assert.equal(words[1].count,3);
  assert.equal(words[1].lastRead,'2026-01-02T10:00:00Z');
});

test('un futur exercice de choix de mot peut enregistrer explicitement la lecture',()=>{
  const entry={...base,readingEvidence:{kind:'word_choice',word:'Moto'},expected:'MOTO',response:'moto'};
  assert.deepEqual(getReadWords([entry]).map(item=>item.word),['moto']);
  assert.equal(getReadWords([{...entry,response:'maman'}]).length,0);
});

test('une image, un préfixe, une construction ou une correction ne prouvent pas la lecture du mot',()=>{
  const rows=[
    {...base,primaryObjective:'WORD_PREFIX.CV',target:'ma',cardResults:[{word:'maman',presentation:'word',selected:true}]},
    {...base,primaryObjective:'PH_INIT.m',response:'moto'},
    {...base,primaryObjective:'WORD_BUILD.2syl',target:'LAMA'},
    {...oral,correct:false},{...oral,firstCorrect:false},{...oral,nearModel:true},{...oral,nearModel:undefined},
    {...oral,help:true},{...oral,interpretable:false},{...oral,validation:'automatic'},
    {...matching,response:'lapin'}, {...matching,expected:'lapin'},
    {...oral,target:'<b>lama</b>'},
  ];
  assert.deepEqual(getReadWords(rows),[]);
});
