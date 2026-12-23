// Visuels de la mission 04 de Wonder Mila : planches fournies par le créateur,
// découpées en images à fond transparent dans public/mila/m04/. Groupes,
// guirlandes, tailles et scènes sont composés par le jeu.
// Les quatre animaux regardent à droite : « G » (tête à gauche) = image retournée.

export const M04_ASSET_FILES = {
  introduction: './mila/m04/introduction.webp', // 1672 × 941, fournie par le créateur
  puzzle: './mila/m04/puzzle.webp'              // 1448 × 804, recadrée depuis 1448 × 1086
};
const BASE = './mila/m04/';

/* Dimensions des images découpées. */
export const SPRITES = {
  etoile: [233, 221], fleur: [197, 274], coeur: [245, 211], fraise: [218, 270], pomme: [237, 254], banane: [253, 217], poire: [184, 263],
  robe: [258, 256], bonnet: [251, 251], pantalon: [222, 254], chaussure: [266, 163], tasse: [269, 202], verre: [181, 228], gourde: [167, 267],
  baguette: [211, 257], flacon: [197, 271], chat: [360, 324], chien: [360, 298], lapin: [297, 360], poussin: [354, 360], table: [700, 388], tapis: [700, 268]
};
export const src = name => `${BASE}${name}.webp`;
export const imgTag = (name, cls = '', style = '') => `<img class="${cls}" src="${src(name)}" alt="" draggable="false"${style ? ` style="${style}"` : ''}/>`;

/* Image posée par le milieu de sa base. */
function standing(name, cx, bottom, height, { flip = false, cls = '' } = {}) {
  const [w0, h0] = SPRITES[name], w = height * w0 / h0;
  const art = `<g transform="translate(${cx.toFixed(1)} ${bottom.toFixed(1)})${flip ? ' scale(-1 1)' : ''}"><image href="${src(name)}" x="${(-w / 2).toFixed(1)}" y="${-height}" width="${w.toFixed(1)}" height="${height}"/></g>`;
  return cls ? `<g class="${cls}">${art}</g>` : art;
}

/* ---------- D2 : perles enfilées, dernière place vide ---------- */
export function garlandSvg(beads, filled = null) {
  const step = 72, n = beads.length + 1, width = n * step + 16, cy = 44;
  const x = i => 8 + step / 2 + i * step;
  const one = (b, i, cls = '') => `<image class="${cls}" href="${src(`${b.shape}-${b.color}`)}" x="${x(i) - 30}" y="${cy - 30}" width="60" height="60"/>`;
  const last = x(n - 1);
  return `<svg viewBox="0 0 ${width} 88" aria-hidden="true"><path d="M2 ${cy} H${width - 2}" stroke="#ffe9a8" stroke-width="6" stroke-linecap="round"/>${beads.map((b, i) => one(b, i)).join('')}${filled ? one(filled, n - 1, 'm02-flag-in') : `<rect x="${last - 31}" y="${cy - 31}" width="62" height="62" rx="16" fill="#8a4a86" stroke="#fff" stroke-width="4" stroke-dasharray="8 7"/>`}</svg>`;
}

/* ---------- D4 : groupes d'objets de taille constante (200 × 170) ----------
   Disposition et ordre des objets fixés par `seed`, sans lien avec la réponse. */
const CELL = 70;
const LAYOUTS = {
  1: [[[100, 85]]],
  2: [[[62, 85], [138, 85]], [[64, 48], [136, 122]], [[136, 48], [64, 122]]],
  3: [[[100, 46], [60, 122], [140, 122]], [[60, 48], [140, 48], [100, 124]]],
  4: [[[60, 47], [140, 47], [60, 123], [140, 123]]],
  5: [[[42, 38], [158, 38], [100, 85], [42, 132], [158, 132]]]
};
const seedOf = text => [...text].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export function groupSvg(groups, key) {
  const seed = seedOf(key), objects = groups.flatMap(g => Array(g.count).fill(g.object));
  const spots = LAYOUTS[objects.length][seed % LAYOUTS[objects.length].length], shift = seed % objects.length;
  return `<svg viewBox="0 0 200 170" aria-hidden="true">${objects.map((o, i) => {
    const [cx, cy] = spots[(i + shift) % spots.length], [w0, h0] = SPRITES[o], k = CELL / Math.max(w0, h0), w = w0 * k, h = h0 * k;
    return `<image href="${src(o)}" x="${(cx - w / 2).toFixed(1)}" y="${(cy - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/>`;
  }).join('')}</svg>`;
}

/* ---------- D6 : même dessin à trois échelles, posé sur une base commune ---------- */
// Écarts creusés à la demande du créateur (2026-12-22) : moyen et grand se confondaient.
export const SCALES = { P: 0.4, M: 0.65, G: 1 };
const fit = (name, box) => box * SPRITES[name][1] / Math.max(...SPRITES[name]);
export const sizeSvg = (name, size) => `<svg viewBox="0 0 170 170" aria-hidden="true">${standing(name, 85, 162, fit(name, 154) * SCALES[size])}</svg>`;
/* Rangée de trois, avec la même flèche de lecture sur toutes les cartes. */
export function rowSvg(name, row) {
  const ratio = SPRITES[name][0] / Math.max(...SPRITES[name]);
  const h = fit(name, Math.min(108, 228 / (SCALES.P + SCALES.M + SCALES.G) / ratio)), w = s => h * SCALES[s] * SPRITES[name][0] / SPRITES[name][1];
  const gap = 10, total = row.reduce((a, s) => a + w(s), 0) + gap * 2;
  let x = 130 - total / 2;
  const items = row.map(s => { const at = x + w(s) / 2; x += w(s) + gap; return standing(name, at, 112, h * SCALES[s]); }).join('');
  return `<svg viewBox="0 0 260 145" aria-hidden="true">${items}<path d="M40 130 H212 M200 121 L214 130 L200 139" fill="none" stroke="#9a8a9a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

