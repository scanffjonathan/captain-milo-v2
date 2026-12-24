// Mission de révision de Wonder Mila, « La carotte enchantée » : 8 exercices déjà
// connus, pris dans les banques des missions, sans notion nouvelle. Choix : 3 qui ont
// posé problème, 3 réussis depuis longtemps, 2 parmi les plus exigeants réussis.
// Fiche : docs/pedagogie/Wonder_Mila_Mission_revision_La_carotte_enchantee_v1_0.md.
// Chaque exercice garde sa mission d'origine (rendu, historique, paliers) ; la
// tentative porte en plus `review: true`. Rien n'est écrit dans les récompenses ici.
import { canonicalNotion } from './mila-notions.mjs';
import { itemModality, recordAttempt } from './mila-engine.mjs';
import { normalizeMilaProfile, startMilaSession } from './mila-profile.mjs';
import { SESSION_VERSION, attemptFor, beginItem, findItem } from './mila-mission-session.mjs';

export const REVIEW_ID = 'mila-revision';
export const REVIEW_TITLE = 'La carotte enchantée';
export const REVIEW_SIZE = 8;
const DIFFICULTIES = 3, DEMANDING = 2;
/* Après deux erreurs de suite sur un niveau, la révision le reprend plus facile. */
const EASIER_AFTER = 2;
const CODE_RANK = { R: 0, N1: 1, N2: 2, T: 3, E4: 4, E5: 5 };

/* Un groupe = les exercices de même niveau d'un défi : un palier (missions 4 et
   suivantes), sinon notion, cible, modalité et niveau (missions 1 à 3). */
function buildGroups(missions) {
  const groups = new Map();
  missions.forEach((mission, m) => mission.challenges.forEach(challenge => challenge.bank.forEach(item => {
    const notion = canonicalNotion(item.primary_objective);
    const own = challenge.skills ? item.skill : [notion, item.target || '', itemModality(item), item.level_code].join('|');
    const id = `${mission.id}|${challenge.id}|${own}`;
    if (!groups.has(id)) {
      const reserve = !!challenge.skills?.[own]?.reserve, rank = challenge.skills ? (reserve ? 0 : item.level) : CODE_RANK[item.level_code] ?? 1;
      groups.set(id, {
        id, mission, challenge, own, rank, place: `${mission.id}|${challenge.id}`, mechanic: item.mechanic_id, notion, target: item.target || '',
        // Une même notion, vue dans plusieurs missions, n'est révisée qu'à son plus haut niveau réussi.
        // La consigne double regroupe des jeux très différents : un sujet par jeu.
        topic: notion === 'lan.instruction.two' ? `${notion}|${item.mechanic_id}` : notion,
        demand: m + 1 + rank * .6, items: [], seen: 0, errors: 0, ok: null, okAt: '', errorAt: '', lastAt: ''
      });
    }
    groups.get(id).items.push(item);
  })));
  return groups;
}

/* Version plus facile : le repli du palier, ou le niveau en dessous. */
function easierOf(group, groups) {
  const { challenge, place, own, rank } = group;
  if (challenge.skills) return (challenge.skills[own].fallback || []).map(f => groups.get(`${place}|${f}`)).filter(Boolean);
  const below = [...groups.values()].filter(g => g.place === place && g.notion === group.notion && g.mechanic === group.mechanic && g.rank < rank);
  const same = below.filter(g => g.target === group.target), list = same.length ? same : below, top = Math.max(...list.map(g => g.rank));
  return list.filter(g => g.rank === top);
}
function ease(group, groups, seen = []) {
  if (group.errors < EASIER_AFTER || seen.includes(group.id)) return group;
  const easier = easierOf(group, groups);
  // Réussie depuis, la version facile rouvre le niveau de départ.
  if (!easier.length || easier.some(g => g.ok && g.lastAt > group.errorAt)) return group;
  return ease(easier.find(g => g.seen) || easier[0], groups, [...seen, group.id]);
}

