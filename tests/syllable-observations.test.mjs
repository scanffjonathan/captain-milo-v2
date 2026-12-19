import test from 'node:test';
import assert from 'node:assert/strict';
import { getSucceededSyllables } from '../src/syllable-observations.mjs';

const base={correct:true,firstCorrect:true,help:false,nearModel:false,interpretable:true};

test('les anciennes réponses M02 gardent la lecture après modèle distincte de la transformation',()=>{
  const history=[
    {...base,missionId:'mission.02.robots',miniGame:'m2read',primaryObjective:'SYL_READ.CV',validation:'parent',secondaryNotions:['syl.mi.read']},
    {...base,missionId:'mission.02.robots',miniGame:'m2build',primaryObjective:'SYL_MAN.replace_vowel',secondaryNotions:['syl.mi.encode']},
    {...base,missionId:'mission.02.robots',miniGame:'m2build',primaryObjective:'SYL_ENC.CV',secondaryNotions:['syl.ma.encode'],nearModel:true},
  ];
  assert.deepEqual(getSucceededSyllables(history),[
    {syllable:'MA',activities:['Construction · après aide ou modèle']},
    {syllable:'MI',activities:['Lecture · après aide ou modèle','Transformation']},
  ]);
});

test('les observations M03 distinguent construction, lecture, séquence et fusion',()=>{
  const history=[
    {...base,primaryObjective:'SYL_ENC.CV',miniGame:'syllable_builder',target:'la',secondaryNotions:['syl.la.encode']},
    {...base,primaryObjective:'SYL_READ.CV',miniGame:'oral_reading',target:'LI',validation:'parent',secondaryNotions:['syl.li.read']},
    {...base,primaryObjective:'SYL_MAN.replace_consonant',miniGame:'syllable_transform',target:'li'},
    {...base,primaryObjective:'SYL_SEQ.two_CV',target:'LA–LI'},
    {...base,primaryObjective:'FUS.CV',target:'MA',validation:'parent'},
  ];
  const actual=getSucceededSyllables(history);
  assert.deepEqual(actual.find(x=>x.syllable==='LA').activities,['Construction','Séquence de syllabes']);
  assert.deepEqual(actual.find(x=>x.syllable==='LI').activities,['Lecture','Séquence de syllabes','Transformation']);
  assert.deepEqual(actual.find(x=>x.syllable==='MA').activities,['Fusion orale']);
});

test('les erreurs, préfixes et mots entiers ne deviennent pas des syllabes réussies',()=>{
  const history=[
    {...base,primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.la.read'],validation:'parent',correct:false},
    {...base,primaryObjective:'SYL_READ.CV',secondaryNotions:['syl.mi.read'],validation:'parent',interpretable:false},
    {...base,primaryObjective:'WORD_READ.2syl',target:'LAMA'},
    {...base,primaryObjective:'WORD_PREFIX.code',target:'MA'},
    {...base,primaryObjective:'SYL_READ.CV',target:'<script>',validation:'parent'},
  ];
  assert.deepEqual(getSucceededSyllables(history),[]);
});

test('une sélection de code guidée M01 peut être retrouvée sans créer de déclaration',()=>{
  const profile={parentSyllableFamilies:{m:true},history:[{...base,missionId:'mission.01.blackout',miniGame:'code',itemId:'CODE-MA',primaryObjective:'SYL_ENC.CV',nearModel:true}]};
  assert.deepEqual(getSucceededSyllables(profile.history),[{syllable:'MA',activities:['Choix du code entendu · après aide ou modèle']}]);
  assert.deepEqual(profile.parentSyllableFamilies,{m:true});
});
