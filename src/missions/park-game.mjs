// Mission 6, « Le toutou perdu » : écran de jeu, suivi et fin de mission.
import { MISSION_06, M06_CHALLENGES } from './mission-06.mjs';
import { startM06, presentM06, answerM06, continueM06, replayM06, m06ReplayOffer, missedM06, askM06Again, shuffleM06Item, emptyInput, m06Pieces } from './mission-06-engine.mjs';
import { m06Demo, syllablesOf } from './mission-06-plan.mjs';
import { recordM05Result, retryM05Item, recordM05Retry } from './mission-05-session.mjs';
import { feedbackHtml, isFirstMiss, replayLabel } from './error-help.mjs';
import { esc, adultNote, pathWordNote, parkHelp, parkFirstMiss, changedPlaces, isReversal } from './park-help.mjs';
import { challengeHtml, demoHtml, readyResponse, isRight, machineLetters } from './park-view.mjs';
import { asksAutonomy, autonomyHtml, toggleAutonomy, markAutonomy, markItemAutonomy, recordRetry } from './autonomy.mjs';
import { victoryHtml } from '../victory.mjs';
import { playPieceAward } from '../piece-award.mjs';
import { R17_SOUNDS } from './r17-content.mjs';
import { COMPANIONS, getCompanion } from '../companions/companion.mjs';

const TOTAL = M06_CHALLENGES.length;
const MECHANICS = ['stone_path', 'word_machine', 'clue_crates', 'written_list', 'parent_read', 'sentence_scene'];
const ACTIONS = ['Traverser ➜', 'Arrêter la machine', 'Ouvrir la caisse', 'Fermer le sac', '', 'Coller la photo'];
const VOWEL = /[AEIOUY]/;

export const itemTarget = item => item.word || item.path?.join('–') || item.target || item.answer || item.text || item.words.join(', ');
export function itemObjective(item, index) {
  if (index === 0) return `WORD_BUILD.${item.path.length > 2 ? '3plus' : '2syl'}`;
  if (index === 1) return item.target.length > item.from.length ? 'SYL_MAN.add' : changedPlaces(item).every(i => VOWEL.test(item.target[i])) ? 'SYL_MAN.replace_vowel' : 'SYL_MAN.replace_consonant';
  if (index === 2) return 'WORD_CLUES';
  if (index === 3) return item.level === 'S' ? 'READ_INIT.image.syllable' : item.words.length > 1 ? 'WORD_COMP.functional_list' : 'WORD_COMP.distinct_images';
  if (index === 4) return item.kind === 'sentence' ? 'SENT_READ.short' : item.level === 'S' || item.kind === 'syllable' ? 'SYL_READ.CV' : `WORD_READ.${['1syl', '2syl', '3plus'][Math.min(3, syllablesOf(item.text).length) - 1]}`;
  if (item.level === 'S') return 'WORD_COMP.distinct_images';
  return item.text.includes('SALI') ? 'SENT_COMP.role_reversal' : 'SENT_COMP.action';
}

