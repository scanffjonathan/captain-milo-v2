// Rendu des items de la mission 06 « La licorne timide ».
// Aucun indice avant la réponse : ni nombre d'actions attendues, ni chiffre, ni
// retour avant la coche.
import { M06_ASSET_FILES, UNICORN, TINTS, foodTag, bowlTag, placeSrc, thingTag, columnTag, shapeSvg, bridgeSvg, mudSvg, arrowSvg, rainbowSvg, standingSvg } from './m06-art.mjs';
import { cellId, walkArrows, shapeName, foods } from './m06-data.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];
const check = (attr, disabled) => `<button class="m03-check m04-check" ${attr} aria-label="J’ai terminé" ${disabled ? 'disabled' : ''}>✔</button>`;
const mila = './wonder-mila-standing.webp';

/* Correction en deux temps : la réponse de l'enfant, puis la bonne. Sans cela,
   l'écran ne montre que la bonne réponse et l'on croit avoir réussi. */
export const twoSteps = (mine, right) => `<div class="m06-two"><div class="m06-two-mine"><p class="m06-two-label">Ta réponse</p>${mine}</div><div class="m06-two-right"><p class="m06-two-label">La bonne réponse</p>${right}</div></div>`;

/* Phrase de correction : ce qui n'allait pas dans la réponse, partie par partie. */
function bridgeCorrection(item, { answer, relations }) {
  const kindOf = id => item.pieces.find(p => p.id === id).kind, placed = Object.entries(answer).filter(([, z]) => z).map(([id, zone]) => ({ kind: kindOf(id), zone }));
  const the = code => `le ${shapeName(code)}`, wrong = relations.filter(r => r.correct !== true);
  const parts = wrong.filter(r => r.error !== 'en trop').map(r => {
    const here = the(r.ref.slice(-2));
    if (r.error === 'oubli') return `Il manque ${the(r.object)} sur ${here}.`;
    if (r.error === 'place') return `Pose ${the(r.object)} sur ${here}, pas sur ${the(placed.find(p => p.kind === r.object && item.expected[p.zone] !== r.object).zone.slice(-2))}.`;
    return `Sur ${here}, il faut ${the(r.object)}, pas ${the(placed.find(p => p.zone === r.ref).kind)}.`;
  });
  return (parts.length ? parts : wrong.map(r => `Il ne fallait pas poser ${the(r.object)}.`)).slice(0, 3).join(' ');
}
function bowlsCorrection(item, { relations }) {
  const parts = relations.filter(r => r.correct !== true).map(r => {
    const gap = (item.expected[r.ref][r.object] || 0) - r.count;
    return gap > 0 ? `Il manque ${foods(r.object, gap)} dans le bol ${r.ref}.` : `Il y a ${foods(r.object, -gap)} de trop dans le bol ${r.ref}.`;
  });
  return parts.length <= 2 ? parts.join(' ') : item.correction;
}
export function m06Correction(item, answered) {
  if (item.scene === 'bridge' && answered?.relations) return bridgeCorrection(item, answered);
  if (item.mechanic_id === 'distribute_kinds' && answered?.relations) return bowlsCorrection(item, answered);
  if (item.path_mode === 'follow' && answered && answered.answer.length <= item.arrows.length) return `Il reste des flèches à suivre. ${item.correction}`;
  if (item.path_mode === 'build' && answered) {
    const trip = walkArrows(item, answered.answer);
    return `${trip.stop === 'mud' ? 'Ici, Mila marche dans la flaque.' : trip.stop === 'out' ? 'Ici, Mila sort du chemin.' : 'Ici, Mila n’arrive pas jusqu’à la licorne.'} ${item.correction}`;
  }
  return item.correction;
}

