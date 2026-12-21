import { MISSION_05 } from './mission-05.mjs';

export function unlockStadiumBootsIfComplete(rewards){
 const pieces=rewards.missions?.m05?.pieces||[];
 if(!MISSION_05.challenges.every(challenge=>pieces.includes(challenge.id)))return false;
 rewards.equipment ||= {};
 if(rewards.equipment.stadiumBoots)return false;
 rewards.equipment.stadiumBoots=true;
 return true;
}

const BOOT_SHAPE='<path d="M25 9 H67 L70 49 Q90 52 94 68 Q98 88 84 90 H18 Q7 88 9 75 L15 56 L18 9 Z" fill="#1677bf" stroke="#102e50" stroke-width="6" stroke-linejoin="round"/><path d="M42 20 L31 42 H43 L39 58 L59 34 H49 L56 20 Z" fill="#ffdf43"/><path d="M14 82 Q50 87 90 82" fill="none" stroke="#102e50" stroke-width="5" stroke-linecap="round"/>';
export const STADIUM_BOOT=`<svg viewBox="0 0 104 100" aria-hidden="true">${BOOT_SHAPE}</svg>`;
export const STADIUM_BOOTS=`<svg viewBox="0 0 208 100" aria-hidden="true"><g transform="translate(104 0) scale(-1 1)">${BOOT_SHAPE}</g><g transform="translate(104 0)">${BOOT_SHAPE}</g></svg>`;
