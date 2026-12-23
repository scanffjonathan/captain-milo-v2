// Visuels de la mission 05 de Wonder Mila : illustrations du créateur découpées
// dans public/mila/m05/ (dimensions réelles dans SPRITES).
// Rubans, cordes, anguilles, tours, algues et mâts restent dessinés ici : leur
// longueur varie, une image serait déformée.

export const M05_ASSET_FILES = {
  introduction: './mila/m05/introduction.webp', // 1672 × 941
  puzzle: './mila/m05/puzzle.webp'              // 1672 × 929, au format du plateau
};
const BASE = './mila/m05/';

/* Dimensions des images. */
export const SPRITES = {
  poisson: [320, 254], crabe: [320, 219], tortue: [320, 191], etoile: [320, 304], coquillage: [320, 256], perle: [311, 320],
  rocher: [380, 214], coffre: [380, 252], corail: [380, 247], 'coffre-ouvert': [507, 476],
  // Histoires : images carrées, même échelle et même sol dans une série.
  ...Object.fromEntries(Object.entries({ chateau: 311, tortue: 320, pomme: 251, fleur: 277, jus: 248 }).flatMap(([n, c]) => [1, 2, 3].map(i => [`${n}-${i}`, [c, c]]))),
  coeur: [245, 211], lapin: [297, 360]
};
/* Cœur et lapin des démonstrations : images de M04. */
export const src = name => (['coeur', 'lapin'].includes(name) ? `./mila/m04/${name}.webp` : `${BASE}${name}.webp`);
export const imgTag = (name, cls = '') => `<img class="${cls}" src="${src(name)}" alt="" draggable="false"/>`;
const beadSrc = b => (b.thing ? src(b.thing) : `./mila/m04/rond-${b.color}.webp`);
export const beadTag = b => `<img src="${beadSrc(b)}" alt="" draggable="false"/>`;

function standing(name, cx, bottom, height, cls = '') {
  const [w0, h0] = SPRITES[name], w = height * w0 / h0;
  return `<image class="${cls}" href="${src(name)}" x="${(cx - w / 2).toFixed(1)}" y="${(bottom - height).toFixed(1)}" width="${w.toFixed(1)}" height="${height.toFixed(1)}"/>`;
}

/* ---------- D1 : longueurs (carte 420 × 84) et hauteurs (carte 130 × 220) ----------
   Même départ à gauche ou même sol ; seules les extrémités gardent leur forme. */
