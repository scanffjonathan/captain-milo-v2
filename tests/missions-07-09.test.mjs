import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { installStorage } from './helpers/milo-simulation.mjs';
import { freshProfile, record } from '../src/store.js';
import { DEFAULT_SIMPLE_SOUNDS, setParentSoundDeclaration } from '../src/default-sounds.mjs';
import { SYLLABLE_MISSIONS, SYLLABLE_MECHANICS, FIRST_NAMES, NEW_IMAGES, imageFile, splitWord } from '../src/missions/syllable-missions.mjs';
import { createSyllableEngine, easierItem, planChallenge, unlockSyllableGadgets, emptyInput, writtenIn } from '../src/missions/syllable-engine.mjs';
import { itemTarget, itemObjective, answerDetails } from '../src/missions/syllable-game.mjs';
import { readyResponse, isRight, adultNote, errorNote, firstMissNote, questionHtml } from '../src/missions/syllable-view.mjs';
import { selectMiloReview, openReviewStep, reviewOutcomes } from '../src/missions/milo-review.mjs';
import { COMPANION_GADGETS } from '../src/companions/companion-gadgets.mjs';
import { getReadWords } from '../src/reading-library.mjs';
import { getSucceededSyllables } from '../src/syllable-observations.mjs';

installStorage();
const sheet = readFileSync(new URL('../docs/pedagogie/Captain_Milo_Missions_07_08_09_Consolidation_v1_0.md', import.meta.url), 'utf8');
const laterSheet = readFileSync(new URL('../docs/pedagogie/Captain_Milo_Missions_10_11_12_v1_0.md', import.meta.url), 'utf8');
const raceSheet = readFileSync(new URL('../docs/pedagogie/Captain_Milo_Mission_13_La_course_des_zebus_v1_0.md', import.meta.url), 'utf8');
const blendSheet = readFileSync(new URL('../docs/pedagogie/Captain_Milo_Missions_14_15_v1_0.md', import.meta.url), 'utf8');
const table = new Map(`${sheet}\n${laterSheet}\n${raceSheet}\n${blendSheet}`.split('\n').filter(line => /^\| M\d\d-D\d-\d\d \|/.test(line)).map(line => line.split('|').slice(1, -1).map(cell => cell.trim())).map(([id, ...cells]) => [id, cells]));
const items = SYLLABLE_MISSIONS.flatMap(mission => mission.challenges.flatMap(challenge => challenge.bank));
let counter = 0;
const id = () => `partie-${++counter}`;

/* Bonne ou mauvaise réponse, sous la forme donnée par l'écran. */
function respond(item, right) {
  if (['read', 'names', 'duo'].includes(item.kind)) return null;
  if (item.kind === 'match') { const names = item.words.map(word => word.toLowerCase()); if (!right) [names[0], names[1]] = [names[1], names[0]]; return Object.fromEntries(item.words.map((word, i) => [word, names[i]])); }
  if (item.kind === 'build') return right ? item.path : [item.path[0], item.options.find(code => !item.path.includes(code))];
  if (item.kind === 'change') { const from = splitWord(item.from); return right ? item.path : item.path.map((code, i) => code === from[i] ? code : item.options.find(option => option !== code && option !== from[i])); }
  if (item.kind === 'pick' || item.kind === 'label') return right ? item.word : item.options.find(word => word !== item.word);
  return right ? item.answer : (item.options || item.images).find(value => value !== item.answer);
}
function save(profile, mission, session, item, right) {
  const response = respond(item, right), oral = ['read', 'names', 'duo'].includes(item.kind);
  return record(profile, { sessionId: session.id, missionId: mission.id, challengeId: mission.challenges[session.challengeIndex].id, itemId: item.id, runKey: session.runKey, miniGame: SYLLABLE_MECHANICS[item.kind], target: itemTarget(item), primaryObjective: itemObjective(item), secondaryNotions: [], expected: item.answer || item.path || item.word || item.text, response, correct: right, firstCorrect: right, interpretable: true, help: !!item.guided, nearModel: !!item.guided, validation: oral ? 'parent' : 'automatic', mode: oral ? 'parent_oral' : 'auto_oral_prompt', solutionRevealedBeforeResponse: !!item.guided, ...answerDetails(item, { response, correct: right }) });
}
function play(profile, mission, session, succeeds = () => true) {
  const engine = createSyllableEngine(mission);
  while (!session.completed) {
    assert.equal(session.questions.length, 3);
    const item = session.questions[session.itemIndex], right = succeeds(session);
    if (respond(item, right) !== null) assert.equal(isRight(item, respond(item, right)), right, item.id);
    engine.answer(profile, session, right); save(profile, mission, session, item, right); engine.next(profile, session);
  }
}
const played = (mission, profile = freshProfile(), succeeds) => { const session = createSyllableEngine(mission).start(profile, id); play(profile, mission, session, succeeds); return profile; };

