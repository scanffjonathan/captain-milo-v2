// Visuels de la mission 02 de Wonder Mila : planches fournies par le créateur
// (animaux, mobilier, enclos, panier), découpées en images séparées à fond
// transparent dans public/mila/m02/. Les scènes sont composées sur des
// ancrages fixés une fois pour toutes (fiche M02 §10), jamais au hasard.
// Les animaux regardent tous vers la droite : « G » (tête à gauche) = image retournée.
import { PALETTE } from './m01-art.mjs';

export const M02_ASSET_FILES = {
  introduction: './mila/m02/introduction.webp', // 1672 × 941, fournie par le créateur
  puzzle: './mila/m02/puzzle.webp'              // 1448 × 804, recadrée depuis 1448 × 1086
};
const BASE = './mila/m02/';
export { PALETTE };

/* Dimensions des images découpées ; tête/queue en fractions (image non retournée). */
export const SPRITES = {
  chien: { w: 426, h: 397, head: [0.8, 0.27], tail: [0.12, 0.36] },
  poney: { w: 559, h: 427, head: [0.86, 0.38], tail: [0.1, 0.62] },
  canard: { w: 410, h: 402, head: [0.7, 0.22], tail: [0.06, 0.52] },
  lapin: { w: 328, h: 400 }, caneton: { w: 261, h: 295 }, chat: { w: 400, h: 357 },
  banc: { w: 516, h: 343 }, table: { w: 461, h: 330 },
  'enclos-rond': { w: 494, h: 310 }, 'enclos-rect': { w: 547, h: 307 }, panier: { w: 436, h: 238 }
};
let clipSeq = 0;
export const spriteWidth = (name, height) => height * SPRITES[name].w / SPRITES[name].h;

/* Image posée par le milieu de sa base (cx, bottom), retournée si `flip`. */
export function sprite(name, cx, bottom, height, { flip = false, cls = '', clipFrom = null } = {}) {
  const w = spriteWidth(name, height);
  // Partie basse seulement (avant d'un contenant) : clipPath en fractions de l'image.
  const id = clipFrom === null ? null : `m02clip${++clipSeq}`;
  const defs = id ? `<clipPath id="${id}" clipPathUnits="objectBoundingBox"><rect x="0" y="${clipFrom}" width="1" height="${(1 - clipFrom).toFixed(3)}"/></clipPath>` : '';
  const art = `<g transform="translate(${cx.toFixed(1)} ${bottom.toFixed(1)})${flip ? ' scale(-1 1)' : ''}">${defs}<image href="${BASE}${name}.webp" x="${(-w / 2).toFixed(1)}" y="${-height}" width="${w.toFixed(1)}" height="${height}"${id ? ` clip-path="url(#${id})"` : ''}/></g>`;
  // Classe animée sur un groupe sans attribut transform (une animation CSS l'écraserait).
  return cls ? `<g class="${cls}">${art}</g>` : art;
}

/* Point de la tête ou de la queue d'un repère posé avec sprite(). */
export function partPoint(name, cx, bottom, height, facing, part) {
  const s = SPRITES[name], w = spriteWidth(name, height);
  const [fx, fy] = s[part];
  const x = -w / 2 + fx * w;
  return { x: cx + (facing === 'G' ? -x : x), y: bottom - height + fy * height };
}

/* Tailles des animaux : repères plus grands que les mobiles. */
export const LANDMARK_H = { chien: 130, poney: 135, canard: 128 };
export const D1_MOBILE_H = { lapin: 76, caneton: 62, chat: 70 };
const D4_LANDMARK_H = { chien: 120, poney: 120 };
export const MOBILE_H = { lapin: 64, caneton: 52, chat: 60, poney: 78, chien: 60 };

