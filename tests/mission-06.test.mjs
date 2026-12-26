import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { installStorage } from './helpers/milo-simulation.mjs';
import { freshProfile, record } from '../src/store.js';
import { DEFAULT_SIMPLE_SOUNDS, setParentSoundDeclaration } from '../src/default-sounds.mjs';
import { M06_BANK } from '../src/missions/mission-06-data.mjs';
import { MISSION_06, M06_CHALLENGES } from '../src/missions/mission-06.mjs';
import { planM06Challenge, m06Level, m06Demo, wordsIn, syllablesOf } from '../src/missions/mission-06-plan.mjs';
import { startM06, presentM06, answerM06, continueM06, replayM06, missedM06, m06ReplayOffer, unlockDog, shuffleM06Item, askM06Again, emptyInput } from '../src/missions/mission-06-engine.mjs';
import { itemObjective, itemTarget, answerDetails } from '../src/missions/park-game.mjs';
import { readyResponse, isRight, challengeHtml } from '../src/missions/park-view.mjs';
import { adultNote, parkHelp, parkFirstMiss, clueText, clueAccepts, sceneCaption, parseScene, isReversal } from '../src/missions/park-help.mjs';
import { markAutonomy, markItemAutonomy, recordRetry } from '../src/missions/autonomy.mjs';
import { getCompanion, setCompanionName } from '../src/companions/companion.mjs';
import { getReadWords } from '../src/reading-library.mjs';
import { getSucceededSyllables } from '../src/syllable-observations.mjs';
import { miloSource } from '../src/feedback/export-milo.mjs';

installStorage();
const sheet = readFileSync(new URL('../docs/pedagogie/Captain_Milo_Mission_06_Le_toutou_perdu_v1_0.md', import.meta.url), 'utf8');
const lines = sheet.split('\n').filter(line => /^\| D\d-\d\d \|/.test(line)).map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
const sceneName = id => { const { who, action, target } = parseScene(id), name = { milo: 'Milo', papi: 'Papi', chien: 'chien' }; return target ? `${name[who]} salit ${name[target]}` : `${name[who]} a ${action}`; };
let counter = 0;
const id = () => `partie-${++counter}`;

/* Joue le défi en cours comme l'écran, sans affichage. */
function playQuestion(profile, session, correct) {
  const item = session.questions[session.itemIndex], index = session.challengeIndex, target = itemTarget(item);
  const right = item.path || (item.target && [...item.target]) || item.answer || (item.kind === 'order' ? wordsIn(item.text) : item.answers) || null;
  const response = correct || !right ? right : item.path ? item.path.map((_, i) => item.stones[i].find(code => code !== item.path[i])) : item.answer ? item.words.find(word => word !== item.answer) : item.kind === 'order' ? [...right].reverse() : item.answers ? (item.images || item.options).filter(name => !item.answers.includes(name)).slice(0, 1) : [...right].reverse();
  answerM06(profile, session, correct);
  record(profile, { sessionId: session.id, missionId: MISSION_06.id, challengeId: M06_CHALLENGES[index].id, itemId: item.id, level: session.level, runKey: session.runKey, target, primaryObjective: itemObjective(item, index), correct, firstCorrect: correct, response, expected: right, help: !!item.guided, nearModel: !!item.guided, solutionRevealedBeforeResponse: !!item.guided, mode: index === 4 ? 'parent_oral' : 'automatic', validation: index === 4 ? 'parent' : 'automatic', ...answerDetails(item, index, { response, correct, input: emptyInput(), modelled: [] }) });
  continueM06(profile, session);
}
function playAll(profile, session, succeeds = () => true) {
  if (session.needsIntro) presentM06(profile, session);
  while (!session.completed) { assert.equal(session.questions.length, 3); playQuestion(profile, session, succeeds(session)); }
  return session;
}
const withSounds = known => { const profile = freshProfile(); for (const sound of DEFAULT_SIMPLE_SOUNDS) setParentSoundDeclaration(profile, sound, known.includes(sound)); return profile; };

