// Espace Wonder Mila : données séparées du profil de Captain Milo.
// Missions déclarées dans MILA_MISSIONS (M01 depuis le 2026-12-20, M02 et M03 le 2026-12-21, M04 et M05 le 2026-12-22, M06 le 2026-12-23, M07 le 2026-12-24, M08 le 2026-12-25, M09 et M10 le 2027-01-01). Une pièce
// par défi terminé (choix créateur fiche M01 §9.2), sans doublon ; gadget par cumul.

import { MILA_M01 } from './missions/m01.mjs';
import { MILA_M02 } from './missions/m02.mjs';
import { MILA_M03 } from './missions/m03.mjs';
import { MILA_M04 } from './missions/m04.mjs';
import { MILA_M05 } from './missions/m05.mjs';
import { MILA_M06 } from './missions/m06.mjs';
import { MILA_M07 } from './missions/m07.mjs';
import { MILA_M08 } from './missions/m08.mjs';
import { MILA_M09 } from './missions/m09.mjs';
import { MILA_M10 } from './missions/m10.mjs';
import { unlockCompanionIfComplete } from '../companions/companion.mjs';
import { COMPANION_GADGETS, unlockCompanionGadgets } from '../companions/companion-gadgets.mjs';
import { toggleGadget, keepOnePerSlot } from '../gadget-slots.mjs';
import { MILA_STORAGE_KEY, freshMilaProfile, normalizeMilaProfile, loadMilaProfile as loadStoredProfile, saveMilaProfile } from './mila-profile.mjs';

// Ré-export pour les modules existants : le profil vit dans mila-profile.mjs.
export { MILA_STORAGE_KEY, freshMilaProfile, normalizeMilaProfile, saveMilaProfile };

/* Gadgets disponibles pour Mila. Chaque future mission en désigne un
   (champ `gadget`) ; un gadget sans mission reste invisible pour l'enfant. */
/* Étagères de l'armoire, de haut en bas comme sur le corps : tête, cou et
   corps, mains, pieds. Chaque gadget indique la sienne (champ `shelf`) ; ajouter ici
   une étagère si une nouvelle famille apparaît.
   `slot` : endroit précis du corps, un seul gadget porté par endroit (`gadget-slots.mjs`). */
export const MILA_SHELVES = ['head', 'body', 'hands', 'feet'];