/* ---------- D1 : carte devant / derrière (420 × 190, sol commun) ---------- */
export const D1_SCENE = { width: 400, height: 190, ground: 176, landmarkX: 200, sides: { left: 46, right: 354 } };
const groundLine = (w, y) => `<rect x="8" y="${y}" width="${w - 16}" height="6" rx="3" fill="#cde8b5"/>`;
export function frontBehindCard(landmark, mobile, facing, mobileSide, highlight = null) {
  const S = D1_SCENE, h = LANDMARK_H[landmark];
  let mark = '';
  if (highlight) {
    const p = partPoint(landmark, S.landmarkX, S.ground, h, facing, highlight);
    mark = `<circle class="m02-part-mark" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(h * 0.24).toFixed(1)}" fill="none" stroke="#ff4fa8" stroke-width="6" stroke-dasharray="10 7"/>`;
  }
  return `<svg viewBox="0 0 ${S.width} ${S.height}" aria-hidden="true">${groundLine(S.width, S.ground - 3)}${sprite(landmark, S.landmarkX, S.ground, h, { flip: facing === 'G' })}${sprite(mobile, S.sides[mobileSide], S.ground, D1_MOBILE_H[mobile])}${mark}</svg>`;
}

/* ---------- Contenants (enclos, panier) ----------
   floor : point de pose des pattes à l'intérieur (fractions) ;
   front : à partir de cette hauteur, l'avant du contenant est redessiné
   par-dessus l'animal, qui paraît ainsi dedans ;
   interior : zone intérieure (fractions) pour le dépôt. */
export const CONTAINERS = {
  'enclos-rond': { floor: [0.5, 0.66], front: 0.56, interior: [0.16, 0.22, 0.84, 0.74] },
  'enclos-rect': { floor: [0.5, 0.7], front: 0.62, interior: [0.12, 0.14, 0.88, 0.78] },
  panier: { floor: [0.5, 0.6], front: 0.5, interior: [0.12, 0.06, 0.88, 0.56] }
};
const D2_ANIMAL_H = { lapin: 56, caneton: 44, chat: 54, poney: 58 };

/* Contenant (cx, bottom, largeur) avec un animal dedans ou dehors. */
function containerScene(container, cx, bottom, width, animal, where, { animalH, near = false, outsideSide = 'right', outsideX = null } = {}) {
  const c = CONTAINERS[container], s = SPRITES[container];
  const h = width * s.h / s.w, top = bottom - h;
  const back = sprite(container, cx, bottom, h);
  if (!where) return back;
  if (where === 'inside') {
    const ax = cx + (near ? (outsideSide === 'right' ? 1 : -1) * width * 0.14 : 0);
    const feet = top + c.floor[1] * h;
    return back + sprite(animal, ax, feet, animalH) + sprite(container, cx, bottom, h, { clipFrom: c.front });
  }
  const aw = spriteWidth(animal, animalH), gap = near ? 10 : 34;
  const ax = outsideX ?? (outsideSide === 'right' ? cx + width / 2 + gap + aw / 2 : cx - width / 2 - gap - aw / 2);
  return back + sprite(animal, ax, bottom, animalH);
}

/* ---------- D2 : carte dedans / dehors (460 × 190) ---------- */
export const D2_SCENE = { width: 400, height: 180, ground: 170, cx: 200, widths: { 'enclos-rond': 200, 'enclos-rect': 210, panier: 175 } };
export function insideOutsideCard(container, animal, where, { near = false, outsideSide = 'right', highlight = false } = {}) {
  const S = D2_SCENE;
  // Même largeur sur les deux cartes ; réduite si l'animal dehors (écart N1) ne tiendrait pas.
  const width = Math.min(S.widths[container], S.width - 2 * (34 + spriteWidth(animal, D2_ANIMAL_H[animal]) + 8));
  const ch = width * SPRITES[container].h / SPRITES[container].w;
  const scene = containerScene(container, S.cx, S.ground, width, animal, where, { animalH: D2_ANIMAL_H[animal], near, outsideSide });
  const mark = highlight ? `<ellipse class="m02-part-mark" cx="${S.cx}" cy="${(S.ground - ch * 0.5).toFixed(1)}" rx="${(width * 0.56).toFixed(1)}" ry="${(ch * 0.62).toFixed(1)}" fill="none" stroke="#ff4fa8" stroke-width="5" stroke-dasharray="10 7"/>` : '';
  return `<svg viewBox="0 0 ${S.width} ${S.height}" aria-hidden="true">${groundLine(S.width, S.ground - 3)}${scene}${mark}</svg>`;
}

