// Règles communes de l'export pédagogique : statuts, filtres, statistiques.
// Lecture seule : aucune fonction de ce fichier ne modifie un profil.
import { reasonLabel, PARENT_HELP } from './observations.mjs';

export const EXPORT_FORMAT = 'captain-milo.export-pedagogique';
export const EXPORT_VERSION = '1.1';

export const STATUSES = Object.freeze({
  reussite_autonome: 'Réussite autonome au premier essai',
  reussite_plusieurs_tentatives: 'Réussite après plusieurs tentatives',
  reussite_avec_aide: 'Réussite avec aide',
  reussite_conditions_inconnues: 'Réussite, conditions non enregistrées (anciennes données)',
  echec: 'Échec',
  interrompu: 'Exercice interrompu',
  non_interpretable: 'Réponse non interprétable',
  demonstration: 'Démonstration guidée, non évaluée'
});
export const EVALUATED = ['reussite_autonome', 'reussite_plusieurs_tentatives', 'reussite_avec_aide', 'reussite_conditions_inconnues', 'echec'];
export const isEvaluated = item => EVALUATED.includes(item.statut);

/* Mission de révision : pourquoi l'exercice a été choisi. */
export const REVIEW_ROLES = { difficulty: 'difficulté récente', known: 'réussi il y a longtemps', demanding: 'exigeant déjà réussi' };

/* Aide donnée avant ou pendant la réponse : l'emporte sur le nombre d'essais.
   La correction montrée avant un nouvel essai est signalée à part. */
export function statusOf({ demo = false, interrupted = false, interpretable = true, finalCorrect, firstCorrect, helped, attempts = 1 }) {
  if (demo) return interrupted ? 'interrompu' : 'demonstration';
  if (interrupted) return 'interrompu';
  if (!interpretable || typeof finalCorrect !== 'boolean') return 'non_interpretable';
  if (!finalCorrect) return 'echec';
  if (helped === true) return 'reussite_avec_aide';
  if (!firstCorrect || attempts > 1) return 'reussite_plusieurs_tentatives';
  return helped === null ? 'reussite_conditions_inconnues' : 'reussite_autonome';
}

/* Champs absents des anciennes données : listés, jamais complétés. */
export const missingFields = item => ['consigne', 'propositions', 'reponse_attendue', 'reponse_donnee', 'temps_reponse_ms', 'version_contenu', 'cible']
  .filter(field => field === 'reponse_donnee' ? item.validation !== 'parentale' && item.statut !== 'interrompu' && !item.tentatives.some(t => t.reponse !== null)
    : field === 'propositions' && item.validation === 'parentale' ? false
    : field === 'consigne' ? !item.consigne.enfant && !item.consigne.adulte : item[field] === null || item[field] === undefined);

const localDay = (day, end) => new Date(`${day}T${end ? '23:59:59.999' : '00:00:00'}`).getTime();

/* filter : { type: 'tout' | 'mission' | 'periode' | 'depuis_dernier_export', missionId, du, au } */
export function describeFilter(filter = {}, lastExportAt = null) {
  const type = filter.type || 'tout';
  return { type, mission_id: type === 'mission' ? filter.missionId : null, du: type === 'periode' ? filter.du || null : null, au: type === 'periode' ? filter.au || null : null, dernier_export: type === 'depuis_dernier_export' ? lastExportAt : null };
}
export function matchesFilter(filter, { date, mission_id }) {
  if (filter.type === 'mission') return mission_id === filter.mission_id;
  const at = Date.parse(date);
  if (filter.type === 'periode') return !(filter.du && !(at >= localDay(filter.du))) && !(filter.au && !(at <= localDay(filter.au, true)));
  if (filter.type === 'depuis_dernier_export') return !filter.dernier_export || at > Date.parse(filter.dernier_export);
  return true;
}
/* Seuls les exports couvrant tout l'historique récent servent de repère. */
export const movesLastExport = filter => ['tout', 'depuis_dernier_export'].includes(filter.type);

export function exportObservations(profile, scrub = text => text) {
  return (profile.observations || []).map(o => ({ observation_id: o.id, date: o.at, session_id: o.sessionId, mission_id: o.missionId, defi_id: o.challengeId, item_id: o.itemId, essai_id: o.runId, moment: { before_answer: 'avant_reponse', after_answer: 'apres_reponse', presentation: 'presentation', retry: 'nouvel_essai' }[o.phase] || null, motifs: o.reasons.map(id => ({ id, libelle: reasonLabel(id) })), aide_signalee: o.reasons.includes(PARENT_HELP), commentaire: scrub(o.comment) || null }));
}

const ratio = (count, total) => ({ reussites: count, items: total, pourcentage: total ? Math.round(count / total * 100) : null });
export function statsFor(items) {
  const evaluated = items.filter(isEvaluated);
  const count = status => items.filter(i => i.statut === status).length;
  return {
    items_presentes: items.length, items_evalues: evaluated.length,
    premier_essai: ratio(evaluated.filter(i => i.reussite_premier_essai).length, evaluated.length),
    premier_essai_autonome: ratio(count('reussite_autonome'), evaluated.length),
    resultat_final: ratio(evaluated.filter(i => i.resultat_final === 'reussi').length, evaluated.length),
    par_statut: Object.fromEntries(Object.keys(STATUSES).map(s => [s, count(s)]))
  };
}
export function groupBy(list, key) {
  const groups = new Map();
  for (const entry of list) { const k = key(entry); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(entry); }
  return groups;
}

