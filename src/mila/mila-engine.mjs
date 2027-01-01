// Moteur minimal Wonder Mila : contrat des items, validation des banques,
// mécanique select_one, voie de validation parentale orale, enregistrement
// des tentatives et suivi des notions (référentiel Mila §4, cahier §4–5).
// Mécaniques implémentées : select_one, place (M01), distribute (M03), place_two (M04), order (M05), place_many, distribute_kinds, path, sequence (M06), taps, fix_pattern (M07), fill_row, insert, vanish (M08) et la voie parent_oral.
// Aucun item de production n'est défini ici : les banques viennent des fiches.
import { MILA_TRACK, isMilaNotion, canonicalNotion } from './mila-notions.mjs';
import { normalizeMilaProfile } from './mila-profile.mjs';
import { M06_MECHANICS } from './mila-mechanics-m06.mjs';
import { M07_MECHANICS } from './mila-mechanics-m07.mjs';
import { M08_MECHANICS } from './mila-mechanics-m08.mjs';

const MODULES = { ...M06_MECHANICS, ...M07_MECHANICS, ...M08_MECHANICS };

export const ITEM_MODES = ['discovery', 'independent_action', 'parent_oral'];
export const MODALITIES = ['recognition', 'manipulation', 'oral', 'reproduction'];
/* Les huit moteurs du cahier §3. Seuls ceux de IMPLEMENTED_MECHANICS sont
   acceptés ; les autres attendent la fiche de mission qui les requiert. */
export const PLANNED_MECHANICS = ['select_one', 'select_many', 'sort', 'match', 'place', 'place_two', 'distribute', 'order', 'place_many', 'distribute_kinds', 'path', 'sequence', 'taps', 'fix_pattern', 'fill_row', 'insert', 'vanish', 'complete'];
export const IMPLEMENTED_MECHANICS = ['select_one', 'place', 'place_two', 'distribute', 'order', 'place_many', 'distribute_kinds', 'path', 'sequence', 'taps', 'fix_pattern', 'fill_row', 'insert', 'vanish', 'parent_oral'];
export const PARENT_VERDICTS = ['correct', 'to_review', 'not_evaluable'];
export const OUTCOMES = ['completed', 'abandoned', 'not_evaluable'];
const DEFAULT_MODALITY = { select_one: 'recognition', place: 'manipulation', place_two: 'manipulation', distribute: 'manipulation', order: 'manipulation', place_many: 'manipulation', distribute_kinds: 'manipulation', path: 'manipulation', sequence: 'reproduction', taps: 'manipulation', fix_pattern: 'recognition', fill_row: 'manipulation', insert: 'manipulation', vanish: 'recognition', parent_oral: 'oral' };

/* Repères du référentiel §4, paramétrables et indépendants de Captain Milo. */
export const MILA_MASTERY_DEFAULTS = Object.freeze({ minDistinctItems: 5, minSessions: 2, window: 10, minWindow: 5, successRate: 0.8, consolidationDelayDays: 7, consolidationSuccesses: 2, reviewWindow: 3, reviewErrors: 2 });

const nonEmpty = v => typeof v === 'string' && v.trim().length > 0;
export const itemModality = item => item.modality || DEFAULT_MODALITY[item.mechanic_id] || 'recognition';