/* ---------- D3 : groupes d'animaux identiques (300 × 130) ---------- */
export function groupCard(animal, count, layout = 'line') {
  let spots;
  if (layout === 'transfer') {
    const h = 56;
    spots = count === 3 ? [[100, 124], [200, 124], [150, 68]] : count === 2 ? [[110, 68], [190, 124]] : [[150, 124]];
    return `<svg viewBox="0 0 300 130" aria-hidden="true">${spots.map(([x, y]) => sprite(animal, x, y, h)).join('')}</svg>`;
  }
  const h = animal === 'chien' ? 72 : 76, step = 94;
  spots = Array.from({ length: count }, (_, i) => 150 + (i - (count - 1) / 2) * step);
  return `<svg viewBox="0 0 300 130" aria-hidden="true">${spots.map(x => sprite(animal, x, 118, h)).join('')}</svg>`;
}

/* ---------- D4 : placer devant / derrière ou dedans / dehors (480 × 220) ---------- */
export const D4_SCENE = { width: 480, height: 220, ground: 205 };
const D4_CONTAINER = { cx: 185, widths: { 'enclos-rond': 240, 'enclos-rect': 250, panier: 210 }, outside: { cx: 410, zone: [348, 30, 126, 180] } };
const D4_SIDES = { left: { cx: 78, zone: [8, 40, 140, 170] }, right: { cx: 402, zone: [332, 40, 140, 170] } };
const sideOf = (facing, relation) => (relation === 'front') === (facing === 'D') ? 'right' : 'left';

export function d4Zones(item) {
  const S = D4_SCENE;
  const toPct = ([x, y, w, h]) => ({ left: (x / S.width) * 100, top: (y / S.height) * 100, width: (w / S.width) * 100, height: (h / S.height) * 100 });
  if (item.facing) return item.zones.map(z => ({ id: z.id, ...toPct(D4_SIDES[sideOf(item.facing, z.id)].zone) }));
  const c = CONTAINERS[item.container], w = D4_CONTAINER.widths[item.container], h = w * SPRITES[item.container].h / SPRITES[item.container].w;
  const top = S.ground - h, left = D4_CONTAINER.cx - w / 2;
  const [x0, y0, x1, y1] = c.interior;
  const inside = [left + x0 * w, top + y0 * h, (x1 - x0) * w, (y1 - y0) * h];
  return item.zones.map(z => ({ id: z.id, ...toPct(z.id === 'inside' ? inside : D4_CONTAINER.outside.zone) }));
}

export function d4Scene(item, shown) {
  const S = D4_SCENE, mobile = item.object.id;
  let body;
  if (item.facing) {
    const landmark = sprite(item.landmark, S.width / 2, S.ground, D4_LANDMARK_H[item.landmark], { flip: item.facing === 'G' });
    const placed = shown ? sprite(mobile, D4_SIDES[sideOf(item.facing, shown)].cx, S.ground, MOBILE_H[mobile], { cls: 'placed-object' }) : '';
    body = landmark + placed;
  } else {
    const w = D4_CONTAINER.widths[item.container];
    body = shown
      ? `<g class="placed-object-wrap">${containerScene(item.container, D4_CONTAINER.cx, S.ground, w, mobile, shown, { animalH: MOBILE_H[mobile], outsideX: D4_CONTAINER.outside.cx })}</g>`
      : containerScene(item.container, D4_CONTAINER.cx, S.ground, w);
  }
  return `<svg viewBox="0 0 ${S.width} ${S.height}" aria-hidden="true">${groundLine(S.width, S.ground - 3)}${body}</svg>`;
}

