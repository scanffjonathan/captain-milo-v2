// Progression par paliers des missions Wonder Mila à partir de M04.
// Un défi déclare `skills` : { palier: { requires, gate, fallback, demo, … } } et
// chaque item porte `skill`. Un palier isole notion, cible et niveau : aucune
// réussite n'est transférée à un autre. Tout est relu dans l'historique, donc
// la progression continue d'une partie à l'autre, sans donnée à migrer.
//  - requires : paliers à avoir réussis (2 premiers essais autonomes de suite) ;
//  - gate(profile) : condition supplémentaire (ex. couleurs accessibles) ;
//  - fallback : paliers de repli après 2 erreurs de suite ; une réussite au
//    repli rouvre le palier. Une erreur isolée ne change rien ;
//  - reserve : palier de repli seulement, jamais proposé d'emblée ;
//  - last : extension facultative, au plus une, en dernier, sans erreur avant ;
//  - evidence : essais d'autres missions qui prouvent la même chose (un ou plusieurs) ;
//    `when(essai)` ajoute une condition (M10 : mission 9 et réussite « toute seule ») ;
//  - item `guided` : l'écran donne la réponse (M07 S1) ; sa réussite fait avancer le
//    palier, sans jamais être une preuve autonome pour la maîtrise ;
//  - demo : démonstration avant la première réussite (redemo : aussi après blocage ;
//    ownDemo : seules les réussites de cette mission en dispensent).
// Un défi `climbAfter` règle le nombre de réussites pour monter (1 en M08, D2, D4 et D5).
// Un défi `skipReview` ne commence pas par la révision d'un palier déjà réussi.
// Ces paliers règlent la difficulté ; la maîtrise reste calculée par computeNotionStates.
import { canonicalNotion } from './mila-notions.mjs';
import { normalizeMilaProfile } from './mila-profile.mjs';

export const CLIMB_AFTER = 2;
export const FALL_AFTER = 2;

const proves = (a, evidence) => [].concat(evidence || []).some(e => canonicalNotion(a.notion) === canonicalNotion(e.notion) && a.modality === e.modality && (!e.target || a.target === e.target) && (!e.when || e.when(a)));
const fresh = () => ({ ok: 0, errors: 0, successes: 0, own: 0, seen: 0, functional: false, blocked: false, open: false });

/* État de chaque palier d'un défi, rejoué depuis l'historique (sérialisable). */
export function computeSkills(profile, mission, challenge) {
  const p = normalizeMilaProfile(profile);
  const defs = challenge.skills, ids = Object.keys(defs), climb = challenge.climbAfter || CLIMB_AFTER;
  const skills = Object.fromEntries(ids.map(id => [id, fresh()]));
  const skillOf = Object.fromEntries(challenge.bank.map(i => [i.item_id, i.skill]));
  const guided = new Set(challenge.bank.filter(i => i.guided).map(i => i.item_id));
  const plays = {}, demoProof = {};
  const apply = (id, ok) => {
    const s = skills[id];
    s.seen++;
    if (!ok) {
      s.ok = 0;
      if (++s.errors >= FALL_AFTER) { s.blocked = true; s.functional = false; }
      return;
    }
    s.successes++; s.errors = 0; s.blocked = false;
    if (++s.ok >= climb) s.functional = true;
    for (const other of ids) if (skills[other].blocked && (defs[other].fallback || []).includes(id)) { skills[other].blocked = false; skills[other].errors = 0; }
  };
  for (const a of p.history.attempts) {
    if (a.mode === 'discovery' || a.outcome !== 'completed' || typeof a.first_correct !== 'boolean') continue;
    const own = a.mission_id === mission.id;
    if (own && skillOf[a.item_id]) plays[a.item_id] = (plays[a.item_id] || 0) + 1;
    // Une réussite aidée n'est pas une preuve ; une erreur reste une difficulté.
    const unaided = a.status === 'autonomous' || (own && guided.has(a.item_id) && !a.revealing_help_before_first);
    if (a.first_correct && (!unaided || a.parent_help || (!own && a.fallback))) continue;
    if (a.first_correct) for (const d of challenge.demo || []) if (proves(a, d.evidence)) demoProof[d.item_id] = true;
    if (own) { const id = skillOf[a.item_id]; if (id) { apply(id, a.first_correct); if (a.first_correct) skills[id].own++; } }
    else for (const id of ids) if (proves(a, defs[id].evidence)) apply(id, a.first_correct);
  }
  for (const id of ids) skills[id].open = !defs[id].reserve && (defs[id].requires || []).every(r => skills[r].functional) && (!defs[id].gate || defs[id].gate(p));
  /* Démonstration due : aucune réussite sur les paliers qui la partagent. */
  const demoDue = {};
  for (const id of ids) {
    const demo = defs[id].demo;
    if (!demo) continue;
    const known = (!defs[id].ownDemo && demoProof[demo]) || ids.some(o => defs[o].demo === demo && (defs[id].ownDemo ? skills[o].own : skills[o].successes));
    demoDue[id] = !known || !!(defs[id].redemo && skills[id].blocked);
  }
  return { skills, plays, demoDue };
}

export function freshLadder(profile, mission, challenge) {
  return { ...computeSkills(profile, mission, challenge), demosShown: [], pendingItem: null, lastOk: null, failedSkills: [] };
}

