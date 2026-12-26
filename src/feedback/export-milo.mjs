// Traduit le profil Captain Milo existant vers le format d'export.
// Ne lit jamais les données de Wonder Mila.
import { DEFAULT_SIMPLE_SOUNDS } from '../default-sounds.mjs';
import { getReadWords } from '../reading-library.mjs';
import { getSucceededSyllables } from '../syllable-observations.mjs';
import { statusOf, missingFields, exportObservations, REVIEW_ROLES, isEvaluated } from './export-common.mjs';

const OBJECTIVE_LABELS = [
  [/^SYL_ENC\.CV/, 'Reconnaître ou construire une syllabe entendue'], [/^SYL_READ\.CV/, 'Lire une syllabe'],
  [/^SYL_MAN\.replace_vowel/, 'Transformer une syllabe : changer la voyelle'], [/^SYL_MAN\.replace_consonant/, 'Transformer une syllabe : changer la consonne'],
  [/^SYL_MAN\.add/, 'Transformer une syllabe : ajouter une lettre'], [/^SYL_SEQ/, 'Reconnaître une suite de deux syllabes'], [/^WORD_PREFIX/, 'Retrouver des mots par leur début'], [/^WORD_RECOG/, 'Reconnaître un mot écrit entendu'],
  [/^WORD_BUILD\.missing_syllable/, 'Compléter un mot avec la syllabe entendue'], [/^WORD_BUILD/, 'Construire un mot'], [/^WORD_READ\.invented/, 'Lire un prénom inventé'], [/^WORD_READ/, 'Lire un mot'], [/^WORD_CLUES/, 'Analyser les sons de mots écrits pour en écarter'], [/^WORD_COMP\.functional_list/, 'Lire une liste et trouver les objets'], [/^WORD_COMP\.image_to_word/, 'Voir une image et choisir son mot écrit'], [/^WORD_COMP/, 'Lire un mot et choisir l’image'], [/^SENT_READ/, 'Lire une phrase courte'], [/^SENT_COMP\.role_reversal/, 'Comprendre qui fait quoi dans une phrase'], [/^SENT_COMP/, 'Comprendre une phrase courte'], [/^READ_INIT\.image\.syllable/, 'Lire une syllabe et trouver l’objet'], [/^READ_INIT/, 'Lire une lettre et trouver les images'],
  [/^gp\./, 'Correspondance lettre-son'], [/^GP_ENC/, 'Du son à la lettre'], [/^GP_DEC/, 'De la lettre au son'], [/^initial_map/, 'Relier le premier son à sa lettre'],
  [/^PH_INIT/, 'Repérer le premier son'], [/^PH_POS/, 'Repérer la place d’un son'], [/^OR_SYL_INIT/, 'Repérer la première syllabe entendue'], [/^OR_SYL/, 'Compter les syllabes orales'], [/^FUS/, 'Fusionner des sons'], [/^VIS/, 'Reconnaître visuellement une lettre']
];
export const miloNotionLabel = id => {
  const [, kind, value, action] = /^(syl|word)\.([^.]+)\.(read|encode|build)$/.exec(id || '') || [];
  if (kind) return `${kind === 'syl' ? 'Syllabe' : 'Mot'} ${value.toUpperCase()} : ${action === 'read' ? 'lire' : 'reconnaître ou construire'}`;
  return OBJECTIVE_LABELS.find(([re]) => re.test(id || ''))?.[1] || id || 'Notion non enregistrée';
};

/* Compétences exercées par les parcours actuels, pour signaler celles peu vues. */
const TRACKED = ['SYL_ENC.CV', 'SYL_READ.CV', 'SYL_MAN.replace_vowel', 'SYL_MAN.replace_consonant', 'SYL_MAN.add', 'SYL_SEQ.two_CV', 'READ_INIT.image.phoneme', 'WORD_PREFIX.initial', 'WORD_RECOG.heard', 'WORD_BUILD.missing_syllable', 'WORD_BUILD.2syl', 'WORD_BUILD.3plus', 'WORD_READ.1syl', 'WORD_READ.2syl', 'WORD_READ.3plus', 'WORD_READ.invented', 'WORD_COMP.same_initial', 'WORD_COMP.distinct_images', 'WORD_COMP.image_to_word', 'WORD_COMP.functional_list', 'WORD_CLUES', 'SENT_READ.short', 'SENT_COMP.action', 'SENT_COMP.role_reversal'];

