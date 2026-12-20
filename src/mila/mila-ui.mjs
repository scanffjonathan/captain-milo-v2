import { MILA_GADGETS, MILA_MISSIONS, loadMilaProfile, saveMilaProfile, missionRewards, pieceCount, isMissionComplete, toggleMilaGadget, completeMilaPuzzle } from './mila-rewards.mjs';
import { setMilaFirstName, setMilaDeclaration, MILA_FIRST_NAME_MAX } from './mila-profile.mjs';
import { DECLARATION_STATUSES, DECLARATION_LABELS } from './mila-notions.mjs';
import './mila.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Écrans : 'portal' (choix du héros), 'mila-home', 'mila-lair', 'mila-puzzle', 'mila-parent'. */
export function createMilaSpace({ setScreen, rerender, puzzleShapes, miloFigure, startMission = () => {}, missions = MILA_MISSIONS }) {
  let profile = loadMilaProfile();
  let puzzle = null;
  let parentNotice = '';
  const save = () => saveMilaProfile(profile);
  const show = screen => { setScreen(screen); rerender(); };
  const rewards = () => profile.rewards;
  const owned = () => Object.keys(MILA_GADGETS).filter(id => rewards().equipment[id]);

  function milaFigure(extraClass = '') {
    const worn = owned().filter(id => rewards().equipped[id]);
    const layer = where => worn.filter(id => MILA_GADGETS[id].layer === where).map(id => `<div class="${MILA_GADGETS[id].className}">${MILA_GADGETS[id].art}</div>`).join('');
    return `<span class="mila-figure ${extraClass}">${layer('back')}<img class="equipment-mila" src="./wonder-mila-standing.png" alt="Wonder Mila équipée"/>${layer('front')}</span>`;
  }

  const portalView = () => `<main class="hero-portal"><button class="portal-hero portal-milo" id="portal-milo" aria-label="Entrer dans l’univers de Captain Milo">${miloFigure()}<span class="portal-name">Captain Milo</span></button><button class="portal-hero portal-mila" id="portal-mila" aria-label="Entrer dans l’univers de Wonder Mila">${milaFigure('portal-mila-figure')}<span class="portal-name">Wonder Mila</span></button></main>`;

  function missionEntry(mission) {
    const r = missionRewards(profile, mission.id), total = pieceCount(mission), ready = isMissionComplete(profile, mission);
    return `<article class="mission-entry mila-mission"><img src="${esc(mission.puzzleImage)}" alt="${esc(mission.puzzleAlt || mission.title)}"/><div><p class="eyebrow">Mission ${esc(mission.number || '')}</p><h2>${esc(mission.title)}</h2><p>${esc(mission.summary || '')}</p><div class="mission-reward"><span>🧩 ${r.pieces.length}/${total} pièces</span>${ready ? `<button class="puzzle-link" data-mila-puzzle="${esc(mission.id)}">${r.puzzleCompleted ? 'Revoir le puzzle' : 'Ouvrir le puzzle'}</button>` : '<span class="locked">Puzzle à compléter</span>'}</div></div><button class="play-triangle" data-mila-play="${esc(mission.id)}" aria-label="Jouer la mission ${esc(mission.title)}">▶</button></article>`;
  }

  const homeView = () => `<main class="home hub home-split mila-theme"><button class="hero-home home-milo-col mila-col" id="mila-lair" aria-label="Repaire de Wonder Mila : voir son équipement">${milaFigure('home-milo-figure')}<span class="small hero-tip">Touche Mila pour entrer dans son repaire.</span></button><div class="home-main"><nav><button class="quiet-btn" data-portal>← Héros</button><span class="brand">★ Wonder Mila</span><button class="quiet-btn mila-parent-link" data-mila-parent>Espace parent</button></nav><section class="hub-intro"><div class="hub-copy"><h1>Wonder Mila</h1><p>${profile.child.firstName ? `Bonjour ${esc(profile.child.firstName)} ! ` : ''}Une petite super-héroïne qui part à l’aventure avec toi !</p></div><div class="milo-choreo mila-choreo" aria-label="Wonder Mila court, fait un salto, puis vole"><span class="choreo-road"></span><img class="mila-move" src="./wonder-mila-standing.png" alt=""/></div></section><section class="mission-list">${missions.length ? missions.map(missionEntry).join('') : '<article class="mission-entry mila-soon"><span class="mila-soon-star" aria-hidden="true">★</span><div><p class="eyebrow">Bientôt</p><h2>Les missions de Mila arrivent</h2><p>Wonder Mila prépare ses premières aventures. Reviens bientôt !</p></div></article>'}</section></div></main>`;

  function lairView() {
    const shelfItems = owned().map(id => { const g = MILA_GADGETS[id]; return `<button class="closet-gadget ${rewards().equipped[id] ? 'equipped' : ''}" data-mila-gadget="${id}" aria-pressed="${!!rewards().equipped[id]}">${g.closetArt || g.art}<span>${esc(g.name)}</span></button>`; }).join('');
    const done = missions.filter(m => missionRewards(profile, m.id).puzzleCompleted);
    const gallery = done.length ? `<section class="puzzle-gallery"><h2>Histoires retrouvées</h2>${done.map(m => `<button class="memory-card" data-mila-puzzle="${esc(m.id)}"><img src="${esc(m.puzzleImage)}" alt="${esc(m.puzzleAlt || m.title)}"/><span>Mission ${esc(m.number || '')} — ${esc(m.title)}</span></button>`).join('')}</section>` : '';
    return `<main class="equipment mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le repaire de Mila</h1><p class="small">${shelfItems ? 'Touche un gadget gagné pour équiper Mila.' : 'Les gadgets gagnés pendant les missions apparaîtront dans l’armoire.'}</p><div class="lair-layout"><div class="milo-display">${milaFigure()}</div><div class="secret-closet"><h2>Armoire secrète</h2><div class="closet-shelf"></div><div class="closet-shelf"></div><div class="closet-shelf"></div><div class="closet-shelf"></div><div class="closet-shelf">${shelfItems}</div></div></div>${gallery}</main>`;
  }

  /* Réglages parent : prénom facultatif et profil déclaré, séparé des observations. */
  function parentView() {
    const rows = Object.entries(profile.declarations).map(([key, d]) => `<div class="choice mila-declaration"><b>${esc(d.label)}</b>${DECLARATION_STATUSES.map(status => `<button class="${d.status === status ? 'selected' : ''}" data-mila-declare="${esc(key)}:${status}" aria-pressed="${d.status === status}">${DECLARATION_LABELS[status]}</button>`).join('')}</div>`).join('');
    return `<main class="setup mila-theme mila-parent"><button class="quiet-btn" data-mila-home>← Missions</button><div class="setup-card"><h1>Espace parent</h1><form class="mila-name-form" id="mila-name-form"><label for="mila-first-name">Prénom de l’enfant (facultatif)</label><div><input id="mila-first-name" maxlength="${MILA_FIRST_NAME_MAX}" autocomplete="off" value="${esc(profile.child.firstName)}"/><button class="primary" type="submit">Enregistrer</button></div><p class="small" role="status">${esc(parentNotice)}</p></form><h2>Ce que l’enfant connaît déjà, selon vous</h2><p class="small">Ces déclarations guident le choix des activités. Elles restent séparées des observations faites pendant le jeu et ne comptent jamais comme des réussites.</p>${rows}</div></main>`;
  }

  function openPuzzle(missionId, replay = false) {
    const mission = missions.find(m => m.id === missionId);
    if (!mission || !isMissionComplete(profile, mission)) return;
    puzzle = { mission, replay, order: shuffle(Array.from({ length: pieceCount(mission) }, (_, i) => i)), placed: [], selected: null };
    show('mila-puzzle');
  }

  function puzzleView() {
    const { mission } = puzzle, total = pieceCount(mission), shapes = puzzleShapes(total), img = esc(mission.puzzleImage);
    if (missionRewards(profile, mission.id).puzzleCompleted && !puzzle.replay) return `<main class="puzzle-screen mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le puzzle de ${esc(mission.title)}</h1><p>Histoire retrouvée !</p><figure class="completed-puzzle"><img src="${img}" alt="${esc(mission.puzzleAlt || mission.title)}"/></figure><button class="primary" data-mila-replay>Refaire le puzzle</button></main>`;
    const piece = s => `<button draggable="true" class="m2-puzzle-piece ${String(puzzle.selected) === String(s.id) ? 'selected' : ''}" data-mila-piece="${s.id}" aria-label="Pièce de puzzle"><svg viewBox="${s.box}" aria-hidden="true"><defs><clipPath id="mila-piece-${s.id}"><path d="${s.path}"/></clipPath></defs><image href="${img}" width="720" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#mila-piece-${s.id})"/></svg></button>`;
    const half = Math.ceil(puzzle.order.length / 2);
    return `<main class="puzzle-screen mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le puzzle de ${esc(mission.title)}</h1><p>Replace les pièces pour retrouver l’histoire.</p><div class="puzzle-layout"><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(0, half).map(i => piece(shapes[i])).join('')}</div><div class="puzzle-board mila-puzzle-board" style="--mila-puzzle:url('${img}')"><svg class="puzzle-outlines" viewBox="0 0 720 400" aria-hidden="true">${shapes.map(s => `<path d="${s.path}"/>`).join('')}</svg>${shapes.map(s => `<div class="m2-puzzle-slot ${puzzle.placed.includes(s.id) ? 'filled' : ''}" data-mila-slot="${s.id}" style="--piece-clip:${s.clip}"></div>`).join('')}</div><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(half).map(i => piece(shapes[i])).join('')}</div></div><p class="small">Glisse une pièce, ou touche-la puis touche son contour.</p></main>`;
  }

  const handles = screen => screen === 'portal' || screen.startsWith('mila-');
  const view = screen => screen === 'portal' ? portalView() : screen === 'mila-home' ? homeView() : screen === 'mila-lair' ? lairView() : screen === 'mila-parent' ? parentView() : screen === 'mila-puzzle' && puzzle ? puzzleView() : homeView();
  const on = (selector, fn) => document.querySelectorAll(selector).forEach(el => el.addEventListener('click', () => fn(el)));

  function bind(screen) {
    on('[data-portal]', () => show('portal'));
    on('[data-mila-home]', () => show('mila-home'));
    on('#portal-milo', () => show('home'));
    on('#portal-mila', () => show('mila-home'));
    on('#mila-lair', () => show('mila-lair'));
    on('[data-mila-parent]', () => { parentNotice = ''; show('mila-parent'); });
    on('[data-mila-declare]', el => { const [key, status] = el.dataset.milaDeclare.split(':'); if (setMilaDeclaration(profile, key, status)) { const top = document.querySelector('.mila-parent .setup-card')?.scrollTop || 0; save(); rerender(); const card = document.querySelector('.mila-parent .setup-card'); if (card) card.scrollTop = top; } });
    document.querySelector('#mila-name-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const name = setMilaFirstName(profile, document.querySelector('#mila-first-name').value);
      if (name === null) parentNotice = 'Prénom non enregistré : utilisez seulement des lettres, espaces, tirets ou apostrophes.';
      else { save(); parentNotice = name ? `Prénom enregistré : ${name}.` : 'Prénom effacé.'; }
      rerender();
    });
    on('[data-mila-play]', el => startMission(el.dataset.milaPlay));
    on('[data-mila-puzzle]', el => openPuzzle(el.dataset.milaPuzzle));
    on('[data-mila-gadget]', el => { toggleMilaGadget(profile, el.dataset.milaGadget); save(); rerender(); });
    if (screen !== 'mila-puzzle' || !puzzle) return;
    on('[data-mila-replay]', () => openPuzzle(puzzle.mission.id, true));
    const place = (id, slot) => {
      if (id === null || id === '' || String(id) !== slot.dataset.milaSlot || puzzle.placed.includes(+id)) return;
      puzzle.placed.push(+id); puzzle.order = puzzle.order.filter(x => x !== +id); puzzle.selected = null;
      if (puzzle.placed.length === pieceCount(puzzle.mission)) { completeMilaPuzzle(profile, puzzle.mission); save(); puzzle.replay = false; }
      rerender();
    };
    document.querySelectorAll('[data-mila-piece]').forEach(el => {
      el.addEventListener('click', () => { puzzle.selected = el.dataset.milaPiece; document.querySelectorAll('[data-mila-piece]').forEach(x => x.classList.toggle('selected', x === el)); });
      el.addEventListener('dragstart', e => e.dataTransfer.setData('piece', el.dataset.milaPiece));
    });
    document.querySelectorAll('[data-mila-slot]').forEach(el => {
      el.addEventListener('click', () => { if (puzzle.selected !== null) place(puzzle.selected, el); });
      el.addEventListener('dragover', e => e.preventDefault());
      el.addEventListener('drop', e => { e.preventDefault(); place(e.dataTransfer.getData('piece'), el); });
    });
  }

  return { handles, view, bind, milaFigure, getProfile: () => profile, save, reload: () => { profile = loadMilaProfile(); } };
}
