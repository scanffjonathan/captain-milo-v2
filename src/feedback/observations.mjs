// Observations parentales, interruptions et contexte de chaque essai.
// Tout est rangé dans le profil concerné (Milo ou Mila), à côté de
// l'historique existant : le calcul de maîtrise n'est pas dupliqué ici.
import { notionStatusFromEvidence } from '../notion-status.mjs';

export const OBSERVATION_REASONS = Object.freeze([
  { id: 'too_easy', label: 'Trop facile' },
  { id: 'too_hard', label: 'Trop difficile' },
  { id: 'instruction_misunderstood', label: 'Consigne mal comprise' },
  { id: 'parent_help', label: 'Aide du parent' },
  { id: 'random_answer', label: 'Réponse donnée au hasard' },
  { id: 'enjoyed', label: 'Exercice particulièrement apprécié' },
  { id: 'lack_of_interest', label: 'Manque d’intérêt' },
  { id: 'fatigue', label: 'Fatigue ou manque de concentration' },
  { id: 'unknown_vocabulary', label: 'Vocabulaire inconnu' },
  { id: 'interface_problem', label: 'Problème graphique ou d’interface' },
  { id: 'design_problem', label: 'Problème dans la conception de l’exercice' },
  { id: 'other', label: 'Autre' }
]);
export const PARENT_HELP = 'parent_help';
export const COMMENT_MAX = 500;
const KNOWN = new Set(OBSERVATION_REASONS.map(r => r.id));
export const reasonLabel = id => OBSERVATION_REASONS.find(r => r.id === id)?.label || id;

export const newId = prefix => `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`}`;

/* Ajoute une observation sans toucher aux réponses, pièces ou statuts.
   Retourne null si rien n'a été saisi. */
export function addObservation(profile, context, { reasons = [], comment = '' } = {}, now = new Date()) {
  const kept = [...new Set(reasons)].filter(id => KNOWN.has(id));
  const text = String(comment || '').trim().slice(0, COMMENT_MAX);
  if (!kept.length && !text) return null;
  const { sessionId = null, missionId = null, challengeId = null, itemId = null, runId = null, phase = null } = context || {};
  const observation = { id: newId('obs'), at: now.toISOString(), sessionId, missionId, challengeId, itemId, runId, phase, reasons: kept, comment: text };
  if (!Array.isArray(profile.observations)) profile.observations = [];
  profile.observations.push(observation);
  return observation;
}

/* Un exercice quitté sans réponse n'est ni une réponse ni une erreur : il est
   conservé à part, hors de l'historique lu par l'adaptation. */
export function addInterruption(profile, details, now = new Date()) {
  const interruption = { id: newId('int'), at: now.toISOString(), ...details };
  if (!Array.isArray(profile.interruptions)) profile.interruptions = [];
  profile.interruptions.push(interruption);
  return interruption;
}

/* Aide signalée après la réponse (Captain Milo) : l'essai et ses preuves ne
   sont plus autonomes. La réponse, la pièce et les seuils ne changent pas ; le
   statut est celui qu'aurait donné la même réponse enregistrée avec aide. */
export function markMiloParentHelp(profile, entryId) {
  const entry = (profile.history || []).find(e => e.id === entryId);
  if (!entry || entry.parentHelp) return false;
  entry.parentHelp = true;
  entry.help = true;
  for (const id of new Set([entry.primaryObjective, ...(entry.secondaryNotions || [])])) {
    const notion = profile.notions?.[id];
    const mine = (notion?.evidence || []).filter(e => e.timestamp === entry.timestamp && e.itemId === entry.itemId && e.sessionId === entry.sessionId);
    if (!mine.length) continue;
    mine.forEach(e => { e.autonomous = false; });
    notion.status = notionStatusFromEvidence(notion.evidence);
  }
  return true;
}