export function validateItem(item) {
  const errors = [];
  const err = message => errors.push(`${item?.item_id || '(sans identifiant)'} : ${message}`);
  if (!item || typeof item !== 'object') return ['item absent ou invalide'];
  if (!nonEmpty(item.item_id)) err('item_id manquant');
  if (!Number.isInteger(item.content_version) || item.content_version < 1) err('content_version doit être un entier ≥ 1');
  if (!IMPLEMENTED_MECHANICS.includes(item.mechanic_id)) err(PLANNED_MECHANICS.includes(item.mechanic_id) ? `mécanique ${item.mechanic_id} pas encore implémentée` : `mécanique inconnue ${item.mechanic_id}`);
  if (!isMilaNotion(item.primary_objective)) err(`notion primaire inconnue ${item.primary_objective}`);
  if (item.target !== undefined && typeof item.target !== 'string') err('target doit être une chaîne (ex. n=3)');
  if (!Number.isInteger(item.level) || item.level < 1) err('level doit être un entier ≥ 1');
  if (!ITEM_MODES.includes(item.mode)) err(`mode inconnu ${item.mode}`);
  if (item.modality !== undefined && !MODALITIES.includes(item.modality)) err(`modalité inconnue ${item.modality}`);
  if (!nonEmpty(item.parent_instruction)) err('consigne parent manquante');
  const secondary = item.secondary_notions ?? [];
  if (!Array.isArray(secondary) || secondary.some(n => !isMilaNotion(n))) err('notions secondaires inconnues');
  else if (secondary.some(n => canonicalNotion(n) === canonicalNotion(item.primary_objective))) err('la notion primaire ne peut pas être aussi secondaire');
  if (item.mechanic_id === 'parent_oral' && item.mode !== 'parent_oral') err('parent_oral exige le mode parent_oral');
  if (item.mechanic_id === 'select_one') {
    if (item.mode === 'parent_oral') err('select_one est validé automatiquement, pas par le parent');
    const options = Array.isArray(item.options) ? item.options : [];
    const ids = options.map(o => o?.id);
    if (options.length < 2) err('au moins deux options');
    if (ids.some(id => !nonEmpty(id)) || new Set(ids).size !== ids.length) err('identifiants d’options manquants ou en double');
    if (options.some(o => !nonEmpty(o?.asset) && !nonEmpty(o?.label))) err('chaque option doit avoir une image (asset) ou un libellé');
    const accepted = Array.isArray(item.accepted_answers) ? item.accepted_answers : [];
    if (!accepted.length) err('aucune réponse acceptée');
    if (accepted.some(a => !ids.includes(a))) err('réponse acceptée absente des options');
    if (accepted.length >= options.length && options.length) err('toutes les options sont acceptées : rien à distinguer');
  }
  if (item.mechanic_id === 'place') {
    /* Un seul objet mobile, déposé dans une zone parmi plusieurs (fiche M01 §3). */
    if (item.mode === 'parent_oral') err('place est validé automatiquement, pas par le parent');
    if (!item.object || typeof item.object !== 'object' || !nonEmpty(item.object.id)) err('objet à placer manquant');
    const zones = Array.isArray(item.zones) ? item.zones : [];
    const ids = zones.map(z => z?.id);
    if (zones.length < 2) err('au moins deux zones');
    if (ids.some(id => !nonEmpty(id)) || new Set(ids).size !== ids.length) err('identifiants de zones manquants ou en double');
    const accepted = Array.isArray(item.accepted_answers) ? item.accepted_answers : [];
    if (!accepted.length) err('aucune zone acceptée');
    if (accepted.some(a => !ids.includes(a))) err('zone acceptée absente des zones');
    if (accepted.length >= zones.length && zones.length) err('toutes les zones sont acceptées : rien à distinguer');
  }
  if (item.mechanic_id === 'place_two') {
    /* Deux objets mobiles, une consigne double, validation globale (fiche M04 §8). */
    if (item.mode === 'parent_oral') err('place_two est validé automatiquement, pas par le parent');
    const objects = Array.isArray(item.objects) ? item.objects : [];
    if (objects.length !== 2 || objects.some(o => !nonEmpty(o)) || objects[0] === objects[1]) err('deux objets mobiles distincts attendus');
    const zones = Array.isArray(item.zones) ? item.zones : [];
    const ids = zones.map(z => z?.id);
    if (zones.length < 3 || ids.some(id => !nonEmpty(id)) || new Set(ids).size !== ids.length) err('identifiants de zones manquants ou en double');
    if (zones.some(z => !PLACE_SURFACES.includes(z?.surface) || !Number.isFinite(z?.x))) err('surface ou position de zone invalide');
    const relations = Array.isArray(item.relations) ? item.relations : [];
    if (relations.length !== 2 || relations.some(r => !objects.includes(r?.object) || !PLACE_RELATIONS.includes(r?.relation))) err('deux relations connues attendues');
    if (relations.some(r => (r?.relation === 'between' || r?.zones) && !(Array.isArray(r.zones) && r.zones.length && r.zones.every(z => ids.includes(z))))) err('zones justes manquantes pour une relation');
    if (relations.some(r => ['front', 'behind'].includes(r?.relation) && (!objects.includes(r.ref) || r.ref === r.object || !['G', 'D'].includes(item.facing?.[r.ref])))) err('repère orienté manquant pour devant/derrière');
  }
  if (item.mechanic_id === 'distribute') {
    /* Réserve d'objets identiques répartis dans une ou plusieurs destinations
       (fiche M03 §5) : la réserve dépasse toujours le total attendu. */
    if (item.mode === 'parent_oral') err('distribute est validé automatiquement, pas par le parent');
    if (!nonEmpty(item.object)) err('objet à répartir manquant');
    const dests = Array.isArray(item.destinations) ? item.destinations : [];
    const ids = dests.map(d => d?.id);
    if (!dests.length) err('au moins une destination');
    if (ids.some(id => !nonEmpty(id)) || new Set(ids).size !== ids.length) err('identifiants de destinations manquants ou en double');
    const expected = item.expected && typeof item.expected === 'object' ? item.expected : null;
    if (!expected || Object.keys(expected).length !== ids.length || ids.some(id => !Number.isInteger(expected[id]) || expected[id] < 0)) err('quantité attendue manquante pour une destination');
    else if (!Number.isInteger(item.reserve) || item.reserve <= Object.values(expected).reduce((a, b) => a + b, 0)) err('la réserve doit contenir plus d’objets que le total attendu');
    // M05 : objets déjà en place au départ, compris dans `reserve`.
    if (item.initial) {
      const start = Object.entries(item.initial);
      if (start.some(([id, n]) => !ids.includes(id) || !Number.isInteger(n) || n < 0) || start.reduce((a, [, n]) => a + n, 0) > item.reserve) err('quantité de départ invalide');
      else if (expected && ids.every(id => (item.initial[id] || 0) === expected[id])) err('la quantité de départ est déjà la réponse');
    }
  }
  if (item.mechanic_id === 'order') {
    /* Trois objets à ranger sur autant de places (fiche M05 §6 et §9) ; le
       premier peut être déjà posé (`fixed`), pour donner le sens. `extra` (M10) :
       un objet d'une autre histoire, qui doit rester dans la réserve. */
    if (item.mode === 'parent_oral') err('order est validé automatiquement, pas par le parent');
    const cards = Array.isArray(item.cards) ? item.cards.map(c => c?.id) : [];
    const expected = Array.isArray(item.expected) ? item.expected : [];
    if (cards.length < 3 || cards.some(id => !nonEmpty(id)) || new Set(cards).size !== cards.length) err('au moins trois objets distincts à ranger');
    if (expected.length !== cards.filter(id => id !== item.extra).length || cards.some(id => id !== item.extra && !expected.includes(id))) err('ordre attendu incomplet');
    if (item.extra !== undefined && (!cards.includes(item.extra) || expected.includes(item.extra))) err('objet en trop absent des cartes ou attendu');
    if (item.fixed !== undefined && item.fixed !== expected[0]) err('seul le premier objet de l’ordre attendu peut être déjà posé');
  }
  MODULES[item.mechanic_id]?.validate(item).forEach(err);
  return errors;
}