/* Notions et détails propres à chaque défi, joints à l'historique. */
export function answerDetails(item, index, { response, correct, input, modelled }) {
  const syllable = (code, direction) => `syl.${code.toLowerCase()}.${direction}`;
  if (index === 0) {
    const steps = item.path.map((expected, i) => ({ expected, response: response[i], correct: response[i] === expected }));
    const wrong = steps.filter(step => !step.correct);
    // Après une erreur, seules les syllabes manquées sont mises en cause. Un mot seul, construit
    // du premier coup, entre dans la bibliothèque comme les constructions des autres missions.
    return { ...(item.word && !item.word.includes(' ') && !modelled?.includes(item.word) ? { readingEvidence: { kind: 'word_build', word: item.word } } : {}), secondaryNotions: (correct ? steps : wrong).map(step => syllable(step.expected, 'encode')), itemDetails: { pierres: steps, ...(wrong.length ? { erreur: [...response].sort().join() === [...item.path].sort().join() ? 'ordre' : 'syllabe' } : {}) } };
  }
  if (index === 1) {
    const at = item.target.length > item.from.length ? [item.target.length - 1] : changedPlaces(item);
    let start = 0;
    const touched = syllablesOf(item.target).filter(code => { const inside = at.some(i => i >= start && i < start + code.length); start += code.length; return inside; });
    return { from: item.from, secondaryNotions: [...new Set(touched)].map(code => syllable(code, 'encode')) };
  }
  if (index === 2) return { itemDetails: { indices: item.clues.map(({ place, not, letter }) => `${not ? 'sans' : 'avec'} ${letter} (${{ in: 'dans le mot', start: 'au début', end: 'à la fin' }[place]})`), bonne_caisse_fermee_a_l_indice: correct ? null : input.lostAt } };
  if (index === 3) {
    const omissions = item.answers.filter(name => !response.includes(name)), falsePositives = response.filter(name => !item.answers.includes(name));
    if (item.level === 'S') return { omissions, falsePositives, secondaryNotions: [syllable(item.words[0], 'read')] };
    // Un oubli seul peut venir de l'attention : le mot n'est alors pas compté comme mal lu.
    const wordResults = Object.fromEntries(item.words.filter((_, i) => !omissions.includes(item.answers[i]) || falsePositives.length).map(word => [word, !omissions.includes(word.toLowerCase())]));
    return { omissions, falsePositives, wordResults, readingEvidence: { kind: 'word_list', words: item.words.filter(word => !modelled.includes(word)) } };
  }
  if (index === 4) {
    const objective = itemObjective(item, index);
    if (objective === 'SYL_READ.CV') return { secondaryNotions: [syllable(item.text, 'read')] };
    return objective.startsWith('WORD_READ') && !modelled.includes(item.text) ? { readingEvidence: { kind: 'oral', word: item.text } } : {};
  }
  return { ...(!correct && item.kind !== 'order' && item.level !== 'S' && item.answers.some((id, i) => isReversal(id, response[i])) ? { itemDetails: { erreur: 'personnages inversés' } } : {}) };
}

