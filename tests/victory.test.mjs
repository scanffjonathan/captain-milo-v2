import test from 'node:test';
import assert from 'node:assert/strict';
import { victoryHtml, victoryLevel } from '../src/missions/victory.mjs';
import { SOUND_EFFECTS, createSoundPlayer, setSoundsEnabled, soundsEnabled } from '../src/sound-effects.mjs';
import { startM05, answerM05, continueM05, replayM05 } from '../src/missions/mission-05-engine.mjs';
import { STADIUM_DELIVERY_IMAGES as IMAGES } from '../src/missions/stadium-game.mjs';
import { installStorage } from './helpers/milo-simulation.mjs';
import { freshProfile } from '../src/store.js';

installStorage();
const view=details=>victoryHtml({miloPose:pose=>`[${pose}]`,title:'Titre',text:'Texte',total:7,reward:'la cape',rewardArt:'<svg></svg>',actions:'',...details});

test('la fête suit ce qui a été gagné dans la partie',()=>{
 assert.equal(victoryLevel({gained:0,pieces:3,total:7}),'end');
 assert.equal(victoryLevel({pieces:7,total:7}),'end');
 assert.equal(victoryLevel({gained:2,pieces:5,total:7}),'mission');
 assert.equal(victoryLevel({gained:1,pieces:7,total:7}),'gadget');
});

test('Milo est toujours content, sans annoncer une récompense non gagnée',()=>{
 const nothing=view({gained:0,pieces:3});
 assert.match(nothing,/\[success\]/);
 assert.doesNotMatch(nothing,/confetti|class="new"|équipement|\+/i);
 const some=view({gained:2,pieces:5});
 assert.match(some,/confetti/);assert.match(some,/\+2 pièces/);assert.doesNotMatch(some,/équipement/i);
 assert.equal(some.match(/class="new"/g).length,2);assert.equal(some.match(/class="missing"/g).length,2);
 assert.match(view({gained:1,pieces:7}),/Nouvel équipement/);
 const replayed=view({gained:0,pieces:7});
 assert.match(replayed,/Équipement déjà gagné/);assert.doesNotMatch(replayed,/Nouvel équipement|confetti/);
});

test('au stade, seules les nouvelles pièces de la partie sont comptées, reprise comprise',()=>{
 const profile=freshProfile();profile.parentSyllableFamilies=Object.fromEntries([...'lmptsbjdv'].map(letter=>[letter,true]));
 let n=0;const id=()=>`s${++n}`;
 const play=(session,fail)=>{while(!session.completed){if(!session.deferred)answerM05(profile,session,!(fail&&session.challengeIndex===2));continueM05(profile,session);}};
 const session=startM05(profile,id,IMAGES);play(session,true);
 assert.equal(session.gained.length,5);assert.ok(!session.gained.includes('M05.D03'));
 const again=replayM05(profile,id,IMAGES,{sameGame:true});play(again,false);
 assert.deepEqual(again.gained,['M05.D03']);
 const full=startM05(profile,id,IMAGES);play(full,false);
 assert.equal(full.gained,undefined);
});

test('sons courts, actifs par défaut et coupés par le réglage du profil',async()=>{
 for(const notes of Object.values(SOUND_EFFECTS))assert.ok(Math.max(...notes.map(([,start,duration])=>start+duration))<=2);
 const profile={};assert.ok(soundsEnabled(profile));
 let started=0;
 const param=()=>({setValueAtTime(){},exponentialRampToValueAtTime(){}});
 class FakeAudio{state='suspended';currentTime=0;destination={};async resume(){this.state='running';}createGain(){return {gain:param(),connect:node=>node,disconnect(){}};}createOscillator(){return {frequency:{},connect:node=>node,start(){started++;},stop(){}};}}
 const player=createSoundPlayer({enabled:()=>soundsEnabled(profile),AudioContextClass:FakeAudio});
 assert.equal(await player.play('piece'),true);assert.equal(started,3);
 setSoundsEnabled(profile,false);
 assert.equal(await player.play('gadget'),false);assert.equal(started,3);
 assert.equal(await createSoundPlayer({AudioContextClass:undefined}).play('piece'),false);
 class Broken{constructor(){throw new Error('indisponible');}}
 assert.equal(await createSoundPlayer({AudioContextClass:Broken}).play('piece'),false);
});