test('les banques sont identiques aux tableaux de la fiche', () => {
  const cells = {
    missing: i => [i.word, String(i.hole + 1), i.answer, i.options.join(' ')], read: i => [i.text], names: i => [i.text, i.invented ? 'oui' : 'non'], build: i => [i.word, i.options.join(' ')],
    image: i => [i.word, i.images.join(' ')], match: i => [i.words.join(' '), i.images.join(' ')], pick: i => [i.word, i.options.join(' ')], change: i => [i.from, i.word, i.options.join(' ')],
    label: i => [i.word, i.options.join(' ')], duo: i => i.words, sound: i => [i.text, i.options.join(' '), i.example],
  };
  assert.equal(table.size, items.length);
  assert.equal(items.length, 544);
  for (const item of items) assert.deepEqual(cells[item.kind](item), table.get(item.id), item.id);
});

test('chaque question a une seule bonne réponse, sans son nouveau, et ses images existent', () => {
  const sounds = new Set(DEFAULT_SIMPLE_SOUNDS);
  for (const item of items) {
    for (const text of writtenIn(item)) for (const letter of text.toLowerCase()) assert.ok(sounds.has(letter) || letter === 'é' && /^M1[345]/.test(item.id), `${item.id} : ${letter}`);
    for (const list of [item.options, item.images]) if (list && item.path?.[0] !== item.path?.[1]) assert.equal(new Set(list).size, list.length, item.id);
    if (item.kind === 'change') assert.equal(item.path.filter((code, i) => code !== splitWord(item.from)[i]).length, 1, item.id);

    if (item.kind === 'match') assert.equal(item.images.length, item.words.length + 1);
    assert.ok(['read', 'names', 'duo'].includes(item.kind) || isRight(item, respond(item, true)), item.id);
    assert.ok(adultNote(item).length > 20 && !/undefined|null/.test(adultNote(item)), item.id);
    const error = errorNote(item, respond(item, false));
    assert.ok(!/undefined|null/.test(error.html + error.adult), item.id);
  }
  for (const name of NEW_IMAGES) assert.ok(existsSync(new URL(`../public/consolidation/${imageFile(name)}`, import.meta.url)), name);
  for (const mission of SYLLABLE_MISSIONS) assert.equal(new Set(mission.challenges.map(challenge => challenge.kind)).size, 5, 'un jeu différent à chaque défi');
});

test('premier raté : la partie fausse est barrée, la solution n’apparaît qu’au second', () => {
  for (const item of items) {
    const response = respond(item, false), help = firstMissNote(item, response), oral = ['read', 'names', 'duo'].includes(item.kind);
    const session = { input: emptyInput(), questions: [item], lit: [], feedback: { correct: false, interpretable: true, response } };
    const html = questionHtml(item, session, true);
    assert.doesNotMatch(html + help.html, /\bgood\b|wanted|park-found|undefined|null/, item.id);
    assert.ok(oral || !help.adult.toUpperCase().split(/[^A-ZÉ]+/).includes(item.word || item.words?.[0] || item.text), item.id);
    if (oral) continue;
    assert.match(html, /wrong/, item.id);
    if (!['image', 'match'].includes(item.kind)) assert.match(html, /<s>/, item.id);
    if (item.kind === 'missing') assert.ok(!html.includes(`>${item.answer}<`), item.id);
    if (item.kind === 'image') assert.equal((html.match(/shown-word/g) || []).length, 1, item.id);
    if (item.kind === 'match') assert.doesNotMatch(html, /shown-word/, item.id);
    session.feedback.retried = true;
    assert.match(questionHtml(item, session, true), /\bgood\b/, item.id);
  }
});

