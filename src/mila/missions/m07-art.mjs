// Visuels de la mission 07 de Wonder Mila : illustrations du créateur découpées
// dans public/mila/m07/, images déjà fournies pour M02 à M06. Clé, fleur, porte,
// marmite, lits, guirlande et baguette sont dessinés ici.
import { TINTS } from './m06-art.mjs';

export const M07_ASSET_FILES = {
  introduction: './mila/m07/introduction.webp', // 1344 × 756
  puzzle: './mila/m07/puzzle.webp'              // 1344 × 747, au format du plateau
};
const image = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" draggable="false"/>`;
export const personSrc = who => `./mila/m07/${who}.webp`;
export const personTag = (who, cls = '') => image(personSrc(who), cls);

/* D5 : une image par mot ; les personnages du château gardent leur dessin endormi. */
const WORD_FILES = {
  chien: 'm02/chien', lapin: 'm02/lapin', chat: 'm02/chat', canard: 'm02/canard', panier: 'm02/panier',
  fleur: 'm03/fleur', 'cœur': 'm03/coeur', cadeau: 'm03/cadeau-apres', ballon: 'm03/ballon', 'gâteau': 'm03/gateau-avant',
  pantalon: 'm04/pantalon', poisson: 'm05/poisson', champignon: 'm06/champignon-rouge', 'œuf': 'm06/oeuf',
  'éléphant': 'm07/elephant', 'château': 'm07/chateau', 'hérisson': 'm07/herisson', 'rhinocéros': 'm07/rhinoceros',
  'accordéon': 'm07/accordeon', 'caméléon': 'm07/cameleon'
};
export const wordSrc = word => `./mila/${WORD_FILES[word] || `m07/${word}`}.webp`;
export const wordTag = word => image(wordSrc(word));

const LINE = 'stroke="#15151b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const svg = (body, cls = '', box = '0 0 100 100') => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${body}</svg>`;

/* D1 */
const FLOWER = `<g fill="#ff6ec7" ${LINE}>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="50" cy="27" rx="15" ry="19" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="13" fill="#ffd23f" ${LINE}/>`;
export const stopSvg = {
  'clé': svg(`<path d="M46 43 H92 V62 H81 V53 H72 V62 H61 V57 H46 Z" fill="#ffd23f" ${LINE}/><circle cx="30" cy="50" r="22" fill="#ffd23f" ${LINE}/><circle cx="30" cy="50" r="8" fill="#a6e36b" ${LINE}/>`),
  fleur: svg(FLOWER)
};
export const doorSvg = open => svg(`<path d="M12 96 V46 Q12 6 50 6 Q88 6 88 46 V96 Z" fill="#cfc6d6" ${LINE}/>${open
  ? `<path d="M23 96 V48 Q23 18 50 18 Q77 18 77 48 V96 Z" fill="#fff3a8" ${LINE}/><path d="M23 96 V48 Q23 24 38 20 L40 96 Z" fill="#a8683a" ${LINE}/>`
  : `<path d="M23 96 V48 Q23 18 50 18 Q77 18 77 48 V96 Z" fill="#a8683a" ${LINE}/><path d="M41 20 V96 M59 20 V96" stroke="#6b3d1d" stroke-width="3"/><circle cx="66" cy="62" r="5" fill="#ffd23f" stroke="#15151b" stroke-width="3"/>`}`);

/* D3 */
export const potSvg = svg('<path d="M26 60 Q12 150 78 172 H182 Q248 150 234 60 Z" fill="#4d4a5c" stroke="#15151b" stroke-width="6" stroke-linejoin="round"/><path d="M62 168 L52 190 M198 168 L208 190" stroke="#15151b" stroke-width="14" stroke-linecap="round"/><path d="M20 92 Q-2 100 18 124 M240 92 Q262 100 242 124" fill="none" stroke="#15151b" stroke-width="8" stroke-linecap="round"/><path d="M46 82 Q42 122 62 146" fill="none" stroke="#8d8aa0" stroke-width="8" stroke-linecap="round"/><ellipse cx="130" cy="58" rx="114" ry="19" fill="#69c96a" stroke="#15151b" stroke-width="6"/>', 'm07-pot-img', '-8 34 276 166');

/* D4 : tête de lit derrière, couverture devant le personnage. */
export const bedSvg = svg(`<path d="M10 120 V36 Q60 4 110 36 V120 Z" fill="#c98a52" ${LINE}/><rect x="18" y="58" width="84" height="44" rx="16" fill="#fff" ${LINE}/>`, 'm07-bed-back', '0 0 120 150');
export const blanketSvg = svg(`<path d="M6 104 Q60 88 114 104 V144 H6 Z" fill="#7fb8f0" ${LINE}/><path d="M6 104 Q60 88 114 104 V114 Q60 98 6 114 Z" fill="#fff" ${LINE}/><path d="M10 144 V149 M110 144 V149" stroke="#15151b" stroke-width="6" stroke-linecap="round"/>`, 'm07-blanket', '0 0 120 150');

/* D5 */
export const wandSvg = svg('<path d="M40 52 V154" stroke="#5c1f4a" stroke-width="14" stroke-linecap="round"/><path d="M40 52 V154" stroke="#c9a7ff" stroke-width="7" stroke-linecap="round"/><path d="M40 4 L50 30 L77 30 L55 46 L63 72 L40 56 L17 72 L25 46 L3 30 L30 30 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="5" stroke-linejoin="round"/>', 'm07-wand', '0 0 80 160');

/* D6 : fanions de couleur, ou objets suspendus. */
const HUNG = {
  E: `<path d="M50 10 L62 38 L92 40 L69 60 L77 90 L50 73 L23 90 L31 60 L8 40 L38 38 Z" fill="#ffd23f" ${LINE}/>`,
  C: `<path d="M50 88 C10 58 6 38 12 28 C22 10 42 14 50 32 C58 14 78 10 88 28 C94 38 90 58 50 88 Z" fill="#ff3b3b" ${LINE}/>`,
  F: FLOWER, L: `<path d="M62 10 A42 42 0 1 0 88 74 A36 36 0 0 1 62 10 Z" fill="#9fc4ff" ${LINE}/>`
};
export const flagSvg = id => svg(HUNG[id] || `<path d="M8 8 H92 L50 94 Z" fill="${TINTS[id]}" ${LINE}/>`);