/* Le parcours migré enregistre toujours un motif de sélection ; sans lui, une
   entrée des missions 1 à 4 vient de l'ancienne version de ces défis. */
const generationOf = entry => /^mission\.(0[5-9]|1\d)\./.test(entry.missionId || '') || 'selectionReason' in entry ? 'actuelle' : 'ancienne_version';

/* Un nouvel essai ancien était une entrée séparée : il rejoint le premier.
   Depuis le 23 décembre 2026, il est rangé dans `retry` de la première réponse. */
function groupAttempts(history) {
  const groups = [];
  for (const entry of history) {
    const last = groups.at(-1), previous = last?.at(-1);
    if (Number(entry.attempts) > 1 && previous && previous.sessionId === entry.sessionId && previous.challengeId === entry.challengeId && previous.itemId === entry.itemId && Number(entry.attempts) === (Number(previous.attempts) || 1) + 1) last.push(entry);
    else groups.push([entry]);
  }
  return groups.map(group => group.at(-1).retry ? [...group, group.at(-1).retry] : group);
}

function selectionDetails(entry) {
  const cards = entry.cardResults || [];
  if (entry.sortBins || cards.some(c => c.position !== undefined)) return { classements: cards.map(c => ({ mot: c.word, reponse: c.response, attendu: c.expected })) };
  if (!entry.omissions && !entry.falsePositives) return null;
  const word = id => cards.find(c => c.id === id)?.word || (typeof id === 'number' ? `position ${id + 1}` : id);
  const chosen = cards.length ? cards.filter(c => c.selected).map(c => c.word) : Array.isArray(entry.response) ? entry.response : null;
  return { choisies: chosen, oubliees: (entry.omissions || []).map(word), en_trop: (entry.falsePositives || []).map(word) };
}
const optionValue = o => typeof o === 'object' && o !== null ? (o.word ? { mot: o.word, presentation: o.presentation ?? null } : o.value ?? null) : o;
function optionsOf(entry) {
  if (entry.sortWords) return { mots: entry.sortWords, cases: entry.sortBins };
  return entry.options?.length ? entry.options.map(optionValue) : null;
}
function expectedOf(entry, details) {
  if (details?.classements) return Object.fromEntries(details.classements.map(c => [c.mot, c.attendu]));
  if (entry.expected !== undefined && entry.expected !== null) return entry.expected;
  const cards = (entry.cardResults || []).filter(c => c.expected === true).map(c => c.word);
  if (cards.length) return cards;
  return entry.validation === 'parent' ? entry.target ?? null : null;
}
function responseOf(entry, details) {
  if (details?.classements?.length) return Object.fromEntries(details.classements.map(c => [c.mot, c.reponse]));
  if (details?.choisies) return details.choisies;
  return entry.response ?? null;
}

