// Rendu des items de la mission 10 « La maison de poupées ».
// Aucun indice avant la réponse : chambres, étagères et cases identiques. La plante, à gauche des deux
// maisons, est un repère que l'enfant peut utiliser seule. Au nouvel essai seulement, toucher une poupée
// éclaire sa place dans le modèle, et toucher un meuble éclaire sa ligne puis sa colonne.
// Après une erreur : la réponse de l'enfant, puis la bonne.
import { M10_ASSET_FILES, dollTag, plantTag, roofSvg, furnitureTag, columnTag, photoTag, handSvg } from './m10-art.mjs';
import { thingTag, labelSvg, plateSvg, dotsSvg } from './m09-art.mjs';
import { TINTS } from './m06-art.mjs';
import { twoSteps } from './m06-view.mjs';
import { tableView } from './m08-view.mjs';
import { M05_VIEW } from './m05-view.mjs';
import { parcelCorrection } from './m09-data.mjs';
import { roomId, dollCorrection, shelfCount, shelfCorrection, tableCorrection, storyCorrection, digitOf, changeCorrection } from './m10-data.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];
const done = cur => (cur.phase === 'success' ? 'is-done' : '');
const check = (attr, disabled) => `<button class="m03-check m04-check" ${attr} aria-label="J’ai terminé" ${disabled ? 'disabled' : ''}>✔</button>`;
const inTwoSteps = (draw, item, cur, ctx) => (correcting(cur) ? twoSteps(draw(item, cur, ctx, true), draw(item, cur, ctx)) : draw(item, cur, ctx));
const TABLE_ART = { piece: furnitureTag, head: columnTag, cls: 'm10-cupboard' };

export function m10Correction(item, answered) {
  if (!answered) return item.correction;
  const { answer, relations } = answered;
  if (item.mechanic_id === 'distribute') return parcelCorrection(item, answer);
  if (item.scene === 'dollhouse') return dollCorrection(item, relations);
  if (item.scene === 'wardrobe') return tableCorrection(relations);
  if (item.scene === 'shelves') return shelfCorrection(item, answer);
  if (item.scene === 'hand') return changeCorrection(item, answer);
  if (item.mechanic_id === 'order') return storyCorrection(item, answer);
  return item.correction;
}

/* Places des objets d'une étagère, en pourcentage. En C3, le petit groupe est plus étalé que le grand.
   En correction, tous partent du même bord : un objet sous l'autre, ce qui dépasse se voit. */
const SPREAD = { 1: 0, 2: 60, 3: 23, 4: 13 };
const spots = (item, count, aligned) => Array.from({ length: count }, (_, i) => (aligned ? 16 + i * 22 : 50 + (i - (count - 1) / 2) * (item.tricky ? SPREAD[count] : 21)));

