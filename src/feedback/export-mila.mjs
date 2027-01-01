// Traduit le profil Wonder Mila existant vers le format d'export.
// Ne lit jamais les données de Captain Milo ; le prénom n'est jamais exporté.
import { computeNotionStates, itemModality, presentedOf } from '../mila/mila-engine.mjs';
import { MILA_DOMAINS, notionDomain, canonicalNotion } from '../mila/mila-notions.mjs';
import { statusOf, missingFields, exportObservations, REVIEW_ROLES, isEvaluated } from './export-common.mjs';

export const MILA_NOTION_LABELS = { 'gra.size.recognize': 'Reconnaître grand / petit', 'esp.on': 'Dessus (sur)', 'esp.under': 'Dessous (sous)', 'esp.front': 'Devant', 'esp.behind': 'Derrière', 'esp.inside': 'Dedans (à l’intérieur)', 'esp.outside': 'Dehors (à l’extérieur)', 'mot.continue': 'Continuer une suite', 'num.count': 'Reconnaître ou dénombrer une quantité', 'num.make': 'Constituer une quantité', 'num.one_to_one': 'Donner un objet à chacun', 'num.compare.more': 'Comparer : le plus', 'num.compare.less': 'Comparer : le moins', 'num.compare.equal': 'Comparer : autant', 'for.recognize': 'Reconnaître une forme', 'tem.before': 'Avant', 'tem.after': 'Après', 'tri.color': 'Trier par couleur', 'log.match_identical': 'Retrouver l’objet identique', 'tri.two_criteria': 'Choisir selon la forme et la couleur', 'log.intruder': 'Trouver l’intrus', 'esp.next_to': 'À côté', 'lan.instruction.two': 'Suivre une consigne double', 'gra.size.order': 'Ordre de tailles', 'gra.length': 'Long / court', 'gra.height': 'Haut / bas', 'num.add': 'Ajouter des objets', 'num.remove': 'Enlever des objets', 'esp.between': 'Entre', 'mot.complete_gap': 'Compléter un trou dans une suite', 'tem.order': 'Ranger une histoire en images', 'esp.path': 'Suivre ou prévoir un trajet', 'log.clues': 'Déduire à partir d’indices', 'mot.copy': 'Refaire une suite de mémoire', 'esp.grid': 'Retrouver une place dans un quadrillage', 'num.digit.quantity': 'Relier un chiffre écrit à une quantité', 'num.digit.recognize': 'Reconnaître un chiffre écrit d’après son nom', 'num.digit.order': 'Ranger les chiffres dans l’ordre', 'ecr.syllable.segment': 'Découper un mot en syllabes', 'mot.find_error': 'Trouver et corriger l’erreur d’une suite', 'log.recall': 'Se rappeler ce qui a disparu', 'tri.category': 'Trier par sorte' };
export const milaNotionLabel = id => MILA_NOTION_LABELS[id] || id || 'Notion non enregistrée';

const REVIEW_ID = 'mila-revision';

const WORDS = { front: 'devant', behind: 'derrière', on: 'sur', under: 'sous', next: 'à côté', notnext: 'pas à côté', ends: 'aux deux bouts', rug: 'sur le tapis', between: 'entre', over: 'sur le lapin', left: 'à gauche', right: 'à droite', inside: 'dedans', outside: 'dehors', avant: 'avant', apres: 'après', G: 'tête à gauche', D: 'tête à droite' };
const GENERIC = new Set(['image', 'groupe', 'boîte', 'fanion', 'chaussette']);
export function describeOption(option) {
  if (!option || typeof option !== 'object') return option ?? null;
  if (Number.isInteger(option.count)) return `quantité ${option.count}`;
  const relation = option.relation || option.where || option.state;
  if (relation) return `${WORDS[relation] || relation}${option.facing && option.mobileSide && option.id.startsWith('card') ? ` (${WORDS[option.facing]})` : ''}`;
  if (option.label && !GENERIC.has(option.label)) return option.note ? `${option.label} (${option.note})` : option.label;
  return [option.color, option.pattern].filter(Boolean).join(', ') || option.chest || option.id;
}

