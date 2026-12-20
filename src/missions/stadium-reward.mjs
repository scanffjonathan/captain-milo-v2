import { MISSION_05 } from './mission-05.mjs';

export function unlockStadiumBootsIfComplete(rewards){
 const pieces=rewards.missions?.m05?.pieces||[];
 if(!MISSION_05.challenges.every(challenge=>pieces.includes(challenge.id)))return false;
 rewards.equipment ||= {};
 if(rewards.equipment.stadiumBoots)return false;
 rewards.equipment.stadiumBoots=true;
 return true;
}

export const STADIUM_BOOTS='<svg viewBox="0 0 180 110" aria-hidden="true"><path d="M22 12h42l5 46 27 16q9 5 8 20H13q-4-10 4-24zM107 12h42l5 46 21 16q7 6 5 20h-82q-4-10 4-24z" fill="#1677bf" stroke="#102e50" stroke-width="6" stroke-linejoin="round"/><path d="M44 21l-9 22h12l-5 20 24-29H53l8-13zM129 21l-9 22h12l-5 20 24-29h-13l8-13z" fill="#ffdf43"/><path d="M16 95h88m-4 0h77" stroke="#102e50" stroke-width="7"/></svg>';
