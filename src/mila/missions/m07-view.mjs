// Rendu des items de la mission 07 « Le château endormi ».
// Aucun indice avant la réponse : ni nombre d'actions attendues, ni retour avant
// la coche. Seuls chiffres écrits : ceux des recettes (D3), l'objet du défi.
import { M07_ASSET_FILES, personTag, wordTag, stopSvg, doorSvg, potSvg, bedSvg, blanketSvg, wandSvg, flagSvg } from './m07-art.mjs';
import { foodTag, mudSvg, arrowSvg } from './m06-art.mjs';
import { cellId } from './m06-data.mjs';
import { twoSteps } from './m06-view.mjs';
import { POT, the, clueText, windowId, recipeCorrection, keepsPlace, wrongFlag, enumerate } from './m07-data.mjs';
import { walkGarden, TAPS_MAX } from '../mila-mechanics-m07.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];
const done = cur => (cur.phase === 'success' ? 'is-done' : '');
const check = (attr, disabled) => `<button class="m03-check m04-check" ${attr} aria-label="J’ai terminé" ${disabled ? 'disabled' : ''}>✔</button>`;
const mila = './wonder-mila-standing.webp';
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Phrases de correction ---------- */
function gardenCorrection(item, { answer }) {
  const { stop, taken, skipped } = walkGarden(item, answer), missing = item.stop_names[taken] === 'fleur' ? 'la fleur' : 'la clé';
  if (stop === 'out') return `Ici, Mila sort du jardin. ${item.correction}`;
  if (stop === 'mud') return `Ici, Mila marche dans la flaque. ${item.correction}`;
  if (stop === 'early') return `Mila arrive à la porte trop tôt : il reste des flèches. ${item.correction}`;
  if (stop === 'short') return `Ici, Mila n’arrive pas jusqu’à la porte. ${item.correction}`;
  if (skipped) return `Mila a pris la fleur avant la clé. ${item.correction}`;
  return `Mila est arrivée à la porte, mais sans ${missing} : la porte reste fermée. ${item.correction}`;
}
function windowsCorrection(item, { relations }) {
  const of = error => relations.filter(r => r.error === error).map(r => the(r.object)), swapped = of('gauche et droite inversées'), astray = of('place'), missing = of('oubli'), extra = of('en trop'), parts = [];
  if (swapped.length) parts.push(`${cap(enumerate(swapped))} : c’est l’autre côté.`);
  if (astray.length) parts.push(`${cap(enumerate(astray))} : ce n’est pas la même fenêtre.`);
  if (missing.length) parts.push(`Il manque ${enumerate(missing)}.`);
  if (extra.length) parts.push(`${cap(enumerate(extra))} ne dort pas dans le château de gauche.`);
  return `${parts.slice(0, 2).join(' ')} ${item.correction}`;
}
const bedsCorrection = (item, { relations }) => {
  const broken = relations.filter(r => !r.correct);
  return `Regarde les lits entourés. ${broken.map(r => clueText(item.clues[r.clue])).join(' ')}`;
};
export function m07Correction(item, answered) {
  if (!answered) return item.correction;
  if (item.mechanic_id === 'path') return gardenCorrection(item, answered);
  if (item.scene === 'windows') return windowsCorrection(item, answered);
  if (item.scene === 'beds') return bedsCorrection(item, answered);
  if (item.scene === 'recipe') return recipeCorrection(item, answered.relations);
  if (item.mechanic_id === 'fix_pattern') return answered.answer.choice ? wrongFlag(item, answered.answer.choice) : keepsPlace(item, answered.answer.place);
  return item.correction;
}

