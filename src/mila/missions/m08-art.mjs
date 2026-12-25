// Visuels de la mission 08 de Wonder Mila : illustrations du créateur découpées
// dans public/mila/m08/, images déjà fournies pour M02 à M07. Dalles, lampions,
// scène et portant sont dessinés ici ou en CSS.
import { TINTS, thingTag } from './m06-art.mjs';

export const M08_ASSET_FILES = {
  introduction: './mila/m08/introduction.webp', // 1344 × 756
  puzzle: './mila/m08/puzzle.webp'              // 1344 × 747, au format du plateau
};
const image = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" draggable="false"/>`;

/* D2 */
const FOOD_FILES = { 'petit gâteau': 'm03/cupcake', biscuit: 'm03/biscuit', fraise: 'm03/fraise', pomme: 'm04/pomme', 'étoile': 'm03/etoile' };
export const snackSrc = food => `./mila/${FOOD_FILES[food]}.webp`;
export const snackTag = food => image(snackSrc(food));
export const guestSrc = color => `./mila/m08/licorne-${color}.webp`;
export const guestTag = color => image(guestSrc(color), 'm08-guest');
export const PLATE = './mila/m03/assiette.webp';

/* D3 : étoile et cœur (démonstration) sont dessinés comme en M06. */
const COSTUME = { H: 'chapeau', C: 'cape', S: 'chaussons' }, COLOR = { r: 'rouge', b: 'bleu', j: 'jaune' };
export const costumeSrc = id => `./mila/m08/${COSTUME[id[0]]}-${COLOR[id[1]]}.webp`;
export const costumeTag = (id, cls = '') => (COSTUME[id[0]] ? image(costumeSrc(id), cls) : thingTag(id, cls));
/* En-tête de colonne : le costume sans sa couleur. */
export const sortTag = thing => costumeTag(`${thing}j`, 'm06-grey');

/* D4 et D5 : largeur ÷ hauteur de chaque image, pour garder les pieds sur la même ligne. */
const ARTISTS = {
  licorne: ['m03/licorne', 420 / 381], poney: ['m02/poney', 559 / 427], lapin: ['m02/lapin', 328 / 400], chien: ['m02/chien', 426 / 397], canard: ['m02/canard', 410 / 402], chat: ['m02/chat', 400 / 357],
  'cœur': ['m03/coeur', 328 / 286], poussin: ['m04/poussin', 354 / 360], tortue: ['m05/tortue', 320 / 191], 'éléphant': ['m07/elephant', 383 / 318], 'hérisson': ['m07/herisson', 320 / 272], kangourou: ['m07/kangourou', 272 / 364],
  ballon: ['m03/ballon', 236 / 383], 'étoile': ['m03/etoile', 314 / 293], cadeau: ['m03/cadeau-apres', 420 / 366], fleur: ['m03/fleur', 337 / 312]
};
export const artistSrc = who => `./mila/${ARTISTS[who][0]}.webp`;
export const artistRatio = who => ARTISTS[who][1];
export const artistTag = who => image(artistSrc(who));

/* D1 : une dalle ; D6 : un lampion, toujours de la même couleur, seule la forme change. */
export const tileTag = color => `<i class="m08-tile" style="background:${TINTS[color]}"></i>`;
const LINE = 'stroke="#15151b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const SHAPES = {
  E: '<path d="M50 34 L57 53 L77 54 L61 66 L67 86 L50 74 L33 86 L39 66 L23 54 L43 53 Z"/>',
  C: '<path d="M50 86 C24 67 22 54 26 46 C32 35 45 37 50 49 C55 37 68 35 74 46 C78 54 76 67 50 86 Z"/>',
  F: `${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="45" rx="10" ry="12" transform="rotate(${a} 50 61)"/>`).join('')}<circle cx="50" cy="61" r="8" fill="#ffe9a8"/>`,
  L: '<path d="M58 35 A27 27 0 1 0 75 76 A24 24 0 0 1 58 35 Z"/>'
};
export const lanternSvg = id => `<svg viewBox="0 0 100 120" aria-hidden="true"><path d="M50 2 V14" ${LINE}/><rect x="34" y="12" width="32" height="12" rx="4" fill="#5c1f4a" ${LINE}/><ellipse cx="50" cy="62" rx="45" ry="41" fill="#ffd98a" ${LINE}/><g fill="#7a2a8f">${SHAPES[id]}</g><rect x="36" y="100" width="28" height="11" rx="4" fill="#5c1f4a" ${LINE}/></svg>`;
export const stageSvg = '<svg class="m08-podium" viewBox="0 0 100 100" aria-hidden="true"><path d="M8 82 V22 Q50 -4 92 22 V82 Z" fill="#4a2a7a" stroke="#15151b" stroke-width="5" stroke-linejoin="round"/><path d="M8 24 Q50 0 92 24 Q88 60 70 80 Q78 48 60 24 Q50 32 40 24 Q22 48 30 80 Q12 60 8 24 Z" fill="#e0457f" stroke="#15151b" stroke-width="4" stroke-linejoin="round"/><path d="M50 40 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ffd23f"/><rect x="3" y="80" width="94" height="16" rx="4" fill="#c98a52" stroke="#15151b" stroke-width="5"/></svg>';
