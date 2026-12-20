import test from 'node:test';
import assert from 'node:assert/strict';
import { M05_CV, M05_WORDS, M05_WORD_POOLS, M05_PREFIX_GROUPS } from '../src/missions/mission-05-content.mjs';

test('la banque CV M05 couvre les 17 correspondances sans doublon', () => {
  assert.equal(M05_CV.length, 33);
  assert.equal(new Set(M05_CV.map(item => item.code)).size, M05_CV.length);
  for (const graph of 'LMPTSZRDFJV BNAUIO'.replaceAll(' ', '')) {
    assert.ok(M05_CV.some(item => item.code.includes(graph)), graph);
  }
  for (const item of M05_CV) {
    assert.ok(item.distractors.length >= 5);
    assert.ok(!item.distractors.includes(item.code));
    assert.ok(item.distractors.every(code => M05_CV.some(entry => entry.code === code)));
  }
});

test('les pools ne contiennent que des mots entiers autorisés', () => {
  const words = new Set(M05_WORDS.map(item => item.word));
  assert.equal(words.size, 29);
  assert.equal(M05_WORD_POOLS.length, 8);
  for (const pool of M05_WORD_POOLS) for (const word of pool.words) assert.ok(words.has(word), `${pool.id}: ${word}`);
  for (const forbidden of ['MOTO', 'POT', 'MOT', 'LOT', 'DOS', 'LIT', 'RADIS', 'TAPIS', 'PIRATE']) assert.ok(!words.has(forbidden), forbidden);
});

test('les débuts sont séparés des mots entiers et des faux amis', () => {
  const group = code => M05_PREFIX_GROUPS.find(item => item.code === code).words;
  assert.ok(group('PA').includes('PAPI'));
  assert.ok(!group('PI').includes('PAPI'));
  assert.ok(group('PI').includes('PISTE'));
  const all = M05_PREFIX_GROUPS.flatMap(item => item.words);
  assert.ok(!all.includes('PIANO'));
  assert.ok(!all.includes('TAMBOUR'));
});