/* L'item de la banque ne complète que les anciennes tentatives, et seulement si
   sa version de contenu est la même : il décrit l'exercice, jamais la réponse. */
function describe(attempt, bank) {
  const same = bank && bank.content_version === attempt.content_version ? bank : null;
  const presented = attempt.presented || (same && presentedOf(same)) || same?.options || same?.cards || same?.zones || (same?.destinations ? { destinations: same.destinations, reserve: same.reserve, ...(same.initial ? { initial: same.initial } : {}) } : null);
  return { presented, expected: attempt.expected || same?.expected || same?.accepted_answers || null, adult: attempt.instruction?.adult || same?.parent_instruction || null, secondary: attempt.secondary || same?.secondary_notions || [], fromBank: !attempt.presented && !!same, object: same ? (same.object?.id || same.object || null) : null };
}

/* place_many (M06) : { pièce: place } devient une liste lisible des pièces posées. */
const placedPairs = (answer, attempt, pieceName) => Object.entries(answer).filter(([, zone]) => zone).map(([piece, zone]) => `${pieceName(piece)} : ${pieceName(zone)}`);

/* fix_pattern et taps (M07). */
const garlandFix = ({ place, choice }, pieceName) => `élément ${place} touché${choice ? `, remplacé par ${pieceName(choice)}` : ''}`;
const tapCount = n => `${n} ${n > 1 ? 'coups' : 'coup'} de baguette`;