export function miloItem(group, interruptions = []) {
  const first = group[0], last = group.at(-1);
  const interpretable = group.some(e => e.interpretable !== false);
  const details = selectionDetails(first);
  const runId = first.trace?.runId || null;
  const parentHelp = group.some(e => e.parentHelp);
  const known = first.nearModel !== undefined && first.nearModel !== null;
  const help = first.help === true || last.help === true && group.length === 1;
  const helped = help || parentHelp || first.nearModel === true ? true : known ? false : null;
  const build = /builder|transform|build|word_machine|stone_path|syllable_blocks|syllable_change/.test(first.miniGame || '');
  const oral = first.validation === 'parent';
  const firstCorrect = first.interpretable === false ? null : !!first.correct && Number(first.attempts || 1) === 1;
  const item = {
    essai_id: runId || first.id, profil: 'captain-milo', date: first.timestamp, session_id: first.sessionId ?? null, mission_id: first.missionId ?? null, defi_id: first.challengeId ?? null,
    version_du_defi: generationOf(first), type_mini_jeu: first.miniGame ?? null, item_id: first.itemId ?? null, version_contenu: null,
    notion_principale: first.primaryObjective ?? null, notions_secondaires: first.secondaryNotions || [],
    difficulte: { niveau: null, code: first.level ?? null, repli: null, nombre_propositions: first.sortWords?.length || first.options?.length || null, guide_par_le_parcours: known ? help && !parentHelp : null, motif_de_selection: first.selectionReason ?? null },
    consigne: { enfant: first.trace?.instruction?.child ?? null, adulte: first.trace?.instruction?.adult ?? null },
    cible: first.target ?? null, ...(first.from ? { point_de_depart: first.from } : {}),
    propositions: optionsOf(first), reponse_attendue: expectedOf(first, details),
    tentatives: group.map((e, i) => ({ numero: Number(e.attempts) || i + 1, reponse: responseOf(e, selectionDetails(e)), correcte: e.interpretable === false ? null : !!e.correct, temps_ms: e.trace?.responseMs ?? null })),
    reussite_premier_essai: firstCorrect, nombre_tentatives: Math.max(group.length, Number(last.attempts) || 1),
    resultat_final: !interpretable ? null : last.correct ? 'reussi' : 'echec',
    statut: statusOf({ interpretable, finalCorrect: !!last.correct, firstCorrect: !!firstCorrect, helped, attempts: Number(last.attempts) || 1 }),
    details_selection: details, ...(first.itemDetails ? { precisions: first.itemDetails } : {}), sequence_assemblee: build && Array.isArray(first.response) ? first.response : null,
    aides: { aide_parent_signalee: parentHelp, confirme_seul: first.alone ?? first.retry?.alone ?? null, aide_du_parcours: help && (!parentHelp || first.solutionRevealedBeforeResponse === true), modele_recent: known ? !!first.nearModel : null, correction_montree_avant_reessai: group.length > 1 || Number(last.attempts) > 1 ? last.solutionRevealedBeforeResponse ?? null : false },
    correction_montree: first.correctionShown ?? null, validation: oral ? 'parentale' : 'automatique',
    ...(oral ? { note_reponse: 'Réponse orale non enregistrée : seul le jugement du parent est connu.' } : {}),
    // Essai fait pendant la révision : la mission indiquée reste celle d'origine de l'exercice.
    ...(first.review ? { revision: true, motif_revision: REVIEW_ROLES[first.reviewRole] || null } : {}),
    temps_reponse_ms: first.trace?.responseMs ?? null, repris_apres_interruption: first.trace ? !!first.trace.resumed : null,
    interruptions: interruptions.filter(i => i.runId && i.runId === runId).length, casse_affichee: first.displayCase ?? null
  };
  item.indisponible = missingFields(item);
  return item;
}

function interruptedItem(i) {
  const item = {
    essai_id: i.runId || i.id, profil: 'captain-milo', date: i.reason === 'closed' ? i.shownAt || i.at : i.at, session_id: i.sessionId ?? null, mission_id: i.missionId ?? null, defi_id: i.challengeId ?? null, version_du_defi: 'actuelle',
    type_mini_jeu: i.miniGame ?? null, item_id: i.itemId ?? null, version_contenu: null, notion_principale: i.primaryObjective ?? null, notions_secondaires: [], difficulte: null, consigne: { enfant: null, adulte: null },
    cible: i.target ?? null, propositions: null, reponse_attendue: null, tentatives: [], reussite_premier_essai: null, nombre_tentatives: 0, resultat_final: null, statut: 'interrompu',
    details_selection: null, sequence_assemblee: null, aides: { aide_parent_signalee: !!i.parentHelp }, correction_montree: null, validation: null, temps_reponse_ms: null,
    ...(i.review ? { revision: true } : {}),
    motif_interruption: i.reason === 'closed' ? 'page_fermee' : 'exercice_quitte'
  };
  item.indisponible = missingFields(item);
  return item;
}

const DONE = { acquisition: .5, acquise: 1, 'consolidée': 1 };
/* Mêmes indicateurs que l'espace parent (périmètre historique de la mission 1). */
function parentIndicators(profile, objectives) {
  return objectives.map(([id, label, notions]) => {
    const statuses = notions.map(n => profile.notions?.[n]?.status || 'non abordée'), seen = statuses.filter(s => s !== 'non abordée').length;
    return { id, libelle: label, notions_observees: seen, notions_suivies: notions.length, pourcentage_affiche: seen ? Math.round(statuses.reduce((n, s) => n + (DONE[s] || 0), 0) / notions.length * 100) : null };
  });
}

