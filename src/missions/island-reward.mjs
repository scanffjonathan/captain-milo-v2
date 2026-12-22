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

// Version portée : la coiffe conserve les couleurs du gadget et laisse le
// masque et le visage de Milo visibles, contrairement à l'icône de l'armoire.
export const ISLAND_HELMET_WORN = `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M17 58 Q17 7 70 7 Q123 7 123 58 L115 66 Q70 49 25 66 Z" fill="#d5dbe5" stroke="#172945" stroke-width="6" stroke-linejoin="round"/><path d="M29 51 Q33 20 53 14 L48 55 Z M111 51 Q107 20 87 14 L92 55 Z" fill="#9e263e" stroke="#172945" stroke-width="4"/><path d="M25 66 Q70 49 115 66" fill="none" stroke="#172945" stroke-width="6" stroke-linecap="round"/></svg>`;
