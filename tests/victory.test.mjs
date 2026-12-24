import test from 'node:test';
import assert from 'node:assert/strict';
import { victoryHtml, victoryLevel } from '../src/victory.mjs';
import { countBefore } from '../src/piece-award.mjs';
import { startM05, answerM05, continueM05, replayM05 } from '../src/missions/mission-05-engine.mjs';
import { STADIUM_DELIVERY_IMAGES as IMAGES } from '../src/missions/stadium-game.mjs';
import { installStorage } from './helpers/milo-simulation.mjs';
import { freshProfile } from '../src/store.js';

installStorage();
const view=details=>victoryHtml({figure:'[success]',puzzle:{image:'p.webp',attribute:'data-puzzle'},title:'Titre',text:'Texte',total:7,reward:'la cape',rewardArt:'<svg></svg>',actions:'',...details});

test('la fête suit ce qui a été gagné dans la partie',()=>{
 assert.equal(victoryLevel({gained:0,pieces:3,total:7}),'end');
 assert.equal(victoryLevel({pieces:7,total:7}),'end');
 assert.equal(victoryLevel({gained:2,pieces:5,total:7}),'mission');
 assert.equal(victoryLevel({gained:1,pieces:7,total:7}),'gadget');
});

test('le héros est toujours content, sans annoncer une récompense non gagnée',()=>{
 const nothing=view({gained:0,pieces:3});
 assert.match(nothing,/\[success\]/);
 assert.doesNotMatch(nothing,/confetti|class="new"|gadget-art|\+/i);
 const some=view({gained:2,pieces:5});
 assert.match(some,/confetti/);assert.match(some,/\+2 pièces/);assert.doesNotMatch(some,/gadget-art/);
 assert.equal(some.match(/class="new"/g).length,2);assert.equal(some.match(/class="missing"/g).length,2);
 assert.match(view({gained:1,pieces:7}),/victory-reward.*Nouveau gadget/);
 const replayed=view({gained:0,pieces:7});
 assert.match(replayed,/Gadget déjà gagné/);assert.doesNotMatch(replayed,/Nouveau gadget|victory-reward|confetti/);
});

test('le puzzle est proposé dès que toutes les pièces sont gagnées, et seulement alors',()=>{
 assert.doesNotMatch(view({gained:2,pieces:5}),/data-puzzle/);
 assert.match(view({gained:1,pieces:7}),/data-puzzle.*Faire le puzzle/);
 assert.match(view({pieces:7,puzzle:{image:'p.webp',attribute:'data-puzzle',completed:true}}),/Revoir le puzzle/);
});

test('Milo et Mila partagent le même écran, chacun avec son repaire',()=>{
 assert.match(view({gained:1,pieces:7}),/victory-milo.*repaire de Milo/);
 assert.match(view({hero:'mila',gained:1,pieces:7}),/victory-mila.*repaire de Mila/);
});

test('le compteur montre le nombre précédent pendant le trajet de la pièce',()=>{
 assert.equal(countBefore('🧩 3/7'),'🧩 2/7');
 assert.equal(countBefore('🧩 10/10'),'🧩 9/10');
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

test('la chorégraphie du héros est jouée à chaque fin de mission, même sans pièce gagnée',()=>{
 assert.match(view({hero:'milo',pieces:3,gained:1}),/data-celebrate="milo"/);
 assert.match(view({hero:'mila',pieces:7,gained:0}),/data-celebrate="mila"/);
 const nothing=view({hero:'milo',pieces:0,gained:0});
 assert.match(nothing,/data-celebrate="milo"/);
 assert.doesNotMatch(nothing,/victory-confetti/);
});

test('le repaire du héros s’ouvre depuis chaque fin de mission, en avant quand un gadget vient d’être gagné',()=>{
 assert.match(view({gained:1,pieces:7}),/class="primary" data-lair="equipment">Repaire de Milo/);
 assert.match(view({gained:0,pieces:3}),/class="quiet-btn" data-lair="equipment"/);
 assert.match(view({hero:'mila',gained:1,pieces:7}),/class="primary" data-lair="mila-lair">Repaire de Mila/);
 assert.match(view({hero:'mila',gained:0,pieces:7}),/class="quiet-btn" data-lair="mila-lair"/);
});