/* Les fixtures de test (fixture: true) sont refusées hors des tests. */
export function validateBank(items, { allowFixtures = false } = {}) {
  const errors = [];
  if (!Array.isArray(items) || !items.length) return ['banque vide'];
  const seen = new Set();
  for (const item of items) {
    errors.push(...validateItem(item));
    if (item?.fixture && !allowFixtures) errors.push(`${item.item_id} : fixture de test interdite en production`);
    if (seen.has(item?.item_id)) errors.push(`${item.item_id} : identifiant en double`);
    seen.add(item?.item_id);
  }
  return errors;
}

/* Mélange uniforme : la position correcte peut rester identique. `unsorted` (portes
   numérotées, M09) : jamais dans l'ordre de la banque, qui est celui des numéros. */
export function arrangeOptions(item, { rng = Math.random } = {}) {
  const order = item.options.map(o => o.id);
  if (item.fixed_order) return order;
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  if (item.unsorted && order.every((id, i) => id === item.options[i].id)) order.push(order.shift());
  return order;
}

export const correctIndex = (item, order) => order.findIndex(id => item.accepted_answers.includes(id));

/* Une réponse hors options (geste raté) n'est pas évaluable, jamais une erreur. */
export function evaluateSelectOne(item, answerId) {
  if (!item.options.some(o => o.id === answerId)) return { evaluable: false, correct: null };
  return { evaluable: true, correct: item.accepted_answers.includes(answerId) };
}