test('les 218 exercices sont identiques aux tableaux de la fiche', () => {
  const words = text => text.split(', '), rows = Object.fromEntries(lines.map(cells => [`M06-${cells[0]}`, cells.slice(1)]));
  const expected = [
    i => [i.level, i.path.join(', '), i.word, i.stones.map(row => row.join(' ')).join(' ; ')],
    i => [i.level, i.from, i.target, null, i.tiles.join(' ')],
    i => [i.level, i.words.join(', '), i.clues.map(clueText).join(' '), i.answer],
    i => [i.level, i.words.join(', '), i.images.join(', '), i.answers.join(', ')],
  ];
  M06_BANK.slice(0, 4).forEach((bank, index) => bank.forEach(item => expected[index](item).forEach((cell, at) => cell === null || assert.equal(cell, rows[item.id][at], item.id))));
  for (const item of M06_BANK[5]) {
    const row = rows[item.id];
    if (item.kind === 'order') assert.deepEqual([sceneName(item.answers[0]), item.options.join(', '), item.text], row);
    else assert.deepEqual([item.text, item.options.map(sceneName).join(', '), item.answers.map(sceneName).join(' puis ')], row.slice(-3), item.id);
  }
  const reading = [...sheet.matchAll(/D5-(\d\d) ([^·|]+?) (?=[·|])/g)].map(([, number, text]) => [`M06-D5-${number}`, text]);
  assert.deepEqual(M06_BANK[4].map(item => [item.id, item.text]), reading);
  const all = M06_BANK.flat();
  assert.equal(all.length, 218);
  assert.equal(new Set(all.map(item => item.id)).size, 218);
  for (const item of M06_BANK[0]) assert.equal(item.path.join(''), item.word.replace(' ', ''), item.id);
  assert.ok(words(rows['M06-D4-07'][2]).length === 4);
});

test('chaque question a une seule bonne réponse, et chaque indice sert', () => {
  for (const item of M06_BANK[0]) item.stones.forEach((row, i) => assert.equal(row.filter(code => code === item.path[i]).length, 1, item.id));
  for (const item of M06_BANK[2]) {
    const left = clues => item.words.filter(word => clues.every(clue => clueAccepts(clue, word)));
    assert.deepEqual(left(item.clues), [item.answer], item.id);
    item.clues.forEach(clue => assert.ok(left(item.clues.filter(other => other !== clue)).length > 1, item.id));
  }
  for (const item of M06_BANK[1]) {
    const pool = [...item.tiles], size = Math.max(item.from.length, item.target.length);
    for (let i = 0; i < size; i++) if (item.from[i] !== item.target[i]) { const at = pool.indexOf(item.target[i]); assert.ok(at >= 0, item.id); pool.splice(at, 1); }
  }
  for (const item of M06_BANK[5].filter(item => item.kind === 'scene' && item.level !== 'S')) {
    const [who, , what, target] = wordsIn(item.text);
    const right = item.options.map(parseScene).filter(s => s.action.toUpperCase() === what && (s.target || '').toUpperCase() === (target || '') && (who === 'IL' || s.who.toUpperCase() === who));
    assert.equal(right.length, 1, item.id);
  }
});

test('toutes les images existent', () => {
  const scenes = new Set(M06_BANK[5].flatMap(item => [...item.answers, ...(item.kind === 'order' ? [] : item.options)]));
  for (const name of [...[...scenes].map(scene => `scene-${scene}`), 'tutu', 'tipi', 'tatami', 'radar', 'vis', 'radis', 'caisse', 'caisse-ouverte', 'lampe-eteinte', 'lampe-allumee', 'pierre', 'sac', 'machine', 'parc', 'tunnel']) assert.ok(existsSync(`public/mission-06/${name}.webp`), name);
  assert.equal(scenes.size, 15);
});

test('le chien se gagne avec n’importe quel profil', () => {
  const profiles = { 'profil vierge': freshProfile(), 'aucun son connu': withSounds([]), 'un seul son connu': withSounds(['a']), 'un son inconnu': withSounds(DEFAULT_SIMPLE_SOUNDS.filter(s => s !== 'i')) };
  const failing = freshProfile();
  for (const word of new Set(M06_BANK.flat().flatMap(item => [item.target, item.answer, ...(item.answers && item.words || []), ...wordsIn(item.text || '')]).filter(Boolean)))
    for (let i = 0; i < 2; i++) record(failing, { sessionId: 'avant', target: word, primaryObjective: 'WORD_READ.2syl', correct: false, nearModel: false });
  profiles['deux échecs récents sur chaque mot'] = failing;
  for (const [name, profile] of Object.entries(profiles)) {
    const session = playAll(profile, startM06(profile, id));
    assert.equal(session.gained.length, 6, name);
    assert.ok(getCompanion(profile, 'captain-milo'), name);
  }
});