/* ---------- D5 : scènes 560 × 240 ----------
   Table : plateau (pattes au contact), sol dessous, sol de chaque côté.
   Lapin fixe : devant = côté museau, derrière = côté queue, ou posé dessus.
   Tapis : toutes les pattes sur une même ligne de sol, sur le tapis ou à côté. */
export const SCENE = { width: 560, height: 240 };
export const ANIMAL_H = 62;
const GROUND = 228, TABLE_W = 250, TABLE_H = TABLE_W * 388 / 700, TABLE_TOP = GROUND - TABLE_H;
const RUG_W = 340, RUG_H = RUG_W * 268 / 700, RUG_FEET = 188, RABBIT_H = 118;
/* `x` reprend celui de la banque ; rect = zone tactile, feet = ligne des pattes. */
const GEOMETRY = {
  table: { left: { x: 76, feet: GROUND, rect: [6, 100, 140, 134] }, on: { x: 280, feet: TABLE_TOP + TABLE_H * 0.22, rect: [155, 12, 250, 124] }, under: { x: 280, feet: GROUND, rect: [200, 152, 160, 82] }, right: { x: 484, feet: GROUND, rect: [414, 100, 140, 134] } },
  lapin: { left: { x: 138, feet: GROUND, rect: [68, 118, 140, 116] }, over: { x: 280, feet: GROUND - RABBIT_H + 8, rect: [210, 26, 140, 88] }, right: { x: 422, feet: GROUND, rect: [352, 118, 140, 116] } },
  tapis: { left: { x: 60, feet: RUG_FEET, rect: [10, 104, 98, 126] }, rug: { x: 280, feet: RUG_FEET, rect: [146, 104, 268, 126] }, rug1: { x: 190, feet: RUG_FEET, rect: [146, 104, 86, 126] }, rug2: { x: 280, feet: RUG_FEET, rect: [237, 104, 86, 126] }, rug3: { x: 370, feet: RUG_FEET, rect: [328, 104, 86, 126] }, right: { x: 500, feet: RUG_FEET, rect: [452, 104, 98, 126] } }
};
export const zoneGeometry = (support, id) => GEOMETRY[support][id];
const pct = (v, total) => `${((v / total) * 100).toFixed(2)}%`;
export function zoneStyle(support, id) {
  const [x, y, w, h] = GEOMETRY[support][id].rect;
  return `left:${pct(x, SCENE.width)};top:${pct(y, SCENE.height)};width:${pct(w, SCENE.width)};height:${pct(h, SCENE.height)}`;
}
export function supportSvg(support, { facing = null, extra = '' } = {}) {
  const art = support === 'table' ? `<rect x="8" y="${GROUND - 3}" width="544" height="6" rx="3" fill="#cde8b5"/>${standing('table', 280, GROUND, TABLE_H)}`
    : support === 'lapin' ? `<rect x="8" y="${GROUND - 3}" width="544" height="6" rx="3" fill="#cde8b5"/>${standing('lapin', 280, GROUND, RABBIT_H, { flip: facing === 'G' })}`
      : standing('tapis', 280, 236, RUG_H);
  return `<svg viewBox="0 0 ${SCENE.width} ${SCENE.height}" aria-hidden="true">${art}${extra}</svg>`;
}
export const placedSvg = (support, zone, animal) => { const g = GEOMETRY[support][zone]; return standing(animal, g.x, g.feet, ANIMAL_H, { cls: 'placed-object' }); };

/* Position (en %) d'un animal de la consigne double ; deux animaux d'une même
   zone sont côte à côte. */
export function animalStyle(support, zone, animal, index = 0, count = 1) {
  const g = GEOMETRY[support][zone], w = ANIMAL_H * SPRITES[animal][0] / SPRITES[animal][1];
  const cx = g.x + (count > 1 ? (index ? 37 : -37) : 0);
  return `left:${pct(cx - w / 2, SCENE.width)};top:${pct(g.feet - ANIMAL_H, SCENE.height)};width:${pct(w, SCENE.width)};height:${pct(ANIMAL_H, SCENE.height)}`;
}
