import { MISSION_04 } from './mission-04.mjs';

// Reconcile old saves as well as newly earned pieces, without removing rewards.
export function unlockIslandHelmetIfComplete(rewards) {
  const pieces = rewards.missions?.m04?.pieces || [];
  if (!MISSION_04.challenges.every(challenge => pieces.includes(challenge.id))) return false;
  rewards.equipment ||= {};
  if (rewards.equipment.islandHelmet) return false;
  rewards.equipment.islandHelmet = true;
  return true;
}

export const ISLAND_HELMET = `<svg viewBox="0 0 140 150" aria-hidden="true"><path d="M22 76V62Q22 12 70 10q48 2 48 52v32l-9 30-25 16H56l-25-16z" fill="#d5dbe5" stroke="#172945" stroke-width="6" stroke-linejoin="round"/><path d="M35 42Q40 20 57 16L49 55H29zM105 42Q100 20 83 16l8 39h20z" fill="#9e263e" stroke="#172945" stroke-width="4"/><path d="M27 67l24-6 15 7-5 19-28 2zM113 67l-24-6-15 7 5 19 28 2z" fill="#542637" stroke="#172945" stroke-width="5" stroke-linejoin="round"/><path d="M65 70h10M29 96l18-5 23 10 23-10 18 5-6 25-23 13H58l-23-13z" fill="#a8b4c4" stroke="#172945" stroke-width="5"/><circle cx="70" cy="116" r="13" fill="#526479" stroke="#172945" stroke-width="5"/><path d="M63 116h14" stroke="#cfd9e3" stroke-width="4" stroke-linecap="round"/></svg>`;

// Version portée : même casque intégral que l'icône de l'armoire, tracé dans le
// repère de l'image de chaque pose (viewBox = dimensions du PNG) pour recouvrir
// exactement la tête. Il est élargi car la tête de Milo est plus ronde que l'icône.
const LINE = 'stroke="#172945" stroke-linejoin="round" stroke-linecap="round"';
const helmet = ({ shell, red, lenses, bridge = '', respirator, filter: [cx, cy] }) => `<path d="${shell}" fill="#d5dbe5" stroke-width="16" ${LINE}/><path d="${red}" fill="#9e263e" stroke-width="11" ${LINE}/><path d="${lenses}" fill="#542637" stroke-width="13" ${LINE}/>${bridge && `<path d="${bridge}" fill="none" stroke-width="13" ${LINE}/>`}<path d="${respirator}" fill="#a8b4c4" stroke-width="13" ${LINE}/><circle cx="${cx}" cy="${cy}" r="38" fill="#526479" stroke-width="13" ${LINE}/><path d="M${cx - 21} ${cy}h42" fill="none" stroke="#cfd9e3" stroke-width="12" stroke-linecap="round"/>`;
const FRONT = helmet({
  shell: 'M360 349 V309Q360 166 547 160 Q734 166 734 309 V401L699 487 602 533 H492L395 487Z',
  red: 'M410 252 Q430 189 496 177 L465 289 H387ZM684 252 Q664 189 598 177 L629 289 H707Z',
  lenses: 'M379 324 L473 306 531 326 512 381 403 387ZM715 324 L621 306 563 326 582 381 691 387Z',
  bridge: 'M528 332 L566 332',
  respirator: 'M387 407 L457 392 547 421 637 392 707 407 684 479 594 516 H500L410 479Z',
  filter: [547, 464],
});
const PROFILE = helmet({
  shell: 'M700 186C800 186 880 240 880 340L888 420L866 490L808 530L690 534L612 506C558 482 522 432 520 366C520 266 590 186 700 186Z',
  red: 'M640 318Q650 236 724 210Q790 212 832 262L820 290Q730 292 640 318Z',
  lenses: 'M744 330L826 306L880 322L884 374L808 394L752 380Z',
  respirator: 'M888 412L826 430L748 410L730 440L752 500L808 530L866 490Z',
  filter: [812, 474],
});
const worn = (width, height, art, transform = '') => `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><g${transform ? ` transform="${transform}"` : ''}>${art}</g></svg>`;
export const ISLAND_HELMET_WORN = {
  neutral: worn(1100, 1430, FRONT, 'translate(-9 2)'),
  success: worn(1100, 1430, FRONT),
  try: worn(1100, 1430, FRONT, 'translate(518 350) rotate(-14) scale(1.03) translate(-547 -342)'),
  run: worn(1199, 1312, PROFILE),
  tuck: worn(1312, 1199, PROFILE, 'translate(627 383) rotate(39) scale(1.2) translate(-630 -408)'),
  fly: worn(1774, 887, PROFILE, 'translate(1047 328) scale(1.32) translate(-630 -408)'),
};