test('échecs répétés puis réussites en secours : le chien est gagné', () => {
  const profile = freshProfile();
  let session = playAll(profile, startM06(profile, id), () => false);
  const levels = [];
  for (let turn = 0; turn < 3; turn++) { session = replayM06(profile, id, { sameGame: true }); levels.push(session.level); playAll(profile, session, () => false); }
  assert.deepEqual(levels, ['S', 'SG', 'SG']);
  assert.equal(getCompanion(profile, 'captain-milo'), null);
  assert.deepEqual(m06ReplayOffer(profile), { count: 6, pending: false });
  playAll(profile, replayM06(profile, id), () => true);
  assert.equal(missedM06(profile).length, 0);
  assert.ok(getCompanion(profile, 'captain-milo'));
  // Rejouer ne donne ni pièce en double ni second chien.
  setCompanionName(profile, 'captain-milo', 'RUBI');
  playAll(profile, startM06(profile, id));
  assert.equal(profile.rewards.missions.m06.pieces.length, 6);
  assert.equal(getCompanion(profile, 'captain-milo').name, 'RUBI');
});

test('un profil qui a déjà les six pièces reçoit le chien à l’ouverture', () => {
  const profile = freshProfile();
  profile.rewards.missions = { m06: { pieces: M06_CHALLENGES.map(c => c.id), puzzleCompleted: false } };
  assert.equal(unlockDog(profile), true);
  assert.equal(unlockDog(profile), false);
});

test('niveaux : départ, montée, descente, défi abandonné', () => {
  const profile = freshProfile();
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => m06Level(profile, i)), Array(6).fill('N1'));
  const session = startM06(profile, id);
  for (let i = 0; i < 3; i++) playQuestion(profile, session, true);
  assert.equal(m06Level(profile, 0), 'N1', 'sans confirmation du parent, le niveau reste le même');
  profile.history.slice(0, 2).forEach(entry => markItemAutonomy(profile, entry.id, 'alone'));
  assert.equal(m06Level(profile, 0), 'N1', 'chaque problème doit être confirmé');
  markItemAutonomy(profile, profile.history[2].id, 'alone');
  assert.equal(m06Level(profile, 0), 'N2');
  playQuestion(profile, session, true);
  assert.equal(m06Level(profile, 1), 'N1');
  playQuestion(profile, session, false);
  assert.equal(m06Level(profile, 1), 'S');
  const reader = freshProfile();
  ['PAPA', 'PAPI', 'LAMA', 'PUMA', 'TUBA'].forEach(word => record(reader, { sessionId: 'a', target: word, primaryObjective: 'WORD_READ.2syl', correct: true, validation: 'parent', nearModel: false, solutionRevealedBeforeResponse: false, readingEvidence: { kind: 'oral', word } }));
  assert.deepEqual([1, 2, 3, 4, 5].map(i => m06Level(reader, i)), ['N2', 'N2', 'N2', 'N2', 'N1']);
});

test('« avec aide » ou une aide signalée garde le niveau et la pièce ; le secours remonte sans confirmation', () => {
  const profile = freshProfile(), session = startM06(profile, id);
  for (let i = 0; i < 3; i++) playQuestion(profile, session, true);
  profile.history.forEach(entry => markItemAutonomy(profile, entry.id, 'helped'));
  assert.equal(m06Level(profile, 0), 'N1');
  assert.ok(profile.history.every(entry => entry.help && entry.parentHelp && entry.alone === false));
  assert.deepEqual(profile.rewards.missions.m06.pieces, [M06_CHALLENGES[0].id]);
  profile.history.forEach(entry => { entry.help = false; entry.alone = true; });
  assert.equal(m06Level(profile, 0), 'N2');
  profile.history[1].help = true;
  assert.equal(m06Level(profile, 0), 'N1', 'une aide sur une seule question suffit');
  profile.history.forEach(entry => { entry.level = 'S'; });
  assert.equal(m06Level(profile, 0), 'N1');
  // Lecture : chaque réponse porte son propre jugement.
  markAutonomy(profile, profile.history[0], null);
  assert.equal(profile.history[0].alone, true);
});