export const MILA_GADGETS = {
  tiara: { name: 'Diadème étoilé', shelf: 'head', slot: 'head', layer: 'front', className: 'worn-mila-tiara', art: `<svg viewBox="0 0 140 70" aria-hidden="true"><path d="M10 62 L18 22 L42 44 L70 8 L98 44 L122 22 L130 62 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="6" stroke-linejoin="round"/><circle cx="70" cy="40" r="9" fill="#e91e63" stroke="#5c1f4a" stroke-width="4"/><circle cx="34" cy="52" r="5" fill="#7fd6ff"/><circle cx="106" cy="52" r="5" fill="#7fd6ff"/></svg>` },
  wand: { name: 'Baguette d’étoiles', shelf: 'hands', slot: 'leftHand', layer: 'front', className: 'worn-mila-wand', art: `<svg viewBox="0 0 80 160" aria-hidden="true"><path d="M40 52 L40 154" stroke="#5c1f4a" stroke-width="14" stroke-linecap="round"/><path d="M40 52 L40 154" stroke="#c9a7ff" stroke-width="7" stroke-linecap="round"/><path d="M40 4 L50 30 L77 30 L55 46 L63 72 L40 56 L17 72 L25 46 L3 30 L30 30 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="5" stroke-linejoin="round"/></svg>` },
  starCape: { name: 'Cape des étoiles', shelf: 'body', slot: 'back', layer: 'back', className: 'worn-mila-cape', art: `<svg viewBox="0 0 1100 1430" aria-hidden="true"><path d="M400 545 Q550 590 700 545 L835 1185 Q690 1110 550 1215 Q410 1110 265 1185 Z" fill="#8e44c9" stroke="#4a1a6b" stroke-width="18" stroke-linejoin="round"/><g fill="#ffe36b"><path d="M330 1040 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z"/><path d="M760 980 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z"/><path d="M560 1110 l9 20 22 2 -16 15 5 22 -20 -11 -20 11 5 -22 -16 -15 22 -2z"/></g></svg>`, closetArt: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M38 12 Q60 22 82 12 L108 106 Q84 94 60 112 Q36 94 12 106 Z" fill="#8e44c9" stroke="#4a1a6b" stroke-width="6" stroke-linejoin="round"/><path d="M60 50 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ffe36b"/></svg>` },
  fairyBracelet: { name: 'Bracelet de fée étoilé', shelf: 'hands', slot: 'rightHand', layer: 'front', className: 'worn-mila-bracelet', art: `<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M8 18 Q50 34 92 18 V44 Q50 62 8 44 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="7" stroke-linejoin="round"/><path transform="translate(50 38) scale(1.35)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#fff" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></svg>`, closetArt: `<svg viewBox="0 0 140 110" aria-hidden="true"><ellipse cx="70" cy="50" rx="56" ry="34" fill="none" stroke="#5c1f4a" stroke-width="24"/><ellipse cx="70" cy="50" rx="56" ry="34" fill="none" stroke="#ffd23f" stroke-width="13"/><circle cx="15" cy="56" r="8" fill="#7fd6ff" stroke="#5c1f4a" stroke-width="4"/><circle cx="125" cy="56" r="8" fill="#7fd6ff" stroke="#5c1f4a" stroke-width="4"/><circle cx="34" cy="76" r="8" fill="#ff6ec7" stroke="#5c1f4a" stroke-width="4"/><circle cx="106" cy="76" r="8" fill="#ff6ec7" stroke="#5c1f4a" stroke-width="4"/><path transform="translate(70 82) scale(1.25)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#fff" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></svg>` },
  pearlNecklace: { name: 'Collier de perles étoilé', shelf: 'body', slot: 'neck', layer: 'front', className: 'worn-mila-necklace', art: `<svg viewBox="0 0 1100 1430" aria-hidden="true"><path d="M440 552 Q550 640 660 552" fill="none" stroke="#5c1f4a" stroke-width="10"/><g stroke="#5c1f4a" stroke-width="7"><circle cx="440" cy="552" r="14" fill="#fff"/><circle cx="462" cy="568" r="14" fill="#ff6ec7"/><circle cx="484" cy="580" r="14" fill="#fff"/><circle cx="506" cy="589" r="14" fill="#7fd6ff"/><circle cx="528" cy="594" r="14" fill="#fff"/><circle cx="572" cy="594" r="14" fill="#fff"/><circle cx="594" cy="589" r="14" fill="#7fd6ff"/><circle cx="616" cy="580" r="14" fill="#fff"/><circle cx="638" cy="568" r="14" fill="#ff6ec7"/><circle cx="660" cy="552" r="14" fill="#fff"/></g><path transform="translate(550 600) scale(1.9)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></svg>`, closetArt: `<svg viewBox="0 0 140 110" aria-hidden="true"><path d="M18 14 C20 100 120 100 122 14" fill="none" stroke="#5c1f4a" stroke-width="5"/><g stroke="#5c1f4a" stroke-width="4"><circle cx="18" cy="14" r="9" fill="#fff"/><circle cx="22" cy="39" r="9" fill="#ff6ec7"/><circle cx="31" cy="58" r="9" fill="#fff"/><circle cx="45" cy="71" r="9" fill="#7fd6ff"/><circle cx="95" cy="71" r="9" fill="#7fd6ff"/><circle cx="109" cy="58" r="9" fill="#fff"/><circle cx="118" cy="39" r="9" fill="#ff6ec7"/><circle cx="122" cy="14" r="9" fill="#fff"/></g><path transform="translate(70 80) scale(1.25)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></svg>` },
  magicWhistle: { name: 'Sifflet magique', shelf: 'body', slot: 'neck', layer: 'front', className: 'worn-mila-whistle', art: `<svg viewBox="0 0 1100 1430" aria-hidden="true"><path d="M440 548 Q470 700 550 778 Q630 700 660 548" fill="none" stroke="#5c1f4a" stroke-width="23" stroke-linecap="round"/><path d="M440 548 Q470 700 550 778 Q630 700 660 548" fill="none" stroke="#a45be0" stroke-width="11" stroke-linecap="round"/><g transform="translate(544 836) scale(1.05)"><path d="M-86 -34 H6 A46 46 0 1 1 -40 12 V-2 H-86 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="9" stroke-linejoin="round"/><path d="M-46 -34 V-14 H-24" fill="none" stroke="#5c1f4a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="-46" r="11" fill="none" stroke="#5c1f4a" stroke-width="8"/><path transform="translate(6 13) scale(1.35)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#fff" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></g></svg>`, closetArt: `<svg viewBox="0 0 140 162" aria-hidden="true"><path d="M22 14 Q26 66 74 86 Q114 66 118 14" fill="none" stroke="#5c1f4a" stroke-width="18" stroke-linecap="round"/><path d="M22 14 Q26 66 74 86 Q114 66 118 14" fill="none" stroke="#a45be0" stroke-width="6" stroke-linecap="round"/><g transform="translate(74 116) scale(.62)"><path d="M-86 -34 H6 A46 46 0 1 1 -40 12 V-2 H-86 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="9" stroke-linejoin="round"/><path d="M-46 -34 V-14 H-24" fill="none" stroke="#5c1f4a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="-46" r="11" fill="none" stroke="#5c1f4a" stroke-width="8"/><path transform="translate(6 13) scale(1.35)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#fff" stroke="#5c1f4a" stroke-width="4" stroke-linejoin="round"/></g></svg>` },
  fairyBoots: { name: 'Bottes de fée', shelf: 'feet', slot: 'feet', layer: 'front', className: 'worn-mila-boots', art: `<svg viewBox="0 0 1100 1430" aria-hidden="true"><g><path d="M404 1092 C372 1040 322 1036 300 1062 C316 1066 322 1074 322 1080 C306 1082 300 1092 304 1104 C318 1102 328 1106 332 1112 C322 1120 324 1130 332 1138 C356 1146 388 1136 406 1116 Z" fill="#fff" stroke="#5c1f4a" stroke-width="9" stroke-linejoin="round"/><path d="M400 1058 H548 V1180 C552 1200 552 1230 548 1268 Q546 1280 530 1280 H420 Q384 1280 386 1240 Q388 1196 408 1176 Z" fill="#c9a0f2" stroke="#5c1f4a" stroke-width="13" stroke-linejoin="round"/><path d="M388 1246 H548" stroke="#9a66d0" stroke-width="12"/><path d="M394 1052 Q474 1078 552 1052 V1084 Q474 1108 394 1084 Z" fill="#fff" stroke="#5c1f4a" stroke-width="10" stroke-linejoin="round"/><path transform="translate(474 1146) scale(1.75)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="4.5" stroke-linejoin="round"/></g><g transform="translate(1100 0) scale(-1 1)"><g><path d="M404 1092 C372 1040 322 1036 300 1062 C316 1066 322 1074 322 1080 C306 1082 300 1092 304 1104 C318 1102 328 1106 332 1112 C322 1120 324 1130 332 1138 C356 1146 388 1136 406 1116 Z" fill="#fff" stroke="#5c1f4a" stroke-width="9" stroke-linejoin="round"/><path d="M400 1058 H548 V1180 C552 1200 552 1230 548 1268 Q546 1280 530 1280 H420 Q384 1280 386 1240 Q388 1196 408 1176 Z" fill="#c9a0f2" stroke="#5c1f4a" stroke-width="13" stroke-linejoin="round"/><path d="M388 1246 H548" stroke="#9a66d0" stroke-width="12"/><path d="M394 1052 Q474 1078 552 1052 V1084 Q474 1108 394 1084 Z" fill="#fff" stroke="#5c1f4a" stroke-width="10" stroke-linejoin="round"/><path transform="translate(474 1146) scale(1.75)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="4.5" stroke-linejoin="round"/></g></g></svg>`, closetArt: `<svg viewBox="-20 8 246 118" aria-hidden="true"><g><path d="M30 46 C14 22 -8 22 -14 36 C-7 38 -5 42 -5 45 C-13 47 -14 53 -11 59 C-4 58 1 60 3 64 C10 72 24 66 32 58 Z" fill="#fff" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="4"/><path d="M28 26 H72 V86 Q100 88 102 108 Q102 118 92 118 H36 Q28 118 28 108 Z" fill="#c9a0f2" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="6"/><path d="M29 108 H102" stroke="#9a66d0" stroke-width="5"/><path d="M23 18 Q50 27 77 18 V34 Q50 43 23 34 Z" fill="#fff" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="5"/><path transform="translate(51 64) scale(.85)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="4"/></g><g transform="translate(206 0) scale(-1 1)"><g><path d="M30 46 C14 22 -8 22 -14 36 C-7 38 -5 42 -5 45 C-13 47 -14 53 -11 59 C-4 58 1 60 3 64 C10 72 24 66 32 58 Z" fill="#fff" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="4"/><path d="M28 26 H72 V86 Q100 88 102 108 Q102 118 92 118 H36 Q28 118 28 108 Z" fill="#c9a0f2" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="6"/><path d="M29 108 H102" stroke="#9a66d0" stroke-width="5"/><path d="M23 18 Q50 27 77 18 V34 Q50 43 23 34 Z" fill="#fff" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="5"/><path transform="translate(51 64) scale(.85)" d="M0 -20 L6 -7 L20 -6 L9 4 L12 18 L0 10 L-12 18 L-9 4 L-20 -6 L-6 -7 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-linejoin="round" stroke-width="4"/></g></g></svg>` }
};

/* Missions de Wonder Mila. Format attendu (une entrée par mission) :
   { id, number, title, summary, challenges: [{ id, title }], puzzleImage,
     puzzleAlt, gadget: 'tiara' | 'wand' | 'starCape' | … }
   La mission 6 n'a pas de gadget : elle fait gagner l'animal (`companion`) ;
   les missions 7 et 10 font gagner un gadget pour lui (`companionGadget`).
   Le nombre de pièces du puzzle est toujours égal au nombre de défis. */
export const MILA_MISSIONS = [MILA_M01, MILA_M02, MILA_M03, MILA_M04, MILA_M05, MILA_M06, MILA_M07, MILA_M08, MILA_M09, MILA_M10];

export function missionRewards(profile, missionId) {
  const missions = normalizeMilaProfile(profile).rewards.missions;
  missions[missionId] ||= { pieces: [], puzzleCompleted: false };
  missions[missionId].pieces ||= [];
  return missions[missionId];
}

export const pieceCount = mission => mission.challenges.length;

/* Lecture seule : ne crée pas d'entrée vide dans la sauvegarde. */
export const isMissionComplete = (profile, mission) => {
  const pieces = normalizeMilaProfile(profile).rewards.missions[mission.id]?.pieces || [];
  return mission.challenges.every(challenge => pieces.includes(challenge.id));
};

/* Réconcilie les gadgets avec les pièces cumulées, sans jamais en retirer. */
export function unlockMilaGadgets(profile, missions = MILA_MISSIONS) {
  const unlocked = [];
  const equipment = normalizeMilaProfile(profile).rewards.equipment;
  missions.forEach(mission => {
    if (!mission.gadget || equipment[mission.gadget] || !isMissionComplete(profile, mission)) return;
    equipment[mission.gadget] = true;
    unlocked.push(mission.gadget);
  });
  return unlocked;
}

/* Une pièce par défi terminé (même avec erreurs corrigées, choix du créateur
   pour Mila), sans doublon. Retourne true si la
   pièce est nouvelle. Le gadget se débloque quand tous les défis sont réussis,
   même sur plusieurs tentatives. */
export function awardMilaPiece(profile, mission, challengeId) {
  if (!mission.challenges.some(challenge => challenge.id === challengeId)) return false;
  const reward = missionRewards(profile, mission.id);
  if (reward.pieces.includes(challengeId)) return false;
  reward.pieces.push(challengeId);
  unlockMilaGadgets(profile, [mission]);
  unlockCompanionIfComplete(profile, 'wonder-mila', mission);
  unlockCompanionGadgets(profile, 'wonder-mila', MILA_MISSIONS);
  return true;
}

export function toggleMilaGadget(profile, gadgetId) {
  return toggleGadget(normalizeMilaProfile(profile).rewards, MILA_GADGETS, gadgetId);
}

export function completeMilaPuzzle(profile, mission) {
  if (!isMissionComplete(profile, mission)) return false;
  missionRewards(profile, mission.id).puzzleCompleted = true;
  return true;
}

export function loadMilaProfile(storage = globalThis.localStorage) {
  return loadStoredProfile(storage, profile => {
    const gadgets = unlockMilaGadgets(profile).length > 0;
    const animal = MILA_MISSIONS.some(mission => unlockCompanionIfComplete(profile, 'wonder-mila', mission));
    const fixed = keepOnePerSlot(profile.rewards, MILA_GADGETS), petFixed = keepOnePerSlot(profile.rewards.companion, COMPANION_GADGETS);
    return unlockCompanionGadgets(profile, 'wonder-mila', MILA_MISSIONS).length > 0 || animal || gadgets || fixed || petFixed;
  });
}
