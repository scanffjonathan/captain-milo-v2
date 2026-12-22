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

// Version portée : le casque est tracé dans le repère de l'image de chaque pose
// (viewBox = dimensions du PNG). Il se superpose donc exactement à la tête,
// couvre tous les cheveux et laisse le masque et le visage visibles.
const SHELL = 'fill="#d5dbe5" stroke="#172945" stroke-width="15" stroke-linejoin="round"';
const PANEL = 'fill="#9e263e" stroke="#172945" stroke-width="9" stroke-linejoin="round"';
const RIM = 'fill="none" stroke="#a8b4c4" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"';
const THREE_QUARTER = `<path d="M354 350C346 232 430 156 548 156C664 156 728 226 728 322Q728 342 712 340L704 300Q560 284 432 346L428 436Q424 462 398 458Q360 418 354 350Z" ${SHELL}/><path d="M392 316C402 246 442 200 498 180L506 274Q446 286 392 316ZM610 186C650 200 680 232 692 274Q656 267 620 267Z" ${PANEL}/><path d="M404 424L411 352" ${RIM}/>`;
const front = brim => `<path d="M362 345C356 222 432 157 547 157C662 157 738 222 732 345Q730 404 706 440Q682 440 682 416L684 ${brim}Q547 ${brim - 42} 410 ${brim}L412 416Q412 440 388 440Q364 404 362 345Z" ${SHELL}/><path d="M398 300C408 238 440 200 490 181L500 277Q446 284 398 300ZM696 300C686 238 654 200 604 181L594 277Q648 284 696 300Z" ${PANEL}/><path d="M389 408L386 342M705 408L708 342" ${RIM}/>`;
const PROFILE = `<path d="M868 326C880 236 800 186 700 186C590 186 520 266 520 366C522 432 558 482 612 504Q656 500 668 452L664 360Q760 322 868 326Z" ${SHELL}/><path d="M574 300C598 246 646 214 708 210C764 208 812 224 838 256Q738 246 652 300Q612 322 574 300Z" ${PANEL}/><circle cx="622" cy="412" r="34" fill="#526479" stroke="#172945" stroke-width="13"/><circle cx="622" cy="412" r="12" fill="#cfd9e3"/>`;
const worn = (width, height, art, transform = '') => `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><g${transform ? ` transform="${transform}"` : ''}>${art}</g></svg>`;
export const ISLAND_HELMET_WORN = {
  neutral: worn(1100, 1430, THREE_QUARTER),
  success: worn(1100, 1430, front(326)),
  try: worn(1100, 1430, front(350), 'translate(518 350) rotate(-14) scale(1.03) translate(-547 -342)'),
  run: worn(1199, 1312, PROFILE),
  tuck: worn(1312, 1199, PROFILE, 'translate(627 383) rotate(39) scale(1.2) translate(-630 -408)'),
  fly: worn(1774, 887, PROFILE, 'translate(1047 328) scale(1.32) translate(-630 -408)'),
};
