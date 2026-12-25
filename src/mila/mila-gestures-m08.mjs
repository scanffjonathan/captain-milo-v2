// Gestes de la mission 08 : suites à remplir, défilé, rideau. Glisser, ou toucher
// l'objet puis sa destination ; rien n'est enregistré avant la réponse. `work` est
// l'état de travail de l'item affiché (mila-mission-ui.mjs).
let suppressUntil = 0;
const blocked = () => Date.now() < suppressUntil;
const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
const under = (x, y, selector) => document.elementsFromPoint(x, y).map(el => el.closest(selector)).find(Boolean) || null;

function draggable(el, { ghostClass, dragGhost, move = () => {}, drop }) {
  el.addEventListener('pointerdown', e => {
    e.preventDefault();
    const startX = e.clientX, startY = e.clientY;
    let ghost = null;
    const moving = ev => {
      if (!ghost && Math.hypot(ev.clientX - startX, ev.clientY - startY) > 8) ghost = dragGhost(el, ghostClass);
      if (ghost) { ghost.style.left = `${ev.clientX}px`; ghost.style.top = `${ev.clientY}px`; move(ev.clientX, ev.clientY); }
    };
    const up = ev => {
      ['pointermove', 'pointerup', 'pointercancel'].forEach((type, i) => window.removeEventListener(type, i ? up : moving));
      if (!ghost) return;
      ghost.remove(); el.classList.remove('dragging');
      suppressUntil = Date.now() + 350;
      drop(ev.clientX, ev.clientY);
    };
    window.addEventListener('pointermove', moving); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
}

/* Suite : l'élément choisi le reste, il peut servir plusieurs fois. */
function bindFill({ work, rerender, answer, dragGhost }) {
  each('[data-m08-drag]', el => {
    const id = el.dataset.m08Drag, from = el.dataset.m08From;
    if (from === undefined) el.addEventListener('click', () => { if (blocked()) return; work.selected = work.selected === id ? null : id; rerender(); });
    draggable(el, { ghostClass: 'm08-ghost', dragGhost, drop: (x, y) => {
      const slot = under(x, y, '[data-m08-slot]')?.dataset.m08Slot;
      if (from !== undefined && slot !== from) work.fill[from] = slot === undefined ? null : work.fill[slot];
      if (slot !== undefined) work.fill[slot] = id;
      rerender();
    } });
  });
  each('[data-m08-slot]', el => el.addEventListener('click', () => {
    if (blocked()) return;
    const at = el.dataset.m08Slot;
    // Toucher une place : l'élément choisi s'y pose ; sinon, ce qui s'y trouve repart.
    work.fill[at] = work.selected && work.fill[at] !== work.selected ? work.selected : null;
    rerender();
  }));
  document.querySelector('[data-m08-check]')?.addEventListener('click', () => { if (!blocked()) answer([...work.fill]); });
}

/* Défilé : la place est l'intervalle le plus proche du doigt, entre les autres animaux. */
function bindParade({ work, rerender, answer, dragGhost }) {
  const row = document.querySelector('[data-m08-row]'), others = id => [...row.querySelectorAll('[data-m08-card]')].filter(el => el.dataset.m08Late !== id);
  const gapAt = (id, x) => others(id).filter(el => { const b = el.getBoundingClientRect(); return b.left + b.width / 2 < x; }).length;
  const put = (id, x) => { const at = gapAt(id, x), rest = work.order.filter(other => other !== id); rest.splice(at, 0, id); work.order = rest; work.selected = null; };
  const clearMark = () => each('.m08-gap', el => el.remove());
  /* Pendant le glissé seulement : un trait montre où l'animal va entrer. */
  const mark = (id, x, y) => {
    clearMark();
    if (!under(x, y, '[data-m08-row]')) return;
    const list = others(id), at = gapAt(id, x), home = row.getBoundingClientRect(), before = list[at - 1]?.getBoundingClientRect().right, after = list[at]?.getBoundingClientRect().left;
    const left = before === undefined ? after - 9 : after === undefined ? before + 9 : (before + after) / 2, bar = document.createElement('i');
    bar.className = 'm08-gap'; bar.style.left = `${left - home.left}px`; row.appendChild(bar);
  };
  each('[data-m08-late]', el => {
    const id = el.dataset.m08Late;
    el.addEventListener('click', e => { if (blocked()) return; if (work.selected && work.selected !== id && work.order.includes(id)) return; e.stopPropagation(); work.selected = work.selected === id ? null : id; rerender(); });
    draggable(el, { ghostClass: 'm08-ghost', dragGhost, move: (x, y) => mark(id, x, y), drop: (x, y) => {
      clearMark();
      if (under(x, y, '[data-m08-row]')) put(id, x); else if (under(x, y, '[data-m08-bench]')) work.order = work.order.filter(other => other !== id);
      rerender();
    } });
  });
  row.addEventListener('click', e => { if (blocked() || !work.selected) return; put(work.selected, e.clientX); rerender(); });
  document.querySelector('[data-m08-check]')?.addEventListener('click', () => { if (!blocked()) answer([...work.order]); });
}

const CLOSING = 700;
function bindCurtain({ item, work, rerender, answer, calm }) {
  each('[data-m08-curtain]', el => el.addEventListener('click', () => {
    const stage = document.querySelector('[data-m08-stage]');
    if (stage.classList.contains('is-closing')) return;
    stage.classList.add('is-closing');
    // Quitter pendant la fermeture : la scène n'est plus dans la page, rien ne change.
    setTimeout(() => {
      if (!stage.isConnected || work.itemId !== item.item_id) return;
      work.hidden = true; work.opening = !calm; rerender(); work.opening = false;
    }, calm ? 0 : CLOSING);
  }));
  each('[data-m08-pick]', el => el.addEventListener('click', () => {
    const who = el.dataset.m08Pick;
    if (item.gone.length === 1) { answer([who]); return; }
    // Deux disparus : un troisième choix remplace le plus ancien.
    work.picked = work.picked.includes(who) ? work.picked.filter(x => x !== who) : [...work.picked, who].slice(-item.gone.length);
    rerender();
  }));
  document.querySelector('[data-m08-check]')?.addEventListener('click', () => answer([...work.picked]));
}

export const M08_GESTURES = { fill_row: bindFill, insert: bindParade, vanish: bindCurtain };
