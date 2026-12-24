import { MILA_GADGETS, MILA_SHELVES, MILA_MISSIONS, loadMilaProfile, saveMilaProfile, missionRewards, pieceCount, isMissionComplete, toggleMilaGadget, completeMilaPuzzle } from './mila-rewards.mjs';
import { setMilaFirstName, setMilaDeclaration, MILA_FIRST_NAME_MAX, freshMilaProfile } from './mila-profile.mjs';
import { DECLARATION_STATUSES, DECLARATION_LABELS, declaredStatus, notionDomain, MILA_DOMAINS } from './mila-notions.mjs';
import { computeNotionStates } from './mila-engine.mjs';
import { createMissionScreens } from './mila-mission-ui.mjs';
import { findItem } from './mila-mission-session.mjs';
import { MILA_NOTION_LABELS } from '../feedback/export-mila.mjs';
import { recoverMilaInterruptions } from '../feedback/item-trace.mjs';
import { bindPuzzlePieces } from '../puzzle-drag.mjs';
import { missionCard } from '../mission-card.mjs';
import { needsCompanionName, isReviewOpen, getCompanion } from '../companions/companion.mjs';
import { COMPANION_GADGETS, ownedCompanionGadgets, wornCompanionGadgets, toggleCompanionGadget } from '../companions/companion-gadgets.mjs';
import { reviewButton } from './mila-review-view.mjs';
import { createCompanionPanel } from '../companions/companion-ui.mjs';
import './mila.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Libellés parent des notions suivies (référentiel Mila §2). */
const NOTION_LABELS = { ...MILA_NOTION_LABELS, 'num.count': 'Dénombrer 1 à 3 objets' };
const STATE_LABELS = { non_evalue: 'Non évalué', decouverte: 'Découverte', en_acquisition: 'En acquisition', acquise: 'Acquise', consolidee: 'Consolidée' };
const targetLabel = t => !t ? '—' : t.endsWith(',debut') ? `${targetLabel(t.slice(0, -6))} (début donné)` : t === 'recognize' ? 'reconnaître' : t === 'placement' ? 'placer' : t.replace(/^size=big$/, 'grand').replace(/^size=small$/, 'petit').replace(/^size=medium$/, 'moyen').replace(/^ordre=decroissant$/, 'du grand au petit').replace(/^ordre=croissant$/, 'du petit au grand').replace(/^forme=carre/, 'carré').replace(/^forme=/, '').replace(/^categorie=vetement$/, 'vêtement').replace(/^categorie=/, '').replace(/^fonction=/, 'pour ').replace(/^pattern=(\w+),support=(\w)\w*$/, (_, p, s) => `suite ${p} (${{ c: 'couleurs', f: 'formes', o: 'objets' }[s]})`).replace(/^n=/, 'quantité ').replace(/^colors=/, 'coffres ').replace(/^attribute=/, '').replace(/^pattern=AB$/, 'suite AB').replace(/,/g, ', ').replace('+', ' + ');
const MODALITY_LABELS = { recognition: 'reconnaissance', manipulation: 'manipulation', oral: 'oral', reproduction: 'reproduction' };

/* Écrans : 'portal' (choix du héros), 'mila-home', 'mila-lair', 'mila-puzzle', 'mila-parent',
   et pour les missions 'mila-intro', 'mila-game', 'mila-complete'. */