export const M06_VIEW = {
  goal: { emoji: '🦄', label: 'La petite licorne' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M06_ASSET_FILES.introduction)}" alt="Wonder Mila tend la main vers une petite licorne cachée derrière un arbre, de l’autre côté d’un pont"/>`,
  correctionText: (item, cur) => m06Correction(item, last(cur)),

  /* D3 : cachettes. D5 (K3) : étagère à compléter et objets au choix. */
  selectOne(item, cur, { esc, phaseClass, locked, star }) {
    const lock = locked(cur) ? 'aria-disabled="true"' : '', options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    if (item.hole) {
      const done = cur.phase === 'success' || correcting(cur);
      const cells = item.rows.flatMap(color => item.columns.map(thing => { const id = thing + color; return `<div class="m06-case">${id !== item.hole ? thingTag(id) : done ? thingTag(id, 'm06-filled') : '<span class="m06-hole"></span>'}</div>`; })).join('');
      return `<div class="m06-shelf-play"><div class="m06-shelf no-heads" style="--cols:${item.columns.length};--rows:${item.rows.length}">${cells}</div><div class="m06-choices count-${options.length}">${options.map(o => { const state = phaseClass(cur, o.id, item); return `<button class="m01-option m04-option ${state}" data-m01-option="${esc(o.id)}" aria-label="Objet" ${lock}><span class="m04-art">${thingTag(o.id)}</span>${state === 'is-success' ? star : ''}</button>`; }).join('')}</div></div>`;
    }
    return `<div class="m06-hideouts count-${options.length}">${options.map(o => {
      const state = phaseClass(cur, o.id, item), found = ['is-success', 'is-correct-shown'].includes(state);
      return `<button class="m06-hideout ${o.id.endsWith('G') ? 'is-large' : 'is-little'} ${state} ${correcting(cur) && !found ? 'is-out' : ''}" data-m01-option="${esc(o.id)}" aria-label="Cachette" ${lock}>${found ? `<img class="m06-peek" src="${UNICORN}" alt="" draggable="false"/>` : ''}<img class="m06-place" src="${placeSrc(o.id)}" alt="" draggable="false"/>${state === 'is-success' ? star : ''}</button>`;
    }).join('')}</div>`;
  },

  placeMany(item, cur, ctx) {
    return correcting(cur) ? twoSteps(this.places(item, cur, ctx, true), this.places(item, cur, ctx)) : this.places(item, cur, ctx);
  },
  /* D1 : pierres du pont, vues de face, la forme posée dessus. D5 : étagère à deux entrées, ou deux rangées de couleur. */
  places(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), bridge = item.scene === 'bridge', answer = live ? work.placements : last(cur).answer;
    const art = (piece, zone) => (bridge ? (zone ? standingSvg : shapeSvg)(piece.kind) : thingTag(piece.kind));
    let at = Object.fromEntries(Object.entries(answer).filter(([, zone]) => zone).map(([id, zone]) => [zone, item.pieces.find(p => p.id === id)])), moved = [];
    if (correcting(cur) && !mine) { moved = Object.keys(item.expected).filter(z => at[z]?.kind !== item.expected[z]); at = Object.fromEntries(Object.entries(item.expected).map(([zone, kind]) => [zone, item.pieces.find(p => p.kind === kind)])); }
    const tag = (piece, zone) => (live ? `<button class="m06-piece ${work.selected === piece.id ? 'selected' : ''}" data-m04-obj="${esc(piece.id)}" aria-label="À poser">${art(piece, zone)}</button>` : `<span class="m06-piece ${moved.includes(zone) ? 'm04-moved' : ''}">${art(piece, zone)}</span>`);
    const placed = Object.values(at).map(p => p.id), order = cur.cardOrder.map(id => item.pieces.find(p => p.id === id));
    // En correction, la réserve disparaît : seules les bonnes places restent à regarder.
    const reserve = `<div class="m06-reserve ${live ? '' : 'is-empty'}" data-m04-reserve aria-label="La réserve">${order.map(p => `<div class="m06-seat">${live && !placed.includes(p.id) ? tag(p) : ''}</div>`).join('')}</div>`;
    const ready = item.complete ? placed.length === item.pieces.length : placed.length > 0;
    const button = live ? check('data-m04-check', !ready) : bridge ? '<span class="m06-no-check"></span>' : '';
    if (bridge) return `<div class="m06-bridge-play ${cur.phase === 'success' ? 'is-done' : ''}">${reserve}<div class="m06-row"><div class="m06-deck"><div class="m06-stones">${item.zones.map(z => `<div class="m06-stone" data-m04-zone="${esc(z.id)}">${at[z.id] ? tag(at[z.id], z.id) : ''}${standingSvg(z.kind)}</div>`).join('')}</div>${bridgeSvg}</div>${button}</div>${cur.phase === 'success' ? star : ''}</div>`;
    const cols = item.columns.length || 1, heads = item.columns.length ? `<span></span>${item.columns.map(c => `<span class="m06-head">${columnTag(c)}</span>`).join('')}` : '';
    const rows = item.rows.map((color, r) => `<span class="m06-head"><i style="background:${TINTS[color]}"></i></span>${Array.from({ length: cols }, (_, c) => { const zone = `case-${r + 1}-${c + 1}`; return `<div class="m06-case" data-m04-zone="${zone}">${at[zone] ? tag(at[zone], zone) : ''}</div>`; }).join('')}`).join('');
    return `<div class="m06-shelf-play ${cur.phase === 'success' ? 'is-done' : ''}"><div class="m06-side">${reserve}${button}</div><div class="m06-shelf ${item.columns.length ? '' : 'one-column'}" style="--cols:${cols};--rows:${item.rows.length}">${heads}${rows}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D2 : une corbeille inépuisable par aliment, deux bols. */
  distributeKinds(item, cur, ctx) {
    return correcting(cur) ? twoSteps(this.bowls(item, cur, ctx, true), this.bowls(item, cur, ctx)) : this.bowls(item, cur, ctx);
  },
  bowls(item, cur, { work, star }, mine = false) {
    const live = interactive(cur), fix = correcting(cur) && !mine, counts = live ? work.bowls : last(cur).answer, order = cur.cardOrder;
    const inBowl = bowl => order.flatMap(k => {
      const n = counts[bowl]?.[k] || 0, want = item.expected[bowl][k] || 0;
      if (!fix) return Array(n).fill([k, '']);
      return [...Array(Math.min(n, want)).fill([k, '']), ...Array(Math.max(want - n, 0)).fill([k, 'm03-added']), ...Array(Math.max(n - want, 0)).fill([k, 'm03-removed'])];
    });
    const food = ([k, cls], bowl) => (live ? `<button class="m06-food" data-m06-food="${k}" data-m06-from="${bowl}" aria-label="Retirer">${foodTag(k)}</button>` : `<span class="m06-food ${cls}">${foodTag(k)}</span>`);
    const baskets = order.map(k => (live ? `<button class="m06-basket ${work.selected === k ? 'selected' : ''}" data-m06-food="${k}" data-m06-from="" aria-label="Prendre">${foodTag(k)}</button>` : `<span class="m06-basket">${foodTag(k)}</span>`)).join('');
    const total = Object.values(counts).reduce((a, c) => a + Object.values(c).reduce((x, y) => x + y, 0), 0);
    return `<div class="m06-snack ${cur.phase === 'success' ? 'is-done' : ''}"><div class="m06-baskets" data-m06-shelf aria-label="Les corbeilles">${baskets}</div><div class="m06-row">${item.destinations.map(({ id }) => { const content = inBowl(id); return `<div class="m06-bowl" data-m06-bowl="${id}"><div class="m06-content n-${Math.min(content.length, 9)}">${content.map(f => food(f, id)).join('')}</div>${bowlTag(id)}</div>`; }).join('')}${live ? check('data-m06-check', !total) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D4 : parcourir, suivre des flèches, ou poser les flèches. */
  path(item, cur, { work, star }) {
    const live = interactive(cur), mode = item.path_mode, answered = last(cur)?.answer, [w, h] = item.grid;
    const own = live ? work.cells : mode === 'build' ? walkArrows(item, answered).cells : answered;
    const trail = correcting(cur) ? item.shown_path : mode !== 'build' || !live ? own : [item.start];
    const here = live ? (mode === 'build' ? item.start : own.at(-1)) : trail.at(-1);
    // Trajet animé après la coche : d'abord ce que l'enfant a prévu, puis le bon chemin.
    const run = correcting(cur) ? [...own, null, ...item.shown_path] : !live && mode === 'build' ? own : [];
    const cells = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
      const id = cellId(x, y), touch = live && mode !== 'build', step = trail.includes(id) && id !== here;
      const inside = `${item.mud.includes(id) ? mudSvg : ''}${id === item.goal ? `<img class="m06-goal" src="${UNICORN}" alt="" draggable="false"/>` : ''}${step ? '<i class="m06-step"></i>' : ''}${id === here ? `<img class="m06-walker" ${run.length > 1 ? `data-m06-run="${run.map(c => c || '-').join(' ')}"` : ''} src="${mila}" alt="" draggable="false"/>` : ''}`;
      const state = mode === 'follow' && !live && id === item.expected.at(-1) ? 'is-goal' : '';
      return touch ? `<button class="m06-cell" data-m06-cell="${id}" aria-label="Case">${inside}</button>` : `<div class="m06-cell ${state}" data-m06-at="${id}">${inside}</div>`;
    }).join('')).join('');
    const arrows = mode === 'follow' ? item.arrows : mode === 'build' ? Array.from({ length: item.slots }, (_, i) => (live ? work.arrows : correcting(cur) ? item.expected : answered)[i] || null) : null;
    const strip = arrows ? `<div class="m06-strip">${arrows.map((a, i) => (mode === 'build' && live ? `<button class="m06-slot ${a ? 'full' : ''}" data-m06-slot="${i}" aria-label="Place de flèche">${a ? arrowSvg(a) : ''}</button>` : `<span class="m06-slot full ${mode === 'follow' && live && i < own.length - 1 ? 'is-used' : ''}">${arrowSvg(a)}</span>`)).join('')}</div>` : '';
    const palette = mode === 'build' && live ? `<div class="m06-palette">${['↑', '←', '→', '↓'].map((a, i) => `<button class="m06-arrow at-${i}" data-m06-arrow="${a}" aria-label="Flèche">${arrowSvg(a)}</button>`).join('')}</div>` : '';
    const ready = mode === 'walk' ? own.at(-1) === item.goal : mode === 'follow' ? own.length > 1 : live && mode === 'build' && work.arrows.length === item.slots && work.arrows.every(Boolean);
    const side = `<div class="m06-path-side ${live ? '' : 'is-empty'}">${palette}${live ? check('data-m06-go', !ready) : ''}</div>`;
    return `<div class="m06-path mode-${mode} ${cur.phase === 'success' ? 'is-done' : ''}"><div>${strip}<div class="m06-board" style="--w:${w};--h:${h}">${cells}</div></div>${side}${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D6 : le modèle, puis les bandes vides quand l'enfant l'a fait disparaître. */
  sequence(item, cur, { work, row, slotId, esc, star }) {
    const live = interactive(cur);
    if (live && !work.hidden) return `<div class="m06-sky"><button class="m06-look" data-m06-hide aria-label="Cacher l’arc-en-ciel">${rainbowSvg(item.expected)}</button></div>`;
    const answer = live ? row : last(cur).answer, wrong = correcting(cur) ? item.expected.map((id, i) => answer[i] !== id) : [];
    const pot = id => (row.includes(id) ? '' : `<button class="m06-pot ${work.selected === id ? 'selected' : ''}" data-m04-obj="${esc(id)}" aria-label="Couleur"><i style="background:${TINTS[id]}"></i></button>`);
    const top = live ? `<div class="m06-pots"><div class="m06-reserve" data-m04-reserve aria-label="Les couleurs">${cur.cardOrder.map(id => `<div class="m06-seat">${pot(id)}</div>`).join('')}</div>${check('data-m04-check', row.includes(null))}</div>` : '';
    const mine = rainbowSvg(answer, live ? { attrs: i => `data-m04-zone="${slotId(i)}"` } : {});
    return `<div class="m06-sky ${live ? 'is-live' : ''} ${cur.phase === 'success' ? 'is-done' : ''}">${top}<div class="m06-rainbows">${correcting(cur) ? `<div class="m06-mine">${mine}</div><div class="m06-model">${rainbowSvg(item.expected, { cls: i => (wrong[i] ? 'm06-fix' : '') })}</div>` : mine}</div>${cur.phase === 'success' ? star : ''}</div>`;
  }
};