/* Jardin (D1), repris par la tournée de M09 : `art` dessine les étapes et l'arrivée. */
const GARDEN_ART = {
  stop: (item, n, live) => `<span class="m07-stop ${live ? '' : 'is-taken'}" data-m07-stop="${n}">${stopSvg[item.stop_names[n]]}</span>`,
  goal: (item, live) => `<span class="m07-door">${doorSvg(!live)}${live ? '' : `<i data-m07-door>${doorSvg(false)}</i>`}</span>`
};
export function gardenView(item, cur, { work, star }, art = GARDEN_ART) {
  const live = interactive(cur), answered = last(cur)?.answer, [w, h] = item.grid, own = live ? [item.start] : walkGarden(item, answered).cells;
  const trail = correcting(cur) ? item.shown_path : own, here = trail.at(-1), run = live ? [] : correcting(cur) ? [...own, null, ...item.shown_path] : own;
  const thing = id => {
    const n = item.stops.indexOf(id);
    if (n >= 0) return art.stop(item, n, live);
    if (id === item.goal) return art.goal(item, live);
    return item.mud.includes(id) ? mudSvg : '';
  };
  const cells = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    const id = cellId(x, y), step = trail.includes(id) && id !== here && !item.stops.includes(id);
    return `<div class="m06-cell" data-m06-at="${id}">${thing(id)}${step ? '<i class="m06-step"></i>' : ''}${id === here ? `<img class="m06-walker" ${run.length > 1 ? `data-m06-run="${run.map(c => c || '-').join(' ')}"` : ''} src="${mila}" alt="" draggable="false"/>` : ''}</div>`;
  }).join('')).join('');
  const arrows = live ? work.arrows : correcting(cur) ? item.expected : answered;
  const strip = `<div class="m06-strip">${arrows.map((a, i) => (live ? `<button class="m06-slot ${a ? 'full' : ''}" data-m06-slot="${i}" aria-label="Place de flèche">${a ? arrowSvg(a) : ''}</button>` : `<span class="m06-slot full">${arrowSvg(a)}</span>`)).join('')}</div>`;
  const palette = live ? `<div class="m06-palette">${['↑', '←', '→', '↓'].map((a, i) => `<button class="m06-arrow at-${i}" data-m06-arrow="${a}" aria-label="Flèche">${arrowSvg(a)}</button>`).join('')}</div>` : '';
  return `<div class="m06-path mode-build ${done(cur)}"><div>${strip}<div class="m06-board" style="--w:${w};--h:${h}">${cells}</div></div><div class="m06-path-side ${live ? '' : 'is-empty'}">${palette}${live ? check('data-m06-go', !arrows.every(Boolean)) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
}

export const M07_VIEW = {
  goal: { emoji: '🏰', label: 'Le bal du château' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M07_ASSET_FILES.introduction)}" alt="Wonder Mila et la licorne entrent sur la pointe des pieds dans la cour du château, où tout le monde dort"/>`,
  correctionText: (item, cur) => (item.mechanic_id === 'fix_pattern' && cur.phase === 'final' && !last(cur).answer.choice ? item.correction : m07Correction(item, last(cur))),
  /* D6 : la seconde phrase remplace la première quand l'erreur est trouvée. */
  instruction: (item, cur, work) => (item.mechanic_id !== 'fix_pattern' || item.automatic ? null : interactive(cur) && work.itemId === item.item_id && work.place ? item.swap_instruction : interactive(cur) ? item.find_instruction : null),

  /* D1 : poser les flèches ; Mila les suit après la coche. */
  path: (item, cur, ctx) => gardenView(item, cur, ctx),

  placeMany(item, cur, ctx) {
    const draw = item.scene === 'beds' ? this.beds : this.windows;
    return correcting(cur) ? twoSteps(draw(item, cur, ctx, true), draw(item, cur, ctx)) : draw(item, cur, ctx);
  },
  /* D2 : le modèle à gauche, les fenêtres à remplir à droite. En M6, les volets se ferment sur le modèle. */
  windows(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), looking = live && item.memory && !work.hidden, answer = live ? work.placements : last(cur).answer;
    const fixed = correcting(cur) && !mine, given = Object.fromEntries(Object.entries(answer).filter(([, z]) => z).map(([who, z]) => [z, who])), at = fixed ? item.expected : given;
    const zone = (x, y) => windowId(x, y);
    const facade = (people, attrs, cls, tag = who => personTag(who)) => `<div class="m07-castle ${cls}" ${attrs}><div class="m07-windows" style="--cols:${item.cols}">${Array.from({ length: item.rows }, (_, y) => Array.from({ length: item.cols }, (_, x) => { const z = zone(x, y); return `<div class="m07-window" ${cls === 'is-mine' && live && !looking ? `data-m04-zone="${z}"` : ''}>${people[z] ? tag(people[z], z) : ''}</div>`; }).join('')).join('')}</div></div>`;
    const piece = who => `<button class="m06-piece ${work.selected === who ? 'selected' : ''}" data-m04-obj="${esc(who)}" aria-label="Personnage">${personTag(who)}</button>`;
    const model = facade(live && item.memory && work.hidden ? {} : item.expected, looking ? 'data-m06-hide role="button" aria-label="Fermer les volets"' : '', `is-model ${looking ? 'is-touchable' : ''} ${live && item.memory && work.hidden ? 'is-shut' : ''}`);
    const own = facade(at, '', 'is-mine', live ? piece : (who, z) => `<span class="m06-piece ${fixed && given[z] !== who ? 'm04-moved' : ''}">${personTag(who)}</span>`);
    const placed = Object.values(given), reserve = live && !looking;
    return `<div class="m07-facades rows-${item.rows} cols-${item.cols} ${done(cur)}"><div class="m07-top ${reserve ? '' : 'is-empty'}"><div class="m06-reserve" data-m04-reserve aria-label="La réserve">${cur.cardOrder.map(who => `<div class="m06-seat">${reserve && !placed.includes(who) ? piece(who) : ''}</div>`).join('')}</div>${reserve ? check('data-m04-check', !placed.length) : ''}</div><div class="m07-pair">${model}${own}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },
  /* D4 : un personnage par lit. En correction, les lits de l'indice oublié sont entourés. */
  beds(item, cur, { work, esc, star }, mine = false) {
    const live = interactive(cur), answered = last(cur), given = Object.fromEntries(Object.entries(live ? work.placements : answered.answer).filter(([, z]) => z).map(([who, z]) => [z, who]));
    if (item.sleeper) given[item.sleeper.zone] = item.sleeper.who;
    const fixed = correcting(cur) && !mine;
    // Un ordre et son inverse sont justes : montrer celui qui ressemble le plus à la réponse.
    const near = fixed ? [...item.solutions].sort((a, b) => Object.keys(b).filter(z => b[z] === given[z]).length - Object.keys(a).filter(z => a[z] === given[z]).length)[0] : given;
    const named = correcting(cur) ? answered.relations.filter(r => !r.correct).flatMap(r => item.clues[r.clue].slice(1)) : [];
    const piece = who => `<button class="m06-piece ${work.selected === who ? 'selected' : ''}" data-m04-obj="${esc(who)}" aria-label="Personnage">${personTag(who)}</button>`;
    const beds = Array.from({ length: item.beds }, (_, i) => {
      const z = `lit-${i + 1}`, who = near[z], still = item.sleeper?.zone === z;
      return `<div class="m07-bed ${named.includes(who) ? 'is-named' : ''} ${still ? 'is-taken' : ''}" ${live && !still ? `data-m04-zone="${z}"` : ''}>${bedSvg}<div class="m07-sleeper">${!who ? '' : live && !still ? piece(who) : `<span class="m06-piece">${personTag(who)}</span>`}</div>${blanketSvg}</div>`;
    }).join('');
    const waiting = cur.cardOrder.map(who => `<div class="m06-seat">${live && !work.placements[who] ? piece(who) : ''}</div>`).join('');
    return `<div class="m07-rooms count-${item.beds} ${done(cur)}"><div class="m07-top ${live ? '' : 'is-empty'}"><div class="m06-reserve" data-m04-reserve aria-label="La réserve">${waiting}</div>${live ? check('data-m04-check', item.pieces.some(p => !work.placements[p.id])) : ''}</div><div class="m07-beds">${beds}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D3 : la recette en chiffres, une marmite, des corbeilles inépuisables. */
  distributeKinds(item, cur, ctx) {
    return correcting(cur) ? twoSteps(this.kitchen(item, cur, ctx, true), this.kitchen(item, cur, ctx)) : this.kitchen(item, cur, ctx);
  },
  kitchen(item, cur, { work, star }, mine = false) {
    const live = interactive(cur), fix = correcting(cur) && !mine, counts = (live ? work.bowls : last(cur).answer)[POT] || {}, order = cur.cardOrder;
    const content = order.flatMap(k => {
      const n = counts[k] || 0, want = item.expected[POT][k] || 0;
      if (!fix) return Array(n).fill([k, '']);
      return [...Array(Math.min(n, want)).fill([k, '']), ...Array(Math.max(want - n, 0)).fill([k, 'm03-added']), ...Array(Math.max(n - want, 0)).fill([k, 'm03-removed'])];
    });
    const food = ([k, cls]) => (live ? `<button class="m06-food" data-m06-food="${k}" data-m06-from="${POT}" aria-label="Retirer">${foodTag(k)}</button>` : `<span class="m06-food ${cls}">${foodTag(k)}</span>`);
    const baskets = order.map(k => (live ? `<button class="m06-basket ${work.selected === k ? 'selected' : ''}" data-m06-food="${k}" data-m06-from="" aria-label="Prendre">${foodTag(k)}</button>` : `<span class="m06-basket">${foodTag(k)}</span>`)).join('');
    const recipe = item.recipe.map(({ food: k, count }) => `<div class="m07-line"><b>${count}</b>${item.dots || correcting(cur) ? `<span class="m07-dots n-${count}">${'<i></i>'.repeat(count)}</span>` : ''}${foodTag(k)}</div>`).join('');
    return `<div class="m06-snack m07-kitchen ${done(cur)}"><div class="m06-baskets" aria-label="Les corbeilles">${baskets}</div><div class="m06-row"><div class="m07-recipe" aria-label="La recette">${recipe}</div><div class="m06-bowl m07-pot" data-m06-bowl="${POT}"><div class="m06-content n-${Math.min(content.length, 9)}">${content.map(food).join('')}</div>${potSvg}</div>${live ? check('data-m06-check', !content.length) : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D5 : un coup de baguette par morceau de mot. */
  taps(item, cur, { work, star }) {
    const live = interactive(cur), n = live ? work.taps : last(cur).answer, wrong = correcting(cur);
    const row = (count, lit, cls = '') => `<div class="m07-squares ${cls}">${Array.from({ length: count }, (_, i) => `<i class="${i < lit ? 'is-lit' : ''} ${live && work.tapped && i === lit - 1 ? 'is-new' : ''}"></i>`).join('')}</div>`;
    const squares = wrong ? `<div class="m07-compare"><p class="m06-two-label">Ta réponse</p>${row(n, n, 'is-mine')}<p class="m06-two-label is-right">La bonne réponse</p>${row(item.expected, item.expected)}</div>`
      : !live ? row(n, n) : item.squares === 'given' ? row(Math.max(item.expected, n), n) : item.squares === 'tapped' ? row(n, n) : '';
    const spark = live && work.tapped && n ? '<span class="m07-spark" aria-hidden="true">✦</span>' : '';
    const picture = `${wordTag(item.word)}${wandSvg}${spark}`;
    return `<div class="m07-magic ${done(cur)}"><div class="m06-row">${live ? `<button class="m07-word ${work.tapped && n ? 'is-tapped' : ''}" data-m07-tap aria-label="Donner un coup de baguette" ${n >= TAPS_MAX ? 'aria-disabled="true"' : ''}>${picture}</button><div class="m07-magic-side">${check('data-m07-check', !n)}<button class="m07-clear" data-m07-clear aria-label="Recommencer les coups" ${n ? '' : 'disabled'}>↺</button></div>` : `<div class="m07-word">${picture}</div>`}</div><div class="m07-squares-place">${squares}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  /* D6 : toucher l'erreur, puis choisir ce qu'il faut mettre à la place. */
  fixPattern(item, cur, ctx) {
    const answer = last(cur)?.answer, garland = (seq, extra) => this.garland(item, cur, ctx, seq, extra);
    if (!correcting(cur)) return garland(cur.phase === 'success' ? item.fixed : item.garland, { mended: cur.phase === 'success' });
    // Premier essai sur un élément juste : on dit la règle, sans montrer où est l'erreur.
    const mine = answer.choice ? garland(item.garland.map((id, i) => (i === answer.place - 1 ? answer.choice : id)), { mark: answer.place }) : garland(item.garland, { mark: answer.place });
    if (cur.phase === 'correction' && !answer.choice) return `<div class="m07-only"><p class="m06-two-label">Ta réponse</p>${mine}</div>`;
    return twoSteps(mine, garland(item.fixed, { mended: true }));
  },
  garland(item, cur, { work, star, esc }, seq, { mark = 0, mended = false } = {}) {
    const live = interactive(cur), found = live && work.place === item.expected.place, draw = this.flagArt || flagSvg;
    const flags = seq.map((id, i) => {
      const at = i + 1, cls = found && at === item.expected.place ? 'is-found' : mark === at ? 'is-marked' : mended && at === item.expected.place ? 'is-mended' : '';
      return live && !found ? `<button class="m07-flag" data-m07-flag="${at}" aria-label="Élément de la guirlande">${draw(id)}</button>` : `<span class="m07-flag ${cls}">${draw(id)}</span>`;
    }).join('');
    const choices = found ? `<div class="m07-choices">${cur.cardOrder.map(id => `<button class="m01-option" data-m07-choice="${esc(id)}" aria-label="À mettre à la place">${draw(id)}</button>`).join('')}</div>` : '<div class="m07-choices is-empty"></div>';
    return `<div class="m07-garland ${item.scene === 'ribbon' ? 'is-ribbon' : ''} ${done(cur)}" style="--n:${seq.length}"><div class="m07-string">${flags}</div>${choices}${cur.phase === 'success' ? star : ''}</div>`;
  }
};
