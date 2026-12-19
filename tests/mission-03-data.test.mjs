import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreCardSelection, scoreOrderedTiles } from '../src/missions/card-exercises.mjs';
import { MISSION_03, M03_SEQUENCE_ITEMS, M03_TRANSFORMS, M03_WRITTEN_PREFIX_ITEMS, M03_MIXED_PREFIX_ITEMS, M03_ORAL_TRACE_ITEMS } from '../src/missions/mission-03.mjs';
import { graphReadiness, planGraphReview, planMission03 } from '../src/missions/readiness.mjs';
import { renderCardChoices, evaluateCardChoices } from '../src/missions/card-view.mjs';

test('les séries de préfixes gardent des pièges réguliers et un repli sans L', () => {
  for (const item of M03_WRITTEN_PREFIX_ITEMS) {
    assert.ok(item.cards.length >= 5);
    assert.ok(item.cards.some(card => card.expected));
    assert.ok(item.cards.some(card => !card.expected));
    for (const card of item.cards) {
      assert.equal(card.expected, card.word.toLowerCase().startsWith(item.target), `${item.id}: ${card.word}`);
      assert.ok(!['maison','lampe','lion','lait','laine','main','miel'].includes(card.word.toLowerCase()));
    }
  }
  for (const id of ['M03-ECR17', 'M03-ECR18']) assert.ok(!M03_WRITTEN_PREFIX_ITEMS.find(x => x.id === id).requiredGraphs.includes('l'));
});

test('les séquences ont chacune une seule solution parmi six codes de même longueur', () => {
  assert.equal(MISSION_03.challenges.length, 7);
  for (const item of M03_SEQUENCE_ITEMS) {
    assert.equal(new Set(item.choices).size, 6);
    assert.equal(item.choices.filter(choice => choice === item.expected).length, 1);
    assert.ok(item.choices.every(choice => /^(MA|MI|LA|LI)–(MA|MI|LA|LI)$/.test(choice)));
  }
  assert.deepEqual(new Set(M03_TRANSFORMS.map(x => x.objective)), new Set(['SYL_MAN.replace_vowel','SYL_MAN.replace_consonant']));
});

test('les séries mixtes répartissent les réponses entre images et mots', () => {
  for (const item of M03_MIXED_PREFIX_ITEMS) {
    assert.ok(item.cards.some(card => card.expected && card.presentation === 'image'));
    assert.ok(item.cards.some(card => card.expected && card.presentation === 'word'));
    assert.equal(new Set(item.cards.map(card => card.word.toLowerCase())).size, item.cards.length);
  }
});

test('les pièges phonologiques ne sont pas confondus avec les premières lettres', () => {
  const expected = id => M03_ORAL_TRACE_ITEMS.find(item => item.id === id).cards.filter(card => card.expected).map(card => card.word);
  assert.ok(!expected('M03-TRACE2').includes('lion'));
  assert.ok(!expected('M03-TRACE5').includes('lampe'));
  assert.ok(!expected('M03-TRACE3').includes('maison'));
});

test('la correction distingue omissions et intrus sans accepter une sélection vide', () => {
  const cards = M03_WRITTEN_PREFIX_ITEMS[0].cards;
  assert.equal(scoreCardSelection(cards, []), null);
  const target = cards.find(card => card.expected), intruder = cards.find(card => !card.expected);
  const result = scoreCardSelection(cards, [target.id, intruder.id]);
  assert.equal(result.correct, false);
  assert.deepEqual(result.falsePositives, [intruder.id]);
  assert.equal(result.omissions.length, cards.filter(card => card.expected).length - 1);
});

test('les deux A de LAMA sont utilisables dans n’importe quel ordre sans dupliquer une carte', () => {
  const tiles = [{id:'l',value:'L'},{id:'a1',value:'A'},{id:'m',value:'M'},{id:'a2',value:'A'}];
  assert.equal(scoreOrderedTiles(tiles, ['l','a2','m','a1'], ['L','A','M','A']).correct, true);
  assert.equal(scoreOrderedTiles(tiles, ['l','a1','m','a1'], ['L','A','M','A']), null);
  assert.equal(scoreOrderedTiles(tiles, ['l','m','a1','a2'], ['L','A','M','A']).correct, false);
});

test('la reconnaissance de son et la production orale restent deux preuves distinctes', () => {
  const profile = { parentDeclarations:{a:'known',m:'known',i:'known'}, notions:{}, history:[] };
  for (const graph of ['a','m','i']) profile.history.push({ primaryObjective:`gp.${graph}.${graph}`, correct:true, validation:'automatic' });
  assert.equal(graphReadiness(profile, 'i', 'encode'), true);
  assert.equal(graphReadiness(profile, 'i', 'decode'), false);
  assert.deepEqual(planGraphReview(profile), { focus:'a', introduceL:false, reason:'prerequisite' });
  for (const graph of ['a','m','i']) profile.history.push({ primaryObjective:`gp.${graph}.${graph}`, correct:true, validation:'parent', nearModel:graph === 'i' });
  assert.equal(planGraphReview(profile).focus, 'i');
  profile.history.push({ primaryObjective:'gp.i.i', correct:true, validation:'parent' });
  assert.deepEqual(planGraphReview(profile), { focus:'l', introduceL:true, lReady:false, reason:'l_not_ready' });
});

test('les cartes mixtes cachent le nom des images avant correction et gardent les supports en trace', () => {
  const item = M03_MIXED_PREFIX_ITEMS[0];
  const render = reveal => renderCardChoices({cards:item.cards, imageFor:() => '<span aria-hidden="true">image</span>', reveal});
  const before = render(false);
  assert.ok(!before.includes('>marteau</b>'));
  assert.ok(before.includes('>MAMAN</b>'));
  assert.ok(render(true).includes('>marteau</b>'));
  const result = evaluateCardChoices(item, item.cards.filter(card => card.expected).map(card => card.id));
  assert.equal(result.correct, true);
  assert.deepEqual(new Set(result.cardResults.map(card => card.presentation)), new Set(['image','word']));
});

test('la planification reporte LAMA et les nouvelles syllabes sans prérequis', () => {
  const profile = {parentDeclarations:{a:'known',m:'known',i:'known'}, notions:{}, history:[]};
  const read = code => ({primaryObjective:'SYL_READ.CV',secondaryNotions:[`syl.${code}.read`],correct:true,validation:'parent'});
  profile.history.push(read('ma'),read('mi'));
  assert.equal(planMission03(profile).allowLama, false);
  assert.equal(planMission03(profile).allowWrittenFallback, false);
  for (const graph of ['a','m','i']) for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:`gp.${graph}.${graph}`,correct:true,validation});
  const fallback = planMission03(profile);
  assert.equal(fallback.allowWrittenFallback, true);
  assert.equal(fallback.allowWrittenNew, false);
  assert.equal(fallback.allowLama, false);
  profile.parentDeclarations.l = 'known';
  for (const validation of ['automatic','parent']) profile.history.push({primaryObjective:'gp.l.l',correct:true,validation});
  profile.history.push(read('la'),read('li'));
  assert.equal(planMission03(profile).allowLama, true);
  assert.equal(planMission03(profile).allowDoubleSequence, true);
});
