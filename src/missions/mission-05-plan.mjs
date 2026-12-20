import { graphReadiness, graphWasTaught, syllableConstructionDifficulty } from './readiness.mjs';
import { M05_CV } from './mission-05-content.mjs';

// Une déclaration parentale rend la correspondance utilisable sans créer de preuve.
const ready = (profile, graph) => graphReadiness(profile, graph, 'decode') && graphReadiness(profile, graph, 'encode');

// Le choix est fourni par la sauvegarde dès qu'il a été arrêté, y compris null
// (session sans nouveauté), afin de ne pas enseigner un second son à la reprise.
export function selectM05Novelty(profile, lockedChoice) {
  if (lockedChoice !== undefined) return lockedChoice;
  if (!['a','m','i','l'].every(g => ready(profile,g))) return null;
  if (['ma','mi'].some(code => syllableConstructionDifficulty(profile,code))) return null;
  for (const graph of ['p','t','f']) {
    if (!ready(profile,graph)) return graph;
  }
  return null;
}

// On ne crée que les choix prévus par la fiche, et uniquement avec des sons
// disponibles. Une nouveauté enseignée est admise pour l'entraînement guidé.
export function m05BalloonChoices(profile, code, { novelty = null, presented = false } = {}) {
  const item=M05_CV.find(entry=>entry.code===code);
  if (!item) return null;
  const available=graph=>ready(profile,graph) || (graph===novelty && presented && graphWasTaught(profile,graph));
  const allowed=value=>[...value.toLowerCase()].every(available);
  if (!allowed(code)) return null;
  const choices=[code,...item.distractors.filter(allowed)];
  if (choices.length<2) return null;
  return { id:`M05.D01.${code}.choose`, type:'choice', mechanic:'syllable_choice', objective:'SYL_ENC.CV', target:code, expected:code, choices, mode:'auto_oral_prompt' };
}
