// Rendu des items de la mission 09 « Le courrier des fées ».
// Aucun indice avant la réponse : toutes les portes et tous les colis sont identiques, seul
// le chiffre change. Des points sous les chiffres seulement aux paliers prévus (`item.dots`),
// puis dans la correction des colis. Après une erreur : la réponse de l'enfant, puis la bonne.
import { M09_ASSET_FILES, thingTag, parcelTag, mailTag, plateSvg, labelSvg, dotsSvg, houseTag, sheetSvg, beadSvg } from './m09-art.mjs';
import { M07_VIEW, gardenView } from './m07-view.mjs';
import { twoSteps } from './m06-view.mjs';
import { keepsPlace, wrongFlag } from './m07-data.mjs';
import { doorNumber, doorCorrection, parcelCorrection, tourCorrection, heardCorrection, mailCorrection, streetCorrection } from './m09-data.mjs';
import { emptyPlaces } from '../mila-mechanics-m08.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];
const done = cur => (cur.phase === 'success' ? 'is-done' : '');
const check = (attr, disabled) => `<button class="m03-check m04-check" ${attr} aria-label="J’ai terminé" ${disabled ? 'disabled' : ''}>✔</button>`;
const inTwoSteps = (draw, item, cur, ctx) => (correcting(cur) ? twoSteps(draw(item, cur, ctx, true), draw(item, cur, ctx)) : draw(item, cur, ctx));

export function m09Correction(item, answered, phase = 'correction') {
  if (!answered) return item.correction;
  const { answer } = answered;
  if (item.mechanic_id === 'select_one') return item.drawn ? doorCorrection(item, answer) : heardCorrection(item, answer);
  if (item.mechanic_id === 'distribute') return parcelCorrection(item, answer);
  if (item.mechanic_id === 'path') return tourCorrection(item, answer);
  if (item.mechanic_id === 'place_many') return mailCorrection(item, answer);
  if (item.mechanic_id === 'fill_row') return streetCorrection(item, answer);
  return answer.choice ? wrongFlag(item, answer.choice) : phase === 'final' ? item.correction : keepsPlace(item, answer.place);
}

/* D3 : la lettre disparaît quand Mila la prend ; les maisons gardent leur numéro et
   montrent la lettre reçue après son passage (le dessin du dessus s'efface). */
const SERVED = `<b class="m09-got">${mailTag()}</b>`;
const TOUR_ART = {
  stop: (item, n, live) => (!item.tour ? `<span class="m07-stop m09-mail ${live ? '' : 'is-taken'}" data-m07-stop="${n}">${mailTag()}</span>`
    : `<span class="m09-spot">${houseTag(n + 1)}${live ? '' : SERVED}</span>${live ? '' : `<span class="m07-stop is-taken" data-m07-stop="${n}">${houseTag(n + 1)}</span>`}`),
  goal: (item, live) => { const house = houseTag(item.tour ? 3 : null); return `<span class="m07-door">${house}${live ? '' : `${SERVED}<i data-m07-door>${house}</i>`}</span>`; }
};

