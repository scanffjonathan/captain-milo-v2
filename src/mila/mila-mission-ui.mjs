// Écrans de jeu des missions Wonder Mila : introduction, défis (select_one et
// place), correction non punitive et fin de mission. Mise en page reprise de
// Captain Milo (compteur de défi, pièces, course vers l'objectif, héroïne à
// gauche qui réagit). Pas de pause ni de reprise : une mission quittée est
// recommencée (règles Mila v1.3) ; les pièces déjà gagnées restent acquises.
// Aucune lettre à lire pour l'enfant : pas de bouton A/a ni de police Lecture Milo.
// Le rendu propre à chaque mission (cartes, scènes, zones) vient de `mission.view`.
import { startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, findItem, answerOf, itemsFor } from './mila-mission-session.mjs';
import { createItemClock, milaInterruption } from '../feedback/item-trace.mjs';
import { addInterruption, addObservation, newId, PARENT_HELP } from '../feedback/observations.mjs';
import { mountObservationButton } from '../feedback/observation-ui.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, MILA_GADGETS } from './mila-rewards.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createMissionScreens({ getProfile, save, show, rerender, milaFigure, openPuzzle }) {
  let mission = null, state = null, ui = { justAwarded: false, newGadget: null };
  /* Répartition en cours (distribute) : rien n'est enregistré avant la coche. */
  let work = { itemId: null, counts: {}, selected: null };
  /* Consigne double (place_two) ou rangement (order) en cours : idem, positions modifiables à volonté. */
  let pair = { itemId: null, placements: {}, selected: null };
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
    if (mission && profile.progress?.[mission.id]) { delete profile.progress[mission.id]; save(); }
    state = null;
  }

  function open(m) {
    mission = m; state = null; ui = { justAwarded: false, newGadget: null };
    show('mila-intro');
  }

  function begin() {
    state = startMissionSession(getProfile(), mission);
    work.itemId = null; pair.itemId = null;
    ensureCurrent(state, mission, per());
    save(); resetUi();
    show('mila-game');
  }

  function introView() {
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
  function selectOneView(item, cur) { return mission.view.selectOne(item, cur, ctx()); }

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
  const orderAnswer = item => item.cards.map((_, i) => item.cards.find(c => pair.placements[c.id] === slotId(i))?.id ?? null);
  function orderView(item, cur) {
    if (pair.itemId !== item.item_id) freshOrder(item);
    return mission.view.order(item, cur, ctx({ work: pair, row: orderAnswer(item), slotId }));
  }

  const parentNote = html => `<details class="parent-note" open><summary>👨‍👩‍👧 Pour l’adulte</summary>${html}</details>`;

  function feedback(item, cur) {
    const said = mission.view.correctionText?.(item, cur) || item.correction;
    const fly = ui.justAwarded ? '<span class="puzzle-fly" aria-hidden="true">🧩</span>' : '';
    if (cur.phase === 'success') return `${fly}<div class="feedback-message success"><p>Bravo !</p></div><button class="primary" data-m01-next>Continuer ➜</button>`;
    if (cur.phase === 'correction') return `<div class="feedback-message try"><p>Regardons ensemble.</p><p class="m01-parent-say">« ${esc(said)} »</p></div><button class="primary" data-m01-retry>On réessaie</button>`;
    if (cur.phase === 'final') return `${fly}<div class="feedback-message try"><p>Regardons ensemble.</p><p class="m01-parent-say">« ${esc(said)} »</p></div><button class="primary" data-m01-next>Continuer ➜</button>`;
    return '';
  }

  /* L'item résolu est-il le dernier du défi ? La pièce est alors gagnée tout de
     suite (défi terminé, même après correction), comme l'animation de Milo. */
  function awardIfChallengeDone(cur) {
    if (cur.demo || !['success', 'final'].includes(cur.phase)) return;
    if (state.challenge.evaluated.length + 1 < itemsNow()) return;
    const profile = getProfile();
    const before = { ...profile.rewards.equipment };
    ui.justAwarded = awardMilaPiece(profile, mission, state.challenge.id);
    const gained = Object.keys(profile.rewards.equipment).find(id => profile.rewards.equipment[id] && !before[id]);
    // Gagné mais pas porté : l'enfant l'équipe elle-même dans le repaire (choix du créateur).
    if (gained) ui.newGadget = gained;
  }

  function header() {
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
    const notes = `<p>« ${esc(item.parent_instruction)} »</p>`;
    const body = item.mechanic_id === 'place' ? placeView(item, cur) : item.mechanic_id === 'distribute' ? distributeView(item, cur) : item.mechanic_id === 'place_two' ? placeTwoView(item, cur) : item.mechanic_id === 'order' ? orderView(item, cur) : selectOneView(item, cur);
    return `<main class="game-shell m2-shell zoo-shell island-shell mila-shell ${esc(mission.id)}">${header()}<aside class="exercise-milo exercise-mila ${mood}">${milaFigure('m01-side-mila', mood === 'neutral' ? 'standing' : mood)}</aside><section class="challenge zoo-challenge mila-challenge"><h2 class="zoo-title">${esc(challenge.title)}</h2>${parentNote(notes)}<div class="m01-stage-wrap">${body}</div><div class="m01-feedback">${feedback(item, cur)}</div></section></main>`;
  }

  function completeView() {
    const profile = getProfile();
    const r = missionRewards(profile, mission.id), total = mission.challenges.length, ready = isMissionComplete(profile, mission);
    const gadget = ui.newGadget ? MILA_GADGETS[ui.newGadget] : null;
    return `<main class="mila-play mila-complete mila-theme"><div class="m01-complete-grid"><div class="m01-complete-mila">${milaFigure('m01-mila-figure')}</div><section><h1>Mission terminée !</h1><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${esc(mission.text.end)}</p><p class="m01-pieces">🧩 ${r.pieces.length}/${total} pièces</p>${gadget ? `<div class="m01-gadget-won">${gadget.closetArt || gadget.art}<span>Nouveau gadget : <b>${esc(gadget.name)}</b> ! Il t’attend dans le repaire.</span></div>` : ''}<div class="mila-intro-actions">${ready ? `<button class="primary huge" data-m01-puzzle>${r.puzzleCompleted ? 'Revoir le puzzle' : 'Faire le puzzle'}</button>` : ''}<button class="quiet-btn" data-mila-home>Retour aux missions</button><button class="quiet-btn" data-m01-replay>Rejouer la mission</button></div><details class="m01-real"><summary>Pour prolonger à la maison (parent)</summary><ul>${mission.text.realLife.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details></section></div></main>`;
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
    save(); rerender();
  }

  function next() {
    const result = completeCurrent(state, getProfile(), mission, per());
    if (!result) return;
    resetUi();
    work.itemId = null; pair.itemId = null;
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
      moveObject('reserve', dest.dataset.m03Dest); rerender();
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
    if (!document.querySelector('[data-m04-check]')) return;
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
          rerender();
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      });
    });
    const drop = zone => { if (blocked() || !pair.selected) return; moveAnimal(pair.selected, zone); rerender(); };
    document.querySelectorAll('[data-m04-zone]').forEach(el => el.addEventListener('click', () => drop(el.dataset.m04Zone)));
    document.querySelector('[data-m04-reserve]').addEventListener('click', () => drop(null));
    document.querySelector('[data-m04-check]').addEventListener('click', () => { if (blocked()) return; const item = findItem(mission, state.current.itemId); answer(item.mechanic_id === 'order' ? orderAnswer(item) : { ...pair.placements }); });
  }

  function bind(screen) {
    const on = (sel, fn) => document.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => fn(el, e)));
    if (screen === 'mila-intro' || (screen === 'mila-game' && !state)) { on('[data-m01-begin]', () => begin()); return; }
    if (screen === 'mila-complete') {
      on('[data-m01-puzzle]', () => openPuzzle(mission.id));
      on('[data-m01-replay]', () => { ui.newGadget = null; begin(); });
      return;
    }
    if (screen !== 'mila-game' || !state || state.finished) return;
    track();
    on('[data-m01-leave]', () => { drop(); show('mila-home'); });
    on('[data-m01-parent]', () => { drop(); show('mila-parent'); });
    on('[data-m01-retry]', () => retry());
    on('[data-m01-next]', () => next());
    on('[data-m01-option]', el => {
      if (!state.current || locked(state.current)) return;
      answer(el.dataset.m01Option);
    });
    on('[data-m01-zone]', el => { if (state.current && !locked(state.current)) answer(el.dataset.m01Zone); });
    bindDrag();
    bindDistribute();
    bindPlaceTwo();
  }

  /* Un écran de jeu sans partie (rechargement de page) renvoie à l'introduction. */
  const handles = screen => ['mila-intro', 'mila-game', 'mila-complete'].includes(screen);
  const view = screen => !mission ? '' : screen === 'mila-intro' || (screen === 'mila-game' && !state) ? introView() : screen === 'mila-game' ? gameView() : completeView();
  return { open, handles, view, bind, current: () => mission, leave: drop };
}