export function milaItem(attempt, bank, interruptions = []) {
  const d = describe(attempt, bank), list = Array.isArray(d.presented) ? d.presented : null;
  const pieceName = id => describeOption(list?.find(o => o.id === id)) ?? id;
  const name = answer => answer === null || answer === undefined ? null : attempt.mechanic_id === 'place_many' && typeof answer === 'object' ? placedPairs(answer, attempt, pieceName) : attempt.mechanic_id === 'fix_pattern' ? garlandFix(answer, pieceName) : attempt.mechanic_id === 'taps' ? tapCount(answer) : Array.isArray(answer) ? answer.map(name) : list && typeof answer === 'string' ? describeOption(list.find(o => o.id === answer)) ?? answer : answer;
  const answers = attempt.first_answer === null || attempt.first_answer === undefined ? [] : [attempt.first_answer, ...(attempt.later_answers || [])];
  const demo = attempt.mode === 'discovery', interpretable = attempt.outcome === 'completed' && typeof attempt.first_correct === 'boolean';
  const parentHelp = !!attempt.parent_help, helped = parentHelp || !!attempt.revealing_help_before_first;
  const oral = attempt.mode === 'parent_oral';
  // La justesse d'un essai intermédiaire n'est connue que pour le premier et le dernier.
  const correctAt = i => i === 0 ? attempt.first_correct : i === answers.length - 1 ? attempt.final_correct : false;
  const order = attempt.option_order && list ? attempt.option_order.map(id => list.find(o => o.id === id)).filter(Boolean) : list;
  const item = {
    essai_id: attempt.run_id || `${attempt.session_id}:${attempt.item_id}:${attempt.at}`, profil: 'wonder-mila', date: attempt.at, session_id: attempt.session_id ?? null, mission_id: attempt.mission_id ?? null, defi_id: attempt.challenge_id ?? null,
    version_du_defi: 'actuelle', type_mini_jeu: attempt.mechanic_id ?? null, item_id: attempt.item_id ?? null, version_contenu: attempt.content_version ?? null,
    notion_principale: attempt.notion ?? null, notions_secondaires: d.secondary, modalite: attempt.modality ?? null,
    difficulte: { niveau: attempt.level ?? null, code: attempt.level_code ?? null, repli: !!attempt.fallback, nombre_propositions: list?.length ?? null, guide_par_le_parcours: demo, motif_de_selection: null },
    consigne: { enfant: null, adulte: d.adult }, cible: attempt.target || null, objet: d.object,
    propositions: list ? order.map(describeOption) : d.presented?.destinations ? { destinations: d.presented.destinations.map(x => x.id), reserve: d.presented.reserve, ...(d.presented.initial ? { depart: d.presented.initial } : {}) } : null,
    reponse_attendue: attempt.mechanic_id === 'place_many' && d.expected ? Object.entries(d.expected).map(([zone, piece]) => `${pieceName(piece)} : ${pieceName(zone)}`) : attempt.mechanic_id === 'fix_pattern' && d.expected ? garlandFix(d.expected, pieceName) : attempt.mechanic_id === 'taps' && d.expected ? tapCount(d.expected) : Array.isArray(d.expected) ? d.expected.length === 1 ? name(d.expected[0]) : d.expected.map(name) : d.expected,
    tentatives: oral ? answers.map((a, i) => ({ numero: i + 1, reponse: null, correcte: correctAt(i), temps_ms: attempt.response_ms?.[i] ?? null })) : answers.map((a, i) => ({ numero: i + 1, reponse: name(a), correcte: correctAt(i), temps_ms: attempt.response_ms?.[i] ?? null })),
    reussite_premier_essai: interpretable ? attempt.first_correct : null, nombre_tentatives: answers.length,
    resultat_final: !interpretable ? null : attempt.final_correct ? 'reussi' : 'echec',
    statut: statusOf({ demo, interrupted: attempt.outcome === 'abandoned', interpretable, finalCorrect: attempt.final_correct, firstCorrect: attempt.first_correct, helped, attempts: answers.length }),
    details_selection: attempt.first_relations?.some(r => 'error' in r) ? { parties_premier_essai: attempt.first_relations.map(({ object, ref, correct, error }) => ({ objet: pieceName(object), endroit: pieceName(ref), correcte: correct, erreur: error })) } : attempt.first_relations ? { relations_premier_essai: attempt.first_relations.map(({ object, relation, ref, correct }) => ({ objet: object, relation: WORDS[relation] || relation, repere: ref, correcte: correct })) } : null, sequence_assemblee: null,
    aides: { aide_parent_signalee: parentHelp, confirme_seul: attempt.alone ?? null, aide_du_parcours: !!attempt.revealing_help_before_first, modele_recent: null, correction_montree_avant_reessai: answers.length > 1 ? !!attempt.revealing_help : false },
    correction_montree: attempt.first_correct === false, validation: oral ? 'parentale' : 'automatique',
    // Essai fait pendant la mission de révision : la mission indiquée reste celle d'origine de l'exercice.
    ...(attempt.review ? { revision: true, motif_revision: REVIEW_ROLES[attempt.review_role] || null } : {}),
    ...(oral ? { note_reponse: 'Réponse orale non enregistrée : seul le jugement du parent est connu.' } : {}),
    temps_reponse_ms: attempt.response_ms?.[0] ?? null, interruptions: interruptions.filter(i => i.runId && i.runId === attempt.run_id).length,
    ...(d.fromBank ? { description_issue_de_la_banque: 'Consigne, propositions et réponse attendue lues dans la fiche de même version ; elles n’avaient pas été enregistrées avec la tentative.' } : {})
  };
  item.indisponible = missingFields(item);
  return item;
}

/* Exercice quitté. S'il avait déjà été réussi ou corrigé, ses réponses sont
   connues : seul « Continuer » manquait, il n'a donc pas compté dans la maîtrise. */
function interruptedItem(i, bank) {
  const done = ['success', 'final'].includes(i.answerPhase) && i.answers.length;
  const attempt = {
    run_id: i.runId || i.id, at: i.reason === 'closed' ? i.shownAt || i.at : i.at, session_id: i.sessionId, mission_id: i.missionId, challenge_id: i.challengeId, item_id: i.itemId, content_version: i.contentVersion,
    mechanic_id: bank?.mechanic_id, mode: bank?.mode, notion: bank ? canonicalNotion(bank.primary_objective) : null, target: bank?.target, level: bank?.level, level_code: bank?.level_code, fallback: bank?.fallback, modality: bank ? itemModality(bank) : null,
    first_answer: i.answers[0]?.answer ?? null, first_correct: i.answers[0]?.correct ?? null, later_answers: i.answers.slice(1).map(a => a.answer), final_correct: i.answers.at(-1)?.correct ?? null,
    ...(i.review ? { review: true } : {}),
    response_ms: i.answers.map(a => a.ms), option_order: i.optionOrder, revealing_help: i.revealingHelp, parent_help: i.parentHelp, outcome: done ? 'completed' : 'abandoned'
  };
  return { ...milaItem(attempt, bank), motif_interruption: i.reason === 'closed' ? 'page_fermee' : 'exercice_quitte', ...(done ? { quitte_apres_la_reponse: true } : {}), pris_en_compte_dans_la_maitrise: false };
}