/* Un dépôt hors de toute zone n'est pas une réponse : l'objet revient dans la
   réserve, sans erreur (fiche M01 §3). */
export function evaluatePlace(item, zoneId) {
  if (!item.zones.some(z => z.id === zoneId)) return { evaluable: false, correct: null };
  return { evaluable: true, correct: item.accepted_answers.includes(zoneId) };
}

/* Répartition validée par la coche : { destination: nombre }. Une réponse
   impossible (destination inconnue, plus d'objets que la réserve) n'est pas
   évaluable. Une destination absente compte zéro. Réponse juste seulement si
   chaque destination a exactement le nombre attendu. */
export function evaluateDistribute(item, answer) {
  if (!answer || typeof answer !== 'object') return { evaluable: false, correct: null };
  const ids = item.destinations.map(d => d.id);
  const entries = Object.entries(answer);
  if (entries.some(([id, n]) => !ids.includes(id) || !Number.isInteger(n) || n < 0)) return { evaluable: false, correct: null };
  if (entries.reduce((a, [, n]) => a + n, 0) > item.reserve) return { evaluable: false, correct: null };
  // Collection de départ inchangée (M05) : rien n'a été fait, ce n'est pas une réponse.
  if (item.initial && ids.every(id => (answer[id] || 0) === (item.initial[id] || 0))) return { evaluable: false, correct: null };
  const correct = ids.every(id => (answer[id] || 0) === item.expected[id]);
  if (!item.parts) return { evaluable: true, correct };
  // `parts` (M08) : chaque assiette est jugée à part ; une assiette oubliée n'est pas une erreur de la notion.
  const relations = ids.map(id => { const n = answer[id] || 0, want = item.expected[id], error = n === want ? null : !n ? 'oubli' : n > want ? `${n} données, trop` : `${n} données, pas assez`; return { object: id, relation: 'in', ref: `quantité ${want}`, count: n, correct: error === null ? true : n ? false : null, error }; });
  return { evaluable: true, correct, relations };
}

/* Rangement (M05) : la liste des objets, place par place. Incomplet, ou premier
   objet déplacé : pas une réponse. */
export function evaluateOrder(item, answer) {
  const ids = item.cards.map(c => c.id);
  if (!Array.isArray(answer) || answer.length !== item.expected.length || new Set(answer).size !== answer.length || answer.some(id => !ids.includes(id)) || (item.fixed && answer[0] !== item.fixed)) return { evaluable: false, correct: null };
  const correct = item.expected.every((id, i) => answer[i] === id);
  if (!item.parts) return { evaluable: true, correct };
  // `parts` (M10) : chaque place à remplir est jugée à part.
  const relations = item.expected.flatMap((id, i) => (id === item.fixed ? [] : [{ object: id, relation: 'at', ref: `place ${i + 1}`, correct: answer[i] === id, error: answer[i] === id ? null : answer[i] === item.extra ? 'image d’une autre histoire' : 'autre place' }]));
  return { evaluable: true, correct, relations };
}
/* Ordre de présentation dans la réserve : jamais la solution quand tout est à placer. */
export function arrangeCards(item, { rng = Math.random } = {}) {
  const free = [...item.expected.filter(id => id !== item.fixed), ...(item.extra ? [item.extra] : [])];
  for (;;) {
    const order = arrangeOptions({ options: free.map(id => ({ id })) }, { rng });
    if (item.fixed || order.some((id, i) => id !== free[i])) return order;
  }
}

/* Consigne double (M04) : { objet: zone | null }, état final complet ou non,
   validé par la coche. Chaque relation est recalculée depuis les positions
   finales et l'orientation du repère, même s'il a bougé après l'autre objet.
   correct: null = relation non interprétable (objet ou repère non placé). */