const LINE = 'stroke="#2b1b2e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
export const MAX_LENGTH = 388, MAX_HEIGHT = 196;
export function lengthSvg(object, size, thick = false) {
  const x = 16, w = MAX_LENGTH * size, h = thick ? 50 : 28, top = 42 - h / 2, bottom = 42 + h / 2, end = x + w;
  let art = '';
  if (object === 'ruban') art = `<path d="M${x} ${top} H${end} l${-h * 0.45} ${h / 2} l${h * 0.45} ${h / 2} H${x} Z" fill="#ff6ec7" ${LINE}/><path d="M${x + 6} 42 H${end - h * 0.7}" stroke="#ffd1ec" stroke-width="${h * 0.22}" stroke-linecap="round"/>`;
  if (object === 'corde') {
    const twists = Array.from({ length: Math.max(1, Math.floor((w - 20) / 22)) }, (_, i) => `M${x + 14 + i * 22} ${bottom - 3} L${x + 26 + i * 22} ${top + 3}`).join(' ');
    art = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="10" fill="#e8b867" ${LINE}/><path d="${twists}" stroke="#9a6a2a" stroke-width="4" stroke-linecap="round"/>`;
  }
  if (object === 'baton') art = `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${h / 2}" fill="#b9793f" ${LINE}/><path d="M${x + 16} 38 H${end - 20}" stroke="#d9a26b" stroke-width="4" stroke-linecap="round"/>`;
  if (object === 'anguille') art = `<path d="M${x} 42 Q${x + 22} ${top} ${x + 46} ${top} H${end - 16} a16 ${h / 2} 0 0 1 0 ${h} H${x + 46} Q${x + 22} ${bottom} ${x} 42 Z" fill="#59c7b5" ${LINE}/><path d="M${x + 34} 48 H${end - 34}" stroke="#a6ece0" stroke-width="5" stroke-linecap="round"/><circle cx="${end - 15}" cy="37" r="4.5" fill="#2b1b2e"/><path d="M${end - 17} 48 q6 3 11 -1" fill="none" stroke="#2b1b2e" stroke-width="3" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 420 84" aria-hidden="true">${art}</svg>`;
}
export function heightSvg(object, size) {
  const base = 210, h = MAX_HEIGHT * size, top = base - h;
  let art = '';
  if (object === 'tour') art = `<path d="M33 ${base} V${top + 16} H27 V${top} H43 V${top + 9} H57 V${top} H73 V${top + 9} H87 V${top} H103 V${top + 16} H97 V${base} Z" fill="#ffd98a" ${LINE}/><path d="M55 ${base} v-14 a10 10 0 0 1 20 0 v14 Z" fill="#b9793f" ${LINE}/>`;
  if (object === 'algue') {
    const n = Math.max(1, Math.floor((h - 26) / 30));
    const leaves = Array.from({ length: n }, (_, i) => { const y = base - 14 - i * 30, s = i % 2 ? -1 : 1; return `<path d="M65 ${y} q${s * 14} -20 ${s * 34} -16 q${s * -8} 18 ${s * -34} 16 Z" fill="#4fbf6a" ${LINE}/>`; }).join('');
    art = `<path d="M65 ${base} V${top + 24}" stroke="#2b1b2e" stroke-width="15" stroke-linecap="butt"/><path d="M65 ${base} V${top + 24}" stroke="#4fbf6a" stroke-width="6"/>${leaves}<path d="M65 ${top} q16 16 0 32 q-16 -16 0 -32 Z" fill="#7be08f" ${LINE}/>`;
  }
  if (object === 'mat') art = `<rect x="58" y="${top}" width="14" height="${h}" rx="5" fill="#b9793f" ${LINE}/><path d="M72 ${top + 5} l34 13 l-34 13 Z" fill="#ff6ec7" ${LINE}/>`;
  return `<svg viewBox="0 0 130 220" aria-hidden="true"><path d="M6 212 H124" stroke="#e6cf9a" stroke-width="6" stroke-linecap="round"/>${art}</svg>`;
}

/* ---------- D3 : même dessin à trois échelles, base commune ---------- */
export const SCALES = { P: 0.4, M: 0.65, G: 1 };
export function sizeSvg(name, size) {
  const [w, h] = SPRITES[name], k = 156 / Math.max(w, h);
  return `<svg viewBox="0 0 170 170" aria-hidden="true">${standing(name, 85, 150, h * k * SCALES[size])}</svg>`;
}

/* ---------- D4 : scène 644 × 240, une colonne par zone ---------- */
export const SCENE = { width: 644, height: 240 };
// Animal posé presque aussi grand que dans la réserve, sans déborder de sa colonne.
const GROUND = 222, ANIMAL_BOX = 100;
/* Colonnes des repères un peu plus larges que les places libres. */
const MARK_COL = 1.2;
function layout(item) {
  const n = item.marks.length, gap = SCENE.width / (n * MARK_COL + n + 1), mark = gap * MARK_COL, markW = mark * 0.98;
  const isMark = col => col % 2 === 1, width = col => (isMark(col) ? mark : gap);
  const heightOf = i => markW * SPRITES[item.marks[i]][1] / SPRITES[item.marks[i]][0];
  return { gap, width, heightOf, topOf: col => GROUND - heightOf((col - 1) / 2), center: col => Math.floor(col / 2) * (gap + mark) + (isMark(col) ? gap + mark / 2 : gap / 2) };
}
/* Colonne d'une zone : bout, repère 1, intervalle 1, repère 2… */
const column = (item, id) => (id === 'left' ? 0 : id === 'right' ? item.marks.length * 2 : (+id.at(-1) - 1) * 2 + (id.startsWith('on') ? 1 : 2));
const pct = (v, total) => `${((v / total) * 100).toFixed(2)}%`;
const box = (x, y, w, h) => `left:${pct(x, SCENE.width)};top:${pct(y, SCENE.height)};width:${pct(w, SCENE.width)};height:${pct(h, SCENE.height)}`;
export function zoneStyle(item, id) {
  const { width, topOf, center } = layout(item), col = column(item, id), w = width(col), x = center(col) - w / 2 + 4;
  return id.startsWith('on') ? box(x, topOf(col) - 86, w - 8, 92) : box(x, GROUND - 104, w - 8, 116);
}
function spot(item, id, animal) {
  const { gap, topOf, center } = layout(item), col = column(item, id), [w0, h0] = SPRITES[animal], k = Math.min(ANIMAL_BOX, gap - 6) / Math.max(w0, h0);
  return { x: center(col), feet: id.startsWith('on') ? topOf(col) + 9 : GROUND + 4, w: w0 * k, h: h0 * k };
}
export function animalStyle(item, id, animal) { const s = spot(item, id, animal); return box(s.x - s.w / 2, s.feet - s.h, s.w, s.h); }
export const placedSvg = (item, id, animal) => { const s = spot(item, id, animal); return standing(animal, s.x, s.feet, s.h, 'placed-object'); };
export function reefSvg(item, extra = '') {
  const { heightOf, center } = layout(item);
  return `<svg viewBox="0 0 ${SCENE.width} ${SCENE.height}" aria-hidden="true"><path d="M0 214 Q160 204 322 212 T644 212 V240 H0 Z" fill="#ffe6ae"/>${item.marks.map((m, i) => standing(m, center(i * 2 + 1), GROUND, heightOf(i))).join('')}${extra}</svg>`;
}

/* ---------- D5 : collier en léger arc, une seule place vide ---------- */
export function necklaceSvg(sequence, filled = null) {
  const step = 72, n = sequence.length, width = n * step + 40, sag = 34;
  const x = i => 20 + step / 2 + i * step, y = px => 38 + sag * (1 - ((px - width / 2) / (width / 2)) ** 2);
  const one = (b, i, cls = '') => `<image class="${cls}" href="${beadSrc(b)}" x="${x(i) - 31}" y="${(y(x(i)) - 31).toFixed(1)}" width="62" height="62"/>`;
  return `<svg viewBox="0 0 ${width} 112" aria-hidden="true"><path d="M2 40 Q${width / 2} ${40 + sag * 2} ${width - 2} 40" fill="none" stroke="#ffe9a8" stroke-width="6" stroke-linecap="round"/>${sequence.map((b, i) => (b ? one(b, i) : filled ? one(filled, i, 'm02-flag-in') : `<rect x="${x(i) - 31}" y="${(y(x(i)) - 31).toFixed(1)}" width="62" height="62" rx="16" fill="#8a4a86" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"/>`)).join('')}</svg>`;
}
