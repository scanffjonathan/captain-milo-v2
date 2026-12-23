// Compagnons gagnés en mission 6 : le chien de Milo, la licorne de Mila.
// Tout est rangé dans `rewards.companion` du profil de son héros, donc copié
// par la sauvegarde. Sans compagnon gagné, rien n'est écrit ni affiché.
import { cleanFirstName } from '../mila/mila-profile.mjs';

export const COMPANION_NAME_MAX = 14;

/* `missionId` : la mission qui fait gagner l'animal. Les noms proposés pour le
   chien se lisent avec des syllabes simples ; ceux de la licorne sont lus par l'adulte. */
export const COMPANIONS = Object.freeze({
  'captain-milo': { id: 'dog', missionId: 'm06', label: 'chien', the: 'le chien', image: './companions/dog/C1.webp', names: ['PIPO', 'NINO', 'RUBI', 'LUNO', 'SAMI', 'FADO'], childReads: true, treat: { one: 'os', many: 'os' } },
  'wonder-mila': { id: 'unicorn', missionId: 'mila-m06', label: 'licorne', the: 'la licorne', image: './companions/unicorn/L1.webp', names: ['Étoile', 'Perle', 'Nuage', 'Flora', 'Câline', 'Luna'], childReads: false, treat: { one: 'carotte enchantée', many: 'carottes enchantées' } }
});

const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);
const isCount = value => Number.isInteger(value) && value >= 0;
const isDate = value => typeof value === 'string' && !Number.isNaN(Date.parse(value));
/* Jour local de l'appareil : une friandise gagnée le soir ne bloque pas le lendemain matin. */
const localDay = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/* Forme attendue dans un profil ; sert aussi à refuser une sauvegarde abîmée. */
export function companionOk(hero, c) {
  return isObject(c) && c.id === COMPANIONS[hero]?.id && isDate(c.unlockedAt) && isDate(c.updatedAt)
    && (c.name === null || cleanCompanionName(c.name) === c.name) && isObject(c.equipment) && isObject(c.equipped)
    && isObject(c.treats) && isCount(c.treats.available) && isCount(c.treats.given) && (c.treats.lastEarnedOn === null || /^\d{4}-\d{2}-\d{2}$/.test(c.treats.lastEarnedOn));
}

/* Lecture seule : null si l'animal n'est pas gagné. */
export function getCompanion(profile, hero) {
  const companion = profile?.rewards?.companion;
  return companionOk(hero, companion) ? companion : null;
}

/* Donne l'animal une seule fois : son nom et ses friandises ne sont jamais remis à zéro. */
export function unlockCompanion(profile, hero, now = new Date()) {
  if (getCompanion(profile, hero)) return false;
  const at = now.toISOString();
  profile.rewards.companion = { id: COMPANIONS[hero].id, unlockedAt: at, updatedAt: at, name: null, equipment: {}, equipped: {}, treats: { available: 0, given: 0, lastEarnedOn: null } };
  return true;
}

/* À appeler quand une pièce est gagnée et à la lecture du profil : l'animal est
   rendu si toutes les pièces de sa mission sont là (cumul entre tentatives). */
export function unlockCompanionIfComplete(profile, hero, mission, now) {
  if (!mission || mission.id !== COMPANIONS[hero].missionId || !mission.challenges?.length) return false;
  const pieces = profile.rewards?.missions?.[mission.id]?.pieces || [];
  return mission.challenges.every(challenge => pieces.includes(challenge.id)) && unlockCompanion(profile, hero, now);
}

export const needsCompanionName = (profile, hero) => { const c = getCompanion(profile, hero); return !!c && !c.name; };

/* Nom nettoyé, ou null s'il est vide, trop long ou contient autre chose que des lettres. */
export const cleanCompanionName = value => cleanFirstName(value, COMPANION_NAME_MAX) || null;

export function setCompanionName(profile, hero, value, now = new Date()) {
  const companion = getCompanion(profile, hero), name = cleanCompanionName(value);
  if (!companion || !name) return null;
  companion.name = name; companion.updatedAt = now.toISOString();
  return name;
}

/* La mission de révision s'ouvre dès que l'animal est gagné. */
export const isReviewOpen = (profile, hero) => !!getCompanion(profile, hero);

export const canEarnTreat = (profile, hero, now = new Date()) => { const c = getCompanion(profile, hero); return !!c && c.treats.lastEarnedOn !== localDay(now); };

/* Révision terminée, même avec des erreurs : une friandise, une fois par jour. */
export function earnTreat(profile, hero, now = new Date()) {
  if (!canEarnTreat(profile, hero, now)) return false;
  const companion = getCompanion(profile, hero);
  companion.treats.available++; companion.treats.lastEarnedOn = localDay(now); companion.updatedAt = now.toISOString();
  return true;
}

/* À appeler à la fin de la chorégraphie : si la page se ferme avant, la friandise reste en réserve. */
export function giveTreat(profile, hero, now = new Date()) {
  const companion = getCompanion(profile, hero);
  if (!companion?.treats.available) return false;
  companion.treats.available--; companion.treats.given++; companion.updatedAt = now.toISOString();
  return true;
}

export const treatCount = (hero, n) => `${n} ${COMPANIONS[hero].treat[n > 1 ? 'many' : 'one']}`;
