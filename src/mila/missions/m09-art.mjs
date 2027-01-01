// Visuels de la mission 09 de Wonder Mila : illustrations du créateur découpées
// dans public/mila/m09/, biscuit, ballon et étoile de M03. Chiffres, points, dessins
// des lettres et ruban sont dessinés ici. Les chiffres sont en police « Lecture Milo ».
import { TINTS } from './m06-art.mjs';
import { flagSvg } from './m07-art.mjs';

export const M09_ASSET_FILES = {
  introduction: './mila/m09/introduction.webp', // 1344 × 756
  puzzle: './mila/m09/puzzle.webp'              // 1344 × 747, au format du plateau
};
const image = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" draggable="false"/>`;
const LINE = 'stroke="#15151b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';

export const THING_FILES = { biscuit: 'm03/biscuit', ballon: 'm03/ballon', 'étoile': 'm03/etoile', ourson: 'm09/ourson', livre: 'm09/livre', toupie: 'm09/toupie', tasse: 'm04/tasse', assiette: 'm03/assiette' };
export const thingTag = thing => image(`./mila/${THING_FILES[thing]}.webp`);
export const parcelTag = image('./mila/m09/colis.webp', 'm09-box');
export const mailTag = (color = '') => image(`./mila/m09/lettre${color ? `-${color}` : ''}.webp`);

/* Un chiffre suit toujours la taille de son cadre, même pendant un glissé. */
const digit = (n, size, y) => `<text x="50" y="${y}" text-anchor="middle" font-family="'Lecture Milo','Baloo 2',sans-serif" font-weight="700" font-style="normal" font-size="${size}" fill="#15151b">${n}</text>`;
export const plateSvg = n => `<svg class="m09-plate" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="#fff" stroke="#8a5a2a" stroke-width="8"/>${n ? digit(n, 74, 75) : ''}</svg>`;
export const labelSvg = n => `<svg class="m09-label" viewBox="0 0 100 84" aria-hidden="true"><rect x="3" y="3" width="94" height="78" rx="9" fill="#fff" stroke="#8a5a2a" stroke-width="5"/>${digit(n, 74, 67)}</svg>`;
/* Autant de points que le chiffre, sur une seule ligne. */
export const dotsSvg = (n, cls = '') => `<svg class="m09-dots ${cls}" viewBox="0 0 100 24" aria-hidden="true"><rect x="1" y="1" width="98" height="22" rx="11" fill="#fff"/>${Array.from({ length: n }, (_, i) => `<circle cx="${50 + (i - (n - 1) / 2) * 23}" cy="12" r="8" fill="#15151b"/>`).join('')}</svg>`;
/* La maison ; `n` : son numéro, 0 pour une plaque vide, null sans plaque ajoutée. */
export const houseTag = (n = null) => `<span class="m09-house">${image('./mila/m09/maison.webp')}${n === null ? '' : plateSvg(n)}</span>`;

/* D1 : dessins de la lettre. La disposition change d'un exercice à l'autre. */
const SUN = `<svg viewBox="0 0 100 100"><g stroke="#15151b" stroke-width="9" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M50 4 V18" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="25" fill="#ff9d2e" ${LINE}/></svg>`;
const SPOTS = {
  1: [[[150, 92]], [[92, 74]], [[214, 110]]],
  2: [[[95, 92], [205, 92]], [[90, 62], [200, 122]], [[150, 54], [150, 132]]],
  3: [[[70, 92], [150, 92], [230, 92]], [[150, 54], [85, 130], [215, 130]], [[72, 56], [150, 92], [228, 128]]],
  4: [[[95, 54], [205, 54], [95, 130], [205, 130]], [[54, 92], [118, 92], [182, 92], [246, 92]], [[150, 50], [70, 92], [230, 92], [150, 136]]]
};
const GRID = [[54, 54], [118, 54], [182, 54], [246, 54], [54, 130], [118, 130], [182, 130], [246, 130]];
export function spotsOf(item) {
  const total = item.drawn.reduce((sum, g) => sum + g.count, 0), kinds = item.drawn.flatMap(g => Array(g.count).fill(g.kind));
  if (item.drawn.length === 1) return SPOTS[total][item.layout % 3].map((at, i) => ({ at, kind: kinds[i] }));
  // Deux sortes de dessins : mêlées, à des places fixes pour un même exercice.
  const chance = i => { const v = Math.sin((i + 1) * 12.9898 + item.layout * 78.233) * 43758.5453; return v - Math.floor(v); };
  const order = GRID.map((_, i) => i).sort((a, b) => chance(a) - chance(b));
  return kinds.map((kind, i) => ({ at: GRID[order[i]], kind }));
}
/* `lit` : les dessins à compter s'éclairent l'un après l'autre (correction). */
export function sheetSvg(item, lit = false) {
  let rank = 0;
  const marks = spotsOf(item).sort((a, b) => a.at[0] - b.at[0] || a.at[1] - b.at[1]).map(({ at: [x, y], kind }) => {
    const on = lit && kind === item.asked, art = (kind === 'S' ? SUN : flagSvg(kind)).replace('<svg', `<svg x="${x - 27}" y="${y - 27}" width="54" height="54"`);
    return `<g ${on ? `class="m09-lit" style="--i:${rank++}"` : ''}>${on ? `<circle cx="${x}" cy="${y}" r="34" fill="#ffe066"/>` : ''}${art}</g>`;
  }).join('');
  return `<svg class="m09-sheet" viewBox="0 0 300 184" aria-hidden="true"><rect x="4" y="4" width="292" height="176" rx="14" fill="#fff" stroke="#8a5a2a" stroke-width="6"/><rect x="13" y="13" width="274" height="158" rx="8" fill="none" stroke="#e9a6cf" stroke-width="4" stroke-dasharray="16 10"/>${marks}</svg>`;
}

/* D5 : perles de couleur ou petits dessins cousus sur le ruban. */
export const beadSvg = id => (TINTS[id] ? `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="14" width="72" height="72" rx="16" transform="rotate(45 50 50)" fill="${TINTS[id]}" ${LINE}/></svg>` : flagSvg(id));
