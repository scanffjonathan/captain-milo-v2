import { STATUS } from './data.js';
import { applyDefaultSounds } from './default-sounds.mjs';
const KEY = 'captain-milo-profile-v1';
export const freshProfile = () => { const profile={ version: 1, parentDeclarations: { visualAlphabet: true }, notions: {}, history: [], sessions: [], rewards: { lights: 0, puzzle: 0 } }; applyDefaultSounds(profile); return profile; };
export function load() { let profile; try { profile=JSON.parse(localStorage.getItem(KEY)) || freshProfile(); } catch { return freshProfile(); } if(applyDefaultSounds(profile)){try{save(profile);}catch{/* Conserver le profil chargé même si la sauvegarde échoue. */}} return profile; }
export function save(profile) { localStorage.setItem(KEY, JSON.stringify(profile)); }
export function notion(profile, id) { return profile.notions[id] || { status: STATUS.UNSEEN, evidence: [], nextReview: null }; }
export function setDiscovery(profile, id) { const n = notion(profile, id); if (n.status === STATUS.UNSEEN) n.status = STATUS.DISCOVERY; profile.notions[id] = n; save(profile); }
export function record(profile, record) {
  const timestamp = new Date().toISOString(); const entry = { id: crypto.randomUUID(), timestamp, attempts: 1, help: false, interpretable: true, ...record };
  profile.history.push(entry);
  if (entry.primaryObjective && entry.mode !== 'discovery' && entry.interpretable) {
    const n = notion(profile, entry.primaryObjective); n.evidence.push({ correct: entry.correct, sessionId: entry.sessionId, itemId: entry.itemId, timestamp, autonomous: !entry.help && !entry.nearModel, nearModel: !!entry.nearModel });
    const recent = n.evidence.slice(-10); const distinct = new Set(n.evidence.map(x => x.itemId)).size; const sessions = new Set(n.evidence.map(x => x.sessionId)).size; const success = recent.filter(x => x.correct && x.autonomous).length / recent.length;
    n.status = n.evidence.length ? STATUS.LEARNING : STATUS.UNSEEN;
    if (n.evidence.length >= 5 && distinct >= 3 && sessions >= 2 && success >= .8) n.status = STATUS.ACQUIRED;
    if (n.status === STATUS.ACQUIRED) n.nextReview = new Date(Date.now() + 86400000).toISOString();
    profile.notions[entry.primaryObjective] = n;
  }
  save(profile); return entry;
}
export function statusOf(profile, id) { return notion(profile, id).status; }
export function reset() { localStorage.removeItem(KEY); return freshProfile(); }