export function createParkGame(hooks) {
  const { getProfile, save, record, setDiscovery, setScreen, rerender, caseToggle, caseClass, toggleCase, getCase, openPuzzle, miloPose, tracker, mountObservation, review = null } = hooks;
  // `review` : écran prêté à la mission de révision, une question à la fois et sans pièce.
  let session = null, justAwarded = false, justAnswered = false;
  const persist = () => save(getProfile());
  const exit = screen => { leave(); if (review) review.quit(screen); else show(screen); };
  const show = screen => { setScreen(screen); rerender(); };
  const current = () => session.questions[session.itemIndex];
  const demo = () => session.needsIntro || session.feedback || session.retrying ? null : m06Demo(getProfile(), current());
  const itemContext = () => {
    const item = current();
    return { sessionId: session.id, missionId: MISSION_06.id, challengeId: M06_CHALLENGES[session.challengeIndex].id, itemId: item.id, ...(review ? { review: true } : {}), position: [...(review ? ['rev', session.review.index] : []), session.challengeIndex, session.itemIndex, ...(session.replayNo ? [`r${session.replayNo}`] : []), ...(item.asks ? [`a${item.asks}`] : [])].join('.'), ...(session.retrying || session.feedback?.retried ? { phase: 'retry' } : {}), miniGame: MECHANICS[session.challengeIndex], primaryObjective: itemObjective(item, session.challengeIndex), target: itemTarget(item) };
  };
  const leave = () => { if (session && !session.completed) tracker?.leave(session); };
  const play = next => { if (!next) return; session = next; persist(); show('m6game'); };
  const start = () => play(startM06(getProfile(), () => crypto.randomUUID()));
  const replay = options => play(replayM06(getProfile(), () => crypto.randomUUID(), options));

  const retry = () => {
    if (!retryM05Item(session)) return;
    session.questions[session.itemIndex] = shuffleM06Item(current());
    session.input = emptyInput();
    tracker?.clock.start(`retry-${session.entryId}`);
    persist(); rerender();
  };
  const askAgain = () => { if (!askM06Again(session)) return; session.input = emptyInput(); persist(); rerender(); };
  /* Deuxième essai : gardé avec la première réponse, sans effet sur les pièces, les
     acquis, la bibliothèque ou le niveau. */
  const answerRetry = (correct, response, autonomy) => {
    if (!recordM05Retry(session, correct)) return;
    session.feedback.response = response;
    if (correct) session.lit[session.itemIndex] = true;
    recordRetry(getProfile(), session.entryId, { correct, response, autonomy, responseMs: tracker?.clock.elapsed(`retry-${session.entryId}`) ?? null });
    tracker?.clock.stop(); justAnswered = true; persist(); rerender();
  };
  const answer = (correct, response, interpretable = true, autonomy = null) => {
    if (session.retrying) { answerRetry(correct, response, autonomy); return; }
    const item = current(), index = session.challengeIndex, before = m06Pieces(getProfile()).length;
    const context = itemContext(), traced = tracker?.answered(session, context) || {};
    if (review ? !recordM05Result(session, correct, { interpretable }) : !answerM06(getProfile(), session, correct, { interpretable })) return;
    justAwarded = m06Pieces(getProfile()).length > before; justAnswered = true;
    session.feedback.response = response;
    if (correct) session.lit[session.itemIndex] = true;
    const target = itemTarget(item), worked = item.path || (item.words && item.images ? item.words : [target]);
    const { novelty } = session, firstNovelty = !!novelty && !session.noveltySeen && target.toLowerCase().includes(novelty);
    if (firstNovelty) session.noveltySeen = true;
    const nearModel = !!item.guided || firstNovelty || worked.every(value => session.modelled.includes(value));
    const { path, stones, words, images, options, tiles } = item;
    const entry = record(getProfile(), {
      sessionId: session.id, missionId: MISSION_06.id, challengeId: context.challengeId, itemId: item.id, miniGame: context.miniGame, primaryObjective: context.primaryObjective, secondaryNotions: [],
      level: session.level, runKey: session.runKey, target, expected: path || (item.target ? [...item.target] : item.answer) || (images || options && item.kind !== 'order' ? item.answers : item.text), response: item.kind === 'order' ? `${response.join(' ')}.` : response,
      options: stones?.map(row => row.join(' / ')) || tiles || images || options || (item.answer ? words : []), correct, firstCorrect: correct, interpretable, help: !!item.guided, nearModel,
      mode: index === 4 ? 'parent_oral' : index < 3 ? 'auto_oral_prompt' : 'auto_silent_target', validation: index === 4 ? 'parent' : 'automatic', displayCase: getCase(), correctionShown: correct, solutionRevealedBeforeResponse: !!item.guided,
      readingEvidence: null, ...answerDetails(item, index, { response, correct, input: session.input, modelled: session.modelled }), ...traced, ...review?.entry(session),
    });
    markAutonomy(getProfile(), entry, autonomy);
    if (interpretable) session.previousTargets.push(...worked);
    // Le mot du chemin est dit puis montré : le relire ensuite n'est plus autonome.
    if (item.word) { const words = item.word.split(' '); session.previousTargets.push(...words); session.modelled.push(...words); }
    if (interpretable && !correct) session.modelled.push(...worked);
    tracker?.recorded(session, entry); session.entryId = entry.id; session.autonomy = null;
    persist(); rerender();
  };
  const next = () => {
    if (asksAutonomy(session.feedback, session.challengeIndex === 4)) markItemAutonomy(getProfile(), session.entryId, session.autonomy, session.feedback.retried);
    session.autonomy = null;
    if (review) { review.next(); return; }
    const before = m06Pieces(getProfile()).length;
    if (!continueM06(getProfile(), session)) return;
    justAwarded = !session.completed && m06Pieces(getProfile()).length > before;
    persist(); show(session.completed ? 'm6complete' : 'm6game');
  };

  function completeView() {
    const profile = getProfile(), pieces = m06Pieces(profile).length, ready = pieces >= TOTAL, missed = missedM06(profile).length, dog = COMPANIONS['captain-milo'], name = getCompanion(profile, 'captain-milo')?.name;
    return victoryHtml({
      figure: miloPose('success'), title: ready ? 'Le toutou est retrouvé !' : session.replay ? 'Défis rejoués !' : 'Le toutou n’est plus très loin !', text: ready ? MISSION_06.ending : 'Tu as aidé Captain Milo à avancer dans le tunnel.',
      pieces, gained: session.gained.length, total: TOTAL, reward: esc(name || dog.the), rewardArt: `<img src="${dog.image}" alt=""/>`,
      rewardText: { won: 'Nouveau compagnon !', had: 'Compagnon déjà gagné', place: name ? 'Il accompagne Milo partout.' : 'Tu choisiras son nom en revenant aux missions.' },
      puzzle: { image: MISSION_06.puzzleImage, attribute: 'data-park-puzzle', completed: profile.rewards?.missions?.m06?.puzzleCompleted },
      note: ready ? '' : 'Il manque des pièces : rejoue les défis manqués, un peu plus faciles, pour retrouver le toutou.',
      actions: `${missed ? `<button class="primary" data-park-replay-missed>${replayLabel(missed)}</button>` : ''}<button class="${ready || missed ? 'quiet-btn' : 'primary'}" data-park-home>Retour aux missions</button>`,
    });
  }
  function introduction() {
    const { sound, example } = R17_SOUNDS[session.novelty];
    return `<div class="park-demo"><p class="child-copy">Un nouveau son</p><div class="park-demo-art"><b class="case-text">${esc(session.novelty.toUpperCase())}</b></div><details class="parent-note" open><summary>Pour l’adulte</summary><p>Présentez ${esc(session.novelty.toUpperCase())} : ${esc(sound)}, comme dans ${esc(example)}. Accompagnez la première lecture.</p></details><button class="primary" data-park-present>Son présenté ✓</button></div>`;
  }
  function view() {
    if (!session) return '';
    if (session.completed) return completeView();
    const item = current(), index = session.challengeIndex, feedback = session.feedback, done = !!feedback, pieces = m06Pieces(getProfile()), showing = session.needsIntro ? introduction() : demo() ? demoHtml(demo()) : null;
    let content = showing;
    if (!content) {
      const help = done && !feedback.correct && feedback.interpretable !== false ? (feedback.retried ? parkHelp : parkFirstMiss)(item, feedback.response) : null, own = adultNote(help ? { ...item, guided: false } : item, session);
      // Premier raté : un conseil suit la consigne. Second raté : l'explication la remplace.
      const note = help ? { text: feedback.retried ? help.adult : own.text + help.adult } : done && item.word ? pathWordNote(item) : own;
      content = `<details class="parent-note" open><summary>Pour l’adulte</summary><p>${note.text}</p></details>${challengeHtml(item, session, { done, locked: false })}`;
      if (!done && ACTIONS[index]) content += `<button class="primary visual-validate park-check" data-park-check ${readyResponse(item, session.input) ? '' : 'disabled'}>${ACTIONS[index]}</button>`;
      if (done) content += feedbackHtml({ feedback, item, prefix: 'park', helpHtml: help?.html, oral: index === 4, replayLater: !review && !session.challengeCorrect && session.itemIndex === session.questions.length - 1 && !pieces.includes(M06_CHALLENGES[index].id) });
    }
    if (asksAutonomy(feedback, index === 4)) content += autonomyHtml('park', session.autonomy);
    const wins = Object.keys(session.chaseWins).length, mood = done ? feedback.correct ? 'success' : 'try' : 'neutral';
    return `<main class="game-shell m2-shell zoo-shell island-shell${caseClass(true)}">${review ? review.header(session) : `<header class="game-top"><button class="icon-btn" id="leave" data-park-home aria-label="Quitter">⌂</button><span class="exercise-count">${session.replay ? `${session.replayCount - session.queue.length}/${session.replayCount}` : `${index + 1}/${TOTAL}`}</span><span class="piece-live">🧩 ${pieces.length}/${TOTAL}</span><div class="chase"><span class="start-point">Départ</span><div class="road"></div>${miloPose('run', { className: 'chase-milo', style: `left:${Math.round(wins / (session.chaseTotal || TOTAL) * 76)}%` })}<span class="zoo-goal">🐾</span></div><button class="icon-btn" id="parent" data-park-parent aria-label="Espace parent">👨‍👩‍👧</button>${caseToggle(true)}</header>`}<aside class="exercise-milo ${mood}">${miloPose(mood)}</aside><section class="challenge zoo-challenge park-scene ${done ? feedback.correct ? 'park-success' : `park-answered ${isFirstMiss(feedback) ? 'first-miss' : ''}` : ''}" data-park-step="${index + 1}" style="--lit:${session.lit.filter(Boolean).length}"><h2 class="zoo-title">${esc(M06_CHALLENGES[index].title)}</h2>${content}</section></main>`;
  }

  /* Milo saute de pierre en pierre, une fois, après un chemin réussi. */
  function crossHole(root) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const area = root.querySelector('.park-path'), stones = [...area.querySelectorAll('.park-stone.good')], box = area.getBoundingClientRect();
    const points = stones.map(stone => { const r = stone.getBoundingClientRect(); return [r.left - box.left + r.width / 2, r.top - box.top]; });
    const runner = document.createElement('img');
    runner.className = 'park-runner'; runner.src = './captain-milo-running.webp'; runner.alt = '';
    area.append(runner);
    const last = points.length, at = (x, y) => `translate(${x}px,${y}px) translate(-50%,-78%)`;
    const frames = points.flatMap(([x, y], i) => { const [px, py] = points[i - 1] || [-50, y]; return [{ transform: at((px + x) / 2, Math.min(py, y) - 46), offset: (i + .5) / last }, { transform: at(x, y), offset: (i + 1) / last }]; });
    runner.animate([{ transform: at(-50, points[0][1]), offset: 0 }, ...frames], { duration: 480 * last, easing: 'linear', fill: 'forwards' });
  }

  function bind() {
    const root = document.querySelector('#app'), on = (selector, fn) => root.querySelectorAll(selector).forEach(el => el.addEventListener('click', () => fn(el)));
    if (!session) return;
    const showing = !session.completed && (session.needsIntro || !!demo());
    on('[data-park-home]', () => exit('home'));
    on('[data-park-parent]', () => exit('dashboard'));
    on('[data-case]', el => toggleCase(el.dataset.case));
    if (tracker && !session.completed) {
      if (!session.feedback && !session.retrying && !showing) tracker.show(session, itemContext());
      mountObservation?.({ clock: tracker.clock, label: `Défi ${session.challengeIndex + 1} : ${M06_CHALLENGES[session.challengeIndex].title}`, save: input => tracker.observe(session, itemContext(), input) });
    }
    if (justAnswered) { justAnswered = false; if (session.feedback?.correct && session.challengeIndex === 0) crossHole(root); }
    if (justAwarded) { justAwarded = false; playPieceAward(); }
    on('[data-park-puzzle]', () => openPuzzle());
    on('[data-park-replay-missed]', () => replay({ sameGame: true }));
    on('[data-park-next]', next);
    on('[data-park-retry]', retry);
    on('[data-park-again]', askAgain);
    on('[data-park-autonomy]', el => { session.autonomy = toggleAutonomy(root, 'park', session.autonomy, el); persist(); });
    on('[data-park-present]', () => { if (presentM06(getProfile(), session)) { setDiscovery(getProfile(), `gp.${session.novelty}.${session.novelty}`); persist(); rerender(); } });
    on('[data-park-demo]', () => { (getProfile().m06Demos ||= {})[demo()] = new Date().toISOString(); persist(); rerender(); });
    if (session.completed || session.feedback || showing) return;

    const item = current(), { input } = session, act = change => el => { change(el); persist(); rerender(); };
    const toggle = (list, value) => list.includes(value) ? list.filter(other => other !== value) : [...list, value];
    on('[data-park-stone]', act(el => { const [step, code] = el.dataset.parkStone.split(':'); input.path[step] = input.path[step] === code ? null : code; }));
    on('[data-park-tile]', act(el => { const i = Number(el.dataset.parkTile); input.held = input.held === i ? null : i; }));
    on('[data-park-slot]', act(el => {
      const i = Number(el.dataset.parkSlot);
      if (input.held !== null) { input.letters[i] = input.held; input.held = null; } else delete input.letters[i];
      // Remettre la lettre d'origine n'est pas un changement.
      if (machineLetters(item, input)[i] === item.from[i]) delete input.letters[i];
    }));
    on('[data-park-crate]', act(el => {
      const word = el.dataset.parkCrate;
      input.out = toggle(input.out, word);
      if (word === item.answer) input.lostAt = input.out.includes(word) ? input.clue + 1 : null;
    }));
    on('[data-park-clue]', act(() => { input.clue++; }));
    on('[data-park-object]', act(el => { input.chosen = toggle(input.chosen, el.dataset.parkObject); }));
    on('[data-park-scene]', act(el => { const id = el.dataset.parkScene; input.chosen = item.kind === 'pair' ? toggle(input.chosen, id).slice(0, 2) : input.chosen.includes(id) ? [] : [id]; }));
    on('[data-park-word]', act(el => { if (!readyResponse(item, input)) input.chosen.push(Number(el.dataset.parkWord)); }));
    on('[data-park-unplace]', act(el => { input.chosen.splice(Number(el.dataset.parkUnplace), 1); }));
    on('[data-park-oral]', el => { const value = el.dataset.parkOral; answer(value !== 'false', null, true, value); });

    on('[data-park-skip]', () => answer(false, null, false));
    on('[data-park-check]', () => { const response = readyResponse(item, input); if (response) answer(isRight(item, response), response); });
  }
  return { start, open: next => { session = next; justAwarded = justAnswered = false; }, view, bind, replay, replayOffer: () => m06ReplayOffer(getProfile()) };
}