test('le mot des images reste caché avant la réponse, et rien n’est validé sans réponse', () => {
  for (const item of items) {
    const session = { input: emptyInput(), questions: [item], lit: [], feedback: null };
    if (!['read', 'names', 'duo'].includes(item.kind)) assert.equal(readyResponse(item, session.input), null, item.id);
    if (item.images) assert.doesNotMatch(questionHtml(item, session, false), /shown-word/);
  }
});

test('cinq pièces, puis la récompense de chaque mission, sans doublon', () => {
  for (const mission of SYLLABLE_MISSIONS) {
    const profile = played(mission);
    assert.equal(profile.rewards.missions[mission.key].pieces.length, 5);
    assert.ok(profile.sessions.at(-1).finishedAt, 'ouvre la mission suivante');
    played(mission, profile);
    assert.equal(profile.rewards.missions[mission.key].pieces.length, 5);
    assert.equal(!!profile.rewards.equipment?.lasso, mission.number === 8);
  }
});

test('les gadgets du chien l’attendent s’il arrive après, et ne sont pas portés tout seuls', () => {
  const profile = freshProfile();
  for (const mission of SYLLABLE_MISSIONS) played(mission, profile);
  assert.equal(profile.rewards.companion, undefined);
  profile.rewards.companion = { id: 'dog', unlockedAt: '2026-12-25T10:00:00Z', updatedAt: '2026-12-25T10:00:00Z', name: 'PIPO', equipment: {}, equipped: {}, treats: { available: 0, given: 0, lastEarnedOn: null } };
  unlockSyllableGadgets(profile);
  assert.deepEqual(profile.rewards.companion.equipment, { rocketPack: true, dogBoots: true, knightHelmet: true, pirateScarf: true });
  assert.deepEqual(profile.rewards.companion.equipped, {});
  for (const gadget of ['rocketPack', 'dogBoots', 'knightHelmet', 'pirateScarf']) for (let pose = 1; pose <= 6; pose++) assert.ok(COMPANION_GADGETS[gadget].drawn(`C${pose}`).every(group => group.parts.length && [group.x, group.y, group.angle, group.scale].every(Number.isFinite)));
});

test('un défi manqué : pas de pièce, reprise seule, avec moins de choix', () => {
  for (const mission of SYLLABLE_MISSIONS) {
    const engine = createSyllableEngine(mission), missedAt = mission.challenges.findIndex(challenge => !['read', 'names', 'duo'].includes(challenge.kind));
    const profile = played(mission, freshProfile(), session => session.challengeIndex !== missedAt || session.itemIndex !== 1);
    assert.deepEqual(engine.missed(profile), [missedAt]);
    assert.deepEqual(engine.replayOffer(profile), { count: 1, pending: false });
    const session = engine.replay(profile, id, { sameGame: true });
    assert.ok(session.questions.every(item => item.easy));
    play(profile, mission, session);
    assert.equal(profile.rewards.missions[mission.key].pieces.length, 5);
  }
  for (const item of items) {
    const easier = easierItem(item);
    if (respond(item, true) !== null) assert.ok(isRight(easier, respond(easier, true)), item.id);
    if (item.kind === 'build') for (const code of new Set(item.path)) assert.ok(easier.options.filter(option => option === code).length >= item.path.filter(part => part === code).length, item.id);
  }
});

test('un son inconnu ne bloque rien : la question est guidée', () => {
  const profile = freshProfile();
  for (const sound of DEFAULT_SIMPLE_SOUNDS) setParentSoundDeclaration(profile, sound, 'atp'.includes(sound));
  for (const mission of SYLLABLE_MISSIONS) mission.challenges.forEach((_, index) => {
    const plan = planChallenge(profile, mission, index);
    assert.equal(plan.length, 3);
    assert.ok(plan.filter(item => item.guided).every(item => adultNote(item).includes('Avec votre aide')));
  });
  played(SYLLABLE_MISSIONS[0], profile);
  assert.equal(profile.rewards.missions.m07.pieces.length, 5);
});