export function createMilaSpace({ setScreen, rerender, puzzleShapes, miloFigure, exportPanel = null, backupPanel = null, missions = MILA_MISSIONS }) {
  let profile = loadMilaProfile();
  let puzzle = null;
  let parentNotice = '';
  const save = () => saveMilaProfile(profile);
  // Page fermée pendant un exercice : interruption notée au lancement suivant.
  const recover = () => { if (recoverMilaInterruptions(profile, (missionId, itemId) => { const m = missions.find(x => x.id === missionId); return m && findItem(m, itemId); })) save(); };
  recover();
  const show = screen => { setScreen(screen); rerender(); };
  const rewards = () => profile.rewards;
  const companion = createCompanionPanel({ hero: 'wonder-mila', getProfile: () => profile, save, done: () => show('mila-home'), theme: 'mila-theme' });
  // Animal gagné mais pas encore nommé : la question précède l'accueil des missions.
  const naming = screen => screen === 'mila-home' && needsCompanionName(profile, 'wonder-mila');
  const owned = () => Object.keys(MILA_GADGETS).filter(id => rewards().equipment[id]);
  const screens = createMissionScreens({ getProfile: () => profile, save, show, rerender, milaFigure: (...a) => milaFigure(...a), openPuzzle: id => openPuzzle(id), missions });
  const startMission = id => { const mission = missions.find(m => m.id === id); if (mission) screens.open(mission); };

  /* Poses : 'standing' (neutre), 'success' (saute, bras levé), 'try' (regard
     baissé, bras tombants). Les poses success/try sont provisoires. */
  const POSES = { standing: './wonder-mila-standing.webp', success: './wonder-mila-success.webp', try: './wonder-mila-try.webp' };
  function milaFigure(extraClass = '', pose = 'standing') {
    const worn = owned().filter(id => rewards().equipped[id]);
    const layer = where => worn.filter(id => MILA_GADGETS[id].layer === where).map(id => `<div class="${MILA_GADGETS[id].className}">${MILA_GADGETS[id].art}</div>`).join('');
    return `<span class="mila-figure ${extraClass} pose-${pose}">${layer('back')}<img class="equipment-mila" src="${POSES[pose] || POSES.standing}" alt="Wonder Mila équipée"/>${layer('front')}</span>`;
  }

  const portalView = () => `<main class="hero-portal"><button class="portal-hero portal-milo" id="portal-milo" aria-label="Entrer dans l’univers de Captain Milo">${miloFigure()}<span class="portal-name">Captain Milo</span></button><button class="portal-hero portal-mila" id="portal-mila" aria-label="Entrer dans l’univers de Wonder Mila">${milaFigure('portal-mila-figure')}<span class="portal-name">Wonder Mila</span></button></main>`;

  function missionEntry(mission) {
    const r = missionRewards(profile, mission.id), total = pieceCount(mission);
    return missionCard({ number: mission.number, title: mission.title, image: mission.puzzleImage, pieces: r.pieces.length, total, puzzleCompleted: r.puzzleCompleted, playAttr: `data-mila-play="${esc(mission.id)}"`, puzzleAttr: `data-mila-puzzle="${esc(mission.id)}"` });
  }

  const homeView = () => `<main class="home hub home-split mila-theme ${isReviewOpen(profile, 'wonder-mila') ? 'with-review' : ''}"><button class="hero-home home-milo-col mila-col" id="mila-lair" aria-label="Repaire de Wonder Mila : voir son équipement">${milaFigure('home-milo-figure')}<span class="small hero-tip">Touche Mila pour entrer dans son repaire.</span></button>${isReviewOpen(profile, 'wonder-mila') ? reviewButton(profile) : ''}<div class="home-main"><nav><button class="quiet-btn" data-portal>← Héros</button><span class="brand">★ Wonder Mila</span><button class="quiet-btn" data-mila-parent>Espace parent</button></nav><section class="hub-intro"><div class="hub-copy"><h1>Wonder Mila</h1><p>${profile.child.firstName ? `Bonjour ${esc(profile.child.firstName)} ! ` : ''}Une petite super-héroïne qui part à l’aventure avec toi !</p></div></section><section class="mission-list ${missions.length ? 'mission-grid' : ''}">${missions.length ? missions.map(missionEntry).join('') : '<article class="mission-entry mila-soon"><span class="mila-soon-star" aria-hidden="true">★</span><div><p class="eyebrow">Bientôt</p><h2>Les missions de Mila arrivent</h2><p>Wonder Mila prépare ses premières aventures. Reviens bientôt !</p></div></article>'}</section></div></main>`;

  function lairView() {
    const gadgetButton = id => { const g = MILA_GADGETS[id]; return `<button class="closet-gadget ${rewards().equipped[id] ? 'equipped' : ''}" data-mila-gadget="${id}" aria-pressed="${!!rewards().equipped[id]}">${g.closetArt || g.art}<span>${esc(g.name)}</span></button>`; };
    const shelves = MILA_SHELVES.map(shelf => `<div class="closet-shelf" data-shelf="${shelf}">${owned().filter(id => MILA_GADGETS[id].shelf === shelf).map(gadgetButton).join('')}</div>`).join('');
    // Dernière étagère : les gadgets de la licorne.
    const pet = getCompanion(profile, 'wonder-mila'), petWorn = wornCompanionGadgets(profile, 'wonder-mila'), petOwned = ownedCompanionGadgets(profile, 'wonder-mila');
    const petShelf = petOwned.length ? `<div class="closet-shelf" data-shelf="companion"><p class="closet-owner">Pour ${esc(pet.name || 'la licorne')}</p>${petOwned.map(id => `<button class="closet-gadget ${petWorn.includes(id) ? 'equipped' : ''}" data-companion-gadget="${id}" aria-pressed="${petWorn.includes(id)}">${COMPANION_GADGETS[id].closetArt}<span>${esc(COMPANION_GADGETS[id].name)}</span></button>`).join('')}</div>` : '';
    const done = missions.filter(m => missionRewards(profile, m.id).puzzleCompleted);
    const gallery = done.length ? `<section class="puzzle-gallery"><h2>Histoires retrouvées</h2>${done.map(m => `<button class="memory-card" data-mila-puzzle="${esc(m.id)}"><img src="${esc(m.puzzleImage)}" alt="${esc(m.puzzleAlt || m.title)}"/><span>Mission ${esc(m.number || '')} — ${esc(m.title)}</span></button>`).join('')}</section>` : '';
    return `<main class="equipment mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le repaire de Mila</h1><p class="small">${owned().length + petOwned.length ? 'Touche un gadget gagné pour équiper Mila' + (petOwned.length ? ' ou sa licorne.' : '.') : 'Les gadgets gagnés pendant les missions apparaîtront dans l’armoire.'}</p><div class="lair-layout"><div class="milo-display">${milaFigure()}</div><div class="secret-closet milo-closet"><h2>Armoire secrète</h2>${shelves}${petShelf}</div></div>${gallery}</main>`;
  }

  /* Réglages parent : prénom facultatif et profil déclaré, séparé des observations. */
  function parentView() {
    const rows = Object.entries(profile.declarations).map(([key, d]) => `<div class="choice mila-declaration"><b>${esc(d.label)}</b>${DECLARATION_STATUSES.map(status => `<button class="${d.status === status ? 'selected' : ''}" data-mila-declare="${esc(key)}:${status}" aria-pressed="${d.status === status}">${DECLARATION_LABELS[status]}</button>`).join('')}</div>`).join('');
    return `<main class="setup mila-theme mila-parent"><button class="quiet-btn" data-mila-home>← Missions</button><div class="setup-card"><h1>Espace parent</h1><form class="mila-name-form" id="mila-name-form"><label for="mila-first-name">Prénom de l’enfant (facultatif)</label><div><input id="mila-first-name" maxlength="${MILA_FIRST_NAME_MAX}" autocomplete="off" value="${esc(profile.child.firstName)}"/><button class="primary" type="submit">Enregistrer</button></div><p class="small" role="status">${esc(parentNotice)}</p></form><h2>Ce que l’enfant connaît déjà, selon vous</h2><p class="small">Ces déclarations guident le choix des activités. Elles restent séparées des observations faites pendant le jeu et ne comptent jamais comme des réussites.</p>${rows}${companion.parentHtml()}${observationsView()}${exportPanel?.html('wonder-mila') || ''}${backupPanel?.html() || ''}<h2>Réinitialiser</h2><p class="small">Efface sur cet appareil toutes les données de Wonder Mila : pièces, puzzles, gadgets, observations, déclarations et prénom. Captain Milo n’est pas touché.</p><button class="danger" data-mila-reset>Réinitialiser le profil de Wonder Mila</button></div></main>`;
  }

  /* Tableau des observations : notion, cible, modalité, déclaration, état,
     preuves autonomes et guidées distinctes. Sans observation : « non évalué ». */
  function observationsView() {
    const states = Object.values(computeNotionStates(profile.history.attempts));
    const tracked = [...new Set(missions.flatMap(m => m.challenges.flatMap(c => c.notions.map(n => n.notion))))];
    const rowsFor = notion => {
      const mine = states.filter(s => s.notion === notion);
      const declared = target => DECLARATION_LABELS[declaredStatus(profile.declarations, notion, target)];
      if (!mine.length) return `<tr><td>${esc(NOTION_LABELS[notion] || notion)}</td><td>—</td><td>${esc(declared())}</td><td><span class="mila-state non_evalue">Non évalué</span></td><td>—</td><td>—</td></tr>`;
      return mine.map(s => `<tr><td>${esc(notion === 'num.count' && s.modality === 'recognition' ? 'Reconnaître une quantité' : (NOTION_LABELS[notion] || notion))}</td><td>${esc(targetLabel(s.target))} · ${esc(MODALITY_LABELS[s.modality] || s.modality)}</td><td>${esc(declared(s.target))}</td><td><span class="mila-state ${s.state}">${STATE_LABELS[s.state]}</span>${s.needsReview ? ' <span class="small">à revoir</span>' : ''}</td><td>${s.autonomousSuccess}/${s.autonomous}${s.distinctItems ? ` <span class="small">(${s.distinctItems} items, ${s.sessionCount} séance${s.sessionCount > 1 ? 's' : ''})</span>` : ''}</td><td>${s.guided}${s.ignored ? ` <span class="small">+${s.ignored} non évaluable${s.ignored > 1 ? 's' : ''}</span>` : ''}</td></tr>`).join('');
    };
    const domains = [...new Set(tracked.map(notionDomain))];
    return `<h2>Observations pendant le jeu</h2><p class="small">Réussites autonomes au premier essai / essais autonomes. Les démonstrations, essais aidés et replis sont comptés à part et ne prouvent pas une maîtrise. Quantités : choisir la bonne boîte montre que l’enfant reconnaît la quantité, pas qu’elle a compté les objets un par un.</p><div class="mila-obs"><table><thead><tr><th>Notion</th><th>Cible · modalité</th><th>Déclaré</th><th>État observé</th><th>Autonome</th><th>Guidé</th></tr></thead>${domains.map(d => `<tbody><tr class="mila-obs-domain"><th colspan="6">${esc(MILA_DOMAINS[d]?.label || d)}</th></tr>${tracked.filter(n => notionDomain(n) === d).map(rowsFor).join('')}</tbody>`).join('')}</table></div>`;
  }

  function openPuzzle(missionId, replay = false) {
    const mission = missions.find(m => m.id === missionId);
    if (!mission || !isMissionComplete(profile, mission)) return;
    puzzle = { mission, replay, order: shuffle(Array.from({ length: pieceCount(mission) }, (_, i) => i)), placed: [], selected: null };
    show('mila-puzzle');
  }

  function puzzleView() {
    const { mission } = puzzle, total = pieceCount(mission), shapes = puzzleShapes(total), img = esc(mission.puzzleImage);
    // Adresse absolue : dans une variable CSS, une adresse relative serait cherchée à côté de la feuille de style publiée.
    const boardImg = esc(new URL(mission.puzzleImage, document.baseURI).href);
    if (missionRewards(profile, mission.id).puzzleCompleted && !puzzle.replay) return `<main class="puzzle-screen mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le puzzle de ${esc(mission.title)}</h1><p>Histoire retrouvée !</p><figure class="completed-puzzle"><img src="${img}" alt="${esc(mission.puzzleAlt || mission.title)}"/></figure><button class="primary" data-mila-replay>Refaire le puzzle</button></main>`;
    const piece = s => `<button class="m2-puzzle-piece ${String(puzzle.selected) === String(s.id) ? 'selected' : ''} ${puzzle.placed.includes(s.id) ? 'placed' : ''}" data-mila-piece="${s.id}" aria-label="Pièce de puzzle"><svg viewBox="${s.box}" aria-hidden="true"><defs><clipPath id="mila-piece-${s.id}"><path d="${s.path}"/></clipPath></defs><image href="${img}" width="720" height="400" preserveAspectRatio="xMidYMid slice" clip-path="url(#mila-piece-${s.id})"/></svg></button>`;
    const half = Math.ceil(puzzle.order.length / 2);
    return `<main class="puzzle-screen mila-theme"><button class="quiet-btn" data-mila-home>← Missions</button><h1>Le puzzle de ${esc(mission.title)}</h1><p>Replace les pièces pour retrouver l’histoire.</p><div class="puzzle-layout"><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(0, half).map(i => piece(shapes[i])).join('')}</div><div class="puzzle-board mila-puzzle-board" style="--mila-puzzle:url('${boardImg}')"><svg class="puzzle-outlines" viewBox="0 0 720 400" aria-hidden="true">${shapes.map(s => `<path d="${s.path}"/>`).join('')}</svg>${shapes.map(s => `<div class="m2-puzzle-slot ${puzzle.placed.includes(s.id) ? 'filled' : ''}" data-mila-slot="${s.id}" style="--piece-clip:${s.clip}"></div>`).join('')}</div><div class="puzzle-pieces puzzle-side">${puzzle.order.slice(half).map(i => piece(shapes[i])).join('')}</div></div><p class="small">Glisse une pièce, ou touche-la puis touche son contour.</p></main>`;
  }

  const handles = screen => screen === 'portal' || screen.startsWith('mila-');
  const view = screen => naming(screen) ? companion.namingHtml() : screens.handles(screen) && screens.current() ? screens.view(screen) : screen === 'portal' ? portalView() : screen === 'mila-home' ? homeView() : screen === 'mila-lair' ? lairView() : screen === 'mila-parent' ? parentView() : screen === 'mila-puzzle' && puzzle ? puzzleView() : homeView();
  const on = (selector, fn) => document.querySelectorAll(selector).forEach(el => el.addEventListener('click', () => fn(el)));

  function bind(screen) {
    if (naming(screen)) { companion.bindNaming(); return; }
    if (screens.handles(screen)) screens.bind(screen);
    on('[data-portal]', () => show('portal'));
    if (screen === 'mila-parent') { companion.bindParent(); exportPanel?.bind(); backupPanel?.bind(); }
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
    on('[data-mila-reset]', () => {
      if (!confirm('Réinitialiser toutes les données de Wonder Mila sur cet appareil ? Captain Milo ne sera pas modifié.' + companion.resetWarning())) return;
      screens.leave(); profile = freshMilaProfile(); save(); parentNotice = 'Profil de Wonder Mila réinitialisé.'; show('mila-parent');
    });
    on('[data-mila-play]', el => startMission(el.dataset.milaPlay));
    on('[data-mila-review]', () => screens.openReview());
    on('[data-mila-puzzle]', el => openPuzzle(el.dataset.milaPuzzle));
    on('[data-mila-gadget]', el => { toggleMilaGadget(profile, el.dataset.milaGadget); save(); rerender(); });
    on('[data-companion-gadget]', el => { toggleCompanionGadget(profile, 'wonder-mila', el.dataset.companionGadget); save(); rerender(); });
    if (screen !== 'mila-puzzle' || !puzzle) return;
    on('[data-mila-replay]', () => openPuzzle(puzzle.mission.id, true));
    const place = (id, slot) => {
      if (id === null || id === '' || String(id) !== slot.dataset.milaSlot || puzzle.placed.includes(+id)) return;
      puzzle.placed.push(+id); puzzle.selected = null;
      if (puzzle.placed.length === pieceCount(puzzle.mission)) { completeMilaPuzzle(profile, puzzle.mission); save(); puzzle.replay = false; }
      rerender();
    };
    bindPuzzlePieces({pieceSelector:'[data-mila-piece]',slotSelector:'[data-mila-slot]',pieceKey:'milaPiece',getSelected:()=>puzzle.selected,setSelected:id=>{puzzle.selected=id;},place});
  }

  return { handles, view, bind, milaFigure, getProfile: () => profile, save, reload: () => { profile = loadMilaProfile(); recover(); } };
}
