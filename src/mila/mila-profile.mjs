// Profil Wonder Mila : sauvegarde isolée, identité, prénom configurable,
// déclarations parentales et historique. Aucune donnée de Captain Milo n'est
// lue ni modifiée ici.
import { MILA_TRACK, MILA_INITIAL_DECLARATIONS, DECLARATION_STATUSES } from './mila-notions.mjs';

export const MILA_STORAGE_KEY = 'wonder-mila-profile-v1';
export const MILA_PROFILE_VERSION = 2;
export const MILA_FIRST_NAME_MAX = 24;

const randomId = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const initialDeclarations = () => Object.fromEntries(MILA_INITIAL_DECLARATIONS.map(d => [d.key, { label: d.label, status: d.status, notions: [...d.notions], source: 'initial', updatedAt: null }]));

export const freshMilaProfile = () => normalizeMilaProfile(null);

/* Complète un profil v1 (récompenses seules) ou partiel sans rien effacer.
   Les déclarations déjà modifiées par le parent sont conservées telles quelles. */
export function normalizeMilaProfile(profile) {
  const p = profile && typeof profile === 'object' && !Array.isArray(profile) ? profile : {};
  p.version = Math.max(Number(p.version) || 1, MILA_PROFILE_VERSION);
  p.id ||= randomId('mila');
  p.track = MILA_TRACK;
  p.child = p.child && typeof p.child === 'object' ? p.child : {};
  if (typeof p.child.firstName !== 'string') p.child.firstName = '';
  p.declarations = p.declarations && typeof p.declarations === 'object' ? p.declarations : {};
  for (const [key, value] of Object.entries(initialDeclarations())) if (!p.declarations[key]) p.declarations[key] = value;
  p.rewards = p.rewards && typeof p.rewards === 'object' ? p.rewards : {};
  p.rewards.missions ||= {};
  p.rewards.equipment ||= {};
  p.rewards.equipped ||= {};
  p.history = p.history && typeof p.history === 'object' ? p.history : {};
  if (!Array.isArray(p.history.sessions)) p.history.sessions = [];
  if (!Array.isArray(p.history.attempts)) p.history.attempts = [];
  /* Observations du parent et exercices interrompus : séparés des tentatives,
     ils n'entrent ni dans la maîtrise ni dans l'adaptation. */
  if (!Array.isArray(p.observations)) p.observations = [];
  if (!Array.isArray(p.interruptions)) p.interruptions = [];
  /* Parties en cours par mission (reprise au défi et à l'item en cours). */
  if (!p.progress || typeof p.progress !== 'object' || Array.isArray(p.progress)) p.progress = {};
  return p;
}

/* Prénom facultatif : lettres (accents compris), espaces, tirets, apostrophes.
   Retourne le prénom enregistré, '' s'il est effacé, ou null s'il est refusé. */
export function cleanFirstName(value, max = MILA_FIRST_NAME_MAX) {
  const name = String(value ?? '').normalize('NFC').replace(/\s+/g, ' ').trim().replace(/’/g, '\'');
  if (!name) return '';
  if (name.length > max || !/^\p{L}+(?:[ '-]\p{L}+)*$/u.test(name)) return null;
  return name;
}

export function setMilaFirstName(profile, value) {
  const name = cleanFirstName(value);
  if (name === null) return null;
  normalizeMilaProfile(profile).child.firstName = name;
  return name;
}

export function setMilaDeclaration(profile, key, status, now = new Date()) {
  const declaration = normalizeMilaProfile(profile).declarations[key];
  if (!declaration || !DECLARATION_STATUSES.includes(status)) return false;
  declaration.status = status;
  declaration.source = 'parent';
  declaration.updatedAt = now.toISOString();
  return true;
}

export function startMilaSession(profile, now = new Date()) {
  const session = { id: randomId('s'), startedAt: now.toISOString() };
  normalizeMilaProfile(profile).history.sessions.push(session);
  return session.id;
}

export function loadMilaProfile(storage = globalThis.localStorage, afterLoad = () => false) {
  let stored;
  try { stored = JSON.parse(storage.getItem(MILA_STORAGE_KEY)); } catch { stored = null; }
  const before = stored && typeof stored === 'object' ? JSON.stringify(stored) : null;
  const profile = normalizeMilaProfile(stored);
  const changed = afterLoad(profile) || before !== JSON.stringify(profile);
  if (changed) { try { saveMilaProfile(profile, storage); } catch { /* Garder le profil chargé. */ } }
  return profile;
}

export function saveMilaProfile(profile, storage = globalThis.localStorage) {
  storage.setItem(MILA_STORAGE_KEY, JSON.stringify(profile));
}