/* `missions` : [{ id, key, title, challenges:[{id,title}] }] ; `objectives` vient de data.js. */
export function miloSource(profile, { missions = [], objectives = [] } = {}) {
  const history = profile.history || [], interruptions = profile.interruptions || [];
  const answered = new Set(history.map(e => e.trace?.runId).filter(Boolean));
  const pending = new Map(interruptions.filter(i => !answered.has(i.runId)).map(i => [i.runId || i.id, i]));
  const items = [...groupAttempts(history).map(g => miloItem(g, interruptions)), ...[...pending.values()].map(interruptedItem)];
  const status = id => profile.notions?.[id]?.status || 'non abordée';
  const declarations = profile.parentDeclarations || {};
  const sounds = [...new Set([...DEFAULT_SIMPLE_SOUNDS, ...Object.keys(declarations).filter(k => /^\p{L}$/u.test(k))])];
  return {
    testData: profile.testData === true,
    profile: { id: 'captain-milo', univers: 'Captain Milo', domaine: 'Lecture' },
    declarations: {
      note: 'Déclarations du parent, distinctes des réussites observées.',
      sons: sounds.map(s => ({ son: s, declaration: { known: 'connu', unknown: 'a_decouvrir' }[declarations[s]] || null, origine: !declarations[s] ? null : profile.defaultSimpleSounds?.includes(s) ? 'connu_par_defaut' : profile.parentSoundDeclarationDetails?.[s] ? 'parent' : 'non_precisee' })),
      familles_de_syllabes: Object.entries(profile.parentSyllableFamilies || {}).filter(([, v]) => v).map(([k]) => k)
    },
    mastery: Object.entries(profile.notions || {}).map(([id, n]) => { const e = n.evidence || []; return { notion: id, libelle: miloNotionLabel(id), etat: n.status, preuves: e.length, preuves_autonomes: e.filter(x => x.autonomous).length, reussites_autonomes: e.filter(x => x.autonomous && x.correct).length, prochaine_revision: n.nextReview || null }; }),
    appStats: { indicateurs_espace_parent: parentIndicators(profile, objectives) },
    libraries: {
      sons: sounds.map(s => ({ son: s, etat_observe: status(`gp.${s}.${s}`), son_vers_lettre: status(`GP_ENC.gp.${s}.${s}`), lettre_vers_son: status(`GP_DEC.gp.${s}.${s}`), presente_en_jeu: !!(profile.r17TaughtGraphs?.[s] || profile.m03TaughtGraphs?.[s]) })),
      syllabes_reussies: getSucceededSyllables(history).map(s => ({ syllabe: s.syllable, activites: s.activities })),
      mots_reussis: getReadWords(history).map(w => w.word)
    },
    missions: missions.map(m => ({ mission_id: m.id, titre: m.title, defis: m.challenges.map(c => ({ defi_id: c.id, titre: c.title })), pieces_gagnees: profile.rewards?.missions?.[m.key]?.pieces?.length || 0, pieces_total: m.challenges.length, sessions: (profile.sessions || []).filter(s => s.missionId === m.id).length })),
    sessions: (profile.sessions || []).map(s => ({ session_id: s.id, mission_id: s.missionId ?? null, debut: s.startedAt ?? null, fin: s.finishedAt ?? null, terminee: s.finishedAt ? true : null, ...(s.missionId === 'milo-revision' ? { revision: true } : {}) })),
    items, observations: exportObservations(profile),
    coverage: selected => {
      const evaluated = selected.filter(isEvaluated);
      return {
        notions: [...new Set([...TRACKED, ...evaluated.map(i => i.notion_principale).filter(Boolean)])].map(id => ({ notion: id, libelle: miloNotionLabel(id), items_evalues: evaluated.filter(i => i.notion_principale === id).length })),
        sons_dans_les_cibles: DEFAULT_SIMPLE_SOUNDS.map(s => ({ son: s, items_evalues: evaluated.filter(i => typeof i.cible === 'string' && i.cible.toLowerCase().includes(s)).length }))
      };
    }
  };
}
