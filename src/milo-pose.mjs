import { ISLAND_HELMET } from './missions/island-reward.mjs';

export const MILO_SHIELD='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 L83 21 V49 Q82 75 50 91 Q18 75 17 49 V21 Z" fill="#41c8e5" stroke="#12346d" stroke-width="6"/><path d="M50 15 V83 Q75 68 76 48 V26 Z" fill="#3189da"/><path d="M54 26 L36 53 H49 L44 72 L65 45 H53 Z" fill="#ffdc4c" stroke="#12346d" stroke-width="2"/></svg>';
export const MILO_BINOCULARS='<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M30 14h12v17h16V14h12l15 33H15z" fill="#25bdc3" stroke="#15346d" stroke-width="6"/><circle cx="29" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="71" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="29" cy="51" r="11" fill="#3279b7"/><circle cx="71" cy="51" r="11" fill="#3279b7"/></svg>';
const CAPE='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 8 Q50 20 70 8 L90 90 Q68 76 50 94 Q32 76 10 90 Z" fill="#ed4450" stroke="#671e35" stroke-width="5"/></svg>';
const BOOT='<svg viewBox="0 0 90 90" aria-hidden="true"><path d="M20 5h43l4 44 17 16q5 6 3 17H7q-3-10 5-18z" fill="#1677bf" stroke="#102e50" stroke-width="6" stroke-linejoin="round"/><path d="M45 15L32 39h12l-5 20 25-29H51l7-15z" fill="#ffdf43"/></svg>';
const POSES={neutral:'standing',success:'success',try:'try',run:'running',tuck:'tuck',fly:'flying'};

// Aucun état n'est modifié : un équipement n'est montré que s'il est gagné et sélectionné.
export function renderMiloPose(rewards,pose='neutral',{className='',style=''}={}){
 if(!Object.hasOwn(POSES,pose))throw new RangeError('Pose Milo inconnue');
 const wearing=name=>!!rewards?.equipment?.[name] && !!rewards?.equipped?.[name];
 const layer=(name,art)=>`<span class="milo-accessory accessory-${name}" aria-hidden="true">${art}</span>`;
 const accessories=`${wearing('cape')?layer('cape',CAPE):''}<img class="milo-pose-image" src="./captain-milo-${POSES[pose]}.png" alt="Captain Milo"/>${wearing('shield')?layer('shield',MILO_SHIELD):''}${wearing('islandHelmet')?layer('helmet',ISLAND_HELMET):''}${wearing('binoculars')?layer('binoculars',MILO_BINOCULARS):''}${wearing('stadiumBoots')?`${layer('boot-left',BOOT)}${layer('boot-right',BOOT)}`:''}`;
 return `<span class="milo-pose pose-${pose} ${className}"${style?` style="${style}"`:''}><span class="milo-pose-canvas">${accessories}</span></span>`;
}
