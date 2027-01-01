// Rendu des items de la mission 08 « Le spectacle des étoiles ».
// Aucun indice avant la réponse : ni nombre à donner, ni trou dans le défilé, ni
// retour avant la coche. Après une erreur : la réponse de l'enfant, puis la bonne.
import { M08_ASSET_FILES, snackTag, guestTag, PLATE, costumeTag, sortTag, artistTag, artistRatio, tileTag, lanternSvg, stageSvg } from './m08-art.mjs';
import { TINTS } from './m06-art.mjs';
import { twoSteps } from './m06-view.mjs';
import { suiteCorrection, snackCorrection, wardrobeCorrection, paradeCorrection } from './m08-data.mjs';
import { emptyPlaces } from '../mila-mechanics-m08.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];
const done = cur => (cur.phase === 'success' ? 'is-done' : '');
const check = (attr, disabled) => `<button class="m03-check m04-check" ${attr} aria-label="J’ai terminé" ${disabled ? 'disabled' : ''}>✔</button>`;
const inTwoSteps = (draw, item, cur, ctx) => (correcting(cur) ? twoSteps(draw(item, cur, ctx, true), draw(item, cur, ctx)) : draw(item, cur, ctx));

export function m08Correction(item, answered) {
  if (!answered) return item.correction;
  if (item.mechanic_id === 'fill_row') return suiteCorrection(item, answered.answer);
  if (item.mechanic_id === 'distribute') return snackCorrection(item, answered.answer);
  if (item.mechanic_id === 'place_many') return wardrobeCorrection(answered.relations);
  if (item.mechanic_id === 'insert') return paradeCorrection(item, answered.relations);
  return item.correction;
}

/* Tableau couleur × sorte, repris par l'armoire de M10 : `art` dessine les objets et les en-têtes de colonne.
   `instant` : un seul objet, jugé dès qu'il est posé, donc sans coche. */
export function tableView(item, cur, { work, esc, star }, mine = false, art = { piece: costumeTag, head: sortTag }) {
  const live = interactive(cur), right = correcting(cur) && !mine, answer = live ? work.placements : last(cur).answer;
  const at = right ? item.expected : Object.fromEntries(Object.entries(answer).filter(([, zone]) => zone).map(([id, zone]) => [zone, id])), placed = Object.values(at);
  // Au nouvel essai seulement : le costume touché éclaire sa ligne, puis sa colonne.
  const lit = right ? last(cur).relations.find(r => !r.correct)?.object : cur.phase === 'retry' ? work.selected : null;
  const piece = (id, zone) => (live ? `<button class="m06-piece ${work.selected === id ? 'selected' : ''}" data-m04-obj="${esc(id)}" aria-label="À ranger">${art.piece(id)}</button>` : `<span class="m06-piece ${right && answer[id] !== zone ? 'm04-moved' : ''}">${art.piece(id)}</span>`);
  const line = r => (lit && item.rows[r] === lit[1] ? 'lit-line' : ''), column = c => (lit && item.columns[c] === lit[0] ? 'lit-column' : '');
  const heads = `<span></span>${item.columns.map((thing, c) => `<span class="m06-head ${column(c)}">${art.head(thing)}</span>`).join('')}`;
  const rows = item.rows.map((color, r) => `<span class="m06-head ${line(r)}"><i style="background:${(art.tints || TINTS)[color]}"></i></span>${item.columns.map((_, c) => { const zone = `case-${r + 1}-${c + 1}`; return `<div class="m06-case ${line(r)} ${column(c)}" data-m04-zone="${zone}">${at[zone] ? piece(at[zone], zone) : ''}</div>`; }).join('')}`).join('');
  const waiting = cur.cardOrder.map(id => `<div class="m06-seat">${live && !placed.includes(id) ? piece(id) : ''}</div>`).join('');
  return `<div class="m06-shelf-play m08-rail ${art.cls || ''} ${done(cur)}"><div class="m06-side"><div class="m06-reserve ${live ? '' : 'is-empty'}" data-m04-reserve aria-label="La réserve">${waiting}</div>${live && !item.instant ? check('data-m04-check', placed.length < item.pieces.length) : ''}</div><div class="m06-shelf" style="--cols:${item.columns.length};--rows:${item.rows.length}">${heads}${rows}</div>${cur.phase === 'success' ? star : ''}</div>`;
}

