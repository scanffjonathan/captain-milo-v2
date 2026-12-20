import { MISSION_05 } from './mission-05.mjs';

// Prévisualisation de développement uniquement : aucune création de session ni de pièce.
export function createStadiumShell({getProfile, save, setScreen, rerender, puzzleShapes, introView, startGame}) {
  let puzzle = null;
  const show = screen => { setScreen(screen); rerender(); };
  const rewards = () => getProfile().rewards?.missions?.m05;
  const unlocked = () => MISSION_05.challenges.every(c => rewards()?.pieces?.includes(c.id));
  const openPuzzle = (replay = false) => {
    if (!unlocked()) return;
    puzzle = { replay, order: MISSION_05.challenges.map((_, i) => i).sort(() => Math.random() - .5), placed: [], selected: null };
    show('m5puzzle');
  };
  const piece = s => `<button draggable="true" class="m2-puzzle-piece" data-stadium-piece="${s.id}" aria-label="Pièce de puzzle"><svg viewBox="${s.box}" aria-hidden="true"><defs><clipPath id="stadium-piece-${s.id}"><path d="${s.path}"/></clipPath></defs><image href="${MISSION_05.puzzleImage}" width="720" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#stadium-piece-${s.id})"/></svg></button>`;
  function view(screen) {
    if (screen === 'm5intro') return introView();
    if (screen === 'm5pending') return `<main class="setup"><button class="quiet-btn" data-stadium-home>← Missions</button><div class="setup-card"><h1>Mission en préparation</h1><p>Les défis du stade ne sont pas encore disponibles.</p>${unlocked()?'<button class="primary" data-stadium-puzzle>Ouvrir le puzzle</button>':''}</div></main>`;
    if (screen !== 'm5puzzle' || !unlocked() || !puzzle) return '';
    if (rewards().puzzleCompleted && !puzzle.replay) return `<main class="puzzle-screen"><button class="quiet-btn" data-stadium-home>← Missions</button><h1>Le puzzle du stade</h1><figure class="completed-puzzle"><img src="${MISSION_05.puzzleImage}" alt="Captain Milo au stade"/></figure><button class="primary" data-stadium-replay>Refaire le puzzle</button></main>`;
    const shapes = puzzleShapes(MISSION_05.challenges.length), half = Math.ceil(puzzle.order.length / 2);
    return `<main class="puzzle-screen"><button class="quiet-btn" data-stadium-home>← Missions</button><h1>Le puzzle du stade</h1><p>Replace les pièces pour retrouver l’histoire.</p><div class="puzzle-layout"><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(0,half).map(i=>piece(shapes[i])).join('')}</div><div class="puzzle-board stadium-puzzle-board"><svg class="puzzle-outlines" viewBox="0 0 720 400" aria-hidden="true">${shapes.map(s=>`<path d="${s.path}"/>`).join('')}</svg>${shapes.map(s=>`<div class="m2-puzzle-slot ${puzzle.placed.includes(s.id)?'filled':''}" data-stadium-slot="${s.id}" style="--piece-clip:${s.clip}"></div>`).join('')}</div><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(half).map(i=>piece(shapes[i])).join('')}</div></div><p class="small">Glisse une pièce, ou touche-la puis touche son contour.</p></main>`;
  }
  function bind(screen) {
    const on = (selector, action) => document.querySelector(selector)?.addEventListener('click', action);
    on('[data-stadium-home]', () => show('home'));
    if (screen === 'm5intro') { on('#intro-back', () => show('home')); on('#intro-start', () => startGame ? startGame() : show('m5pending')); }
    if (screen === 'm5pending') on('[data-stadium-puzzle]', () => openPuzzle());
    if (screen !== 'm5puzzle' || !puzzle || !unlocked()) return;
    on('[data-stadium-replay]', () => openPuzzle(true));
    const place = (id, slot) => {
      if (String(id) !== slot.dataset.stadiumSlot || puzzle.placed.includes(+id)) return;
      puzzle.placed.push(+id); puzzle.order = puzzle.order.filter(i => i !== +id); puzzle.selected = null;
      if (puzzle.placed.length === MISSION_05.challenges.length) { rewards().puzzleCompleted = true; save(getProfile()); puzzle.replay = false; }
      rerender();
    };
    document.querySelectorAll('[data-stadium-piece]').forEach(el => {
      el.addEventListener('click', () => { puzzle.selected = el.dataset.stadiumPiece; document.querySelectorAll('[data-stadium-piece]').forEach(x=>x.classList.toggle('selected', x === el)); });
      el.addEventListener('dragstart', e => e.dataTransfer.setData('stadium-piece', el.dataset.stadiumPiece));
    });
    document.querySelectorAll('[data-stadium-slot]').forEach(el => {
      el.addEventListener('click', () => { if (puzzle.selected !== null) place(puzzle.selected, el); });
      el.addEventListener('dragover', e => e.preventDefault());
      el.addEventListener('drop', e => { e.preventDefault(); place(e.dataTransfer.getData('stadium-piece'), el); });
    });
  }
  return { view, bind, openPuzzle };
}
