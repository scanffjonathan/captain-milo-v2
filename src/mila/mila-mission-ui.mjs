// Écrans de jeu des missions Wonder Mila : introduction, défis (select_one et
// place), correction non punitive, interlude de pièce et fin de mission.
// Aucune lettre à lire pour l'enfant : pas de bouton A/a ni de police Lecture Milo.
import { resumeOrStart, startMissionSession, ensureCurrent, answerCurrent, retryCurrent, completeCurrent, markCurrentNotEvaluable, findItem, missionProgress, answerOf } from './mila-mission-session.mjs';
import { awardMilaPiece, missionRewards, isMissionComplete, MILA_GADGETS } from './mila-rewards.mjs';
import { scaledObjectSvg, sceneSvg, furnitureZones, boxSvg, chestSvg, sockSvg, objectSvg, introProvisionalSvg, m01IntroIsProvisional, M01_ASSET_FILES } from './missions/m01-art.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function createMissionScreens({ getProfile, save, show, rerender, milaFigure, openPuzzle }) {
  let mission = null, state = null, ui = { marks: {}, interlude: null, newGadget: null, flash: false };

  const resetUi = () => { ui.marks = {}; ui.flash = false; };

  function open(m) {
    mission = m;
    state = null; ui = { marks: {}, interlude: null, newGadget: null, flash: false };
    show('mila-intro');
  }

  function begin(restart = false) {
    const profile = getProfile();
    state = restart ? startMissionSession(profile, mission) : resumeOrStart(profile, mission).state;
    ensureCurrent(state, mission, { perChallenge: mission.itemsPerChallenge });
    save(); resetUi(); ui.interlude = null;
    show('mila-game');
  }

  function introView() {
    const saved = missionProgress(getProfile(), mission.id);
    const resumable = saved && !saved.finished;
    const art = M01_ASSET_FILES.introduction ? `<img class="m01-intro-art" src="${esc(M01_ASSET_FILES.introduction)}" alt="La chambre de Wonder Mila en désordre"/>` : `<div class="m01-intro-art">${introProvisionalSvg()}<img class="m01-intro-mila" src="./wonder-mila-standing.png" alt="Wonder Mila"/></div>`;
    return `<main class="mila-play mila-intro mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><div class="mila-intro-grid"><figure>${art}${m01IntroIsProvisional() ? '<figcaption class="small">Illustration provisoire, à remplacer.</figcaption>' : ''}</figure><section><p class="eyebrow">Mission ${esc(mission.number)}</p><h1>${esc(mission.title)}</h1><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${esc(mission.text.intro)}</p><div class="mila-intro-actions">${resumable ? '<button class="primary huge" data-m01-begin>Reprendre la mission</button><button class="quiet-btn" data-m01-restart>Recommencer depuis le début</button>' : '<button class="primary huge" data-m01-begin>C’est parti !</button>'}</div></section></div></main>`;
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

  function optionInner(item, option) {
    const ch = state.challenge.id;
    if (ch === 'D1') return `<span class="m01-d1-slot">${scaledObjectSvg(item.object, option.scale)}</span>`;
    if (ch === 'D2') return `<span class="m01-card-scene">${sceneSvg(item.furniture, option.relation, item.object)}</span>`;
    if (ch === 'D3') return `<span class="m01-box">${boxSvg(option.count, item.color, ui.marks[option.id] || [])}</span>`;
    if (ch === 'D6') return `<span class="m01-sock">${sockSvg(option.color, option.pattern)}</span>`;
    return esc(option.label);
  }

  function selectOneView(item, cur) {
    const options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    const model = item.model ? `<div class="m01-clothesline" aria-label="La chaussette modèle"><span class="m01-line"></span><span class="m01-peg"></span><span class="m01-sock m01-model">${sockSvg(item.model.color, item.model.pattern)}</span></div>` : '';
    const tag = state.challenge.id === 'D3' ? 'div role="button" tabindex="0"' : 'button';
    const close = state.challenge.id === 'D3' ? 'div' : 'button';
    return `${model}<div class="m01-options m01-${state.challenge.id.toLowerCase()} count-${options.length}">${options.map(o => `<${tag} class="m01-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="${esc(o.label)}" ${locked(cur) ? 'aria-disabled="true"' : ''}>${optionInner(item, o)}${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</${close}>`).join('')}</div>`;
  }

  function placeView(item, cur) {
    const last = cur.answers[cur.answers.length - 1];
    const shownZone = cur.phase === 'success' ? last.answer : ['correction', 'final'].includes(cur.phase) ? answerOf(item) : null;
    const reserve = `<div class="m01-reserve">${shownZone ? '' : `<button class="m01-draggable selected" data-m01-drag aria-label="Objet à placer">${objectSvg(item.object.id, item.object.color)}</button>`}</div>`;
    if (state.challenge.id === 'D5') {
      const chests = item.zones.map(z => {
        const here = shownZone === z.id;
        const cls = here ? (cur.phase === 'success' ? 'is-success' : 'is-correct-shown') : (['correction', 'final'].includes(cur.phase) && last?.answer === z.id ? 'is-tried' : '');
        return `<button class="m01-chest m01-zone ${cls}" data-m01-zone="${esc(z.id)}" aria-label="Coffre">${here ? `<span class="m01-in-chest">${objectSvg(item.object.id, item.object.color)}</span>` : ''}${chestSvg(z.chest, here)}${cls === 'is-success' ? star : ''}</button>`;
      }).join('');
      return `<div class="m01-place m01-d5">${reserve}<div class="m01-chests count-${item.zones.length}">${chests}</div></div>`;
    }
    const zones = furnitureZones(item.furniture, item.zones.map(z => z.id));
    const tried = ['correction', 'final'].includes(cur.phase) ? last?.answer : null;
    return `<div class="m01-place m01-d4">${reserve}<div class="m01-stage ${shownZone ? `shown ${cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}` : ''}">${sceneSvg(item.furniture, shownZone, item.object.id, item.object.color)}${zones.map(z => `<button class="m01-zone ${tried === z.id ? 'is-tried' : ''}" data-m01-zone="${esc(z.id)}" style="left:${z.left}%;top:${z.top}%;width:${z.width}%;height:${z.height}%" aria-label="Zone"></button>`).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  }

  function footer(item, cur) {
    if (ui.interlude) return '';
    if (cur.phase === 'success') return `<div class="m01-footer good"><p class="m01-cheer">Bravo !</p><button class="primary huge" data-m01-next>Continuer</button></div>`;
    if (cur.phase === 'correction') return `<div class="m01-footer"><p class="m01-parent-say"><b>Dites :</b> « ${esc(item.correction)} »</p><button class="primary huge" data-m01-retry>On réessaie</button></div>`;
    if (cur.phase === 'final') return `<div class="m01-footer"><p class="m01-parent-say"><b>Dites :</b> « ${esc(item.correction)} »</p><button class="primary huge" data-m01-next>Continuer</button></div>`;
    return '';
  }

  function progressDots() {
    return `<ol class="m01-dots" aria-label="Défis">${mission.challenges.map((c, i) => `<li class="${i < state.challengeIndex ? 'done' : i === state.challengeIndex ? 'now' : ''}" title="${esc(c.title)}"></li>`).join('')}</ol>`;
  }

  function interludeView() {
    const { challengeId, newPiece } = ui.interlude;
    const c = mission.challenges.find(x => x.id === challengeId);
    return `<div class="m01-interlude"><span class="m01-piece" aria-hidden="true">🧩</span><h2>Défi terminé !</h2><p>${newPiece ? 'Une nouvelle pièce de puzzle pour Wonder Mila !' : 'Tu as déjà gagné la pièce de ce défi. Bravo !'}</p><p class="small">${esc(c?.title || '')}</p><button class="primary huge" data-m01-continue>Continuer</button></div>`;
  }

  function gameView() {
    if (!state || (state.finished && !ui.interlude)) return completeView();
    if (ui.interlude || !state.current) return `<main class="mila-play mila-game mila-theme"><header class="m01-top"><button class="quiet-btn" data-m01-pause>⏸ Pause</button><div class="m01-title"><b>${esc(mission.title)}</b></div><span class="m01-mila happy">${milaFigure('m01-mila-figure')}</span></header><section class="m01-stage-wrap">${ui.interlude ? interludeView() : ''}</section></main>`;
    const cur = state.current;
    const item = findItem(mission, cur.itemId);
    const challenge = mission.challenges[state.challengeIndex];
    const ch = state.challenge;
    const firstOfChallenge = !ch.evaluated.length && !cur.demo;
    const happy = cur.phase === 'success';
    const body = ui.interlude ? interludeView() : item.mechanic_id === 'place' ? placeView(item, cur) : selectOneView(item, cur);
    return `<main class="mila-play mila-game mila-theme"><header class="m01-top"><button class="quiet-btn" data-m01-pause>⏸ Pause</button><div class="m01-title"><b>${esc(challenge.title)}</b>${progressDots()}<span class="m01-item-dots">${Array.from({ length: mission.itemsPerChallenge }, (_, i) => `<i class="${i < ch.evaluated.length ? 'done' : ''}"></i>`).join('')}</span></div><span class="m01-mila ${happy ? 'happy' : ''}">${milaFigure('m01-mila-figure')}</span></header>${ui.interlude ? '' : `<section class="m01-parent ${ui.flash ? 'flash' : ''}">${firstOfChallenge && challenge.transition ? `<p class="m01-transition">${esc(challenge.transition)}</p>` : ''}${cur.demo ? '<p class="m01-tag">Démonstration : montrez d’abord, l’enfant refait ensuite (non comptée).</p>' : ''}${item.parent_hint && cur.phase === 'first' ? `<p class="m01-tag">${esc(item.parent_hint)}</p>` : ''}<p class="m01-instruction"><span>Consigne à dire :</span> « ${esc(item.parent_instruction)} »</p><div class="m01-parent-actions"><button class="quiet-btn" data-m01-repeat>Répéter la consigne</button>${['first', 'retry'].includes(cur.phase) ? `<button class="quiet-btn" data-m01-skip>${cur.demo ? 'Passer la démonstration' : 'Non évaluable'}</button>` : ''}</div></section>`}<section class="m01-stage-wrap">${body}</section>${footer(item, cur)}</main>`;
  }

  function completeView() {
    const profile = getProfile();
    const r = missionRewards(profile, mission.id), total = mission.challenges.length, ready = isMissionComplete(profile, mission);
    const gadget = ui.newGadget ? MILA_GADGETS[ui.newGadget] : null;
    return `<main class="mila-play mila-complete mila-theme"><div class="m01-complete-grid"><div class="m01-complete-mila">${milaFigure('m01-mila-figure')}</div><section><h1>Mission terminée !</h1><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${esc(mission.text.end)}</p><p class="m01-pieces">🧩 ${r.pieces.length}/${total} pièces</p>${gadget ? `<div class="m01-gadget-won">${gadget.art}<span>Nouveau gadget : <b>${esc(gadget.name)}</b> ! Il t’attend dans le repaire.</span></div>` : ''}<div class="mila-intro-actions">${ready ? `<button class="primary huge" data-m01-puzzle>${r.puzzleCompleted ? 'Revoir le puzzle' : 'Faire le puzzle'}</button>` : ''}<button class="quiet-btn" data-mila-home>Retour aux missions</button><button class="quiet-btn" data-m01-replay>Rejouer la mission</button></div><details class="m01-real"><summary>Pour prolonger à la maison (parent)</summary><ul>${mission.text.realLife.map(t => `<li>${esc(t)}</li>`).join('')}</ul></details></section></div></main>`;
  }

  /* ---------- Actions ---------- */
  function answer(value) {
    const res = answerCurrent(state, mission, value);
    if (res.ignored) return;
    save(); rerender();
  }

  function next() {
    const profile = getProfile();
    const result = completeCurrent(state, profile, mission, { perChallenge: mission.itemsPerChallenge });
    if (!result) return;
    resetUi();
    if (result.challengeDone) {
      const before = { ...profile.rewards.equipment };
      const newPiece = awardMilaPiece(profile, mission, result.challengeId);
      const gained = Object.keys(profile.rewards.equipment).find(id => profile.rewards.equipment[id] && !before[id]);
      if (gained) { ui.newGadget = gained; profile.rewards.equipped[gained] = true; }
      ui.interlude = { challengeId: result.challengeId, newPiece };
    }
    if (!state.finished && !ui.interlude) ensureCurrent(state, mission, { perChallenge: mission.itemsPerChallenge });
    save();
    if (state.finished && !ui.interlude) show('mila-complete'); else rerender();
  }

  function continueAfterInterlude() {
    ui.interlude = null;
    if (state.finished) { show('mila-complete'); return; }
    ensureCurrent(state, mission, { perChallenge: mission.itemsPerChallenge });
    save(); rerender();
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
          ghost = obj.cloneNode(true); ghost.classList.add('m01-ghost'); document.body.appendChild(ghost);
          obj.classList.add('dragging');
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

  function bind(screen) {
    const on = (sel, fn) => document.querySelectorAll(sel).forEach(el => el.addEventListener('click', e => fn(el, e)));
    if (screen === 'mila-intro') { on('[data-m01-begin]', () => begin(false)); on('[data-m01-restart]', () => begin(true)); return; }
    if (screen === 'mila-complete') {
      on('[data-m01-puzzle]', () => openPuzzle(mission.id));
      on('[data-m01-replay]', () => { ui.newGadget = null; begin(true); });
      return;
    }
    if (screen !== 'mila-game' || !state) return;
    on('[data-m01-pause]', () => show('mila-home'));
    on('[data-m01-repeat]', () => { ui.flash = true; rerender(); setTimeout(() => { ui.flash = false; document.querySelector('.m01-parent')?.classList.remove('flash'); }, 900); });
    on('[data-m01-skip]', () => { markCurrentNotEvaluable(state, getProfile(), mission); resetUi(); ensureCurrent(state, mission, { perChallenge: mission.itemsPerChallenge }); save(); rerender(); });
    on('[data-m01-retry]', () => { retryCurrent(state); save(); rerender(); });
    on('[data-m01-next]', () => next());
    on('[data-m01-continue]', () => continueAfterInterlude());
    on('[data-m01-option]', (el, e) => {
      if (!state.current || locked(state.current)) return;
      const ball = e.target.closest?.('[data-ball]');
      if (ball) { // marquer une balle aide à compter, sans répondre
        const id = el.dataset.m01Option, i = +ball.dataset.ball;
        ui.marks[id] ||= [];
        if (!ui.marks[id].includes(i)) { ui.marks[id].push(i); rerender(); }
        return;
      }
      answer(el.dataset.m01Option);
    });
    on('[data-m01-zone]', el => { if (state.current && !locked(state.current)) answer(el.dataset.m01Zone); });
    bindDrag();
  }

  const handles = screen => ['mila-intro', 'mila-game', 'mila-complete'].includes(screen);
  const view = screen => !mission ? '' : screen === 'mila-intro' ? introView() : screen === 'mila-game' ? gameView() : completeView();
  return { open, handles, view, bind, current: () => mission };
}
