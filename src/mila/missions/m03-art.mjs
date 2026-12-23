// Visuels de la mission 03 de Wonder Mila : planches fournies par le créateur,
// découpées en images à fond transparent dans public/mila/m03/. Les groupes
// d'objets sont composés par le jeu (taille constante dans un item, aucun
// chevauchement, aucun chiffre) ; tout texte est rendu par le jeu.

export const M03_ASSET_FILES = {
  introduction: './mila/m03/introduction.webp', // 1672 × 941, fournie par le créateur
  puzzle: './mila/m03/puzzle.webp'              // 1448 × 804, recadrée depuis 1448 × 1086
};
const BASE = './mila/m03/';

/* Dimensions des images découpées. */
export const SPRITES = {
  assiette: [397, 185], 'ballon-apres': [420, 414], 'ballon-avant': [420, 182], ballon: [236, 383], biscuit: [395, 383],
  'boite-apres': [420, 297], 'boite-avant': [420, 297], 'cadeau-apres': [420, 366], 'cadeau-avant': [420, 329],
  carre: [253, 246], coeur: [328, 286], 'coffre-apres': [420, 297], 'coffre-avant': [420, 389], couronne: [402, 273],
  cupcake: [375, 420], etoile: [314, 293], fleur: [337, 312], fraise: [344, 420], 'gateau-apres': [420, 404],
  'gateau-avant': [420, 351], licorne: [420, 381], panier: [420, 236], rectangle: [420, 162], rond: [291, 298], triangle: [296, 254]
};
export const src = name => (name === 'lapin' ? './mila/m02/lapin.webp' : `${BASE}${name}.webp`);
export const imgTag = (name, cls = '', alt = '') => `<img class="${cls}" src="${src(name)}" alt="${alt}" draggable="false"/>`;

/* Image centrée dans une case carrée de côté `size` (cx, cy = centre). */
export function cell(name, cx, cy, size, { cls = '' } = {}) {
  const [w, h] = SPRITES[name];
  const k = size / Math.max(w, h), iw = w * k, ih = h * k;
  return `<image class="${cls}" href="${src(name)}" x="${(cx - iw / 2).toFixed(1)}" y="${(cy - ih / 2).toFixed(1)}" width="${iw.toFixed(1)}" height="${ih.toFixed(1)}"/>`;
}

/* ---------- Groupes (D1, D4) : carte 300 × 120 ----------
   `size` est commun à toutes les cartes d'un item (taille constante). */
export const GROUP_CARD = { width: 300, height: 120 };
export const groupSize = maxCount => Math.min(78, 270 / Math.max(maxCount, 3));

export function groupPositions(count, layout, size) {
  const { width: W, height: H } = GROUP_CARD, cy = H / 2;
  if (layout === 'triangle' && count === 2) return [[W / 2 - size * 0.75, cy - size * 0.32], [W / 2 + size * 0.75, cy + size * 0.32]];
  if (layout === 'triangle' && count === 3) return [[W / 2 - size * 0.8, cy + size * 0.36], [W / 2 + size * 0.8, cy + size * 0.36], [W / 2, cy - size * 0.38]];
  // Étalé (moins d'objets sur plus d'espace) ou serré, mêmes dimensions d'objets.
  const gap = layout === 'spread' ? Math.min(size * 1.9, (W - size) / Math.max(count - 1, 1)) : layout === 'tight' ? size * 1.02 : size * 1.18;
  const start = W / 2 - (gap * (count - 1)) / 2;
  return Array.from({ length: count }, (_, i) => [start + i * gap, cy]);
}

export function groupSvg(obj, count, { layout = 'line', size = groupSize(count) } = {}) {
  const pos = groupPositions(count, layout, size);
  return `<svg viewBox="0 0 ${GROUP_CARD.width} ${GROUP_CARD.height}" aria-hidden="true">${pos.map(([x, y]) => cell(obj, x, y, size)).join('')}</svg>`;
}