export const M10_VIEW = {
  goal: { emoji: '🏠', label: 'La maison de poupées' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M10_ASSET_FILES.introduction)}" alt="Le chat a passé la tête dans le toit de la maison de poupées ; Wonder Mila et sa licorne viennent aider les poupées"/>`,
  correctionText: (item, cur) => m10Correction(item, last(cur)),

  /* D1 : la réserve en haut, une chambre par chiffre. */
  distribute(item, cur, ctx) { return inTwoSteps(this.rooms, item, cur, ctx); },
  rooms(item, cur, { work, star }, mine = false) {
    const live = interactive(cur), wrong = correcting(cur), right = wrong && !mine, counts = live ? work.counts : last(cur).answer, art = thingTag(item.object);
    const shown = id => (right ? item.expected[id] : counts[id] || 0), left = item.reserve - item.destinations.reduce((sum, d) => sum + shown(d.id), 0), picked = live && work.selected === 'reserve';
    const tray = Array.from({ length: left }, (_, i) => (live ? `<button class="m03-obj ${picked && i === left - 1 ? 'selected' : ''}" data-m03-obj="reserve" aria-label="Prendre">${art}</button>` : `<span class="m03-obj">${art}</span>`)).join('');
    const rooms = item.destinations.map(({ id }) => {
      const n = shown(id), had = counts[id] || 0, want = item.expected[id];
      const inside = Array.from({ length: n }, (_, i) => (live ? `<button class="m03-obj" data-m03-obj="${id}" aria-label="Retirer">${art}</button>` : `<span class="m03-obj ${right && i >= had ? 'm03-added' : ''}">${art}</span>`)).join('');
      return `<div class="m03-dest m10-room ${wrong && had !== want ? 'is-named' : ''}" data-m03-dest="${id}"><div class="m10-door">${labelSvg(want)}${item.dots || wrong ? dotsSvg(want) : ''}</div><div class="m10-inside"><div class="m08-served n-${n > 6 ? 'lots' : n > 4 ? 'many' : 'few'}">${inside}</div></div></div>`;
    }).join('');
    return `<div class="m08-snack m10-rooms count-${item.destinations.length} ${done(cur)}"><div class="m03-reserve m08-tray" data-m03-reserve aria-label="La réserve">${tray}</div><div class="m08-dests"><div class="m10-home">${roofSvg}<div class="m10-row">${rooms}</div></div>${live ? check('data-m03-check', !Object.values(counts).some(Boolean)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  placeMany(item, cur, ctx) {
    return item.scene === 'dollhouse' ? inTwoSteps(this.dollhouse, item, cur, ctx) : inTwoSteps((i, c, x, mine) => tableView(i, c, x, mine, TABLE_ART), item, cur, ctx);
  },
  /* D2 : le modèle au-dessus (P1, R) ou à gauche, la maison à remplir en dessous ou à droite. */
  dollhouse(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), right = correcting(cur) && !mine, answer = live ? work.placements : last(cur).answer;
    const given = Object.fromEntries(Object.entries(answer).filter(([, zone]) => zone).map(([who, zone]) => [zone, who])), placed = Object.values(given);
    const lit = right ? last(cur).relations.filter(r => !r.correct).map(r => r.ref) : cur.phase === 'retry' && work.selected ? Object.keys(item.expected).filter(zone => item.expected[zone] === work.selected) : [];
    const piece = who => `<button class="m06-piece ${work.selected === who ? 'selected' : ''}" data-m04-obj="${esc(who)}" aria-label="Poupée">${dollTag(who)}</button>`;
    const house = (people, cls, tag) => `<div class="m10-house ${cls}">${roofSvg}<div class="m10-floors">${plantTag(right)}<div class="m10-cells">${Array.from({ length: item.rows }, (_, y) => Array.from({ length: item.cols }, (_, x) => {
      const zone = roomId('ABC'[x] + (y + 1)), own = cls === 'is-mine';
      return `<div class="m10-cell ${lit.includes(zone) && (!own || right) ? 'is-lit' : ''}" ${own && live ? `data-m04-zone="${zone}"` : ''}>${people[zone] ? tag(people[zone], zone) : ''}</div>`;
    }).join('')).join('')}</div></div></div>`;
    const model = house(item.expected, 'is-model', dollTag);
    const own = house(right ? item.expected : given, 'is-mine', live ? piece : (who, zone) => `<span class="m06-piece ${right && given[zone] !== who ? 'm04-moved' : ''}">${dollTag(who)}</span>`);
    const waiting = cur.cardOrder.map(who => `<div class="m06-seat">${live && !placed.includes(who) ? piece(who) : ''}</div>`).join('');
    return `<div class="m10-dolls ${item.above ? 'is-above' : 'is-beside'} ${done(cur)}" style="--cols:${item.cols};--rows:${item.rows}"><div class="m10-waiting ${live ? '' : 'is-empty'}"><div class="m06-reserve" data-m04-reserve aria-label="La réserve">${waiting}</div>${live ? check('data-m04-check', placed.length < item.pieces.length) : ''}</div><div class="m10-pair">${model}${own}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },
  /* D4, repli : trois lignes de couleur, un seul meuble, validé au dépôt. */
  place(item, cur, { reserve, star }) {
    const art = furnitureTag(item.furniture), good = item.accepted_answers[0];
    const draw = zone => `<div class="m06-shelf m10-lines">${item.zones.map(z => `<span class="m06-head"><i style="background:${TINTS[z.color]}"></i></span><div class="m06-case" data-m01-zone="${z.id}">${z.id === zone ? `<span class="${correcting(cur) && zone === good ? 'm06-filled' : ''}">${art}</span>` : ''}</div>`).join('')}</div>`;
    const board = correcting(cur) ? twoSteps(draw(last(cur).answer), draw(good)) : draw(cur.phase === 'success' ? last(cur).answer : null);
    return `<div class="m06-shelf-play m08-rail m10-cupboard ${done(cur)}">${reserve(art)}${board}${cur.phase === 'success' ? star : ''}</div>`;
  },

  selectOne(item, cur, ctx) { return item.scene === 'hand' ? this.hand(item, cur, ctx) : this.shelves(item, cur, ctx); },
  /* D3 : trois étagères, et celle du modèle en haut quand il y en a une. */
  shelves(item, cur, { esc, phaseClass, locked, star }) {
    const wrong = correcting(cur), art = thingTag(item.object), counts = item.options.map(o => o.count).sort((a, b) => a - b);
    const level = item.word === 'plus' ? counts.at(-2) : item.word === 'moins' ? counts[0] : item.model;
    const goods = count => {
      const objects = spots(item, count, wrong).map((x, i) => `<span class="m10-good ${wrong && i >= level ? 'is-over' : ''}" style="left:${x}%">${art}</span>`).join('');
      // « Autant » : la place de ce qui manque est dessinée en correction.
      return objects + (wrong && item.model ? spots(item, item.model, true).slice(count).map(x => `<i class="m10-good is-hole" style="left:${x}%"></i>`).join('') : '');
    };
    const rows = cur.optionOrder.map(id => { const state = phaseClass(cur, id, item); return `<button class="m10-shelf ${state === 'is-correct-shown' ? 'is-answer' : state}" data-m01-option="${esc(id)}" aria-label="Étagère" ${locked(cur) ? 'aria-disabled="true"' : ''}>${goods(shelfCount(id))}${state === 'is-success' ? star : ''}</button>`; }).join('');
    return `<div class="m10-shelves" style="--n:${item.options.length + (item.model ? 1 : 0)}">${item.model ? `<div class="m10-shelf is-model">${goods(item.model)}</div>` : ''}${rows}</div>`;
  },
  /* D6 : toucher la main ajoute ou enlève un objet ; les chiffres se touchent ensuite. */
  hand(item, cur, { esc, phaseClass, locked, star, work }) {
    const live = !locked(cur), ready = !live || work.changed, wrong = correcting(cur), plus = item.change > 0, art = thingTag(item.object), good = digitOf(item.accepted_answers[0]);
    const here = ready ? good : item.from, fresh = live && ready;
    const goods = Array.from({ length: here }, (_, i) => `<span class="m10-good ${fresh && plus && i === here - 1 ? 'is-new' : ''} ${wrong ? 'is-counted' : ''}" style="--i:${i}">${art}</span>`).join('') + (fresh && !plus ? `<span class="m10-good is-gone">${art}</span>` : '');
    const held = plus !== ready ? `<span class="m10-held">${art}</span>` : '', palm = `${dollTag(item.doll)}<span class="m10-palm">${handSvg}${held}</span>`;
    const digits = cur.optionOrder.map(id => {
      const n = digitOf(id), state = phaseClass(cur, id, item), cls = state === 'is-correct-shown' ? 'is-answer' : state, inner = `${plateSvg(n)}${item.dots ? dotsSvg(n) : ''}${state === 'is-success' ? star : ''}`;
      return ready ? `<button class="m10-digit ${cls}" data-m01-option="${esc(id)}" aria-label="Chiffre" ${live ? '' : 'aria-disabled="true"'}>${inner}</button>` : `<span class="m10-digit is-waiting">${inner}</span>`;
    }).join('');
    return `<div class="m10-change" style="--d:${(good * .7 + .3).toFixed(1)}s"><div class="m10-scene">${ready ? `<span class="m10-doll">${palm}</span>` : `<button class="m10-doll is-asking" data-m10-hand aria-label="La main de la poupée">${palm}</button>`}<div class="m10-table"><div class="m10-goods">${goods}</div></div></div><div class="m10-digits">${digits}</div></div>`;
  },

  /* D5 : mécanique et rendu des rangements de M05. */
  order(item, cur, ctx) {
    const draw = mine => M05_VIEW.order(item, cur, { ...ctx, art: card => photoTag(card.picture) }, mine);
    return `<div class="m10-album" style="--slots:${item.cards.length}">${correcting(cur) ? twoSteps(draw(true), draw(false)) : draw(false)}</div>`;
  }
};
