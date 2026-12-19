import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getZooQuestions } from '../src/missions/zoo-plan.mjs';

// Toute branche adaptative doit rester une activité de lecture ou une courte introduction.
test('les sept défis et leurs replis conservent un support écrit et une action', () => {
  const profiles=[
    {parentDeclarations:{},notions:{},history:[]},
    {parentDeclarations:{a:'known',m:'known',i:'known'},notions:{},history:[]},
    {parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},parentSyllableFamilies:{m:true,l:true},notions:{},history:[]},
    {parentDeclarations:{a:'known',m:'known',i:'known',l:'known'},parentSyllableFamilies:{m:true,l:true},notions:{},history:[...[false,false].map(correct=>({primaryObjective:'FUS.CV',target:'MI',correct})),...[false,false].map(correct=>({primaryObjective:'PH_INIT.l',target:'l',correct}))]},
  ];
  const allowed=new Set(['graphIntro','graph','read','cards','transform','build','choice','imageCode','comprehension']);
  for(const profile of profiles) for(let visit=0;visit<24;visit++) {
    const previousActivities=[];
    for(let challenge=0;challenge<7;challenge++) {
      const items=getZooQuestions(profile,challenge,visit,{previousActivities});
      assert.ok(items.length);
      for(const item of items) {
        assert.ok(allowed.has(item.type), `${challenge}: ${item.type}`);
        if(item.type==='graph') assert.equal(item.direction,'encode');
        if(item.type==='graphIntro') assert.ok(item.graph);
        if(item.type==='read') assert.ok(item.target.length>=2);
        if(item.type==='cards') {
          assert.equal(item.targetMode,'written');
          assert.ok(item.target);
          assert.ok(item.cards.length>=3 && item.cards.length<=8);
          assert.ok(item.cards.some(card=>card.expected));
          assert.ok(item.cards.some(card=>!card.expected));
          assert.ok((item.bank||[]).every(candidate=>candidate.targetMode==='written'));
        }
        if(item.type==='choice'||item.type==='imageCode'||item.type==='graph') assert.ok(item.choices.length>=3);
        previousActivities.push({type:item.type,id:item.id,from:item.from,target:item.target});
      }
    }
  }
});
