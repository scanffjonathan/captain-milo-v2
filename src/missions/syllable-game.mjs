// Écran de jeu, suivi et fin des missions 7 à 15.
import { createSyllableEngine, shuffleItem, emptyInput, targetsOf } from './syllable-engine.mjs';
import { questionHtml, readyResponse, isRight, adultNote, rereadNote, errorNote, firstMissNote, showsWord } from './syllable-view.mjs';
import { splitWord, SYLLABLE_MECHANICS } from './syllable-missions.mjs';
import { SYLLABLE_GADGETS } from './syllable-gadgets.mjs';
import { COMPANION_GADGETS } from '../companions/companion-gadgets.mjs';
import { getCompanion } from '../companions/companion.mjs';
import { retryM05Item, recordM05Retry, recordM05Result } from './mission-05-session.mjs';
import { feedbackHtml, isFirstMiss, replayLabel } from './error-help.mjs';
import { asksAutonomy, autonomyHtml, toggleAutonomy, markAutonomy, markItemAutonomy, recordRetry } from './autonomy.mjs';
import { esc } from './park-help.mjs';
import { victoryHtml } from '../victory.mjs';
import { playPieceAward } from '../piece-award.mjs';

const ACTIONS = { missing: 'Vérifier ✓', build: 'Vérifier ✓', change: 'Vérifier ✓', image: 'Vérifier ✓', pick: 'Vérifier ✓', match: 'Vérifier ✓', label: 'Vérifier ✓', sound: 'Vérifier ✓' };
const isOral = item => ['read', 'names', 'duo'].includes(item.kind);
export const itemTarget = item => item.words?.join(', ') || item.word || item.text;
export function itemObjective(item) {
  if (item.kind === 'change') { const from = splitWord(item.from), i = item.path.findIndex((code, at) => code !== from[at]); return item.path[i][0] === from[i][0] ? 'SYL_MAN.replace_vowel' : 'SYL_MAN.replace_consonant'; }
  if (isOral(item)) return item.syllable ? 'SYL_READ.CV' : item.invented ? 'WORD_READ.invented' : 'WORD_READ.2syl';
  return { missing: 'WORD_BUILD.missing_syllable', build: 'WORD_BUILD.2syl', image: 'WORD_COMP.distinct_images', pick: 'WORD_RECOG.heard', match: 'WORD_COMP.distinct_images', label: 'WORD_COMP.image_to_word', sound: 'SYL_ENC.CV' }[item.kind];
}
/* Notions, preuve de lecture et détails joints à l'historique. Un mot déjà vu en correction
   dans la partie n'entre pas dans la bibliothèque. */
export function answerDetails(item, { response, correct, modelled = [] }) {
  const syllable = (code, direction) => `syl.${code.toLowerCase()}.${direction}`, fresh = word => !modelled.includes(word);
  const evidence = kind => fresh(item.word || item.text) ? { readingEvidence: { kind, word: item.word || item.text } } : {};
  if (item.kind === 'missing') return { secondaryNotions: [syllable(item.answer, 'encode')], itemDetails: { syllabe_attendue: item.answer, syllabe_choisie: response, place: item.hole + 1 } };
  if (item.kind === 'build') {
    const steps = item.path.map((expected, i) => ({ expected, response: response[i], correct: response[i] === expected })), wrong = steps.filter(step => !step.correct);
    return { ...evidence('word_build'), secondaryNotions: (correct ? steps : wrong).map(step => syllable(step.expected, 'encode')), itemDetails: { syllabes: steps, ...(wrong.length ? { erreur: [...response].sort().join() === [...item.path].sort().join() ? 'ordre' : 'syllabe' } : {}) } };
  }
  if (item.kind === 'change') return { from: item.from, secondaryNotions: item.path.filter((code, i) => code !== splitWord(item.from)[i]).map(code => syllable(code, 'encode')) };
  if (item.kind === 'image') return evidence('word_to_image');
  if (item.kind === 'pick') return evidence('word_choice');
  if (item.kind === 'match') return { wordResults: Object.fromEntries(item.words.map(word => [word, response[word] === word.toLowerCase()])), readingEvidence: { kind: 'word_match', words: item.words.filter(fresh) } };
  if (item.kind === 'label') return evidence('image_to_word');
  if (item.kind === 'sound') return { secondaryNotions: [syllable(item.text, 'encode')], itemDetails: { syllabe_attendue: item.text, syllabe_choisie: response } };
  if (item.kind === 'duo') return { wordResults: Object.fromEntries(item.words.map(word => [word, correct])), readingEvidence: { kind: 'oral_words', words: item.words.filter(fresh) } };
  if (item.syllable) return { secondaryNotions: [syllable(item.text, 'read')] };
  return item.invented ? {} : evidence('oral');
}