test('les questions changent d’une partie à l’autre, avec un vrai prénom et deux inventés', () => {
  const [mission] = SYLLABLE_MISSIONS, profile = freshProfile(), seen = [];
  for (let round = 0; round < 3; round++) { played(mission, profile); seen.push(new Set(profile.history.slice(-15).map(entry => entry.itemId))); }
  assert.ok([...seen[1]].filter(item => seen[0].has(item)).length <= 1);
  for (const { challenges } of SYLLABLE_MISSIONS) challenges.forEach(({ kind }, index) => { if (kind === 'names') assert.equal(planChallenge(freshProfile(), SYLLABLE_MISSIONS.find(m => m.challenges === challenges), index).filter(item => item.invented).length, 2); });
});

test('bibliothèque et syllabes : vrais mots réussis seulement, jamais un prénom inventé', () => {
  const profile = freshProfile();
  for (let round = 0; round < 4; round++) for (const mission of SYLLABLE_MISSIONS) played(mission, profile);
  const library = getReadWords(profile.history).map(({ word }) => word), low = library.map(word => word.toLowerCase());
  for (const item of items.filter(item => item.invented)) assert.ok(!low.includes(item.text.toLowerCase()), item.text);
  for (const word of ['pita', 'dino', 'boa', 'sumo']) assert.ok(low.includes(word), word);
  assert.ok(library.some(word => FIRST_NAMES.includes(word.toLowerCase()) && /^[A-Z][a-z]/.test(word)));
  assert.ok(Object.keys(getSucceededSyllables(profile.history)).length);
  const wrong = freshProfile(), match = items.find(item => item.kind === 'match');
  save(wrong, SYLLABLE_MISSIONS[1], { id: 's', challengeIndex: 3 }, match, false);
  assert.deepEqual(getReadWords(wrong.history).map(({ word }) => word), [match.words[2].toLowerCase()]);
});

test('révision : reprend les mots des missions 7 à 9, sans prénom inventé', () => {
  const profile = freshProfile(), [mission] = SYLLABLE_MISSIONS;
  played(mission, profile, session => session.itemIndex !== 0);
  let used = 0;
  for (let n = 0; n < 30; n++) {
    const plan = selectMiloReview(profile, {});
    assert.equal(plan.length, 8);
    for (const [index, step] of plan.entries()) if (step.source === mission.key) {
      used++;
      assert.ok(!step.item.invented);
      const session = openReviewStep({ id: 'r', startedAt: '', plan, index, modelled: [] });
      assert.equal(session.missionId, mission.id);
      assert.equal(mission.challenges[session.challengeIndex].kind, step.item.kind);
      assert.ok(questionHtml(session.questions[0], session, false).includes('case-text'));
    }
  }
  assert.ok(used > 0);
  assert.deepEqual(reviewOutcomes({ missionId: mission.id, primaryObjective: 'WORD_READ.invented', target: 'TOPI', correct: false }), []);
});

test('chaque défi a son propre fond', () => {
  const css = readFileSync(new URL('../src/missions/syllable.css', import.meta.url), 'utf8');
  for (const { number, challenges } of SYLLABLE_MISSIONS) {
    const backgrounds = challenges.map(({ kind }) => css.match(new RegExp(`\\.syl-at-${number}-${kind}\\{background:([^}]+)\\}`))?.[1]);
    assert.ok(backgrounds.every(Boolean));
    assert.equal(new Set(backgrounds).size, 5);
  }
});

test('missions 10 à 15 : les mots composés sont relus plus tard, à côté d’un mot proche', () => {
  const later = SYLLABLE_MISSIONS.filter(mission => mission.number >= 10);
  assert.deepEqual(later.map(mission => mission.key), ['m10', 'm11', 'm12', 'm13', 'm14', 'm15']);
  for (const mission of later) {
    const at = mission.challenges.findIndex(challenge => challenge.kind === 'duo'), { follows, bank } = mission.challenges[at];
    assert.deepEqual(bank.map(item => item.words[0]).sort(), mission.challenges[follows].bank.map(item => item.word).sort());
    for (let round = 0; round < 5; round++) {
      const history = played(mission).history, of = index => history.filter(entry => entry.challengeId === mission.challenges[index].id);
      const built = of(follows).map(entry => entry.target).sort();
      assert.deepEqual(of(at).map(entry => bank.find(item => item.id === entry.itemId).words[0]).sort(), built);
    }
  }
});

