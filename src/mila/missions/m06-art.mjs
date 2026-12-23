// Visuels de la mission 06 de Wonder Mila : illustrations du créateur découpées
// dans public/mila/m06/, fruits de M04, licorne compagnon. Formes, pont, cases,
// flaques, flèches et arc-en-ciel sont dessinés ici.
export const M06_ASSET_FILES = {
  introduction: './mila/m06/introduction.webp', // 1672 × 941
  puzzle: './mila/m06/puzzle.webp'              // 1672 × 929, au format du plateau
};
export const UNICORN = './companions/unicorn/L1.webp';
const OLD_FOODS = ['fraise', 'pomme', 'banane', 'poire'];
const THING = { R: 'ruban', B: 'brosse', C: 'couverture' }, PLACE = { m: 'maison', a: 'arbre', c: 'champignon' };
const COLOR = { r: 'rouge', b: 'bleu', j: 'jaune' };
const image = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" draggable="false"/>`;
export const foodSrc = food => (OLD_FOODS.includes(food) ? `./mila/m04/${food}.webp` : `./mila/m06/${food}.webp`);
export const foodTag = food => image(foodSrc(food));
export const bowlTag = color => image(`./mila/m06/bol-${color}.webp`, 'm06-bowl-img');
export const placeSrc = code => `./mila/m06/${PLACE[code[0]]}-${COLOR[code[1]]}.webp`;
export const thingSrc = code => `./mila/m06/${THING[code[0]]}-${COLOR[code[1]]}.webp`;

const LINE = 'stroke="#15151b" stroke-width="6" stroke-linejoin="round"';
export const TINTS = { r: '#ff1414', b: '#1668ff', j: '#ffe500', v: '#2fbf3a', o: '#ff8a00', i: '#8b2fd0' };
/* D1 : quatre formes de même surface apparente ; le rectangle est deux fois plus long que haut. */
const OUTLINE = {
  C: '<rect x="14" y="14" width="72" height="72"', O: '<circle cx="50" cy="50" r="39"',
  T: '<path d="M50 10 L92 86 H8 Z"', L: '<rect x="4" y="27" width="92" height="46"'
};
export const shapeSvg = code => `<svg viewBox="0 0 100 100" aria-hidden="true">${OUTLINE[code[0]]} fill="${TINTS[code[1]]}" ${LINE}/></svg>`;
/* La même forme, cadrée au ras du trait : posée sur le pont ou sur une pierre, elle la touche vraiment. */
const TIGHT = { C: [11, 78], O: [8, 84], T: [6, 83], L: [24, 52] };
export const standingSvg = code => shapeSvg(code).replace('viewBox="0 0 100 100"', `viewBox="0 ${TIGHT[code[0]][0]} 100 ${TIGHT[code[0]][1]}"`);
export const bridgeSvg = '<svg class="m06-bridge" viewBox="0 0 700 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 6 H700 V60 H640 Q350 6 60 60 H0 Z" fill="#cfc6d6" stroke="#15151b" stroke-width="5" vector-effect="non-scaling-stroke"/></svg>';

/* D5 : étoile et cœur, réservés aux démonstrations. */
const DEMO_THINGS = { E: 'M50 8 L62 38 L94 40 L69 60 L78 92 L50 74 L22 92 L31 60 L6 40 L38 38 Z', K: 'M50 88 C10 58 6 38 12 26 C22 8 42 12 50 30 C58 12 78 8 88 26 C94 38 90 58 50 88 Z' };
export const thingTag = (code, cls = '') => (DEMO_THINGS[code[0]] ? `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><path d="${DEMO_THINGS[code[0]]}" fill="${TINTS[code[1]]}" ${LINE}/></svg>` : image(thingSrc(code), cls));
/* En-tête de colonne : l'objet sans sa couleur (le jaune en gris donne le dessin le plus clair). */
export const columnTag = thing => thingTag(`${thing}j`, 'm06-grey');

/* D4 : flaque et flèches. */
export const mudSvg = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 58 Q8 36 34 34 Q46 18 66 30 Q92 30 88 54 Q94 76 66 76 Q48 88 32 76 Q16 76 14 58 Z" fill="#3f9be8" stroke="#15151b" stroke-width="5"/><path d="M32 48 Q42 40 54 44" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>';
const TURN = { '→': 0, '↓': 90, '←': 180, '↑': 270 };
export const arrowSvg = arrow => `<svg viewBox="0 0 100 100" aria-hidden="true"><path transform="rotate(${TURN[arrow]} 50 50)" d="M12 38 H52 V16 L90 50 L52 84 V62 H12 Z" fill="#ff5fb4" stroke="#15151b" stroke-width="6" stroke-linejoin="round"/></svg>`;

/* D6 : bandes concentriques, la première est celle du haut. */
export function rainbowSvg(bands, { attrs = () => '', cls = () => '' } = {}) {
  const n = bands.length, outer = 292, inner = 66, w = (outer - inner) / n;
  const ring = (R, r) => `M${300 - R} 300 A${R} ${R} 0 0 1 ${300 + R} 300 H${300 + r} A${r} ${r} 0 0 0 ${300 - r} 300 Z`;
  return `<svg class="m06-rainbow" viewBox="0 0 600 306" aria-hidden="true">${bands.map((b, i) => `<path class="m06-band ${cls(i)}" ${attrs(i)} d="${ring(outer - i * w, outer - (i + 1) * w)}" fill="${b ? TINTS[b] : '#fff6fb'}" stroke="#15151b" stroke-width="4" ${b ? '' : 'stroke-dasharray="11 8"'}/>`).join('')}</svg>`;
}