/* Palier bloqué → son repli (en cascade) ; sans repli disponible, lui-même. */
function resolve(defs, skills, id, seen = []) {
  if (!skills[id].blocked || seen.includes(id)) return [id];
  const usable = (defs[id].fallback || []).filter(f => defs[f].reserve || skills[f].open);
  const down = usable.flatMap(f => resolve(defs, skills, f, [...seen, id]));
  return down.length ? [...new Set(down)] : [id];
}

export function pickLadderItem(state, mission, { rng = Math.random, perChallenge = 3 } = {}) {
  const challenge = mission.challenges[state.challengeIndex], defs = challenge.skills;
  const ch = state.challenge, L = ch.ladder, { skills } = L;
  const total = challenge.items || perChallenge;
  const any = list => list[Math.floor(rng() * list.length)];
  // Un item dont la démonstration montre la réponse n'est pas évalué dans la même partie.
  const revealed = (challenge.demo || []).filter(d => L.demosShown.includes(d.item_id) || Object.keys(defs).some(id => defs[id].demo === d.item_id && L.demoDue[id])).flatMap(d => d.reveals || []);
  const free = id => challenge.bank.filter(i => i.skill === id && !state.played.includes(i.item_id) && !revealed.includes(i.item_id));
  const chosen = ch.evaluated.map(id => challenge.bank.find(i => i.item_id === id)).filter(Boolean);
  const last = chosen.at(-1);
  const pickIn = ids => {
    let pool = ids.flatMap(free);
    if (!pool.length) return null;
    // Items inédits d'abord, puis objets différents dans le défi.
    const least = Math.min(...pool.map(i => L.plays[i.item_id] || 0));
    pool = pool.filter(i => (L.plays[i.item_id] || 0) === least);
    const varied = pool.filter(i => !chosen.some(c => c.object === i.object));
    return any(varied.length ? varied : pool);
  };

  // Après une erreur : même palier, ou son repli si c'est la deuxième de suite.
  if (last && L.lastOk === false) {
    const ids = resolve(defs, skills, last.skill);
    const targeted = ids.filter(id => L.failedSkills.includes(id));
    const item = (targeted.length && pickIn(targeted)) || pickIn(ids);
    if (item) return item;
  }

  const allowed = id => !defs[id].last || (chosen.length === total - 1 && !ch.hadError);
  const usable = [...new Set(Object.keys(defs).filter(id => skills[id].open && allowed(id)).flatMap(id => resolve(defs, skills, id)))].filter(id => free(id).length);
  // Premier item : une révision réussie auparavant, si le défi en a.
  const known = usable.filter(id => skills[id].functional);
  const ids = !chosen.length && known.length && !challenge.skipReview ? known : usable;
  if (ids.length) {
    const score = id => {
      const s = skills[id];
      let v = s.functional ? 10 : s.seen ? 40 : 30;
      // Tout est déjà réussi : préférer les paliers les plus avancés après la révision.
      if (s.functional && (chosen.length || challenge.skipReview) && !Object.keys(defs).some(o => skills[o].open && !defs[o].last && (defs[o].requires || []).includes(id))) v += 10;
      if (defs[id].last) v = 45;
      const target = free(id)[0].target;
      if (chosen.some(c => c.skill === id)) v -= 15;
      else if (chosen.some(c => c.target === target)) v -= 8;
      return v;
    };
    const best = Math.max(...ids.map(score));
    return pickIn([any(ids.filter(id => score(id) === best))]);
  }
  // Banque de la partie épuisée : autre item accessible, sinon le moins récemment joué.
  const reachable = Object.keys(defs).filter(id => skills[id].open && !defs[id].last);
  return pickIn(reachable) || challenge.bank.filter(i => reachable.includes(i.skill)).sort((a, b) => state.played.lastIndexOf(a.item_id) - state.played.lastIndexOf(b.item_id))[0];
}

/* Prochain écran : l'item choisi, précédé de sa démonstration si elle est due. */
export function nextLadderItem(state, mission, options) {
  const challenge = mission.challenges[state.challengeIndex], L = state.challenge.ladder;
  const find = id => [...(challenge.demo || []), ...challenge.bank].find(i => i.item_id === id);
  if (L.pendingItem) { const item = find(L.pendingItem); L.pendingItem = null; if (item) return item; }
  const item = pickLadderItem(state, mission, options);
  const demo = challenge.skills[item.skill].demo;
  if (demo && L.demoDue[item.skill] && !L.demosShown.includes(demo)) {
    L.demosShown.push(demo); L.pendingItem = item.item_id;
    return find(demo);
  }
  return item;
}

/* Après un item évalué, déjà enregistré dans l'historique. */
export function updateLadder(state, profile, mission, item, attempt) {
  const challenge = mission.challenges[state.challengeIndex], ch = state.challenge;
  Object.assign(ch.ladder, computeSkills(profile, mission, challenge));
  ch.ladder.lastOk = attempt.first_correct === true;
  ch.ladder.failedSkills = (attempt.first_relations || []).filter(r => r.correct !== true).map(r => r.skill).filter(Boolean);
  if (!ch.ladder.lastOk) ch.hadError = true;
}
