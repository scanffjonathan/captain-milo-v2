import test from 'node:test';
import assert from 'node:assert/strict';
import { victoryHtml, victoryLevel } from '../src/missions/victory.mjs';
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
