import { bindPuzzlePieces } from '../puzzle-drag.mjs';
import { MISSION_05 } from './mission-05.mjs';

// Introduction et puzzle des missions 5 et suivantes. `config` décrit la mission ;
// sans lui, celle du stade.
const STADIUM={mission:MISSION_05,key:'m05',screen:'m5',title:'Le puzzle du stade',alt:'Captain Milo au stade',board:'stadium-puzzle-board'};
export function createStadiumShell({getProfile, save, setScreen, rerender, puzzleShapes, introView, startGame, config = STADIUM}) {
  const {mission, key, screen: prefix} = config;
  let puzzle = null;
  const show = screen => { setScreen(screen); rerender(); };
  const rewards = () => getProfile().rewards?.missions?.[key];
  const unlocked = () => mission.challenges.every(c => rewards()?.pieces?.includes(c.id));
  const openPuzzle = (replay = false) => {
    if (!unlocked()) return;
    puzzle = { replay, order: mission.challenges.map((_, i) => i).sort(() => Math.random() - .5), placed: [], selected: null };
    show(`${prefix}puzzle`);
  };
  const piece = s => `<button class="m2-puzzle-piece ${puzzle.placed.includes(s.id)?'placed':''}" data-stadium-piece="${s.id}" aria-label="Pièce de puzzle"><svg viewBox="${s.box}" aria-hidden="true"><defs><clipPath id="stadium-piece-${s.id}"><path d="${s.path}"/></clipPath></defs><image href="${mission.puzzleImage}" width="720" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#stadium-piece-${s.id})"/></svg></button>`;
  function view(screen) {
    if (screen === `${prefix}intro`) return introView();
    if (screen === `${prefix}pending`) return `<main class="setup"><button class="quiet-btn" data-stadium-home>← Missions</button><div class="setup-card"><h1>Mission en préparation</h1><p>Les défis ne sont pas encore disponibles.</p>${unlocked()?'<button class="primary" data-stadium-puzzle>Ouvrir le puzzle</button>':''}</div></main>`;
    if (screen !== `${prefix}puzzle` || !unlocked() || !puzzle) return '';
    if (rewards().puzzleCompleted && !puzzle.replay) return `<main class="puzzle-screen"><button class="quiet-btn" data-stadium-home>← Missions</button><h1>${config.title}</h1><figure class="completed-puzzle"><img src="${mission.puzzleImage}" alt="${config.alt}"/></figure><button class="primary" data-stadium-replay>Refaire le puzzle</button></main>`;
    const shapes = puzzleShapes(mission.challenges.length), half = Math.ceil(puzzle.order.length / 2);
    return `<main class="puzzle-screen"><button class="quiet-btn" data-stadium-home>← Missions</button><h1>${config.title}</h1><p>Replace les pièces pour retrouver l’histoire.</p><div class="puzzle-layout"><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(0,half).map(i=>piece(shapes[i])).join('')}</div><div class="puzzle-board ${config.board}"><svg class="puzzle-outlines" viewBox="0 0 720 400" aria-hidden="true">${shapes.map(s=>`<path d="${s.path}"/>`).join('')}</svg>${shapes.map(s=>`<div class="m2-puzzle-slot ${puzzle.placed.includes(s.id)?'filled':''}" data-stadium-slot="${s.id}" style="--piece-clip:${s.clip}"></div>`).join('')}</div><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(half).map(i=>piece(shapes[i])).join('')}</div></div><p class="small">Glisse une pièce, ou touche-la puis touche son contour.</p></main>`;
  }
  function bind(screen) {
    const on = (selector, action) => document.querySelector(selector)?.addEventListener('click', action);
    on('[data-stadium-home]', () => show('home'));
    if (screen === `${prefix}intro`) { on('#intro-back', () => show('home')); on('#intro-start', () => startGame ? startGame() : show(`${prefix}pending`)); }
    if (screen === `${prefix}pending`) on('[data-stadium-puzzle]', () => openPuzzle());
    if (screen !== `${prefix}puzzle` || !puzzle || !unlocked()) return;
    on('[data-stadium-replay]', () => openPuzzle(true));
    const place = (id, slot) => {
      if (String(id) !== slot.dataset.stadiumSlot || puzzle.placed.includes(+id)) return;
      puzzle.placed.push(+id); puzzle.selected = null;
      if (puzzle.placed.length === mission.challenges.length) { rewards().puzzleCompleted = true; save(getProfile()); puzzle.replay = false; }
      rerender();
    };
    bindPuzzlePieces({pieceSelector:'[data-stadium-piece]',slotSelector:'[data-stadium-slot]',pieceKey:'stadiumPiece',getSelected:()=>puzzle.selected,setSelected:id=>{puzzle.selected=id;},place});
  }
  return { view, bind, openPuzzle };
}