export function milaSource(profile, { missions = [] } = {}) {
  const bank = new Map(missions.flatMap(m => m.challenges.flatMap(c => [...(c.demo || []), ...c.bank, ...(c.retired || [])].map(i => [`${m.id}|${i.item_id}`, i]))));
  const find = (mission, id) => bank.get(`${mission}|${id}`) || null;
  const attempts = profile.history?.attempts || [], interruptions = profile.interruptions || [];
  const states = Object.values(computeNotionStates(attempts));
  const firstName = String(profile.child?.firstName || '').trim();
  // Le prénom configuré est retiré des commentaires libres du parent.
  const scrub = text => firstName ? String(text || '').replace(new RegExp(`(?<!\\p{L})${firstName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'giu'), '[prénom]') : text;
  const tracked = [...new Set(missions.flatMap(m => m.challenges.flatMap(c => c.notions.map(n => canonicalNotion(n.notion)))))];
  const missionOf = session => session.missionId || attempts.find(a => a.session_id === session.id)?.mission_id || null;
  return {
    testData: profile.testData === true,
    profile: { id: 'wonder-mila', univers: 'Wonder Mila', domaine: 'Référentiel Wonder Mila' },
    declarations: { note: 'Déclarations du parent, distinctes des réussites observées.', notions: Object.values(profile.declarations || {}).map(d => ({ libelle: d.label, statut: d.status, notions: d.notions, origine: d.source === 'parent' ? 'parent' : 'profil_initial', mise_a_jour: d.updatedAt || null })) },
    mastery: states.map(s => ({ notion: s.notion, libelle: milaNotionLabel(s.notion), domaine: MILA_DOMAINS[notionDomain(s.notion)]?.label || null, cible: s.target || null, modalite: s.modality, etat: s.state, a_revoir: s.needsReview, essais_autonomes: s.autonomous, reussites_autonomes: s.autonomousSuccess, essais_guides: s.guided, items_distincts: s.distinctItems, sessions: s.sessionCount })),
    appStats: { taux_recent_par_notion: states.map(s => ({ notion: s.notion, cible: s.target || null, modalite: s.modality, taux_reussite_autonome_recent: s.recentSuccessRate === null ? null : Math.round(s.recentSuccessRate * 100), essais_autonomes: s.autonomous })) },
    libraries: null,
    missions: missions.map(m => ({ mission_id: m.id, titre: m.title, defis: m.challenges.map(c => ({ defi_id: c.id, titre: c.title })), pieces_gagnees: profile.rewards?.missions?.[m.id]?.pieces?.length || 0, pieces_total: m.challenges.length, sessions: (profile.history?.sessions || []).filter(s => missionOf(s) === m.id).length })),
    sessions: (profile.history?.sessions || []).map(s => ({ session_id: s.id, mission_id: missionOf(s), debut: s.startedAt ?? null, fin: s.finishedAt ?? null, terminee: s.finishedAt ? true : null, ...(s.missionId === REVIEW_ID ? { revision: true } : {}) })),
    items: [...attempts.map(a => milaItem(a, find(a.mission_id, a.item_id), interruptions)), ...interruptions.map(i => interruptedItem(i, find(i.missionId, i.itemId)))],
    observations: exportObservations(profile, scrub),
    coverage: selected => {
      const evaluated = selected.filter(isEvaluated);
      return { notions: Object.values(MILA_DOMAINS).flatMap(d => d.notions).map(id => ({ notion: id, libelle: milaNotionLabel(id), domaine: MILA_DOMAINS[notionDomain(id)].label, travaillee_dans_une_mission: tracked.includes(id), items_evalues: evaluated.filter(i => i.notion_principale === id).length })) };
    }
  };
}