export const M09_VIEW = {
  goal: { emoji: '💌', label: 'Le courrier des fées' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M09_ASSET_FILES.introduction)}" alt="Le vent emporte les lettres du village des fées ; Wonder Mila et sa licorne arrivent pour aider"/>`,
  correctionText: (item, cur) => m09Correction(item, last(cur), cur.phase),
  /* D5 : la seconde phrase remplace la première quand l'erreur est trouvée. */
  instruction: M07_VIEW.instruction,

  /* D1 : la lettre et ses dessins. D4 : une lettre fermée, le numéro est dit par l'adulte. */
  selectOne(item, cur, { esc, phaseClass, locked, star }) {
    const live = !locked(cur), wrong = correcting(cur), lit = wrong && !!item.drawn, letter = item.drawn ? sheetSvg(item, lit) : mailTag();
    const mail = live ? `<button class="m09-letter" data-m01-drag aria-label="La lettre à porter">${letter}</button>` : `<span class="m09-letter">${letter}</span>`;
    const row = cur.optionOrder.map(id => {
      const n = doorNumber(id), state = phaseClass(cur, id, item);
      return `<button class="m09-door ${state === 'is-correct-shown' ? 'is-answer' : state}" data-m01-option="${esc(id)}" ${live ? `data-m01-zone="${esc(id)}"` : 'aria-disabled="true"'} aria-label="Porte">${houseTag(n)}${item.dots ? dotsSvg(n) : ''}${state === 'is-success' ? star : ''}</button>`;
    }).join('');
    return `<div class="m09-street-play ${item.drawn ? 'has-sheet' : ''}" style="--n:${cur.optionOrder.length};--d:${lit ? (doorNumber(item.accepted_answers[0]) * .7 + .3).toFixed(1) : .2}s">${mail}<div class="m09-doors">${row}</div></div>`;
  },

  /* D4, deux lettres de couleur : chacune vers sa porte. */
  placeMany(item, cur, ctx) { return inTwoSteps(this.mail, item, cur, ctx); },
  mail(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), right = correcting(cur) && !mine, answer = live ? work.placements : last(cur).answer;
    const given = Object.fromEntries(Object.entries(answer).filter(([, zone]) => zone).map(([id, zone]) => [zone, id])), at = right ? item.expected : given, placed = Object.values(at);
    const piece = (id, zone) => (live ? `<button class="m06-piece ${work.selected === id ? 'selected' : ''}" data-m04-obj="${esc(id)}" aria-label="Lettre">${mailTag(id)}</button>` : `<span class="m06-piece ${right && given[zone] !== id ? 'm04-moved' : ''}">${mailTag(id)}</span>`);
    const waiting = item.pieces.map(({ id }) => `<div class="m06-seat">${live && !placed.includes(id) ? piece(id) : ''}</div>`).join('');
    const row = cur.cardOrder.map(id => `<div class="m09-door" ${live ? `data-m04-zone="${id}"` : ''}>${houseTag(doorNumber(id))}<div class="m09-mat">${at[id] ? piece(at[id], id) : ''}</div></div>`).join('');
    return `<div class="m09-street-play is-mail ${done(cur)}" style="--n:${cur.cardOrder.length}"><div class="m09-mailbag ${live ? '' : 'is-empty'}"><div class="m06-reserve" data-m04-reserve aria-label="Les lettres">${waiting}</div>${live ? check('data-m04-check', placed.length < item.pieces.length) : ''}</div><div class="m09-doors">${row}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D2 : la réserve en haut, un colis par étiquette. */
  distribute(item, cur, ctx) { return inTwoSteps(this.parcels, item, cur, ctx); },
  parcels(item, cur, { work, star }, mine = false) {
    const live = interactive(cur), wrong = correcting(cur), right = wrong && !mine, counts = live ? work.counts : last(cur).answer, art = thingTag(item.object);
    const shown = id => (right ? item.expected[id] : counts[id] || 0), left = item.reserve - item.destinations.reduce((sum, d) => sum + shown(d.id), 0), picked = live && work.selected === 'reserve';
    const tray = Array.from({ length: left }, (_, i) => (live ? `<button class="m03-obj ${picked && i === left - 1 ? 'selected' : ''}" data-m03-obj="reserve" aria-label="Prendre">${art}</button>` : `<span class="m03-obj">${art}</span>`)).join('');
    const parcels = item.destinations.map(({ id }) => {
      const n = shown(id), had = counts[id] || 0, want = item.expected[id];
      const inside = Array.from({ length: n }, (_, i) => (live ? `<button class="m03-obj" data-m03-obj="${id}" aria-label="Retirer">${art}</button>` : `<span class="m03-obj ${right && i >= had ? 'm03-added' : ''}">${art}</span>`)).join('');
      return `<div class="m03-dest m09-parcel ${wrong && had !== want ? 'is-named' : ''}" data-m03-dest="${id}"><div class="m08-served n-${n > 6 ? 'lots' : n > 4 ? 'many' : 'few'}">${inside}</div><div class="m09-pack">${parcelTag}${labelSvg(want)}</div>${dotsSvg(want, item.dots || wrong ? '' : 'is-hidden')}</div>`;
    }).join('');
    return `<div class="m08-snack m09-parcels count-${item.destinations.length} ${done(cur)}"><div class="m03-reserve m08-tray" data-m03-reserve aria-label="La réserve">${tray}</div><div class="m08-dests">${parcels}${live ? check('data-m03-check', !Object.values(counts).some(Boolean)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  path: (item, cur, ctx) => gardenView(item, cur, ctx, TOUR_ART),

  /* D5 : mécanique et rendu de la guirlande de M07, sur un ruban. */
  fixPattern: M07_VIEW.fixPattern,
  garland: M07_VIEW.garland,
  flagArt: beadSvg,

  /* D6 : la rue, de gauche à droite, Mila au départ. */
  fillRow(item, cur, ctx) { return inTwoSteps(this.street, item, cur, ctx); },
  street(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), wrong = correcting(cur), right = wrong && !mine, given = live ? work.fill : last(cur).answer, places = emptyPlaces(item);
    const dots = id => (item.dots ? dotsSvg(+id, id ? '' : 'is-hidden') : '');
    const lots = item.row.map((shown, i) => {
      const at = places.indexOf(i), id = shown ?? (right ? item.expected[at] : given[at]), off = wrong && at >= 0 && given[at] !== item.expected[at], beat = right ? `m08-beat" style="--g:${i}` : '';
      if (live && at >= 0) return `<button class="m09-lot" data-m08-slot="${at}" aria-label="Maison">${houseTag(0)}${id ? `<span class="m09-number" data-m08-drag="${esc(id)}" data-m08-from="${at}">${plateSvg(id)}</span>` : ''}${dots(id)}</button>`;
      return `<span class="m09-lot ${off ? (right ? 'is-mended' : 'is-off') : ''} ${beat}">${houseTag(+id)}${dots(id)}</span>`;
    }).join('');
    const pots = cur.cardOrder.map(id => `<button class="m08-pot ${work.selected === id ? 'selected' : ''}" data-m08-drag="${esc(id)}" aria-label="À poser">${plateSvg(id)}${dots(id)}</button>`).join('');
    return `<div class="m08-suite is-street ${item.dots ? 'has-dots' : ''} ${done(cur)}" style="--n:${item.row.length}"><div class="m08-row is-own"><img class="m09-start" src="./wonder-mila-standing.webp" alt="" draggable="false"/>${lots}</div><div class="m08-tools ${live ? '' : 'is-empty'}"><div class="m08-pots" data-m08-out>${live ? pots : ''}</div>${live ? check('data-m08-check', work.fill.includes(null)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  }
};