export const PLACE_SURFACES = ['on', 'under', 'floor', 'rug'];
export const PLACE_RELATIONS = ['on', 'under', 'next', 'rug', 'front', 'behind', 'between'];
export function evaluatePlaceTwo(item, answer) {
  if (!answer || typeof answer !== 'object') return { evaluable: false, correct: null };
  const zone = id => item.zones.find(z => z.id === id) || null;
  if (Object.entries(answer).some(([o, z]) => !item.objects.includes(o) || (z !== null && !zone(z)))) return { evaluable: false, correct: null };
  const relations = item.relations.map(r => {
    const at = zone(answer[r.object]);
    let correct = null;
    // `zones` (M05) : zones justes données par la fiche, pour un repère parmi plusieurs.
    if (at && r.zones) correct = r.zones.includes(at.id);
    else if (at && ['front', 'behind'].includes(r.relation)) {
      const ref = zone(answer[r.ref]);
      const ahead = ref && (at.x - ref.x) * (item.facing[r.ref] === 'D' ? 1 : -1);
      correct = !ref ? null : r.relation === 'front' ? ahead > 0 : ahead < 0;
    } else if (at) correct = at.surface === (r.relation === 'next' ? 'floor' : r.relation);
    return { ...r, correct };
  });
  return { evaluable: true, correct: relations.every(r => r.correct === true), relations };
}

export function evaluateAnswer(item, answer) {
  if (item.mechanic_id === 'parent_oral') return evaluateParentVerdict(answer);
  if (item.mechanic_id === 'place') return evaluatePlace(item, answer);
  if (item.mechanic_id === 'distribute') return evaluateDistribute(item, answer);
  if (item.mechanic_id === 'place_two') return evaluatePlaceTwo(item, answer);
  if (item.mechanic_id === 'order') return evaluateOrder(item, answer);
  if (MODULES[item.mechanic_id]) return MODULES[item.mechanic_id].evaluate(item, answer);
  return evaluateSelectOne(item, answer);
}
export const arrangeIds = (list, rng = Math.random) => arrangeOptions({ options: list }, { rng });
/* Ce qui était proposé à l'écran, pour l'historique (M06) ; null pour les autres mécaniques. */
export const presentedOf = item => MODULES[item.mechanic_id]?.presented(item) || null;

export function evaluateParentVerdict(verdict) {
  if (!PARENT_VERDICTS.includes(verdict) || verdict === 'not_evaluable') return { evaluable: false, correct: null };
  return { evaluable: true, correct: verdict === 'correct' };
}

/* Déroulé d'un item : premier essai, aide, essais suivants, puis clôture. */
export function startItemRun(item, context = {}) {
  return { item, context, optionOrder: item.mechanic_id === 'select_one' ? (context.optionOrder || arrangeOptions(item, context)) : null, answers: [], revealingHelpBeforeFirst: false, revealingHelp: false };
}

export function markRevealingHelp(run) {
  run.revealingHelp = true;
  if (!run.answers.some(a => a.evaluable)) run.revealingHelpBeforeFirst = true;
}

export function answerItemRun(run, answer) {
  const result = evaluateAnswer(run.item, answer);
  run.answers.push({ answer, ...result });
  return result;
}

/* Produit l'enregistrement de tentative du cahier §4. Autonome seulement si :
   mode autre que découverte, réponse non donnée par l'écran (`guided`, M07 S1),
   aucune aide révélatrice avant le premier essai évaluable, et item terminé. Une correction recopiée reste guidée. */