export function createSyllableGame(mission, hooks) {
  const { getProfile, save, record, setScreen, rerender, caseToggle, caseClass, toggleCase, getCase, openPuzzle, miloPose, tracker, mountObservation, review = null } = hooks;
  // `review` : écran prêté à la mission de révision, une question à la fois et sans pièce.
  const engine = createSyllableEngine(mission), { challenges, number } = mission, total = challenges.length, forDog = COMPANION_GADGETS[mission.companionGadget], gadget = forDog || SYLLABLE_GADGETS[mission.gadget];
  let session = null, justAwarded = false;
  const newId = () => crypto.randomUUID(), pieces = () => engine.pieces(getProfile()), persist = () => save(getProfile());
  const show = screen => { setScreen(screen); rerender(); };
  const leave = () => { if (session && !session.completed) tracker?.leave(session); };
  const current = () => session.questions[session.itemIndex];
  const isLast = () => session.itemIndex === session.questions.length - 1;
  const itemContext = () => {
    const item = current();
    return { sessionId: session.id, missionId: mission.id, challengeId: challenges[session.challengeIndex].id, itemId: item.id, ...(review ? { review: true } : {}), position: [...(review ? ['rev', session.review.index] : []), session.challengeIndex, session.itemIndex, ...(session.replayNo ? [`r${session.replayNo}`] : []), ...(item.asks ? [`a${item.asks}`] : [])].join('.'), ...(session.retrying || session.feedback?.retried ? { phase: 'retry' } : {}), miniGame: SYLLABLE_MECHANICS[item.kind], primaryObjective: itemObjective(item), target: itemTarget(item) };
  };
  const play = next => { if (!next) return; session = next; persist(); show(`m${number}game`); };
  const start = () => play(engine.start(getProfile(), newId));
  const replay = options => play(engine.replay(getProfile(), newId, options));

  const retry = () => {
    if (!retryM05Item(session)) return;
    session.questions[session.itemIndex] = shuffleItem(current());
    session.input = emptyInput();
    tracker?.clock.start(`retry-${session.entryId}`);
    persist(); rerender();
  };
  const answerRetry = (correct, response, autonomy) => {
    if (!recordM05Retry(session, correct)) return;
    session.feedback.response = response;
    if (correct) session.lit[session.itemIndex] = true;
    recordRetry(getProfile(), session.entryId, { correct, response, autonomy, responseMs: tracker?.clock.elapsed(`retry-${session.entryId}`) ?? null });
    tracker?.clock.stop(); persist(); rerender();
  };
  const answer = (correct, response, interpretable = true, autonomy = null) => {
    if (session.retrying) { answerRetry(correct, response, autonomy); return; }
    const profile = getProfile(), item = current(), before = pieces().length, context = itemContext(), oral = isOral(item);
    const traced = tracker?.answered(session, context) || {};
    if (!(review ? recordM05Result(session, correct, { interpretable }) : engine.answer(profile, session, correct, { interpretable }))) return;
    justAwarded = pieces().length > before;
    session.feedback.response = response;
    if (correct) session.lit[session.itemIndex] = true;
    const worked = targetsOf(item), expected = item.kind === 'duo' ? item.words : item.kind === 'match' ? item.words.map(word => word.toLowerCase()) : item.kind === 'missing' || item.kind === 'image' ? item.answer : item.path || item.word || item.text;
    const entry = record(profile, {
      sessionId: session.id, missionId: mission.id, challengeId: context.challengeId, itemId: item.id, miniGame: context.miniGame, primaryObjective: context.primaryObjective, secondaryNotions: [],
      level: item.guided ? 'SG' : item.easy ? 'S' : 'N1', runKey: session.runKey, target: context.target, expected, response: item.kind === 'match' ? item.words.map(word => response[word]) : response, options: item.images || item.options || [],
      correct, firstCorrect: correct, interpretable, help: !!item.guided, nearModel: !!item.guided || !!item.model || worked.every(word => session.modelled.includes(word)),
      mode: oral ? 'parent_oral' : ['image', 'match'].includes(item.kind) ? 'auto_silent_target' : 'auto_oral_prompt', validation: oral ? 'parent' : 'automatic', displayCase: item.lower ? 'lower' : getCase(), correctionShown: correct, solutionRevealedBeforeResponse: !!item.guided,
      readingEvidence: null, ...answerDetails(item, { response, correct, modelled: session.modelled }), ...traced, ...review?.entry(session),
    });
    markAutonomy(profile, entry, autonomy);
    if (interpretable) session.previousTargets.push(...worked);
    // Le mot écrit est montré après une construction ou une erreur : le relire n'est plus autonome.
    if (interpretable && (!correct || ['missing', 'build', 'change'].includes(item.kind))) session.modelled.push(...worked);
    tracker?.recorded(session, entry); session.entryId = entry.id; session.autonomy = null;
    persist(); rerender();
  };
  const next = () => {
    if (asksAutonomy(session.feedback, isOral(current()))) markItemAutonomy(getProfile(), session.entryId, session.autonomy, session.feedback.retried);
    session.autonomy = null;
    if (review) { review.next(); return; }
    const before = pieces().length;
    if (!engine.next(getProfile(), session)) return;
    justAwarded = !session.completed && pieces().length > before;
    persist(); show(session.completed ? `m${number}complete` : `m${number}game`);
  };

  function completeView() {
    const won = pieces().length, ready = won >= total, missed = engine.missed(getProfile()).length, dog = getCompanion(getProfile(), 'captain-milo');
    return victoryHtml({
      figure: miloPose('success'), title: ready ? mission.done : session.replay ? 'Défis rejoués !' : mission.partial, text: ready ? mission.ending : mission.progress,
      pieces: won, gained: session.gained.length, total, reward: gadget.the, rewardArt: gadget.closetArt || gadget.art, ...(forDog ? { rewardText: { place: dog ? `Pour ${esc(dog.name || 'le chien')}, dans le repaire de Milo.` : 'Le chien t’attend dans la mission 6.' } } : {}),
      puzzle: { image: mission.puzzleImage, attribute: 'data-syl-puzzle', completed: getProfile().rewards?.missions?.[mission.key]?.puzzleCompleted },
      note: ready ? '' : `Il manque des pièces : rejoue les défis manqués pour gagner ${gadget.the}.`,
      actions: `${missed ? `<button class="primary" data-syl-replay-missed>${replayLabel(missed)}</button>` : ''}<button class="${ready || missed ? 'quiet-btn' : 'primary'}" data-syl-home>Retour aux missions</button>`,
    });
  }
  function view() {
    if (!session) return '';
    if (session.completed) return completeView();
    const item = current(), { feedback } = session, done = !!feedback, index = session.challengeIndex, won = pieces();
    const help = done && !feedback.correct && feedback.interpretable !== false ? (feedback.retried ? errorNote : firstMissNote)(item, feedback.response) : null;
    // Premier raté : un conseil suit la consigne. Second raté : l'explication la remplace.
    const note = help ? feedback.retried ? help.adult : adultNote({ ...item, guided: false }) + help.adult : showsWord(item, feedback) ? rereadNote(item) : adultNote(item);
    let content = `<details class="parent-note" open><summary>Pour l’adulte</summary><p>${note}</p></details>${questionHtml(item, session, done)}`;
    if (!done && ACTIONS[item.kind]) content += `<button class="primary visual-validate park-check" data-syl-check ${readyResponse(item, session.input) ? '' : 'disabled'}>${ACTIONS[item.kind]}</button>`;
    if (done) content += feedbackHtml({ feedback, item, prefix: 'syl', helpHtml: help?.html, oral: isOral(item), replayLater: !review && !session.challengeCorrect && isLast() && !won.includes(challenges[index].id) });
    if (asksAutonomy(feedback, isOral(item))) content += autonomyHtml('syl', session.autonomy);
    const wins = Object.keys(session.chaseWins).length, mood = done ? feedback.correct ? 'success' : 'try' : 'neutral';
    return `<main class="game-shell m2-shell zoo-shell island-shell${item.lower ? ' case-lower' : caseClass(true)}">${review ? review.header(session) : `<header class="game-top"><button class="icon-btn" id="leave" data-syl-home aria-label="Quitter">⌂</button><span class="exercise-count">${session.replay ? `${session.replayCount - session.queue.length}/${session.replayCount}` : `${index + 1}/${total}`}</span><span class="piece-live">🧩 ${won.length}/${total}</span><div class="chase"><span class="start-point">Départ</span><div class="road"></div>${miloPose('run', { className: 'chase-milo', style: `left:${Math.round(wins / (session.chaseTotal || total) * 76)}%` })}<span class="zoo-goal">${mission.goal}</span></div><button class="icon-btn" id="parent" data-syl-parent aria-label="Espace parent">👨‍👩‍👧</button>${caseToggle(!item.lower)}</header>`}<aside class="exercise-milo ${mood}">${miloPose(mood)}</aside><section class="challenge zoo-challenge park-scene syl-scene syl-at-${number}-${item.kind} ${done ? feedback.correct ? 'park-success' : `park-answered ${isFirstMiss(feedback) ? 'first-miss' : ''}` : ''}" data-syl-kind="${item.kind}"><h2 class="zoo-title">${esc(challenges[index].title)}</h2>${content}</section></main>`;
  }

  function bind() {
    if (!session) return;
    const root = document.querySelector('#app'), on = (selector, fn) => root.querySelectorAll(selector).forEach(el => el.addEventListener('click', () => fn(el)));
    const exit = screen => { leave(); if (review) review.quit(screen); else show(screen); };
    on('[data-syl-home]', () => exit('home'));
    on('[data-syl-parent]', () => exit('dashboard'));
    on('[data-case]', el => toggleCase(el.dataset.case));
    if (tracker && !session.completed) {
      if (!session.feedback && !session.retrying) tracker.show(session, itemContext());
      mountObservation?.({ clock: tracker.clock, label: `Défi ${session.challengeIndex + 1} : ${challenges[session.challengeIndex].title}`, save: input => tracker.observe(session, itemContext(), input) });
    }
    if (justAwarded) { justAwarded = false; playPieceAward(); }
    on('[data-syl-puzzle]', () => openPuzzle());
    on('[data-syl-replay-missed]', () => replay({ sameGame: true }));
    on('[data-syl-next]', next);
    on('[data-syl-retry]', retry);
    on('[data-syl-again]', () => { if (engine.askAgain(session)) { session.input = emptyInput(); persist(); rerender(); } });
    on('[data-syl-autonomy]', el => { session.autonomy = toggleAutonomy(root, 'syl', session.autonomy, el); persist(); });
    if (session.completed || session.feedback) return;

    const item = current(), { input } = session, act = change => el => { change(el); persist(); rerender(); };
    on('[data-syl-tile]', act(el => {
      const tile = Number(el.dataset.sylTile);
      if (item.kind !== 'build') input.held = input.held === tile ? null : tile;
      else { const free = input.slots.indexOf(null); if (free >= 0) input.slots[free] = tile; }
    }));
    on('[data-syl-unplace]', act(el => { input.slots[Number(el.dataset.sylUnplace)] = null; }));
    on('[data-syl-slot]', act(el => {
      const at = Number(el.dataset.sylSlot), same = item.options[input.held] === splitWord(item.from)[at];
      // Toucher une place sans syllabe choisie remet le mot de départ, tout comme reposer la même syllabe.
      input.changed = input.held === null || same ? null : { at, tile: input.held };
      input.held = null;
    }));
    on('[data-syl-image]', act(el => { const name = el.dataset.sylImage; input.chosen = input.chosen[0] === name ? [] : [name]; }));
    on('[data-syl-pick]', act(el => { const word = el.dataset.sylPick; input.chosen = input.chosen[0] === word ? [] : [word]; }));
    on('[data-syl-word]', act(el => { const word = el.dataset.sylWord; if (input.pairs[word]) { delete input.pairs[word]; input.held = word; } else input.held = input.held === word ? null : word; }));
    on('[data-syl-link]', act(el => {
      const name = el.dataset.sylLink, linked = item.words.find(word => input.pairs[word] === name);
      if (linked) delete input.pairs[linked];
      if (input.held) { input.pairs[input.held] = name; input.held = null; }
    }));
    on('[data-syl-oral]', el => { const value = el.dataset.sylOral; answer(value !== 'false', null, true, value); });
    on('[data-syl-skip]', () => answer(false, null, false));
    on('[data-syl-check]', () => { const response = readyResponse(item, input); if (response) answer(isRight(item, response), response); });
  }
  /* Révision : ouvre une question préparée par `openReviewStep`. */
  const open = prepared => { session = prepared; };
  return { start, open, view, bind, replay, replayOffer: () => engine.replayOffer(getProfile()) };
}
