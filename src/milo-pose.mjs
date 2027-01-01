import { ISLAND_HELMET_WORN } from './missions/island-reward.mjs';
import { DRAGON_WINGS_WORN, HAMMER_WORN, LASSO, STAR_SHIELD_WORN, WINGED_HELMET_WORN } from './missions/syllable-gadgets.mjs';
import { STADIUM_BOOT } from './missions/stadium-reward.mjs';

export const MILO_SHIELD='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 L83 21 V49 Q82 75 50 91 Q18 75 17 49 V21 Z" fill="#41c8e5" stroke="#12346d" stroke-width="6"/><path d="M50 15 V83 Q75 68 76 48 V26 Z" fill="#3189da"/><path d="M54 26 L36 53 H49 L44 72 L65 45 H53 Z" fill="#ffdc4c" stroke="#12346d" stroke-width="2"/></svg>';
export const MILO_BINOCULARS='<svg viewBox="0 0 100 80" aria-hidden="true"><path d="M30 14h12v17h16V14h12l15 33H15z" fill="#25bdc3" stroke="#15346d" stroke-width="6"/><circle cx="29" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="71" cy="51" r="19" fill="#ffd44d" stroke="#15346d" stroke-width="7"/><circle cx="29" cy="51" r="11" fill="#3279b7"/><circle cx="71" cy="51" r="11" fill="#3279b7"/></svg>';
export const MILO_CAPE='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 8 Q50 20 70 8 L90 90 Q68 76 50 94 Q32 76 10 90 Z" fill="#ed4450" stroke="#671e35" stroke-width="5"/></svg>';
const POSES={neutral:'standing',success:'success',try:'try',run:'running',tuck:'tuck',fly:'flying'};

// Aucun état n'est modifié : un équipement n'est montré que s'il est gagné et sélectionné.
export function renderMiloPose(rewards,pose='neutral',{className='',style=''}={}){
 if(!Object.hasOwn(POSES,pose))throw new RangeError('Pose Milo inconnue');
 const wearing=name=>!!rewards?.equipment?.[name] && !!rewards?.equipped?.[name];
 const layer=(name,art)=>`<span class="milo-accessory accessory-${name}" aria-hidden="true">${art}</span>`;
 const accessories=`${wearing('cape')?layer('cape',MILO_CAPE):''}${wearing('dragonWings')?layer('helmet accessory-behind',DRAGON_WINGS_WORN[pose]):''}${wearing('hammer')?layer('helmet accessory-behind',HAMMER_WORN[pose]):''}<img class="milo-pose-image" src="./captain-milo-${POSES[pose]}.webp" alt="Captain Milo"/>${wearing('shield')?layer('shield',MILO_SHIELD):''}${wearing('starShield')?layer('helmet',STAR_SHIELD_WORN[pose]):''}${wearing('islandHelmet')?layer('helmet',ISLAND_HELMET_WORN[pose]):''}${wearing('wingedHelmet')?layer('helmet',WINGED_HELMET_WORN[pose]):''}${wearing('binoculars')?layer('binoculars',MILO_BINOCULARS):''}${wearing('stadiumBoots')?`${layer('boot-left',STADIUM_BOOT)}${layer('boot-right',STADIUM_BOOT)}`:''}${wearing('lasso')?layer('binoculars accessory-lasso',LASSO):''}`;
 return `<span class="milo-pose pose-${pose} ${className}"${style?` style="${style}"`:''}><span class="milo-pose-canvas">${accessories}</span></span>`;
}