test('questions variées : pas de cible répétée ni de transformation inverse, les vues passent après', () => {
  const profile = freshProfile(), seen = new Set();
  for (let turn = 0; turn < 3; turn++) {
    const { items } = planM06Challenge(profile, 1, { level: 'N1' });
    assert.equal(new Set(items.map(item => item.target)).size, 3);
    assert.ok(!items.some(a => items.some(b => a.from === b.target && a.target === b.from)));
    items.forEach(item => { assert.ok(!seen.has(item.id)); seen.add(item.id); record(profile, { sessionId: `s${turn}`, missionId: MISSION_06.id, itemId: item.id, target: item.target, correct: true }); });
  }
  assert.deepEqual(planM06Challenge(freshProfile(), 4, { level: 'N1' }).items.map(item => item.kind), ['syllable', 'word', 'word']);
  assert.deepEqual(planM06Challenge(freshProfile(), 4, { level: 'N3' }).items.map(item => item.level), ['N2', 'N2', 'N3']);
  assert.equal(new Set(planM06Challenge(freshProfile(), 5, { level: 'N3' }).items.map(item => item.kind)).size, 2);
});

test('sons : seul un écrit déchiffrable est proposé hors secours guidé', () => {
  const profile = withSounds(DEFAULT_SIMPLE_SOUNDS.filter(sound => sound !== 'l'));
  for (let index = 0; index < 6; index++) for (const item of planM06Challenge(profile, index).items) if (!item.guided) assert.ok(!/L/.test([item.path, item.stones, item.from, item.target, item.tiles, item.text, item.clues && item.words, item.images && item.words].flat(3).join('')), item.id);
  const session = startM06(profile, id);
  assert.equal(session.novelty, 'l');
  assert.equal(session.needsIntro, true);
  assert.equal(presentM06(profile, session), true);
});

test('partie interrompue : même question, même ordre', () => {
  const profile = freshProfile(), session = startM06(profile, id);
  playQuestion(profile, session, true);
  const copy = JSON.parse(JSON.stringify(profile)), before = JSON.stringify(copy.m06Progress);
  assert.equal(JSON.stringify(startM06(copy, id)), before);
});

test('question retirée de la banque : une partie à peine ouverte repart avec un vrai mot', () => {
  const profile = freshProfile(), session = startM06(profile, id);
  session.questions[0] = { ...session.questions[0], id: 'M06-D1-07' };
  assert.ok(startM06(profile, id).questions.every(item => item.word && item.id !== 'M06-D1-07'));
});

test('défi 1 : l’adulte dit le mot, et le mot construit entre dans la bibliothèque', () => {
  const [tuba, moto] = ['TUBA', 'LA MOTO'].map(word => M06_BANK[0].find(i => i.word === word)), plain = item => adultNote(item, { input: emptyInput() }).text.replace(/<[^>]+>/g, '');
  assert.equal(plain(tuba), 'Dites : « Écris le mot TUBA. »');
  assert.equal(plain(moto), 'Dites : « Écris les mots LA MOTO. »');
  const words = (item, response, modelled = []) => {
    const profile = freshProfile(), correct = isRight(item, response);
    record(profile, { sessionId: 's', missionId: MISSION_06.id, itemId: item.id, miniGame: 'stone_path', target: itemTarget(item), primaryObjective: itemObjective(item, 0), correct, firstCorrect: correct, expected: item.path, response, nearModel: false, help: false, solutionRevealedBeforeResponse: false, ...answerDetails(item, 0, { response, correct, input: emptyInput(), modelled }) });
    assert.equal(getSucceededSyllables(profile.history).length > 0, correct);
    return getReadWords(profile.history).map(({ word }) => word);
  };
  assert.deepEqual(words(tuba, tuba.path), ['tuba']);
  assert.deepEqual(words(tuba, ['TU', 'BO']), []);
  assert.deepEqual(words(tuba, tuba.path, ['TUBA']), []);
  assert.deepEqual(words(moto, moto.path), []);
});

test('un mot montré plus tôt dans la partie n’entre pas dans la bibliothèque', () => {
  const item = M06_BANK[4].find(i => i.text === 'TIPI'), given = { response: null, correct: true, input: emptyInput() };
  assert.deepEqual(answerDetails(item, 4, { ...given, modelled: ['TIPI'] }), {});
  assert.equal(answerDetails(item, 4, { ...given, modelled: [] }).readingEvidence.word, 'TIPI');
});

