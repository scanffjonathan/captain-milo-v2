// Sauvegarde complète des deux profils dans un seul fichier, et restauration.
// Les profils sont copiés tels quels : les migrations habituelles s'appliquent
// à la relecture. À distinguer de l'export pédagogique, qui n'est pas réimportable.
import { MILA_STORAGE_KEY, MILA_PROFILE_VERSION } from '../mila/mila-profile.mjs';
import { STORAGE_KEY as MILO_STORAGE_KEY } from '../store.js';
import { companionOk, getCompanion } from '../companions/companion.mjs';
import { EXPORT_FORMAT } from '../feedback/export-common.mjs';

export const BACKUP_FORMAT = 'captain-milo.sauvegarde';
export const BACKUP_VERSION = 1;
export const LAST_BACKUP_KEY = 'captain-milo-last-backup-v1';

const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);
const optional = (value, check) => value === undefined || value === null || check(value);
const objectsOnly = list => Array.isArray(list) && list.every(isObject);
/* `m02Progress`, `rewards.missions`… sont lus dès le démarrage : une forme
   inattendue bloquerait l'application, donc elle est refusée ici. */
const rewardsOk = (rewards, hero) => isObject(rewards) && optional(rewards.missions, m => isObject(m) && Object.values(m).every(r => isObject(r) && Array.isArray(r.pieces)))
  && optional(rewards.equipment, isObject) && optional(rewards.equipped, isObject)
  && optional(rewards.companion, c => companionOk(hero, c));

export const BACKUP_PROFILES = Object.freeze({
  'captain-milo': {
    label: 'Captain Milo', key: MILO_STORAGE_KEY, version: 1,
    valid: p => objectsOnly(p.history) && objectsOnly(p.sessions) && rewardsOk(p.rewards, 'captain-milo') && isObject(p.notions) && Object.values(p.notions).every(n => isObject(n) && optional(n.evidence, objectsOnly))
      && optional(p.parentDeclarations, isObject) && optional(p.observations, objectsOnly) && optional(p.interruptions, objectsOnly),
    answers: p => p.history || [], dates: p => [...(p.history || []).map(x => x.timestamp), ...(p.sessions || []).map(x => x.startedAt)]
  },
  'wonder-mila': {
    label: 'Wonder Mila', key: MILA_STORAGE_KEY, version: MILA_PROFILE_VERSION,
    // Un profil v1 ne contient que des récompenses : il sera complété à la relecture.
    valid: p => rewardsOk(p.rewards, 'wonder-mila') && optional(p.history, h => isObject(h) && optional(h.attempts, objectsOnly) && optional(h.sessions, objectsOnly))
      && optional(p.declarations, d => isObject(d) && Object.values(d).every(isObject)) && optional(p.progress, isObject) && optional(p.child, isObject)
      && optional(p.observations, objectsOnly) && optional(p.interruptions, objectsOnly),
    answers: p => p.history?.attempts || [], dates: p => [...(p.history?.attempts || []).map(x => x.at), ...(p.history?.sessions || []).map(x => x.startedAt)]
  }
});

export function buildBackup(profiles, now = new Date()) {
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, date: now.toISOString(), profils: Object.fromEntries(Object.keys(BACKUP_PROFILES).filter(id => profiles[id]).map(id => [id, profiles[id]])) };
}

/* Extension .txt : Chrome sur Android refuse de partager un fichier .json. */
export function backupFileName(date) {
  const d = new Date(date), pad = n => String(n).padStart(2, '0');
  return `sauvegarde-captain-milo-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}h${pad(d.getMinutes())}.txt`;
}

/* Lit un fichier sans rien écrire. Retourne { backup } ou { error }. */
export function parseBackup(text) {
  let data;
  try { data = JSON.parse(String(text).replace(/^\uFEFF/, '')); } catch { return { error: 'Ce fichier n’est pas une sauvegarde lisible. Il est peut-être incomplet ou d’un autre type.' }; }
  if (data?.format === EXPORT_FORMAT) return { error: 'Ce fichier est un export pédagogique. Il sert à l’analyse et ne permet pas de restaurer la progression. Choisissez un fichier dont le nom commence par « sauvegarde-captain-milo ».' };
  if (data?.format !== BACKUP_FORMAT || !isObject(data.profils)) return { error: 'Ce fichier n’est pas une sauvegarde de Captain Milo et Wonder Mila.' };
  const newer = 'Cette sauvegarde vient d’une version plus récente de l’application. Actualisez la page, puis réessayez.';
  if (!Number.isInteger(data.version) || Number.isNaN(Date.parse(data.date))) return { error: 'Cette sauvegarde est abîmée : rien n’a été modifié.' };
  if (data.version > BACKUP_VERSION) return { error: newer };
  const profils = {};
  for (const [id, spec] of Object.entries(BACKUP_PROFILES)) {
    const profile = data.profils[id];
    if (profile === undefined) continue;
    if (!isObject(profile) || !spec.valid(profile)) return { error: `Les données de ${spec.label} sont abîmées dans ce fichier : rien n’a été modifié.` };
    if (Number(profile.version) > spec.version) return { error: newer };
    profils[id] = profile;
  }
  if (!Object.keys(profils).length) return { error: 'Cette sauvegarde ne contient aucun profil.' };
  return { backup: { date: data.date, profils } };
}

export function summarizeProfile(id, profile) {
  const spec = BACKUP_PROFILES[id];
  const times = spec.dates(profile).map(d => Date.parse(d)).filter(Number.isFinite);
  return {
    pieces: Object.values(profile.rewards?.missions || {}).reduce((sum, m) => sum + (m?.pieces?.length || 0), 0),
    answers: spec.answers(profile).length,
    lastActivity: times.length ? times.reduce((a, b) => Math.max(a, b)) : null,
    companion: getCompanion(profile, id)
  };
}

/* Vrai si l'appareil contient une activité postérieure à celle du fichier :
   réponse, ou changement de l'animal (nom, friandise donnée). */
const lastChange = s => Math.max(s.lastActivity ?? -Infinity, s.companion ? Date.parse(s.companion.updatedAt) : -Infinity);
export const deviceIsNewer = (device, saved) => lastChange(device) > lastChange(saved);

/* Remplace les profils choisis, puis `reload()` relit et affiche. Au moindre
   échec, l'état précédent est remis en entier. Retourne cet état précédent. */
export function restoreProfiles(profils, storage, reload) {
  const entries = Object.entries(profils).map(([id, profile]) => [BACKUP_PROFILES[id].key, JSON.stringify(profile)]);
  const previous = entries.map(([key]) => [key, storage.getItem(key)]);
  try { writeRaw(entries, storage); reload(); }
  catch (error) { writeRaw(previous, storage); reload(); throw error; }
  return previous;
}
export function writeRaw(entries, storage) {
  // Libérer la place d'abord : l'ancien et le nouveau profil ne s'additionnent pas.
  for (const [key] of entries) storage.removeItem(key);
  for (const [key, value] of entries) if (value !== null) storage.setItem(key, value);
}
