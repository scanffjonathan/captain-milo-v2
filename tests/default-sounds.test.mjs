import test from 'node:test';
import assert from 'node:assert/strict';
import { applyDefaultSounds, DEFAULT_SIMPLE_SOUNDS, setParentSoundDeclaration } from '../src/default-sounds.mjs';
import { islandGraphReady, islandItemChoices } from '../src/missions/mission-04.mjs';
import { skipKnownIslandSoundIntro } from '../src/missions/island-plan.mjs';

test('les sons simples sont déclarés par défaut sans fabriquer de réussite',()=>{
 const p={parentDeclarations:{a:null,m:'unknown'},history:[],notions:{},rewards:{pieces:['x']}};
 assert.equal(applyDefaultSounds(p),true);
 for(const sound of DEFAULT_SIMPLE_SOUNDS)assert.equal(p.parentDeclarations[sound],sound==='m'?'unknown':'known');
 assert.deepEqual(p.history,[]);assert.deepEqual(p.notions,{});assert.deepEqual(p.rewards,{pieces:['x']});
 assert.equal(p.parentDeclarations.e,undefined);
 p.parentDeclarations.a=null;
 assert.equal(applyDefaultSounds(p),false);assert.equal(p.parentDeclarations.a,null);
});

test('les déclarations rendent utilisables les sons de M04, sans masquer les difficultés observées',()=>{
 const p={parentDeclarations:{},history:[],notions:{}};applyDefaultSounds(p);
 assert.deepEqual(islandItemChoices(p),['MA','MI','MO','LA','LI','LO']);
 assert.equal(islandGraphReady(p,'a'),true);assert.deepEqual(p.history,[]);
 p.history.push(...[false,false].map(correct=>({primaryObjective:'gp.a.a',validation:'parent',correct})));
 assert.equal(islandGraphReady(p,'a'),false);
});

test('la reprise ne présente pas O comme une nouveauté quand il est déclaré connu',()=>{
 const progress={needsIntro:true,introducedO:true,step:2,questions:[{id:'unchanged'}],challengeCorrect:false};
 assert.equal(skipKnownIslandSoundIntro(progress,{parentDeclarations:{o:'known'}}),true);
 assert.deepEqual(progress,{needsIntro:false,introducedO:false,step:2,questions:[{id:'unchanged'}],challengeCorrect:false});
 const unfinished={needsIntro:true,introducedO:true};
 assert.equal(skipKnownIslandSoundIntro(unfinished,{parentDeclarations:{o:'unknown'}}),false);
 assert.deepEqual(unfinished,{needsIntro:true,introducedO:true});
});

test('un changement parental est daté et ne modifie pas les réussites',()=>{
 const p={parentDeclarations:{},history:[],notions:{}};applyDefaultSounds(p);
 setParentSoundDeclaration(p,'p',false,'2026-12-20T12:00:00.000Z');
 assert.equal(p.parentDeclarations.p,'unknown');assert.deepEqual(p.parentSoundDeclarationDetails.p,{value:'unknown',source:'parent',updatedAt:'2026-12-20T12:00:00.000Z'});
 assert.deepEqual(p.history,[]);assert.deepEqual(p.notions,{});assert.equal(applyDefaultSounds(p),false);
});
