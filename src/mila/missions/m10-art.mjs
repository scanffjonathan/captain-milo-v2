// Visuels de la mission 10 de Wonder Mila : illustrations du créateur découpées dans
// public/mila/m10/ (poupées, plante, histoires) ; tasse, assiette, ballon, livre et ourson
// viennent de M03, M04 et M09. Maisons, étagères, main, ballon de la démonstration et
// meubles sont dessinés ici ; les meubles le resteront jusqu'à l'arrivée de leur planche.
import { TINTS } from './m06-art.mjs';

export const M10_ASSET_FILES = {
  introduction: './mila/m10/introduction.webp', // 1344 × 756
  puzzle: './mila/m10/puzzle.webp'              // 1344 × 747, au format du plateau
};
const image = (name, cls = '') => `<img class="${cls}" src="./mila/m10/${name}.webp" alt="" draggable="false"/>`;
const LINE = 'stroke="#15151b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
export const dollTag = who => image(who);
export const plantTag = lit => `<span class="m10-plant ${lit ? 'is-lit' : ''}">${image('plante')}</span>`;
export const roofSvg = '<svg class="m10-roof" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M34 4 H366 L397 38 H3 Z" fill="#b8693c" stroke="#15151b" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';

/* D4 : une couleur franche par meuble, la même que la tache de sa ligne. Étoile et cœur : démonstration. */
const SHAPES = {
  C: c => `<path d="M26 60 V93 M74 60 V93" fill="none" stroke="#15151b" stroke-width="15" stroke-linecap="round"/><path d="M26 60 V93 M74 60 V93" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><rect x="21" y="6" width="58" height="52" rx="11" fill="${c}" ${LINE}/><path d="M40 20 V45 M60 20 V45" ${LINE} fill="none"/><rect x="13" y="51" width="74" height="18" rx="8" fill="${c}" ${LINE}/>`,
  L: c => `<path d="M50 46 V82" fill="none" stroke="#15151b" stroke-width="15"/><path d="M50 46 V82" fill="none" stroke="${c}" stroke-width="6"/><path d="M33 7 H67 L88 50 H12 Z" fill="${c}" ${LINE}/><path d="M24 93 Q26 78 50 78 Q74 78 76 93 Z" fill="${c}" ${LINE}/>`,
  S: c => `<path d="M12 18 Q50 29 88 18 Q80 50 90 82 Q50 72 10 82 Q20 50 12 18 Z" fill="${c}" ${LINE}/><path d="M28 34 L40 42 M72 34 L60 42 M28 66 L40 58 M72 66 L60 58" fill="none" ${LINE}/><circle cx="50" cy="50" r="7" fill="${c}" ${LINE}/>`,
  E: c => `<path d="M50 8 L62 38 L94 40 L69 60 L78 92 L50 74 L22 92 L31 60 L6 40 L38 38 Z" fill="${c}" ${LINE}/>`,
  K: c => `<path d="M50 88 C10 58 6 38 12 26 C22 8 42 12 50 30 C58 12 78 8 88 26 C94 38 90 58 50 88 Z" fill="${c}" ${LINE}/>`
};
export const furnitureTag = ([thing, color]) => `<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[thing](TINTS[color])}</svg>`;
/* En-tête de colonne : le meuble sans sa couleur. */
export const columnTag = thing => `<span class="m06-grey">${furnitureTag(`${thing}j`)}</span>`;

/* D5 : photos ; le ballon de la démonstration est dessiné. */
const BALLOONS = {
  1: `<path d="M22 62 Q34 48 58 54 Q76 50 80 62 Q62 72 50 68 Q34 74 22 62 Z" fill="#ff4f6d" ${LINE}/>`,
  2: `<ellipse cx="50" cy="48" rx="21" ry="25" fill="#ff4f6d" ${LINE}/><path d="M50 73 L42 84 H58 Z" fill="#ff4f6d" ${LINE}/>`,
  3: `<ellipse cx="50" cy="38" rx="31" ry="34" fill="#ff4f6d" ${LINE}/><path d="M50 72 L43 81 H57 Z" fill="#ff4f6d" ${LINE}/><path d="M50 81 Q40 88 51 96" fill="none" ${LINE}/>`
};
export const photoTag = picture => (picture.startsWith('ballon-') ? `<svg viewBox="0 0 100 100" aria-hidden="true">${BALLOONS[picture.at(-1)]}</svg>` : image(picture));

/* D6 : la main de la poupée, paume ouverte ; l'objet donné est posé dessus. */
export const handSvg = '<svg class="m10-hand" viewBox="0 0 120 80" aria-hidden="true"><path d="M6 34 Q30 26 50 36 L70 40 Q82 26 92 30 Q98 36 88 48 L112 46 Q119 52 110 58 L84 66 Q50 78 30 66 L6 62 Z" fill="#fbd0ac" stroke="#15151b" stroke-width="5" stroke-linejoin="round"/></svg>';