export function finishItemRun(run, { outcome = 'completed', now = new Date() } = {}) {
  const { item, context } = run;
  const evaluable = run.answers.filter(a => a.evaluable);
  const first = evaluable[0] || null;
  const finalOutcome = OUTCOMES.includes(outcome) ? (outcome === 'completed' && !first ? 'not_evaluable' : outcome) : 'not_evaluable';
  return {
    track: MILA_TRACK, profile_id: context.profileId || null, session_id: context.sessionId || null,
    mission_id: context.missionId || null, challenge_id: context.challengeId || null,
    item_id: item.item_id, content_version: item.content_version, mechanic_id: item.mechanic_id, mode: item.mode,
    notion: canonicalNotion(item.primary_objective), target: item.target || '', level: item.level, modality: itemModality(item),
    at: now.toISOString(),
    first_answer: first ? first.answer : null, first_correct: first ? first.correct : null,
    ...(first?.relations ? { first_relations: first.relations } : {}),
    revealing_help: run.revealingHelp, revealing_help_before_first: run.revealingHelpBeforeFirst,
    status: item.mode !== 'discovery' && !item.guided && !run.revealingHelpBeforeFirst && finalOutcome === 'completed' ? 'autonomous' : 'guided',
    final_correct: evaluable.length ? evaluable[evaluable.length - 1].correct : null,
    later_answers: evaluable.slice(1).map(a => a.answer),
    outcome: finalOutcome,
    option_order: run.optionOrder,
    ...(item.fallback ? { fallback: true } : {}),
    ...(context.levelCode ? { level_code: context.levelCode } : {}),
  };
}

export function recordAttempt(profile, attempt) {
  normalizeMilaProfile(profile).history.attempts.push(attempt);
  return attempt;
}

export const notionKey = ({ notion, target = '', modality }) => `${canonicalNotion(notion)}|${target}|${modality}`;

/* États observés : non_evalue, decouverte, en_acquisition, acquise, consolidee.
   Recalculés depuis l'historique, donc sans stockage à migrer. Les essais
   abandonnés ou non évaluables ne comptent pas comme erreurs. */
export function computeNotionStates(attempts, thresholds = {}) {
  const t = { ...MILA_MASTERY_DEFAULTS, ...thresholds };
  const states = {};
  const sorted = [...(attempts || [])].filter(a => a?.track === MILA_TRACK).sort((a, b) => String(a.at).localeCompare(String(b.at)));
  for (const a of sorted) {
    const key = notionKey(a);
    const s = states[key] ||= { notion: canonicalNotion(a.notion), target: a.target || '', modality: a.modality, state: 'non_evalue', attempts: 0, ignored: 0, guided: 0, autonomous: 0, autonomousSuccess: 0, items: new Set(), sessions: new Set(), recent: [], acquiredAt: null, consolidationSuccesses: 0, needsReview: false, lastAt: null };
    s.lastAt = a.at;
    if (a.outcome !== 'completed') { s.ignored++; continue; }
    s.attempts++;
    /* Une réussite en repli (fallback) encourage mais ne crédite pas le niveau
       initial (référentiel §4) : elle compte comme une preuve guidée. */
    /* Aide signalée par le parent : même règle, l'essai n'est pas autonome. */
    if (a.status !== 'autonomous' || a.fallback || a.parent_help) { s.guided++; if (s.state === 'non_evalue') s.state = 'decouverte'; continue; }
    const ok = a.first_correct === true;
    s.autonomous++; if (ok) s.autonomousSuccess++;
    s.items.add(a.item_id); if (a.session_id) s.sessions.add(a.session_id);
    s.recent.push(ok);
    if (ok && ['non_evalue', 'decouverte'].includes(s.state)) s.state = 'en_acquisition';
    else if (s.state === 'non_evalue') s.state = 'decouverte';
    const windowed = s.recent.slice(-t.window);
    const rate = windowed.filter(Boolean).length / windowed.length;
    if (['decouverte', 'en_acquisition'].includes(s.state) && s.items.size >= t.minDistinctItems && s.sessions.size >= t.minSessions && windowed.length >= t.minWindow && rate >= t.successRate) {
      s.state = 'acquise'; s.acquiredAt = a.at;
    } else if (s.state === 'acquise' && ok && Date.parse(a.at) - Date.parse(s.acquiredAt) >= t.consolidationDelayDays * 864e5) {
      if (++s.consolidationSuccesses >= t.consolidationSuccesses) s.state = 'consolidee';
    }
    s.needsReview = s.recent.slice(-t.reviewWindow).filter(x => !x).length >= t.reviewErrors;
  }
  for (const s of Object.values(states)) {
    const windowed = s.recent.slice(-t.window);
    s.recentSuccessRate = windowed.length ? windowed.filter(Boolean).length / windowed.length : null;
    s.distinctItems = s.items.size; s.sessionCount = s.sessions.size;
    delete s.items; delete s.sessions; delete s.recent;
  }
  return states;
}
