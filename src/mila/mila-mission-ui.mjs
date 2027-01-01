// Écrans de jeu des missions Wonder Mila : introduction, défis (select_one et
// place), correction non punitive et fin de mission. Mise en page reprise de
// Captain Milo (compteur de défi, pièces, course vers l'objectif, héroïne à
// gauche qui réagit). Pas de pause ni de reprise : une mission quittée est
// recommencée (règles Mila v1.3) ; les pièces déjà gagnées restent acquises.
// Aucune lettre à lire pour l'enfant : pas de bouton A/a ni de police Lecture Milo.
// Le rendu propre à chaque mission (cartes, scènes, zones) vient de `mission.view`.
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, answerOf, itemsFor, confirmAlone } from './mila-mission-session.mjs';
import { createItemClock, milaInterruption } from '../feedback/item-trace.mjs';
import { addInterruption, addObservation, newId, PARENT_HELP } from '../feedback/observations.mjs';
import { mountObservationButton } from '../feedback/observation-ui.mjs';
import { awardMilaPiece, missionRewards, MILA_GADGETS } from './mila-rewards.mjs';
import { BOWL_MAX } from './mila-mechanics-m06.mjs';
import { TAPS_MAX } from './mila-mechanics-m07.mjs';
import { M08_GESTURES } from './mila-gestures-m08.mjs';
import { COMPANIONS, getCompanion, earnTreat, giveTreat } from '../companions/companion.mjs';
import { COMPANION_GADGETS, wornCompanionGadgets } from '../companions/companion-gadgets.mjs';
import { playTreat } from '../companions/companion-scene.mjs';
import { REVIEW_ID, startReview, completeReviewItem, reviewMission } from './mila-review.mjs';
import { reviewIntro, reviewHeader, reviewEnd } from './mila-review-view.mjs';
import { reducedMotion } from '../stage.mjs';
import { victoryHtml } from '../victory.mjs';
import { playPieceAward } from '../piece-award.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createMissionScreens({ getProfile, save, show, rerender, milaFigure, openPuzzle, missions }) {
  let mission = null, state = null, ui = { justAwarded: false, gained: 0 };
  /* Répartition en cours (distribute) : rien n'est enregistré avant la coche. */
  let work = { itemId: null, counts: {}, selected: null };
  /* Consigne double (place_two) ou rangement (order) en cours : idem, positions modifiables à volonté. */
  let pair = { itemId: null, placements: {}, selected: null };
  /* Trajet (path), bols (distribute_kinds), coups de baguette (taps) ou guirlande
     (fix_pattern) en cours : idem ; suite (fill_row), défilé (insert) et rideau (vanish) aussi. `tapped` : le rendu suit un coup, pour l'animer. */
  let trip = { itemId: null, taps: 0, tapped: false, place: null, cells: [], arrows: [], bowls: {}, selected: null };
  /* Révision « La carotte enchantée » : mêmes écrans de jeu ; `mission` est alors la
     mission d'origine de l'exercice affiché. `review` : ce que montre l'écran de fin. */
  let review = null;
  const HERO = 'wonder-mila';
  const per = () => ({ perChallenge: mission.itemsPerChallenge });
  const itemsNow = () => itemsFor(mission.challenges[state.challengeIndex], mission.itemsPerChallenge);

  const clock = createItemClock();

  const resetUi = () => { ui.justAwarded = false; };

  /* Quitter une mission l'abandonne : la prochaine partie repart du début. */
  function drop() {
    const profile = getProfile();
    clock.stop();
    const interruption = state?.current && milaInterruption(state, findItem(mission, state.current.itemId), 'quit');
    if (interruption) { addInterruption(profile, interruption); save(); }
    const key = review ? REVIEW_ID : mission?.id;
    if (key && profile.progress?.[key]) { delete profile.progress[key]; save(); }
    state = null;
  }

  function open(m) {
    mission = m; review = null; state = null; ui = { justAwarded: false, gained: 0 };
    show('mila-intro');
  }

  function openReview() {
    mission = null; review = { earned: false, given: false }; state = null; ui = { justAwarded: false, gained: 0 };
    show('mila-intro');
  }

  function begin() {
    work.itemId = null; pair.itemId = null; trip.itemId = null;
    if (review) {
      review = { earned: false, given: false };
      state = startReview(getProfile(), missions);
      mission = reviewMission(state, missions);
    } else {
      state = startMissionSession(getProfile(), mission);
      ensureCurrent(state, mission, per());
    }
    save(); resetUi(); ui.gained = 0;
    show('mila-game');
  }

  function introView() {
    if (review) return reviewIntro({ profile: getProfile(), esc, milaFigure });
    const art = mission.view.introArt(esc);
    return `<main class="mila-play mila-intro mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><div class="mila-intro-grid"><figure>${art}${mission.view.introProvisional?.() ? '<figcaption class="small">Illustration provisoire, à remplacer.</figcaption>' : ''}</figure><section><p class="eyebrow">Mission ${esc(mission.number)}</p><h1>${esc(mission.title)}</h1><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${esc(mission.text.intro)}</p><div class="mila-intro-actions"><button class="primary huge" data-m01-begin>C’est parti !</button></div></section></div></main>`;
  }

  /* ---------- Rendu des items ---------- */
  const phaseClass = (cur, optionId, item) => {
    const last = cur.answers[cur.answers.length - 1];
    const correct = item.accepted_answers.includes(optionId);
    if (cur.phase === 'success' && last?.answer === optionId) return 'is-success';
    if (['correction', 'final'].includes(cur.phase) && correct) return 'is-correct-shown';
    if (['correction', 'final'].includes(cur.phase) && last?.answer === optionId) return 'is-tried';
    return '';
  };
  const locked = cur => !['first', 'retry'].includes(cur.phase);
  const star = '<span class="m01-star" aria-hidden="true">★</span>';

  const ctx = extra => ({ challengeId: state.challenge.id, esc, phaseClass, locked, star, ...extra });
  /* `change` (M10) : un objet arrive ou s'en va avant la question ; `trip.changed` le retient. */
  function selectOneView(item, cur) {
    if (item.change && trip.itemId !== item.item_id) freshTrip(item);
    return mission.view.selectOne(item, cur, ctx({ work: trip }));
  }

  /* Réserve commune : l'objet à placer, présélectionné, disparaît une fois posé. */
  function placeView(item, cur) {
    const last = cur.answers[cur.answers.length - 1];
    const shownZone = cur.phase === 'success' ? last.answer : ['correction', 'final'].includes(cur.phase) ? answerOf(item) : null;
    const reserve = art => `<div class="m01-reserve">${shownZone ? '' : `<button class="m01-draggable selected" data-m01-drag aria-label="Objet à placer">${art}</button>`}</div>`;
    return mission.view.place(item, cur, ctx({ reserve, shownZone, last }));
  }

  /* distribute (M03) : l'état de travail suit l'item et repart de la réserve
     pleine à chaque essai. */
  function freshWork(item) { work = { itemId: item.item_id, counts: Object.fromEntries(item.destinations.map(d => [d.id, item.initial?.[d.id] || 0])), selected: null }; }
  function distributeView(item, cur) {
    if (work.itemId !== item.item_id) freshWork(item);
    return mission.view.distribute(item, cur, ctx({ work }));
  }

  function freshPair(item) { pair = { itemId: item.item_id, placements: Object.fromEntries(item.objects.map(o => [o, null])), selected: null }; }
  function placeTwoView(item, cur) {
    if (pair.itemId !== item.item_id) freshPair(item);
    return mission.view.placeTwo(item, cur, ctx({ work: pair }));
  }

  /* order (M05) : mêmes gestes que place_two, une place par objet ; un objet
     `fixed` occupe la première place et ne bouge pas. */
  const slotId = i => `s${i}`;
  function freshOrder(item) { pair = { itemId: item.item_id, placements: Object.fromEntries(item.cards.map(c => [c.id, c.id === item.fixed ? slotId(0) : null])), selected: null }; }
  const orderAnswer = item => item.expected.map((_, i) => item.cards.find(c => pair.placements[c.id] === slotId(i))?.id ?? null);
  function orderView(item, cur) {
    if (pair.itemId !== item.item_id) freshOrder(item);
    return mission.view.order(item, cur, ctx({ work: pair, row: orderAnswer(item), slotId }));
  }

  /* place_many et sequence (M06) : mêmes gestes et même état que place_two. */
  function freshPlaces(item) { pair = { itemId: item.item_id, placements: Object.fromEntries((item.pieces || item.cards).map(p => [p.id, null])), selected: null, hidden: false }; }
  const rowOf = item => item.expected.map((_, i) => Object.keys(pair.placements).find(id => pair.placements[id] === slotId(i)) ?? null);
  function placesView(item, cur) {
    if (pair.itemId !== item.item_id) freshPlaces(item);
    return item.mechanic_id === 'sequence' ? mission.view.sequence(item, cur, ctx({ work: pair, row: rowOf(item), slotId })) : mission.view.placeMany(item, cur, ctx({ work: pair }));
  }
  function freshTrip(item) { trip = { itemId: item.item_id, taps: 0, tapped: false, place: null, cells: [item.start], arrows: Array.from({ length: item.slots || 0 }, (_, i) => item.given?.[i] ?? null), bowls: Object.fromEntries((item.destinations || []).map(d => [d.id, {}])), selected: item.held || null, fill: item.mechanic_id === 'fill_row' ? item.expected.map(() => null) : [], order: item.mechanic_id === 'insert' ? [...item.row] : [], hidden: false, opening: false, picked: [], changed: false }; }
  const TRIP_VIEWS = { path: 'path', distribute_kinds: 'distributeKinds', taps: 'taps', fix_pattern: 'fixPattern', fill_row: 'fillRow', insert: 'insert', vanish: 'vanish' };
  function tripView(item, cur) {
    if (trip.itemId !== item.item_id) freshTrip(item);
    return mission.view[TRIP_VIEWS[item.mechanic_id]](item, cur, ctx({ work: trip }));
  }
  const NEW_VIEWS = { place_many: placesView, sequence: placesView, path: tripView, distribute_kinds: tripView, taps: tripView, fix_pattern: tripView, fill_row: tripView, insert: tripView, vanish: tripView };

  const parentNote = html => `<details class="parent-note" open><summary>👨‍👩‍👧 Pour l’adulte</summary>${html}</details>`;

  function feedback(item, cur) {
    const said = mission.view.correctionText?.(item, cur) || item.correction;
    /* « Toute seule » ou « avec aide » (demande du créateur, dès M09, `asksAlone`) :
       les deux boutons remplacent « Continuer », sans geste de plus. */
    if (cur.phase === 'success' && mission.asksAlone && !cur.demo && !cur.parentHelp) return `<div class="feedback-message success"><p>Bravo !</p></div><div class="mila-alone" role="group" aria-label="Pour l’adulte : comment a-t-elle réussi ?"><span>Pour l’adulte :<br>réussi…</span><button class="primary" data-mila-alone="true">Toute seule ➜</button><button class="primary" data-mila-alone="false">Avec aide ➜</button></div>`;
    if (cur.phase === 'success') return `<div class="feedback-message success"><p>Bravo !</p></div><button class="primary" data-m01-next>Continuer ➜</button>`;
    if (cur.phase === 'correction') return `<div class="feedback-message try"><p>Regardons ensemble.</p><p class="m01-parent-say">« ${esc(said)} »</p></div><button class="primary" data-m01-retry>On réessaie</button>`;
    if (cur.phase === 'final') return `<div class="feedback-message try"><p>Regardons ensemble.</p><p class="m01-parent-say">« ${esc(said)} »</p></div><button class="primary" data-m01-next>Continuer ➜</button>`;
    return '';
  }

  /* L'item résolu est-il le dernier du défi ? La pièce est alors gagnée tout de
     suite (défi terminé, même après correction), comme l'animation de Milo. */
  function awardIfChallengeDone(cur) {
    if (review || cur.demo || !['success', 'final'].includes(cur.phase)) return;
    if (state.challenge.evaluated.length + 1 < itemsNow()) return;
    const profile = getProfile();
    // Gadget gagné mais pas porté : l'enfant l'équipe elle-même dans le repaire (choix du créateur).
    ui.justAwarded = awardMilaPiece(profile, mission, state.challenge.id);
    if (ui.justAwarded) ui.gained++;
  }

  function header() {
    if (review) return reviewHeader(state, getProfile());
    const total = mission.challenges.length;
    const pieces = missionRewards(getProfile(), mission.id).pieces.length;
    const cur = state.current;
    const done = state.completedChallenges.length + (cur && !cur.demo && ['success', 'final'].includes(cur.phase) && state.challenge.evaluated.length + 1 >= itemsNow() ? 1 : 0);
    const caught = done >= total, position = caught ? 88 : Math.round((done / total) * 76);
    return `<header class="game-top"><button class="icon-btn" id="leave" data-m01-leave aria-label="Quitter">⌂</button><span class="exercise-count">${Math.min(state.challengeIndex + 1, total)}/${total}</span><span class="piece-live">🧩 ${pieces}/${total}</span><div class="chase mila-chase ${caught ? 'caught' : ''}" aria-label="Wonder Mila avance vers l’objectif de la mission"><span class="start-point">Départ</span><div class="road"></div><span class="chase-milo chase-mila" style="left:${position}%" aria-label="Wonder Mila court">${milaFigure('chase-mila-figure')}</span><span class="zoo-goal mila-goal" role="img" aria-label="${esc(mission.view.goal.label)}">${mission.view.goal.emoji}</span>${caught ? '<span class="catch-flash" aria-hidden="true">✨</span>' : ''}</div><button class="icon-btn" id="parent" data-m01-parent aria-label="Espace parent">👨‍👩‍👧</button></header>`;
  }

  function gameView() {
    if (!state || state.finished) return completeView();
    const cur = state.current;
    const item = findItem(mission, cur.itemId);
    const challenge = mission.challenges[state.challengeIndex];
    const mood = cur.phase === 'success' ? 'success' : ['correction', 'final'].includes(cur.phase) ? 'try' : 'neutral';
    /* Pour l'adulte : seulement la phrase à dire, repli compris (choix du créateur, 2026-12-21). */
    const notes = `<p>« ${esc(mission.view.instruction?.(item, cur, trip) || item.parent_instruction)} »</p>`;
    const body = NEW_VIEWS[item.mechanic_id] ? NEW_VIEWS[item.mechanic_id](item, cur) : item.mechanic_id === 'place' ? placeView(item, cur) : item.mechanic_id === 'distribute' ? distributeView(item, cur) : item.mechanic_id === 'place_two' ? placeTwoView(item, cur) : item.mechanic_id === 'order' ? orderView(item, cur) : selectOneView(item, cur);
    return `<main class="game-shell m2-shell zoo-shell island-shell mila-shell ${esc(mission.id)}">${header()}<aside class="exercise-milo exercise-mila ${mood}">${milaFigure('m01-side-mila', mood === 'neutral' ? 'standing' : mood)}</aside><section class="challenge zoo-challenge mila-challenge"><h2 class="zoo-title">${esc(challenge.title)}</h2>${parentNote(notes)}<div class="m01-stage-wrap">${body}</div><div class="m01-feedback">${feedback(item, cur)}</div></section></main>`;
  }

  function completeView() {
    const profile = getProfile();
    if (review) return reviewEnd({ profile, review, esc, milaFigure });
    const r = missionRewards(profile, mission.id), total = mission.challenges.length;
    const gadget = MILA_GADGETS[mission.gadget], animal = mission.companion && COMPANIONS[mission.companion];
    const name = animal && getCompanion(profile, mission.companion)?.name;
    // Mission 6 : l'animal remplace le gadget ; son nom est choisi au retour aux missions.
    const collar = COMPANION_GADGETS[mission.companionGadget], pet = collar && getCompanion(profile, collar.hero);
    // Mission 7 : un gadget pour l'animal ; il l'attend si l'animal n'est pas encore gagné.
    const reward = collar ? { reward: esc(collar.name), rewardArt: collar.closetArt, rewardText: { place: pet ? `Pour ${esc(pet.name || COMPANIONS[collar.hero].the)} : attache-${collar.feminine ? 'la' : 'le'} dans le repaire.` : `${collar.feminine ? 'Elle' : 'Il'} attend la licorne, à gagner dans la mission 6.` } } : animal ? { reward: esc(name || animal.the), rewardArt: `<img src="${animal.image}" alt=""/>`, rewardText: { won: 'Nouveau compagnon !', had: 'Compagnon déjà gagné', place: name ? 'Elle accompagne Mila partout.' : 'Tu choisiras son nom en revenant aux missions.' } } : { reward: esc(gadget.name), rewardArt: gadget.closetArt || gadget.art };
    return victoryHtml({
      hero: 'mila', figure: milaFigure('', 'success'), title: 'Mission terminée !',
      text: `<p class="mila-adult-text"><b>À lire à l’enfant :</b> ${esc(mission.text.end)}</p>`,
      pieces: r.pieces.length, gained: ui.gained, total, ...reward,
      puzzle: { image: esc(mission.puzzleImage), attribute: 'data-m01-puzzle', completed: r.puzzleCompleted },
      actions: `<button class="quiet-btn" data-mila-home>Retour aux missions</button><button class="quiet-btn" data-m01-replay>Rejouer la mission</button>`,
      extra: `<details class="m01-real"><summary>Pour prolonger à la maison (parent)</summary><ul>${mission.text.realLife.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`
    });
  }

  /* ---------- Suivi de l'exercice affiché et observations du parent ---------- */
  const clockKey = () => `${state.current.runId}:${state.current.phase}`;
  function track() {
    const cur = state.current;
    if (!cur.runId) { cur.runId = newId('run'); cur.shownAt = new Date().toISOString(); save(); }
    if (['first', 'retry'].includes(cur.phase)) clock.start(clockKey());
    const challenge = mission.challenges[state.challengeIndex];
    mountObservationButton({ clock, save: observe, label: `Défi ${state.challengeIndex + 1} : ${challenge.title}${cur.demo ? ' (démonstration)' : ''}` });
  }
  /* L'essai n'est enregistré qu'à « Continuer » : l'aide signalée avant est donc
     toujours prise en compte, sans changer la réponse ni l'adaptation en cours. */
  function observe(input) {
    const cur = state.current;
    const observation = addObservation(getProfile(), { sessionId: state.sessionId, missionId: mission.id, challengeId: state.challenge.id, itemId: cur.itemId, runId: cur.runId, phase: cur.answers.length ? 'after_answer' : 'before_answer' }, input);
    if (!observation) return null;
    if (observation.reasons.includes(PARENT_HELP)) cur.parentHelp = true;
    save();
    return observation;
  }

  /* ---------- Actions ---------- */
  function answer(value) {
    const res = answerCurrent(state, mission, value, { ms: clock.elapsed(clockKey()) });
    if (res.ignored) return;
    clock.stop();
    awardIfChallengeDone(state.current);
    save(); rerender();
  }

  function retry() {
    retryCurrent(state);
    const item = findItem(mission, state.current.itemId);
    if (item.mechanic_id === 'distribute') freshWork(item);
    if (item.mechanic_id === 'place_two') freshPair(item);
    if (item.mechanic_id === 'order') freshOrder(item);
    if (['place_many', 'sequence'].includes(item.mechanic_id)) freshPlaces(item);
    if (TRIP_VIEWS[item.mechanic_id] || item.change) freshTrip(item);
    save(); rerender();
  }

  function nextReview() {
    const profile = getProfile(), result = completeReviewItem(state, profile, missions);
    if (!result) return;
    work.itemId = null; pair.itemId = null; trip.itemId = null;
    if (result.finished) {
      review.earned = earnTreat(profile, HERO);
      delete profile.progress[REVIEW_ID]; save(); show('mila-complete');
      return;
    }
    mission = reviewMission(state, missions);
    save(); rerender();
  }
  /* La licorne mange sa carotte, comme au repaire : fermée avant la fin, la carotte reste en réserve. */
  async function giveCarrot(button) {
    button.disabled = true;
    const profile = getProfile();
    if (await playTreat(COMPANIONS[HERO].id, document.querySelector('.victory-hero .mila-figure'), wornCompanionGadgets(profile, HERO)) && giveTreat(profile, HERO)) { review.given = true; save(); }
    rerender();
  }

  function next() {
    if (review) { nextReview(); return; }
    const result = completeCurrent(state, getProfile(), mission, per());
    if (!result) return;
    resetUi();
    work.itemId = null; pair.itemId = null; trip.itemId = null;
    if (state.finished) { delete getProfile().progress[mission.id]; save(); show('mila-complete'); return; }
    ensureCurrent(state, mission, per());
    save(); rerender();
  }

  /* Copie déplacée sous le doigt : toujours aux dimensions de l'objet d'origine,
     car elle est sortie de son cadre et perd les styles qui en dépendent. */
  function dragGhost(obj, className) {
    const ghost = obj.cloneNode(true);
    ghost.classList.add(className);
    ghost.style.width = `${obj.offsetWidth}px`; ghost.style.height = `${obj.offsetHeight}px`;
    document.body.appendChild(ghost); obj.classList.add('dragging');
    return ghost;
  }

  /* Glisser-déposer au doigt ou à la souris (pointer events) ; un toucher
     simple garde l'objet sélectionné, puis toucher une zone suffit. */
  function bindDrag() {
    const obj = document.querySelector('[data-m01-drag]');
    if (!obj) return;
    obj.addEventListener('pointerdown', e => {
      e.preventDefault();
      const startX = e.clientX, startY = e.clientY;
      let ghost = null;
      const move = ev => {
        if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) {
          ghost = dragGhost(obj, 'm01-ghost');
        }
        if (ghost) { ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`; }
      };
      const up = ev => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        if (!ghost) return;
        ghost.remove(); obj.classList.remove('dragging');
        const zone = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-m01-zone]');
        if (zone) answer(zone.dataset.m01Zone); // hors zone : l'objet revient, sans erreur
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
  }

  /* ---------- distribute : toucher, glisser, retirer, valider ---------- */
  function moveObject(from, to) {
    const item = findItem(mission, state.current.itemId);
    work.selected = null;
    if (from === to) return;
    const used = Object.values(work.counts).reduce((a, b) => a + b, 0);
    if (from === 'reserve' ? used >= item.reserve : !work.counts[from]) return;
    if (from !== 'reserve') work.counts[from]--;
    if (to !== 'reserve') work.counts[to]++;
  }
  /* Une seule destination : toucher un objet de la réserve le dépose. Plusieurs :
     objet puis destination. Toucher un objet placé le rend à la réserve. */
  function tapObject(from) {
    const item = findItem(mission, state.current.itemId);
    if (from !== 'reserve') moveObject(from, 'reserve');
    else if (item.destinations.length === 1) moveObject('reserve', item.destinations[0].id);
    else work.selected = work.selected === 'reserve' ? null : 'reserve';
    rerender();
  }
  function bindDistribute() {
    if (!document.querySelector('[data-m03-check]')) return;
    let suppressUntil = 0;
    const blocked = () => Date.now() < suppressUntil;
    document.querySelectorAll('[data-m03-obj]').forEach(obj => {
      obj.addEventListener('click', e => { e.stopPropagation(); if (!blocked()) tapObject(obj.dataset.m03Obj); });
      obj.addEventListener('pointerdown', e => {
        e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) {
            ghost = dragGhost(obj, 'm03-ghost');
          }
          if (ghost) { ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`; }
        };
        const up = ev => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (!ghost) return;
          ghost.remove(); obj.classList.remove('dragging');
          suppressUntil = Date.now() + 350;
          const under = document.elementFromPoint(ev.clientX, ev.clientY);
          const dest = under?.closest('[data-m03-dest]'), reserve = under?.closest('[data-m03-reserve]');
          // Dépôt hors zone : le geste est annulé, sans erreur.
          if (dest) moveObject(obj.dataset.m03Obj, dest.dataset.m03Dest);
          else if (reserve) moveObject(obj.dataset.m03Obj, 'reserve');
          rerender();
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    });
    document.querySelectorAll('[data-m03-dest]').forEach(dest => dest.addEventListener('click', () => {
      if (blocked() || work.selected !== 'reserve') return;
      moveObject('reserve', dest.dataset.m03Dest);
      // Beaucoup d'objets à donner (M08) : l'objet reste choisi, trois touchers en posent trois.
      const item = findItem(mission, state.current.itemId);
      if (item.parts && Object.values(work.counts).reduce((a, b) => a + b, 0) < item.reserve) work.selected = 'reserve';
      rerender();
    }));
    document.querySelector('[data-m03-check]').addEventListener('click', e => {
      e.stopPropagation();
      if (blocked()) return;
      answer({ ...work.counts });
    });
  }

  /* ---------- place_two et order : objets repositionnables jusqu'à la coche ---------- */
  function moveAnimal(object, zone) {
    const item = findItem(mission, state.current.itemId), from = pair.placements[object];
    pair.selected = null;
    if (from === zone || (item.fixed && (object === item.fixed || zone === slotId(0)))) return;
    const inside = zone ? Object.keys(pair.placements).filter(o => o !== object && pair.placements[o] === zone) : [];
    // Place prise : les deux animaux échangent (ou l'occupant retourne en réserve).
    if (inside.length >= (item.capacity || 1)) pair.placements[inside[0]] = from;
    pair.placements[object] = zone;
  }
  function bindPlaceTwo() {
    const item = () => findItem(mission, state.current.itemId), instant = item().instant && !locked(state.current);
    if (!document.querySelector('[data-m04-check]') && !instant) return;
    // `instant` (M10) : une seule pièce, jugée dès qu'elle est posée.
    const moved = () => { if (instant && Object.values(pair.placements).every(Boolean)) answer({ ...pair.placements }); else rerender(); };
    let suppressUntil = 0;
    const blocked = () => Date.now() < suppressUntil;
    document.querySelectorAll('[data-m04-obj]').forEach(obj => {
      const id = obj.dataset.m04Obj;
      obj.addEventListener('click', e => { e.stopPropagation(); if (blocked()) return; pair.selected = pair.selected === id ? null : id; rerender(); });
      obj.addEventListener('pointerdown', e => {
        e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) {
            ghost = dragGhost(obj, 'm04-ghost');
          }
          if (ghost) { ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`; }
        };
        const up = ev => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (!ghost) return;
          ghost.remove(); obj.classList.remove('dragging');
          suppressUntil = Date.now() + 350;
          const under = document.elementsFromPoint(ev.clientX, ev.clientY);
          const zone = under.map(el => el.closest('[data-m04-zone]')).find(Boolean);
          // Dépôt hors zone : le geste est annulé, sans erreur.
          if (zone) moveAnimal(id, zone.dataset.m04Zone);
          else if (under.some(el => el.closest('[data-m04-reserve]'))) moveAnimal(id, null);
          moved();
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    });
    const drop = zone => {
      if (blocked()) return;
      // Arc-en-ciel : toucher une bande déjà remplie rend sa couleur à la réserve.
      if (!pair.selected && zone && item().mechanic_id === 'sequence') { pair.selected = Object.keys(pair.placements).find(id => pair.placements[id] === zone) || null; zone = null; }
      if (!pair.selected) return;
      moveAnimal(pair.selected, zone); moved();
    };
    document.querySelectorAll('[data-m04-zone]').forEach(el => el.addEventListener('click', () => drop(el.dataset.m04Zone)));
    document.querySelector('[data-m04-reserve]').addEventListener('click', () => drop(null));
    document.querySelector('[data-m04-check]')?.addEventListener('click', () => { if (blocked()) return; const { mechanic_id } = item(); answer(mechanic_id === 'order' ? orderAnswer(item()) : mechanic_id === 'sequence' ? rowOf(item()) : { ...pair.placements }); });
  }

  /* ---------- M06 : bols, trajets, arc-en-ciel ---------- */
  function pourFood(food, from, to) {
    trip.selected = null;
    if (from === to) return;
    if (to && Object.values(trip.bowls[to]).reduce((a, b) => a + b, 0) >= BOWL_MAX) return;
    if (from && !--trip.bowls[from][food]) delete trip.bowls[from][food];
    if (to) trip.bowls[to][food] = (trip.bowls[to][food] || 0) + 1;
  }
  function bindBowls() {
    if (!document.querySelector('[data-m06-check]')) return;
    let suppressUntil = 0;
    const blocked = () => Date.now() < suppressUntil;
    document.querySelectorAll('[data-m06-food]').forEach(obj => {
      const food = obj.dataset.m06Food, from = obj.dataset.m06From;
      obj.addEventListener('click', e => {
        // Un aliment déjà choisi se pose aussi en touchant le contenu du bol.
        if (blocked() || (from && trip.selected)) return;
        e.stopPropagation();
        if (from) pourFood(food, from, ''); else trip.selected = trip.selected === food ? null : food;
        rerender();
      });
      obj.addEventListener('pointerdown', e => {
        e.preventDefault();
        const startX = e.clientX, startY = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) ghost = dragGhost(obj, 'm06-ghost');
          if (ghost) { ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`; }
        };
        const up = ev => {
          window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (!ghost) return;
          ghost.remove(); obj.classList.remove('dragging');
          suppressUntil = Date.now() + 350;
          const bowl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-m06-bowl]');
          // Sorti du bol, l'aliment est retiré ; pris dans une corbeille et lâché ailleurs, rien ne change.
          if (bowl) pourFood(food, from, bowl.dataset.m06Bowl); else if (from) pourFood(food, from, '');
          rerender();
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    });
    // L'aliment reste choisi : quatre touchers sur le bol en posent quatre.
    document.querySelectorAll('[data-m06-bowl]').forEach(el => el.addEventListener('click', () => { const food = trip.selected; if (blocked() || !food) return; pourFood(food, '', el.dataset.m06Bowl); trip.selected = food; rerender(); }));
    document.querySelector('[data-m06-check]').addEventListener('click', () => { if (!blocked()) answer(structuredClone(trip.bowls)); });
  }

  const spot = id => ['ABCDE'.indexOf(id[0]), +id[1]];
  function touchCell(id) {
    const item = findItem(mission, state.current.itemId);
    const seen = trip.cells.indexOf(id), [x, y] = spot(id), [u, v] = spot(trip.cells.at(-1));
    // Case déjà parcourue : on revient jusqu'à elle. Case voisine : un pas de plus.
    if (seen >= 0) trip.cells.length = seen + 1;
    else if (Math.abs(x - u) + Math.abs(y - v) === 1 && trip.cells.at(-1) !== item.goal && (item.path_mode !== 'follow' || trip.cells.length <= item.arrows.length)) trip.cells.push(id);
    else return;
    rerender();
  }
  /* Mila parcourt le trajet case par case ; « - » : retour au départ, puis le bon chemin. */
  function playRun() {
    const walker = document.querySelector('[data-m06-run]');
    if (!walker?.animate || reducedMotion()) return;
    const box = id => (document.querySelector(`[data-m06-at="${id}"]`) || walker.parentElement).getBoundingClientRect(), home = walker.parentElement.getBoundingClientRect(), frames = [];
    let time = 0;
    for (const id of walker.dataset.m06Run.split(' ')) {
      if (id === '-') { frames.push({ transform: frames.at(-1).transform, time: time += 500 }); continue; }
      const b = box(id), transform = `translate(${b.left - home.left}px,${b.top - home.top}px)`;
      frames.push({ transform, time }); time += 430;
      frames.push({ transform, time }); time += 170;
    }
    const total = frames.at(-1).time || 1;
    animateStops(walker, frames, total);
    walker.animate(frames.map(f => ({ transform: f.transform, offset: f.time / total })), { duration: total, easing: 'linear' });
  }
  /* Jardin (M07) : la clé et la fleur disparaissent au passage de Mila, dans l'ordre ;
     la porte s'ouvre à l'arrivée. Tout revient en place avant le bon chemin. */
  function animateStops(walker, frames, total) {
    const stops = [...document.querySelectorAll('.m07-stop')].sort((a, b) => a.dataset.m07Stop - b.dataset.m07Stop), door = document.querySelector('[data-m07-door]');
    if (!stops.length) return;
    const ids = walker.dataset.m06Run.split(' '), cellOf = el => el.closest('[data-m06-at]').dataset.m06At, shown = new Map([...stops, door].map(el => [el, [[0, 1]]]));
    let taken = 0, f = 0;
    for (const id of ids) {
      if (id === '-') { const at = frames[f++].time; taken = 0; shown.forEach(list => list.push([at - 1, list.at(-1)[1]], [at, 1])); continue; }
      const at = frames[f].time; f += 2;
      const el = taken < stops.length ? stops[taken] : door;
      if (cellOf(el) === id) { shown.get(el).push([at, 1], [Math.min(at + 160, total), el === door ? 0 : .15]); taken++; }
    }
    shown.forEach((list, el) => el.animate([...list, [total, list.at(-1)[1]]].map(([at, opacity]) => ({ opacity, offset: Math.min(1, at / total) })), { duration: total, easing: 'linear' }));
  }
  /* M07 : coups de baguette et guirlande. */
  function bindMagic() {
    const on = (sel, fn) => document.querySelectorAll(sel).forEach(el => el.addEventListener('click', () => fn(el)));
    // Au toucher, pas au relâcher : deux coups rapprochés comptent bien deux fois.
    document.querySelector('[data-m07-tap]')?.addEventListener('pointerdown', e => { e.preventDefault(); if (trip.taps >= TAPS_MAX) return; trip.taps++; trip.tapped = true; rerender(); trip.tapped = false; });
    on('[data-m10-hand]', () => { if (trip.changed) return; trip.changed = true; rerender(); });
    on('[data-m07-clear]', () => { trip.taps = 0; rerender(); });
    on('[data-m07-check]', () => answer(trip.taps));
    on('[data-m07-flag]', el => {
      const item = findItem(mission, state.current.itemId), place = +el.dataset.m07Flag;
      if (place !== item.expected.place || item.automatic) answer({ place, choice: null });
      else { trip.place = place; rerender(); }
    });
    on('[data-m07-choice]', el => answer({ place: trip.place, choice: el.dataset.m07Choice }));
  }
  function bindPath() {
    document.querySelectorAll('[data-m06-cell]').forEach(el => el.addEventListener('click', () => touchCell(el.dataset.m06Cell)));
    document.querySelectorAll('[data-m06-arrow]').forEach(el => el.addEventListener('click', () => { const i = trip.arrows.indexOf(null); if (i < 0) return; trip.arrows[i] = el.dataset.m06Arrow; rerender(); }));
    document.querySelectorAll('[data-m06-slot]').forEach(el => el.addEventListener('click', () => { if (!trip.arrows[+el.dataset.m06Slot]) return; trip.arrows[+el.dataset.m06Slot] = null; rerender(); }));
    document.querySelector('[data-m06-go]')?.addEventListener('click', () => answer(findItem(mission, state.current.itemId).path_mode === 'build' ? [...trip.arrows] : [...trip.cells]));
    document.querySelector('[data-m06-hide]')?.addEventListener('click', () => { pair.hidden = true; rerender(); });
    playRun();
  }

  /* M08 : gestes dans mila-gestures-m08.mjs. */
  function bindShow() {
    const item = findItem(mission, state.current.itemId);
    if (!locked(state.current)) M08_GESTURES[item.mechanic_id]?.({ item, work: trip, rerender, answer, dragGhost, calm: reducedMotion() });
  }

  function bind(screen) {
    const on = (sel, fn) => document.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => fn(el, e)));
    if (screen === 'mila-intro' || (screen === 'mila-game' && !state)) { on('[data-m01-begin]', () => begin()); return; }
    if (screen === 'mila-complete') {
      on('[data-review-give]', el => giveCarrot(el));
      on('[data-m01-puzzle]', () => openPuzzle(mission.id));
      on('[data-m01-replay]', () => begin());
      return;
    }
    if (screen !== 'mila-game' || !state || state.finished) return;
    track();
    if (ui.justAwarded) { ui.justAwarded = false; playPieceAward(); }
    on('[data-m01-leave]', () => { drop(); show('mila-home'); });
    on('[data-m01-parent]', () => { drop(); show('mila-parent'); });
    on('[data-m01-retry]', () => retry());
    on('[data-m01-next]', () => next());
    on('[data-mila-alone]', el => { confirmAlone(state, el.dataset.milaAlone === 'true'); next(); });
    on('[data-m01-option]', el => {
      if (!state.current || locked(state.current)) return;
      answer(el.dataset.m01Option);
    });
    on('[data-m01-zone]', el => { if (state.current && !locked(state.current)) answer(el.dataset.m01Zone); });
    bindDrag();
    bindDistribute();
    bindPlaceTwo();
    bindBowls();
    bindPath();
    bindMagic();
    bindShow();
  }

  /* Un écran de jeu sans partie (rechargement de page) renvoie à l'introduction. */
  const handles = screen => ['mila-intro', 'mila-game', 'mila-complete'].includes(screen);
  const view = screen => !mission && !review ? '' : screen === 'mila-intro' || (screen === 'mila-game' && !state) ? introView() : screen === 'mila-game' ? gameView() : completeView();
  return { open, openReview, handles, view, bind, current: () => mission || review, leave: drop };
}