test('pas interprétable : ni erreur ni perte de la pièce, et la question peut être relue', () => {
  const profile = freshProfile(), session = startM06(profile, id);
  playQuestion(profile, session, true); playQuestion(profile, session, true);
  answerM06(profile, session, false, { interpretable: false });
  assert.equal(askM06Again(session), true);
  answerM06(profile, session, false, { interpretable: false });
  continueM06(profile, session);
  assert.deepEqual(profile.rewards.missions.m06.pieces, ['M06.D01']);
});

test('réponses : validation possible seulement quand elle a un sens', () => {
  for (const [index, bank] of M06_BANK.entries()) for (const source of bank) {
    if (index === 4) continue;
    const item = shuffleM06Item(source), input = emptyInput();
    assert.equal(readyResponse(item, input), null, item.id);
    if (item.path) input.path = [...item.path];
    else if (item.tiles) { const used = []; [...item.target].forEach((letter, i) => { if (item.from[i] !== letter) { const at = item.tiles.findIndex((tile, t) => tile === letter && !used.includes(t)); used.push(at); input.letters[i] = at; } }); }
    else if (item.clues) { input.out = item.words.filter(word => word !== item.answer); assert.equal(readyResponse(item, input), null, 'tous les indices d’abord'); input.clue = item.clues.length - 1; }
    else input.chosen = item.kind === 'order' ? wordsIn(item.text).map(word => item.options.indexOf(word)) : [...item.answers];
    assert.equal(isRight(item, readyResponse(item, input)), true, item.id);
    if (item.kind === 'order') assert.ok(!item.options.join(' ').includes(item.text.replace('.', '')));
  }
});

test('phrases de l’adulte et explications pour chaque question', () => {
  for (const [index, bank] of M06_BANK.entries()) for (const item of bank) {
    for (const guided of [false, true]) assert.ok(!/undefined|null|NaN/.test(adultNote({ ...item, guided }, { input: emptyInput() }).text), item.id);
    const wrong = item.path ? item.path.map((_, i) => item.stones[i].find(code => code !== item.path[i])) : item.tiles ? [...item.from] : item.answer ? item.words.find(word => word !== item.answer) : item.images ? item.images.filter(name => !item.answers.includes(name)).slice(0, 1) : index === 4 ? null : item.kind === 'order' ? wordsIn(item.text).reverse() : item.options.filter(o => !item.answers.includes(o)).slice(0, item.answers.length);
    const help = parkHelp(item, wrong);
    assert.ok(help.html && help.adult && !/undefined|null|NaN/.test(help.html + help.adult), item.id);
  }
  // Premier raté : la partie fausse seulement, jamais la bonne réponse (écran, message et adulte).
  for (const [index, bank] of M06_BANK.entries()) for (const item of bank) {
    if (index === 4) { const words = parkFirstMiss(item, null).adult.toLowerCase().split(/[^a-zà-ÿ]+/); wordsIn(item.text).filter(word => word.length > 2).forEach(word => assert.ok(!words.includes(word.toLowerCase()), item.id)); continue; }
    const input = emptyInput();
    let response;
    if (item.path) response = input.path = item.path.map((code, i) => item.stones[i].find(other => other !== code));
    else if (item.tiles) { response = [...item.from]; if (item.from.length < item.target.length) response[0] = 'Z'; }
    else if (item.clues) { response = item.words.find(word => word !== item.answer); input.out = item.words.filter(word => word !== response); }
    else if (item.images) response = input.chosen = item.images.filter(name => !item.answers.includes(name)).slice(0, 1);
    else if (item.kind === 'order') { response = wordsIn(item.text).reverse(); input.chosen = response.map(word => item.options.indexOf(word)); }
    else response = input.chosen = item.options.filter(o => !item.answers.includes(o)).slice(0, item.answers.length);
    const session = { input, questions: [item], lit: [], feedback: { correct: false, interpretable: true, response } };
    const html = challengeHtml(item, session, { done: true, locked: false }), help = parkFirstMiss(item, response);
    assert.doesNotMatch(html, /\bgood\b|caisse-ouverte/, item.id);
    assert.doesNotMatch(html + help.html, /undefined|null|Il fallait/, item.id);
    assert.match(html + help.html, /<s>|wrong/, item.id);
    if (item.images) assert.equal((html.match(/shown-word/g) || []).length, 1, item.id);
    session.feedback.retried = true;
    if (!item.tiles && item.kind !== 'order') assert.match(challengeHtml(item, session, { done: true, locked: false }), /\bgood\b/, item.id);
  }
  // Les réponses que l'enfant doit trouver ne sont jamais dites dans les défis de lecture.
  for (const item of [...M06_BANK[3], ...M06_BANK[4]]) { const note = adultNote(item, { input: emptyInput() }).text.toLowerCase(); (item.words || wordsIn(item.text)).filter(word => word.length > 2).forEach(word => assert.ok(!note.split(/[^a-zà-ÿ]+/).includes(word.toLowerCase()), item.id)); }
  assert.equal(sceneCaption('chien-milo'), 'IL A SALI MILO');
});

