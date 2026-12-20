import test from 'node:test';
import assert from 'node:assert/strict';
import { createStadiumShell } from '../src/missions/stadium-shell.mjs';
import { MISSION_05 } from '../src/missions/mission-05.mjs';

function fixture(pieces = []) {
  const profile = { rewards: { missions: { m05: { pieces, puzzleCompleted: false } }, equipment: { cape: true } }, history: [{id:'existing'}], m05Progress: { challengeIndex: 2, questions: [{id:'saved'}] } };
  let screen = 'm5intro', saves = 0, elements = {};
  const element = dataset => ({dataset, handlers:{}, classList:{toggle(){}}, addEventListener(type, fn){this.handlers[type]=fn;}});
  globalThis.document = {querySelector: selector => elements[selector], querySelectorAll: selector => elements[selector] || []};
  const hooks = {getProfile:()=>profile, save:()=>saves++, setScreen:s=>screen=s, rerender:()=>{}, introView:()=>'<main>introduction</main>', puzzleShapes:count=>Array.from({length:count},(_,id)=>({id,box:'0 0 1 1',path:'M0 0Z',clip:'polygon(0 0)'}))};
  return {profile, shell:createStadiumShell(hooks), element, setElements:e=>elements=e, screen:()=>screen, saves:()=>saves};
}

test('navigation provisoire sans session, pièce ni modification de la reprise', () => {
  const f=fixture(), before=structuredClone(f.profile), start=f.element({}), back=f.element({});
  f.setElements({'#intro-start':start,'#intro-back':back}); f.shell.bind('m5intro');
  start.handlers.click(); assert.equal(f.screen(),'m5pending');
  assert.match(f.shell.view('m5pending'), /ne sont pas encore disponibles/);
  assert.doesNotMatch(f.shell.view('m5pending'), /data-stadium-puzzle/);
  assert.deepEqual(f.profile,before); assert.equal(f.saves(),0);
  back.handlers.click(); assert.equal(f.screen(),'home');
});

test('puzzle verrouillé puis six pièces distinctes, sauvegarde et rejeu', () => {
  const ids=MISSION_05.challenges.map(c=>c.id), f=fixture(ids.slice(0,5));
  assert.doesNotMatch(f.shell.view('m5pending'), /data-stadium-puzzle/);
  f.profile.rewards.missions.m05.pieces.push(ids[5]);
  const open=f.element({}); f.setElements({'[data-stadium-puzzle]':open}); f.shell.bind('m5pending'); open.handlers.click();
  assert.equal(f.screen(),'m5puzzle');
  assert.equal((f.shell.view('m5puzzle').match(/data-stadium-slot=/g)||[]).length,6);
  for(let i=0;i<6;i++) {
    const piece=f.element({stadiumPiece:String(i)}), slot=f.element({stadiumSlot:String(i)});
    f.setElements({'[data-stadium-piece]':[piece], '[data-stadium-slot]':[slot]}); f.shell.bind('m5puzzle');
    piece.handlers.click(); slot.handlers.click();
  }
  assert.equal(f.saves(),1); assert.equal(f.profile.rewards.missions.m05.puzzleCompleted,true);
  assert.deepEqual(f.profile.rewards.missions.m05.pieces,ids);
  assert.deepEqual(f.profile.m05Progress,{challengeIndex:2,questions:[{id:'saved'}]});
  assert.deepEqual(f.profile.history,[{id:'existing'}]); assert.equal(f.profile.rewards.equipment.cape,true);
  assert.match(f.shell.view('m5puzzle'), /Refaire le puzzle/);
  const replay=f.element({}); f.setElements({'[data-stadium-replay]':replay}); f.shell.bind('m5puzzle'); replay.handlers.click();
  assert.equal((f.shell.view('m5puzzle').match(/data-stadium-slot=/g)||[]).length,6);
});
