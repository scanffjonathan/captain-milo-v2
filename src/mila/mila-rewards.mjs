// Espace Wonder Mila : données séparées du profil de Captain Milo.
// Les missions de Mila seront ajoutées dans MILA_MISSIONS ; la mécanique
// (pièces sans doublon, gadget débloqué par cumul, puzzle) est déjà prête.

export const MILA_STORAGE_KEY = 'wonder-mila-profile-v1';

/* Gadgets disponibles pour Mila. Chaque future mission en désigne un
   (champ `gadget`) ; un gadget sans mission reste invisible pour l'enfant. */
export const MILA_GADGETS = {
  tiara: { name: 'Diadème étoilé', layer: 'front', className: 'worn-mila-tiara', art: `<svg viewBox="0 0 140 70" aria-hidden="true"><path d="M10 62 L18 22 L42 44 L70 8 L98 44 L122 22 L130 62 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="6" stroke-linejoin="round"/><circle cx="70" cy="40" r="9" fill="#e91e63" stroke="#5c1f4a" stroke-width="4"/><circle cx="34" cy="52" r="5" fill="#7fd6ff"/><circle cx="106" cy="52" r="5" fill="#7fd6ff"/></svg>` },
  wand: { name: 'Baguette d’étoiles', layer: 'front', className: 'worn-mila-wand', art: `<svg viewBox="0 0 80 160" aria-hidden="true"><path d="M40 52 L40 154" stroke="#5c1f4a" stroke-width="14" stroke-linecap="round"/><path d="M40 52 L40 154" stroke="#c9a7ff" stroke-width="7" stroke-linecap="round"/><path d="M40 4 L50 30 L77 30 L55 46 L63 72 L40 56 L17 72 L25 46 L3 30 L30 30 Z" fill="#ffd23f" stroke="#5c1f4a" stroke-width="5" stroke-linejoin="round"/></svg>` },
  starCape: { name: 'Cape des étoiles', layer: 'back', className: 'worn-mila-cape', art: `<svg viewBox="0 0 1100 1430" aria-hidden="true"><path d="M400 545 Q550 590 700 545 L835 1185 Q690 1110 550 1215 Q410 1110 265 1185 Z" fill="#8e44c9" stroke="#4a1a6b" stroke-width="18" stroke-linejoin="round"/><g fill="#ffe36b"><path d="M330 1040 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z"/><path d="M760 980 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z"/><path d="M560 1110 l9 20 22 2 -16 15 5 22 -20 -11 -20 11 5 -22 -16 -15 22 -2z"/></g></svg>`, closetArt: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M38 12 Q60 22 82 12 L108 106 Q84 94 60 112 Q36 94 12 106 Z" fill="#8e44c9" stroke="#4a1a6b" stroke-width="6" stroke-linejoin="round"/><path d="M60 50 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#ffe36b"/></svg>` }
};

/* Missions de Wonder Mila. Format attendu (une entrée par mission) :
   { id, number, title, summary, challenges: [{ id, title }], puzzleImage,
     puzzleAlt, gadget: 'tiara' | 'wand' | 'starCape' | … }
   Le nombre de pièces du puzzle est toujours égal au nombre de défis. */
export const MILA_MISSIONS = [];

export const freshMilaProfile = () => ({ version: 1, rewards: { missions: {}, equipment: {}, equipped: {} } });

export function normalizeMilaProfile(profile) {
  const p = profile && typeof profile === 'object' ? profile : freshMilaProfile();
  p.version ||= 1;
  p.rewards ||= {};
  p.rewards.missions ||= {};
  p.rewards.equipment ||= {};
  p.rewards.equipped ||= {};
  return p;
}

export function missionRewards(profile, missionId) {
  const missions = normalizeMilaProfile(profile).rewards.missions;
  missions[missionId] ||= { pieces: [], puzzleCompleted: false };
  missions[missionId].pieces ||= [];
  return missions[missionId];
}

export const pieceCount = mission => mission.challenges.length;

export const isMissionComplete = (profile, mission) => {
  const pieces = missionRewards(profile, mission.id).pieces;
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

/* Une pièce par défi entièrement réussi, sans doublon. Retourne true si la
   pièce est nouvelle. Le gadget se débloque quand tous les défis sont réussis,
   même sur plusieurs tentatives. */
export function awardMilaPiece(profile, mission, challengeId) {
  if (!mission.challenges.some(challenge => challenge.id === challengeId)) return false;
  const reward = missionRewards(profile, mission.id);
  if (reward.pieces.includes(challengeId)) return false;
  reward.pieces.push(challengeId);
  unlockMilaGadgets(profile, [mission]);
  return true;
}

export function toggleMilaGadget(profile, gadgetId) {
  const rewards = normalizeMilaProfile(profile).rewards;
  if (!rewards.equipment[gadgetId]) return false;
  rewards.equipped[gadgetId] = !rewards.equipped[gadgetId];
  return rewards.equipped[gadgetId];
}

export function completeMilaPuzzle(profile, mission) {
  if (!isMissionComplete(profile, mission)) return false;
  missionRewards(profile, mission.id).puzzleCompleted = true;
  return true;
}

export function loadMilaProfile(storage = globalThis.localStorage) {
  let profile;
  try { profile = JSON.parse(storage.getItem(MILA_STORAGE_KEY)); } catch { profile = null; }
  profile = normalizeMilaProfile(profile);
  if (unlockMilaGadgets(profile).length) { try { saveMilaProfile(profile, storage); } catch { /* Garder le profil chargé. */ } }
  return profile;
}

export function saveMilaProfile(profile, storage = globalThis.localStorage) {
  storage.setItem(MILA_STORAGE_KEY, JSON.stringify(profile));
}
