import test from 'node:test';
import assert from 'node:assert/strict';
import { createStadiumGame, STADIUM_DELIVERY_IMAGES } from '../src/missions/stadium-game.mjs';
import { prepareNextM05, answerM05 } from '../src/missions/mission-05-engine.mjs';

function preview() {
 const profile={parentDeclarations:{a:'known',l:'known',m:'known'},parentSyllableFamilies:{l:true,m:true},history:[],sessions:[],rewards:{missions:{},equipment:{},equipped:{}}};
 const game=createStadiumGame({getProfile:()=>profile,save:()=>{},record:()=>{},setDiscovery:()=>{},setScreen:()=>{},rerender:()=>{},caseToggle:()=>'',caseClass:()=>'',toggleCase:()=>{},getCase:()=> 'origine',openPuzzle:()=>{},miloPose:()=>''});
 game.start();const session=profile.m05Progress;
 session.needsIntro=false;session.presented=true;session.challengeIndex=5;session.images=STADIUM_DELIVERY_IMAGES;
 prepareNextM05(profile,session);
 return {profile,session,game};
}

test('le chariot ne reçoit l’objet qu’après une bonne réponse',()=>{
 const {profile,session,game}=preview();
 assert.equal(session.questions[0].target,'LAMA');
 assert.match(game.view(),/class="delivery-cart"/);
 assert.doesNotMatch(game.view(),/class="delivery-cart-item"/);
 assert.ok(answerM05(profile,session,true));
 assert.match(game.view(),/class="delivery-cart-item"/);
 assert.deepEqual(profile.rewards.missions.m05.pieces,['M05.D06']);
});

test('une mauvaise réponse laisse le chariot vide et ne donne pas de pièce',()=>{
 const {profile,session,game}=preview();
 assert.ok(answerM05(profile,session,false));
 assert.doesNotMatch(game.view(),/class="delivery-cart-item"/);
 assert.equal(profile.rewards.missions.m05,undefined);
});