export const M08_VIEW = {
  goal: { emoji: '🎪', label: 'Le spectacle des étoiles' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M08_ASSET_FILES.introduction)}" alt="Le vent a mélangé les costumes devant la scène ; Wonder Mila accourt pour aider les licornes"/>`,
  correctionText: (item, cur) => m08Correction(item, last(cur)),
  /* D5 : une phrase avant le rideau, une autre après. */
  instruction: (item, cur, work) => (item.mechanic_id !== 'vanish' || !interactive(cur) ? null : work.itemId === item.item_id && work.hidden ? item.ask_instruction : item.look_instruction),

  /* D1 : le tapis et ses dalles. D6 : la guirlande et ses lampions. */
  fillRow(item, cur, ctx) { return inTwoSteps(this.suite, item, cur, ctx); },
  suite(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), right = correcting(cur) && !mine, carpet = item.scene === 'carpet', art = carpet ? tileTag : lanternSvg, given = live ? work.fill : last(cur).answer, places = emptyPlaces(item);
    // Bonne réponse : les groupes de la suite s'éclairent l'un après l'autre.
    const beat = i => (right ? `m08-beat" style="--g:${Math.floor(i / item.motif.length)}` : '');
    const cells = item.row.map((shown, i) => {
      const at = places.indexOf(i), id = shown ?? (right ? item.expected[at] : given[at]), off = correcting(cur) && at >= 0 && given[at] !== item.expected[at];
      if (at < 0) return `<span class="m08-cell ${beat(i)}">${art(id)}</span>`;
      if (live) return `<button class="m08-cell m08-slot ${id ? 'is-full' : ''}" data-m08-slot="${at}" aria-label="Place">${id ? `<span data-m08-drag="${esc(id)}" data-m08-from="${at}">${art(id)}</span>` : ''}</button>`;
      return `<span class="m08-cell is-put ${off ? (right ? 'is-mended' : 'is-off') : ''} ${beat(i)}">${art(id)}</span>`;
    }).join('');
    const row = (inside, cls = '') => `<div class="m08-row ${cls}">${inside}</div>`, end = carpet ? stageSvg : '';
    const model = item.model ? row(item.model.map((id, i) => `<span class="m08-cell ${beat(i)}">${art(id)}</span>`).join('') + end, 'is-model') : '';
    const pots = cur.cardOrder.map(id => `<button class="m08-pot ${work.selected === id ? 'selected' : ''}" data-m08-drag="${esc(id)}" aria-label="À poser">${art(id)}</button>`).join('');
    return `<div class="m08-suite ${carpet ? 'is-carpet' : 'is-lanterns'} ${done(cur)}" style="--n:${item.row.length + (carpet ? 1.4 : 0)}">${model}${row(cells + (item.model ? '<span class="m08-podium"></span>' : end), 'is-own')}<div class="m08-tools ${live ? '' : 'is-empty'}"><div class="m08-pots" data-m08-out>${live ? pots : ''}</div>${live ? check('data-m08-check', work.fill.includes(null)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D2 : le plateau en haut, une assiette par licorne. */
  distribute(item, cur, ctx) { return inTwoSteps(this.snack, item, cur, ctx); },
  snack(item, cur, { work, star }, mine = false) {
    const live = interactive(cur), right = correcting(cur) && !mine, counts = live ? work.counts : last(cur).answer, food = snackTag(item.object);
    const shown = id => (right ? item.expected[id] : counts[id] || 0), left = item.reserve - item.destinations.reduce((sum, d) => sum + shown(d.id), 0), picked = live && work.selected === 'reserve';
    const tray = Array.from({ length: left }, (_, i) => (live ? `<button class="m03-obj ${picked && i === left - 1 ? 'selected' : ''}" data-m03-obj="reserve" aria-label="Prendre">${food}</button>` : `<span class="m03-obj">${food}</span>`)).join('');
    const plates = item.destinations.map(({ id }) => {
      const n = shown(id), had = counts[id] || 0;
      const inside = Array.from({ length: n }, (_, i) => (live ? `<button class="m03-obj" data-m03-obj="${id}" aria-label="Retirer">${food}</button>` : `<span class="m03-obj ${right && i >= had ? 'm03-added' : ''}">${food}</span>`)).join('');
      return `<div class="m03-dest m08-dest ${correcting(cur) && had !== item.expected[id] ? 'is-named' : ''}" data-m03-dest="${id}">${guestTag(id)}<div class="m08-plate"><img src="${PLATE}" alt="" draggable="false"/><div class="m08-served n-${n > 9 ? 'lots' : n > 4 ? 'many' : 'few'}">${inside}</div></div></div>`;
    }).join('');
    return `<div class="m08-snack ${done(cur)}"><div class="m03-reserve m08-tray" data-m03-reserve aria-label="Le plateau">${tray}</div><div class="m08-dests">${plates}${live ? check('data-m03-check', !Object.values(counts).some(Boolean)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D3 : le portant. Une tache de couleur par ligne, un costume gris par colonne. */
  placeMany(item, cur, ctx) { return inTwoSteps(this.wardrobe, item, cur, ctx); },
  wardrobe: (item, cur, ctx, mine) => tableView(item, cur, ctx, mine),
  /* T4 : portant rempli, sans repère, une case vide. */
  selectOne(item, cur, { esc, phaseClass, locked, star }) {
    const shown = cur.phase === 'success' || correcting(cur), [thing, color] = item.hole, wrong = correcting(cur);
    const cells = item.rows.flatMap(r => item.columns.map(c => { const id = c + r; return `<div class="m06-case ${wrong && r === color ? 'lit-line' : ''} ${wrong && c === thing ? 'lit-column' : ''}">${id !== item.hole ? costumeTag(id) : shown ? costumeTag(id, 'm06-filled') : '<span class="m06-hole"></span>'}</div>`; })).join('');
    const choices = cur.optionOrder.map(id => { const state = phaseClass(cur, id, item); return `<button class="m01-option m04-option ${state}" data-m01-option="${esc(id)}" aria-label="Costume" ${locked(cur) ? 'aria-disabled="true"' : ''}><span class="m04-art">${costumeTag(id)}</span>${state === 'is-success' ? star : ''}</button>`; }).join('');
    return `<div class="m06-shelf-play m08-rail is-full ${wrong ? 'is-now' : ''}"><div class="m06-shelf no-heads" style="--cols:${item.columns.length};--rows:${item.rows.length}">${cells}</div><div class="m06-choices">${choices}</div></div>`;
  },
  /* R : trois colonnes, un seul costume, validé au dépôt. */
  place(item, cur, { reserve, star }) {
    const draw = zone => `<div class="m06-shelf m08-single" style="--cols:${item.zones.length};--rows:1">${item.zones.map(z => `<span class="m06-head">${sortTag(z.kind)}</span>`).join('')}${item.zones.map(z => `<div class="m06-case" data-m01-zone="${z.id}">${z.id === zone ? costumeTag(item.costume, correcting(cur) && zone === item.accepted_answers[0] ? 'm06-filled' : '') : ''}</div>`).join('')}</div>`;
    const board = correcting(cur) ? twoSteps(draw(last(cur).answer), draw(item.accepted_answers[0])) : draw(cur.phase === 'success' ? last(cur).answer : null);
    return `<div class="m06-shelf-play m08-rail ${done(cur)}">${reserve(costumeTag(item.costume))}${board}${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D4 : le rang, sans trou qui montrerait la place. */
  insert(item, cur, ctx) { return inTwoSteps(this.parade, item, cur, ctx); },
  parade(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), right = correcting(cur) && !mine, row = live ? work.order : right ? item.expected : last(cur).answer, wrong = correcting(cur) ? last(cur).relations.filter(r => !r.correct).map(r => r.object) : [];
    const size = id => `style="--s:${item.cards.find(c => c.id === id).size}"`;
    const animal = id => (live && item.late.includes(id) ? `<button class="m08-walker is-late ${work.selected === id ? 'selected' : ''}" ${size(id)} data-m08-card data-m08-late="${esc(id)}" aria-label="Retardataire">${artistTag(item.object)}</button>` : `<span class="m08-walker ${wrong.includes(id) ? (right ? 'm04-moved' : 'is-off') : ''}" ${size(id)} data-m08-card>${artistTag(item.object)}</span>`);
    const waiting = live ? cur.cardOrder.filter(id => !work.order.includes(id)) : [], total = item.cards.reduce((sum, c) => sum + c.size, 0);
    return `<div class="m08-parade ${done(cur)}" style="--sum:${total.toFixed(2)};--ratio:${artistRatio(item.object).toFixed(3)}"><div class="m08-late ${live ? '' : 'is-empty'}"><div class="m08-bench" data-m08-bench aria-label="Les retardataires">${waiting.map(animal).join('')}</div>${live ? check('data-m08-check', waiting.length > 0) : ''}</div><div class="m08-street" data-m08-row aria-label="Le défilé">${row.map(animal).join('')}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D5 : la scène, le rideau, puis ceux qui restent et les choix. */
  vanish(item, cur, { work, esc, star }) {
    const live = interactive(cur), looking = live && !work.hidden, answer = live ? work.picked : last(cur).answer, wrong = correcting(cur);
    const show = (people, { opening = false, found = false } = {}) => `<div class="m08-stage ${opening ? 'is-opening' : ''} ${looking ? 'is-looking' : ''}" style="--n:${people.length}" data-m08-stage>${looking ? '<button class="m08-curtain is-left" data-m08-curtain aria-label="Fermer le rideau"></button><button class="m08-curtain is-right" data-m08-curtain aria-label="Fermer le rideau"></button>' : '<i class="m08-curtain is-left"></i><i class="m08-curtain is-right"></i>'}<div class="m08-artists">${people.map(who => `<span class="m08-artist ${found && item.gone.includes(who) ? 'is-found' : ''}">${who ? artistTag(who) : ''}</span>`).join('')}</div></div>`;
    const choices = cls => `<div class="m08-choices count-${item.options.length} ${cls}">${cur.cardOrder.map(id => { const on = answer.includes(id), state = !live && on ? (item.gone.includes(id) ? 'is-success' : 'is-tried') : on ? 'is-picked' : ''; return live ? `<button class="m01-option ${state}" data-m08-pick="${esc(id)}" aria-label="Artiste">${artistTag(id)}</button>` : `<span class="m01-option ${state}">${artistTag(id)}</span>`; }).join('')}${live && item.gone.length > 1 ? check('data-m08-check', answer.length < item.gone.length) : ''}</div>`;
    if (looking) return `<div class="m08-theatre">${show(item.artists)}${choices('is-empty')}</div>`;
    const after = `${show(item.after, { opening: live && work.opening })}${choices('')}`;
    if (wrong) return twoSteps(`<div class="m08-theatre">${after}</div>`, `<div class="m08-theatre">${show(item.artists, { found: true })}${choices('is-empty')}</div>`);
    return `<div class="m08-theatre ${done(cur)}">${after}${cur.phase === 'success' ? star : ''}</div>`;
  }
};