/* Lecture de l'historique. Une réussite aidée n'est ni une réussite ni une erreur. */
function readHistory(profile, missions) {
  const groups = buildGroups(missions), groupOf = new Map(), plays = new Map();
  for (const g of groups.values()) for (const i of g.items) groupOf.set(i.item_id, g);
  const attempts = [...normalizeMilaProfile(profile).history.attempts].sort((a, b) => String(a.at).localeCompare(String(b.at)));
  for (const a of attempts) {
    const g = groupOf.get(a.item_id);
    if (!g || a.mission_id !== g.mission.id || a.mode === 'discovery' || a.outcome !== 'completed' || typeof a.first_correct !== 'boolean') continue;
    const play = plays.get(a.item_id) || { count: 0 };
    plays.set(a.item_id, { count: play.count + 1, at: a.at });
    g.seen++; g.lastAt = a.at;
    if (!a.first_correct) { g.ok = false; g.errors++; g.errorAt = a.at; }
    else if (a.status === 'autonomous' && !a.parent_help) { g.ok = true; g.errors = 0; g.okAt = a.at; }
  }
  return { groups, plays };
}

const shuffled = (list, rng) => list.map(x => [rng(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const by = (...keys) => (a, b) => { for (const k of keys) { const x = k(a), y = k(b); if (x !== y) return x < y ? -1 : 1; } return 0; };
const orders = list => list.length < 2 ? [list] : list.flatMap((x, i) => orders([...list.slice(0, i), ...list.slice(i + 1)]).map(rest => [x, ...rest]));

/* Ordre de jeu : une réussite d'abord et à la fin, les difficultés jamais de suite. */
function arrange(chosen, rng) {
  const hard = chosen.filter(c => c.role === 'difficulty'), top = chosen.filter(c => c.role === 'demanding'), calm = chosen.filter(c => !hard.includes(c) && !top.includes(c));
  const slots = Array(REVIEW_SIZE).fill(null);
  [1, 3, 6].slice(0, hard.length).forEach(i => { slots[i] = 'hard'; });
  [2, 5].slice(0, top.length).forEach(i => { slots[i] = 'top'; });
  let best = null;
  for (const h of orders(shuffled(hard, rng))) for (const t of orders(shuffled(top, rng))) for (let n = 0; n < 24; n++) {
    const pools = { hard: [...h], top: [...t], calm: shuffled(calm, rng) };
    const row = slots.map(kind => pools[kind || 'calm'].shift());
    // Moins de deux jeux semblables à la suite.
    const cost = row.reduce((sum, c, i) => sum + (i && c.group.mechanic === row[i - 1].group.mechanic ? 1 : 0) + (i && c.group.topic === row[i - 1].group.topic ? 1 : 0), 0);
    if (!best || cost < best.cost) best = { cost, row };
  }
  return best.row;
}

/* Les 8 exercices : [{ missionId, challengeId, itemId, role }]. */
export function selectReview(profile, missions, { rng = Math.random } = {}) {
  const { groups, plays } = readHistory(profile, missions), all = shuffled([...groups.values()], rng);
  const met = all.filter(g => g.seen);
  // Une erreur est dépassée si la même chose, aussi difficile ou plus, a été réussie depuis.
  const overcome = g => met.some(o => o !== g && o.ok && o.topic === g.topic && o.target === g.target && o.demand >= g.demand && o.okAt > g.errorAt);
  const trouble = met.filter(g => g.ok === false && !overcome(g)).sort(by(g => -Date.parse(g.errorAt)));
  const topics = new Map();
  for (const g of met) { const t = topics.get(g.topic) || { best: null, lastAt: '' }; if (g.lastAt > t.lastAt) t.lastAt = g.lastAt; if (g.ok && (!t.best || g.demand > t.best.demand)) t.best = g; topics.set(g.topic, t); }
  const known = [...topics.values()].filter(t => t.best), seenAt = g => topics.get(g.topic).lastAt;
  const oldest = known.map(t => t.best).sort(by(seenAt));
  // Parmi les plus exigeants, le moins récemment vu : ce ne sont pas toujours les deux mêmes.
  const top = known.map(t => t.best).sort(by(g => -g.demand)).slice(0, Math.max(4, Math.ceil(known.length / 3))).sort(by(seenAt));

  const chosen = [], used = new Set();
  const take = (list, count, role, level) => {
    let left = count;
    for (const source of list) {
      if (!left || chosen.length >= REVIEW_SIZE) return;
      const group = role === 'difficulty' ? ease(source, groups) : source;
      const free = group.items.filter(i => !used.has(i.item_id));
      const sameGame = chosen.filter(c => c.group.mechanic === group.mechanic).length;
      if (!free.length || level < 2 && chosen.some(c => c.group.topic === group.topic || c.group.place === group.place) || level < 1 && sameGame >= (group.mechanic === 'select_one' ? 3 : 2) || level < 3 && chosen.some(c => c.group === group)) continue;
      // Exercice jamais vu d'abord, sinon le moins vu, puis le plus ancien.
      const item = shuffled(free, rng).sort(by(i => plays.get(i.item_id)?.count || 0, i => plays.get(i.item_id)?.at || ''))[0];
      chosen.push({ role, group, item }); used.add(item.item_id); left--;
    }
  };
  take(trouble, DIFFICULTIES, 'difficulty', 1);
  take(top, DEMANDING, 'demanding', 0);
  // Compléments si l'historique est court : jamais une notion que l'enfant n'a pas rencontrée.
  const places = new Set(met.map(g => g.place));
  const others = [met.filter(g => g.ok).sort(by(g => -g.demand)), met.filter(g => !trouble.includes(g)), met, all.filter(g => places.has(g.place) && g.rank <= 1)];
  for (const level of [0, 1, 2, 3]) {
    take(oldest, REVIEW_SIZE, 'known', level);
    if (level > 0) for (const list of others) take(list, REVIEW_SIZE, 'known', level);
  }
  // Historique vide (animal rendu sans lui) : les premiers exercices de chaque défi.
  for (const level of [1, 2, 3]) take(all.filter(g => g.rank === 1).sort(by(g => g.demand)), REVIEW_SIZE, 'known', level);
  return arrange(chosen, rng).map(({ role, group, item }) => ({ missionId: group.mission.id, challengeId: group.challenge.id, itemId: item.item_id, role }));
}

/* ---------- Partie : même forme d'état qu'une mission, pour les mêmes écrans ---------- */
export const reviewMission = (state, missions) => missions.find(m => m.id === state.missionId);

function openStep(state, missions, rng) {
  const step = state.plan[state.index], mission = missions.find(m => m.id === step.missionId);
  state.missionId = step.missionId;
  state.challengeIndex = mission.challenges.findIndex(c => c.id === step.challengeId);
  state.challenge = { id: step.challengeId };
  beginItem(state, findItem(mission, step.itemId), rng);
}

export function startReview(profile, missions, { now = new Date(), rng = Math.random } = {}) {
  const p = normalizeMilaProfile(profile), plan = selectReview(p, missions, { rng });
  const state = { version: SESSION_VERSION, review: true, sessionId: startMilaSession(p, now), startedAt: now.toISOString(), plan, index: 0, finished: false, prevCorrectIndex: null, current: null };
  Object.assign(p.history.sessions.at(-1), { missionId: REVIEW_ID });
  openStep(state, missions, rng);
  p.progress[REVIEW_ID] = state;
  return state;
}

/* Après « Continuer » : la tentative compte dans les acquis et les paliers de sa mission d'origine. */
export function completeReviewItem(state, profile, missions, { now = new Date(), rng = Math.random } = {}) {
  if (!state.current || !['success', 'final'].includes(state.current.phase)) return null;
  const p = normalizeMilaProfile(profile), { attempt } = attemptFor(state, reviewMission(state, missions), 'completed', now);
  Object.assign(attempt, { profile_id: p.id, review: true, review_role: state.plan[state.index].role });
  recordAttempt(p, attempt);
  state.current = null;
  if (++state.index < state.plan.length) { openStep(state, missions, rng); return { finished: false }; }
  state.finished = true;
  const session = p.history.sessions.find(s => s.id === state.sessionId);
  if (session) session.finishedAt = now.toISOString();
  return { finished: true };
}