const WOLF = SYLLABLE_MISSIONS.find(mission => mission.number === 12), RACE = SYLLABLE_MISSIONS.find(mission => mission.number === 13);
test('OU est un seul son, réservé aux missions 12, 14 et 15 et opposé à O et à U', () => {
  assert.deepEqual(['MINOU', 'TOUTOU', 'POU', 'BOA', 'AMI'].map(splitWord), [['MI', 'NOU'], ['TOU', 'TOU'], ['POU'], ['BO', 'A'], ['A', 'MI']]);
  for (const mission of SYLLABLE_MISSIONS) if (![12, 14, 15].includes(mission.number)) for (const item of mission.challenges.flatMap(challenge => challenge.bank)) assert.ok(!writtenIn(item).some(text => text.includes('OU')), item.id);
  const [sounds] = WOLF.challenges;
  for (const { answer, options } of sounds.bank) assert.ok(options.includes(answer.replace('OU', 'O')) && options.includes(answer.replace('OU', 'U')));
  const plan = planChallenge(freshProfile(), WOLF, 0);
  assert.deepEqual(plan.map(item => !!item.model), [true, false, false]);
  assert.match(adultNote(plan[0]), /cri du loup/);
  assert.doesNotMatch(adultNote(plan[1]), /cri du loup/);
});

test('mission 13 : É présenté une fois, N et Z dans les défis 1 à 4, minuscules imposées', () => {
  assert.deepEqual(['VÉLO', 'ZOÉ', 'NUMÉRO', 'ÉPI'].map(splitWord), [['VÉ', 'LO'], ['ZO', 'É'], ['NU', 'MÉ', 'RO'], ['É', 'PI']]);
  for (let round = 0; round < 10; round++) RACE.challenges.forEach((challenge, index) => {
    const plan = planChallenge(freshProfile(), RACE, index), texts = plan.map(item => writtenIn({ ...item, options: [] }).join());
    assert.equal(plan.length, 3);
    assert.ok(plan.every(item => !item.guided));
    assert.deepEqual(plan.map(item => !!item.lower), [false, true, index >= 2]);
    if (challenge.focus) for (const letter of ['N', 'Z']) assert.ok(texts.some(text => text.includes(letter)), `${challenge.title} ${letter} ${texts}`);
    if (!index) { assert.deepEqual(plan.map(item => !!item.model), [true, false, false]); assert.match(plan[0].text, /É/); }
  });
  for (const mission of SYLLABLE_MISSIONS) if (mission.number < 13) assert.ok(planChallenge(freshProfile(), mission, 2).every(item => !item.lower));
  const item = RACE.challenges[0].bank.find(({ text }) => text === 'NÉ');
  assert.match(errorNote(item, 'MÉ').adult, /N se dit « nnnn »/);
  const profile = played(RACE);
  assert.ok(profile.rewards.equipment.starShield);
  assert.ok(getReadWords(profile.history).some(({ word }) => /é/i.test(word)));
});

test('missions 14 et 15 : OU et É mélangés, N et Z, minuscules, aucun son présenté comme nouveau', () => {
  for (const mission of SYLLABLE_MISSIONS.filter(({ number }) => number >= 14)) for (let round = 0; round < 10; round++) mission.challenges.forEach((challenge, index) => {
    const plan = planChallenge(freshProfile(), mission, index), texts = plan.map(item => item.text || item.word || item.words.join(' '));
    assert.equal(plan.length, 3);
    assert.ok(plan.every(item => !item.guided && !item.model));
    assert.deepEqual(plan.map(item => !!item.lower), [false, true, index >= 2]);
    if (challenge.focus) for (const part of ['N', 'Z', 'OU', 'É']) assert.ok(texts.some(text => text.includes(part)), `${challenge.title} ${part} ${texts}`);
  });
  const bank = SYLLABLE_MISSIONS.find(({ number }) => number === 14).challenges[0].bank, find = text => bank.find(item => item.text === text);
  assert.match(errorNote(find('NOU'), 'MOU').adult, /N se dit/);
  assert.match(errorNote(find('LOU'), 'LO').adult, /O et U ensemble font ou/);
});