export const showValue = value => value === null || value === undefined ? '—' : Array.isArray(value) ? value.map(showValue).join(' + ') : typeof value === 'object' ? Object.entries(value).map(([k, v]) => `${k} : ${showValue(v)}`).join(', ') : String(value);

/* Erreurs du premier essai, telles qu'enregistrées, sans interprétation. */
export function confusionsOf(item) {
  if (!isEvaluated(item) || item.reussite_premier_essai !== false) return [];
  const d = item.details_selection;
  if (d?.classements) return d.classements.filter(c => c.reponse !== c.attendu).map(c => ({ type: 'classement', cible: c.mot, attendu: c.attendu, donne: c.reponse }));
  // Consignes en plusieurs parties de Mila (M04 et suivantes) : une ligne par partie manquée.
  const partial = (d?.relations_premier_essai || d?.parties_premier_essai || []).filter(r => r.correcte !== true);
  if (partial.length) return partial.map(r => d.relations_premier_essai
    ? { type: 'placement', cible: r.objet, attendu: [r.relation, r.repere].filter(Boolean).join(' '), donne: item.tentatives[0]?.reponse?.[r.objet] ?? 'non posé' }
    : { type: 'partie', cible: r.objet, attendu: r.erreur === 'en trop' ? 'à ne pas mettre' : showValue(r.endroit), donne: r.erreur === 'place' ? 'autre place' : r.erreur || 'non respecté' });
  if (d?.oubliees?.length || d?.en_trop?.length) return [...(d.oubliees || []).map(x => ({ type: 'oubli', cible: item.cible, attendu: x, donne: 'non sélectionné' })), ...(d.en_trop || []).map(x => ({ type: 'choix en trop', cible: item.cible, attendu: 'à ne pas choisir', donne: x }))];
  const first = item.tentatives[0]?.reponse;
  if (first === null || first === undefined) return [];
  const flat = v => Array.isArray(v) ? v.join('') : showValue(v);
  return [{ type: 'réponse', cible: item.cible, attendu: flat(item.reponse_attendue), donne: flat(first) }];
}
export function confusionSummary(items) {
  const rows = groupBy(items.flatMap(i => confusionsOf(i).map(c => ({ ...c, notion: i.notion_principale, item_id: i.item_id }))), c => JSON.stringify([c.notion, c.type, c.cible, c.attendu, c.donne]));
  return [...rows.values()].map(list => { const { item_id, ...c } = list[0]; return { ...c, occurrences: list.length, items: [...new Set(list.map(x => x.item_id))] }; }).sort((a, b) => b.occurrences - a.occurrences);
}

const LEXIQUE = {
  statuts: STATUSES,
  premier_essai: 'Items réussis dès la première réponse, avec ou sans aide, sur les items évalués.',
  premier_essai_autonome: 'Items réussis dès la première réponse sans aide connue, sur les items évalués.',
  items_evalues: 'Exclut les démonstrations, les exercices interrompus et les réponses non interprétables.',
  etats_de_maitrise: 'Calculés par l’application avec ses propres seuils, sur tout l’historique et non sur la sélection. Distincts des taux de réussite.',
  temps_reponse_ms: 'De l’affichage à la première réponse, hors fenêtre d’observation et page masquée. Avec validation parentale, il inclut le temps du parent. Un temps long n’est pas en soi une difficulté.',
  null: 'Information indisponible ou sans objet. La liste « indisponible » de chaque item nomme les champs non enregistrés à l’époque.',
  correction_montree_avant_reessai: 'La solution avait été montrée avant le nouvel essai : cette réussite n’est pas une preuve autonome.',
  modele_recent: 'La réponse suit de près une présentation ou un exercice sur la même cible. L’application ne la compte pas comme preuve autonome.'
};

/* Assemble l'export d'un seul profil. `source` vient de export-milo ou export-mila. */
export function buildExport(source, { filter = {}, lastExportAt = null, now = new Date() } = {}) {
  const f = describeFilter(filter, lastExportAt);
  const items = source.items.filter(i => matchesFilter(f, i)).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const observations = source.observations.filter(o => matchesFilter(f, o));
  const ids = new Set([...items, ...observations].map(x => x.session_id));
  const sessions = source.sessions.filter(s => ids.has(s.session_id) || matchesFilter(f, { date: s.debut, mission_id: s.mission_id }));
  for (const item of items) item.observations = source.observations.filter(o => o.essai_id && o.essai_id === item.essai_id).map(o => o.observation_id);
  return {
    format: EXPORT_FORMAT, version_format: EXPORT_VERSION, date_export: now.toISOString(),
    donnees_de_test: !!source.testData,
    profil: source.profile, filtre: f, lexique: LEXIQUE,
    declarations_parentales: source.declarations, etats_de_maitrise: source.mastery,
    statistiques_application: source.appStats, bibliotheques: source.libraries,
    missions: source.missions, sessions,
    statistiques_selection: { nombre_sessions: new Set(items.map(i => i.session_id)).size, ...statsFor(items) },
    confusions: confusionSummary(items), items, observations_parentales: observations,
    couverture_notions: source.coverage(items)
  };
}
