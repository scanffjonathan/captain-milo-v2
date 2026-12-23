import test from 'node:test';
import assert from 'node:assert/strict';
import { installStorage, simulateRounds } from './helpers/milo-simulation.mjs';
import { freshProfile } from '../src/store.js';
import { planR17Challenge } from '../src/missions/r17-plan.mjs';
import { planM05Challenge, m05WordsForProfile, M05_OPENABLE_WORDS } from '../src/missions/mission-05-plan.mjs';
import { startM05 } from '../src/missions/mission-05-engine.mjs';
import { openingSyllables, recentWordUse } from '../src/missions/word-opening.mjs';

installStorage();
const read=(code,correct,sessionId='s0',extra={})=>({sessionId,primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${code.toLowerCase()}.read`],target:code,correct,validation:'parent',mode:'parent_oral',...extra});
const withReads=(...codes)=>{const profile=freshProfile();profile.history=codes.map(code=>read(code,true));return profile;};
const all=()=>true;
const counts=items=>{const result={};for(const item of items.filter(item=>item.isWord))result[item.target]=(result[item.target]||0)+1;return result;};

test('six tours des cinq missions ouvrent les onze mots sans en répéter un trop souvent',()=>{
 const {items,games}=simulateRounds(6),words=counts(items),total=Object.values(words).reduce((a,b)=>a+b,0);
 assert.equal(Object.keys(words).length,11);
 for(const [word,count] of Object.entries(words))assert.ok(count/total<=.25,`${word} : ${count}/${total}`);
 for(const game of games)assert.ok(game.filter(item=>item.type==='read').length<=3);
});

test('chaque partie garde une syllabe utile et autonome tant que des mots sont fermés',()=>{
 const {games}=simulateRounds(2);
 for(const game of games)assert.ok(game.some(item=>item.type==='read'&&!item.isWord&&!item.nearModel));
});

test('des erreurs fréquentes ralentissent l’ouverture des mots sans la bloquer',()=>{
 let turn=0;
 const {items}=simulateRounds(6,{succeeds:()=>++turn%3!==0});
 assert.ok(Object.keys(counts(items)).length>=9);
});

test('sans syllabe lue, les missions 1 à 4 font lire une syllabe utile aux mots',()=>{
 const profile=freshProfile(),useful=new Set(M05_OPENABLE_WORDS.flatMap(item=>item.syllables));
 for(const step of [5,6]){const [item]=planR17Challenge(profile,step);assert.equal(item.type,'read');assert.ok(useful.has(item.target));assert.equal(item.selectionReason,'ouverture_mot');}
});

test('le mot à construire est suivi d’une seule syllabe, absente du reste de la partie',()=>{
 const profile=withReads('PA','PI');
 const items=planR17Challenge(profile,5,0,{previousActivities:[{type:'choice',target:'MI'},{type:'choice',target:'TA–TI'}]});
 assert.deepEqual(items.map(item=>[item.type,!!item.isWord]),[['build',true],['read',false]]);
 assert.ok(!['MI','TA'].includes(items[1].target));
});

test('la nouveauté présentée dans la partie n’est pas choisie pour ouvrir un mot',()=>{
 const profile=freshProfile();profile.parentDeclarations.m='unknown';
 for(let visit=0;visit<6;visit++)assert.ok(!planR17Challenge(profile,5,visit,{novelty:'m',presented:true})[0].target.includes('M'));
});

test('aucune syllabe n’est ajoutée quand tous les mots sont ouverts',()=>{
 const profile=withReads(...new Set(M05_OPENABLE_WORDS.flatMap(item=>item.syllables).filter(code=>code.length>1)));
 assert.equal(planR17Challenge(profile,5).length,1);
 assert.ok(planM05Challenge(profile,4).items.every(item=>item.isWord));
 assert.equal(planM05Challenge(profile,4).items.length,3);
});

test('le stade remplace une lecture de mot par une syllabe, sans allonger le défi',()=>{
 const {items}=planM05Challenge(withReads('PA','PI','TA','MI'),4);
 assert.deepEqual(items.map(item=>item.isWord),[false,true,true]);
});

test('une syllabe dont un son est inconnu n’est jamais proposée pour ouvrir un mot',()=>{
 const codes=openingSyllables(freshProfile(),M05_OPENABLE_WORDS,{canUse:graph=>graph!=='u'});
 assert.ok(codes.includes('LA'));
 for(const code of ['PU','TU','BA','JU','DO'])assert.ok(!codes.includes(code),code);
});

test('une syllabe manquée passe après les autres et deux échecs referment ses mots',()=>{
 const profile=freshProfile(),first=openingSyllables(profile,M05_OPENABLE_WORDS,{canUse:all})[0];
 profile.history=[read(first,false)];
 assert.equal(openingSyllables(profile,M05_OPENABLE_WORDS,{canUse:all}).at(-1),first);
 profile.history=[read('PA',true),read('PA',false)];
 assert.ok(m05WordsForProfile(profile).includes('PAPA'));
 profile.history.push(read('PA',false));
 assert.ok(!m05WordsForProfile(profile).includes('PAPA'));
 for(let visit=0;visit<4;visit++)for(const step of [5,6])for(const item of planR17Challenge(profile,step,visit))assert.ok(!['PAPA','PAPI'].includes(item.target));
});

test('un mot des deux parties précédentes laisse la place à un autre',()=>{
 const profile=withReads('PA','PI','MI');
 const seen=(word,sessionId)=>({sessionId,primaryObjective:'WORD_READ.2syl',target:word,correct:true});
 profile.history.push(seen('AMI','ancienne'),seen('PAPA','s1'),seen('PAPI','s2'),seen('AMI','actuelle'));
 const uses=recentWordUse(profile,'actuelle');
 assert.deepEqual(['PAPA','PAPI','AMI'].map(uses),[1,1,0]);
 for(let visit=0;visit<4;visit++)assert.equal(planR17Challenge(profile,6,visit,{sessionId:'actuelle'})[0].target,'AMI');
});

test('une question du stade déjà présentée est conservée à la reprise',()=>{
 const profile=withReads('PA','PI');
 const session=startM05(profile,()=>'une');
 session.challengeIndex=4;session.questions=[{id:'M05.D05.PAPA.read',type:'read',objective:'WORD_READ.2syl',target:'PAPA',mode:'parent_oral',isWord:true}];
 const before=JSON.stringify(session);
 const restored=JSON.parse(JSON.stringify(profile));
 assert.equal(JSON.stringify(startM05(restored,()=>'deux')),before);
});