test('démonstrations : une fois, avant la première consonne finale et la première phrase', () => {
  const profile = freshProfile(), fil = M06_BANK[1].find(i => i.target === 'FIL'), phrase = M06_BANK[5].find(i => i.text === 'MILO A BU.');
  assert.equal(m06Demo(profile, fil), 'final');
  assert.equal(m06Demo(profile, phrase), 'sentence');
  assert.equal(m06Demo(profile, M06_BANK[0][10]), null);
  assert.equal(m06Demo({ ...profile, m06Demos: { final: 'x', sentence: 'x' } }, phrase), null);
});

test('suivi : bibliothèque, syllabes, détails et export', () => {
  const profile = freshProfile(), list = M06_BANK[3].find(i => i.words.join() === 'FIL,TUBA');
  const base = { sessionId: 's', missionId: MISSION_06.id, challengeId: 'M06.D04', itemId: list.id, target: 'FIL, TUBA', primaryObjective: itemObjective(list, 3), expected: list.answers, nearModel: false, solutionRevealedBeforeResponse: false, level: 'N2', runKey: 'r' };
  const answered = response => ({ ...base, correct: false, response, ...answerDetails(list, 3, { response, correct: false, input: emptyInput(), modelled: [] }) });
  record(profile, answered(['fil', 'vis']));
  assert.deepEqual(getReadWords(profile.history), []);
  assert.deepEqual(profile.history[0].wordResults, { FIL: true, TUBA: false });
  record(profile, answered(['fil']));
  assert.deepEqual(getReadWords(profile.history).map(w => w.word), ['fil']);
  assert.deepEqual(profile.history[1].wordResults, { FIL: true });

  const path = M06_BANK[0].find(i => i.word === 'TATAMI');
  assert.deepEqual(answerDetails(path, 0, { response: ['TA', 'TA', 'NI'], correct: false }).secondaryNotions, ['syl.mi.encode']);
  assert.equal(answerDetails(path, 0, { response: ['TA', 'MI', 'TA'], correct: false }).itemDetails.erreur, 'ordre');
  assert.equal(isReversal('milo-papi', 'papi-milo'), true);

  const word = M06_BANK[1].find(i => i.target === 'PAPI');
  record(profile, { sessionId: 's', missionId: MISSION_06.id, itemId: word.id, target: 'PAPI', primaryObjective: itemObjective(word, 1), correct: true, nearModel: false, ...answerDetails(word, 1, { response: [], correct: true }) });
  const found = getSucceededSyllables(profile.history).map(s => s.syllable);
  assert.ok(found.length === 1 && !found.includes('PAPI') && syllablesOf('PAPI').includes(found[0]));

  const exported = miloSource(profile, { missions: [MISSION_06], objectives: [] });
  assert.equal(exported.items[0].difficulte.code, 'N2');
  assert.equal(exported.items[0].version_du_defi, 'actuelle');
  assert.deepEqual(exported.items[0].details_selection, { choisies: ['fil', 'vis'], oubliees: ['tuba'], en_trop: ['vis'] });
});

test('second essai : jugement du parent gardé à part, solution non montrée avant', () => {
  const profile = freshProfile(), session = startM06(profile, id);
  playQuestion(profile, session, false);
  const entry = profile.history[0];
  recordRetry(profile, entry.id, { correct: true, autonomy: 'helped' });
  assert.equal(entry.retry.alone, false);
  assert.equal(entry.retry.solutionRevealedBeforeResponse, false);
  assert.ok(!entry.parentHelp && entry.alone === undefined && !entry.correct, 'la première réponse ne change pas');
  markItemAutonomy(profile, entry.id, 'alone', true);
  assert.equal(entry.retry.alone, true);
  recordRetry(profile, entry.id, { correct: false });
  assert.equal(entry.correctionShown, true);
});