/* ---------- D5 : sur / sous le banc ou la table, « à côté » en N2 (480 × 220) ---------- */
export const D5_FURNITURE = {
  banc: { width: 280, on: 0.5, legs: [0.17, 0.83], seatBottom: 0.68, onZoneTo: 0.6 },
  table: { width: 240, on: 0.16, legs: [0.12, 0.88], seatBottom: 0.3, onZoneTo: 0.26 }
};
const D5_CX = 195, D5_NEXT = { cx: 418, zone: [362, 60, 114, 150] }, D5_ANIMAL_H = { chat: 54, lapin: 54, caneton: 46 };
const furnitureBox = f => { const F = D5_FURNITURE[f], h = F.width * SPRITES[f].h / SPRITES[f].w; return { F, w: F.width, h, top: D4_SCENE.ground - h, left: D5_CX - F.width / 2 }; };

export function d5Zones(item) {
  const S = D4_SCENE, { F, w, h, top, left } = furnitureBox(item.furniture);
  const toPct = ([x, y, ww, hh]) => ({ left: (x / S.width) * 100, top: (y / S.height) * 100, width: (ww / S.width) * 100, height: (hh / S.height) * 100 });
  const rects = {
    on: [left, 0, w, top + F.onZoneTo * h],
    under: [left + F.legs[0] * w + 6, top + F.seatBottom * h + 4, (F.legs[1] - F.legs[0]) * w - 12, S.ground - (top + F.seatBottom * h) - 2],
    next: D5_NEXT.zone
  };
  return item.zones.map(z => ({ id: z.id, ...toPct(rects[z.id]) }));
}

export function d5Scene(item, shown) {
  const S = D4_SCENE, { F, h, top } = furnitureBox(item.furniture);
  const furniture = sprite(item.furniture, D5_CX, S.ground, h);
  const ah = D5_ANIMAL_H[item.object.id];
  const placed = !shown ? '' : shown === 'on' ? sprite(item.object.id, D5_CX, top + F.on * h, ah, { cls: 'placed-object' })
    : shown === 'under' ? sprite(item.object.id, D5_CX, S.ground, ah, { cls: 'placed-object' })
      : sprite(item.object.id, D5_NEXT.cx, S.ground, ah, { cls: 'placed-object' });
  return `<svg viewBox="0 0 ${S.width} ${S.height}" aria-hidden="true">${groundLine(S.width, S.ground - 3)}${furniture}${placed}</svg>`;
}

/* ---------- D6 : guirlande de fanions (forme fixe, seul le tissu change) ---------- */
const INK = '#2b1b2b';
const pennant = (x, color, extra = '') => `<path d="M${x - 30} 22 L${x + 30} 22 L${x} 100 Z" fill="${PALETTE[color]}" stroke="${INK}" stroke-width="5" stroke-linejoin="round" ${extra}/>`;
export const flagSvg = color => `<svg viewBox="0 0 80 110" aria-hidden="true">${pennant(40, color)}</svg>`;

/* Suite visible + emplacement final vide (non coloré) ; `filled` le complète ;
   `pairs` encadre chaque paire répétée (correction). */
export function garlandSvg(sequence, { filled = null, pairs = false } = {}) {
  const n = sequence.length + 1, step = 84, width = n * step + 20;
  const xs = Array.from({ length: n }, (_, i) => 10 + step / 2 + i * step);
  const rope = `<path d="M4 18 Q${width / 2} 34 ${width - 4} 18" fill="none" stroke="#7a4a2a" stroke-width="5" stroke-linecap="round"/>`;
  const flags = sequence.map((c, i) => pennant(xs[i], c)).join('');
  const last = xs[n - 1];
  const slot = filled ? `<g class="m02-flag-in">${pennant(last, filled)}</g>` : `<path class="m02-empty-slot" d="M${last - 30} 22 L${last + 30} 22 L${last} 100 Z" fill="#ffffff55" stroke="#ffffff" stroke-width="4" stroke-dasharray="8 7" stroke-linejoin="round"/>`;
  const marks = !pairs ? '' : Array.from({ length: Math.ceil(n / 2) }, (_, k) => {
    const a = xs[2 * k], b = xs[Math.min(2 * k + 1, n - 1)];
    return `<rect class="m02-pair" x="${a - 38}" y="8" width="${b - a + 76}" height="100" rx="18" fill="#ffffff40" stroke="#ff4fa8" stroke-width="4"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} 112" aria-hidden="true">${marks}${rope}${flags}${slot}</svg>`;
}
