// Choix des questions de la mission 6. Règle du créateur : rien ne bloque le chien.
// Un défi propose donc toujours trois questions, quel que soit le profil (fiche §3.1).
import { planR17Session } from './r17-plan.mjs';
import { R17_WORDS } from './r17-content.mjs';
import { M05_OPENABLE_WORDS } from './mission-05-plan.mjs';
import { openingSyllables, recentWordUse } from './word-opening.mjs';
import { confirmedAlone } from './autonomy.mjs';
import { syllableReadiness } from './readiness.mjs';
import { getReadWords } from '../reading-library.mjs';
import { MISSION_06, M06_CHALLENGES } from './mission-06.mjs';
import { M06_BANK } from './mission-06-data.mjs';

/* SG : questions de secours guidées par l'adulte, sans aucune condition. */
export const M06_LEVELS = ['SG', 'S', 'N1', 'N2', 'N3'];
const step = (level, by) => M06_LEVELS[Math.min(M06_LEVELS.length - 1, Math.max(0, M06_LEVELS.indexOf(level) + by))];
const PER_CHALLENGE = 3;

export const M06_SYLLABLES = Object.freeze({
  PAPA: 'PA PA', PAPI: 'PA PI', PUMA: 'PU MA', TUBA: 'TU BA', TATA: 'TA TA', LAMA: 'LA MA', MILO: 'MI LO', SALAMI: 'SA LA MI', LAVABO: 'LA VA BO',
  TUTU: 'TU TU', TIPI: 'TI PI', TATAMI: 'TA TA MI', PIPI: 'PI PI', DODO: 'DO DO', BOBO: 'BO BO', MIDI: 'MI DI', MINI: 'MI NI', FINI: 'FI NI', SALI: 'SA LI', SAFARI: 'SA FA RI',
  RADAR: 'RA DAR', ANIMAL: 'A NI MAL',
});
/* Un mot absent de la liste n'a qu'une syllabe : FIL, BUS, LU… */
export const syllablesOf = word => (M06_SYLLABLES[word] || word).split(' ');
export const wordsIn = text => String(text).replace(/\./g, '').split(' ').filter(Boolean);
export const endsWithConsonant = word => word.length > 1 && !/[AEIOUY]$/.test(word);

/* Écrits de la question que l'enfant doit pouvoir déchiffrer. Les noms des images n'en font pas partie. */
export function writtenTexts(item) {
  return item.stones?.flat() || (item.tiles ? [item.from, item.target, ...item.tiles] : item.text ? [...wordsIn(item.text), ...(item.kind === 'order' ? item.options : [])] : item.words);
}
/* Ce que la question fait travailler : sert à varier et à repérer les mots en échec. */
const targetsOf = item => item.path || (item.target ? [item.target] : item.answer ? [item.answer] : item.text ? wordsIn(item.text) : item.words);
const isWordItem = (item, index) => index > 0 && (item.level !== 'S' || index === 5) && item.kind !== 'syllable';

const autonomous = entry => entry.interpretable !== false && !entry.help && !entry.nearModel;

/* Deux échecs récents sur le même mot : le laisser de côté pendant deux parties, pas pour toujours. */
export function wordInDifficulty(profile, word) {
  const history = profile.history || [], recentSessions = [...new Set(history.map(entry => entry.sessionId).filter(Boolean).reverse())].slice(0, 3);
  const results = history.filter(entry => autonomous(entry) && recentSessions.includes(entry.sessionId))
    .map(entry => entry.wordResults ? entry.wordResults[word] : String(entry.target || '').toUpperCase() === word ? entry.correct : undefined).filter(result => typeof result === 'boolean').slice(-2);
  return results.length === 2 && results.every(result => !result);
}

/* Parties déjà jouées de ce défi : `failed` dès une erreur, `won` avec trois questions
   vues sans erreur. Un défi quitté ou jamais jugé ne change pas le niveau. */
export function m06Runs(profile, index) {
  const runs = new Map();
  for (const entry of profile.history || []) {
    if (entry.missionId !== MISSION_06.id || entry.challengeId !== M06_CHALLENGES[index].id || !entry.runKey) continue;
    const run = runs.get(entry.runKey) || { level: entry.level, items: new Set(), entries: [], judged: false, failed: false };
    run.entries.push(entry);
    run.items.add(entry.itemId);
    if (entry.interpretable !== false) { run.judged = true; if (!entry.correct) run.failed = true; }
    runs.set(entry.runKey, run);
  }
  return [...runs.values()].map(run => ({ level: run.level, failed: run.failed, alone: confirmedAlone(run.entries), won: !run.failed && run.judged && run.items.size >= PER_CHALLENGE })).filter(run => run.failed || run.won);
}

export function m06StartLevel(profile, index) {
  if (index === 5) return 'N1';
  if (index > 0) return getReadWords(profile.history).length >= 5 ? 'N2' : 'N1';
  const recent = (profile.history || []).filter(entry => autonomous(entry) && entry.primaryObjective === 'SYL_ENC.CV').slice(-5);
  return recent.length === 5 && recent.filter(entry => entry.correct).length >= 4 ? 'N2' : 'N1';
}

/* Réussi : niveau suivant, sauf qu'on ne quitte N1 ou N2 que si le parent a confirmé
   « seul » ; sans cette confirmation, le niveau reste le même. Manqué : niveau inférieur. Deux échecs de suite, dont un au
   niveau S : questions guidées, qui donnent aussi la pièce. */
export function m06Level(profile, index) {
  const runs = m06Runs(profile, index), last = runs.at(-1);
  if (!last) return m06StartLevel(profile, index);
  if (last.won) return last.alone || ['SG', 'S'].includes(last.level) ? step(last.level, 1) : last.level;
  if (last.level === 'SG' || last.level === 'S' && runs.at(-2)?.failed) return 'SG';
  return last.level === 'S' ? 'S' : step(last.level, -1);
}

/* Sons utilisables, et au plus un son à découvrir dans la partie. */
export function m06Sounds(profile) {
  const { known, novelty } = planR17Session(profile, 5);
  return { known, novelty };
}

const inverse = (a, b) => a.from && b.from && a.from === b.target && a.target === b.from;
const same = (a, b) => targetsOf(a).join() === targetsOf(b).join();

/* Trois questions variées : d'abord les jamais vues, puis les mots les moins employés
   et ceux dont toutes les syllabes ont été lues. */
function choose(items, count, { seen, uses, read, previous, rank }, chosen = []) {
  const picked = [];
  while (picked.length < count && picked.length < items.length) {
    const others = [...chosen, ...picked];
    const score = item => [
      others.some(other => same(other, item) || inverse(other, item)) ? 1 : 0, seen(item), rank ? rank(item) : 0,
      others.filter(other => other.kind === item.kind).length, targetsOf(item).filter(target => previous.has(target)).length,
      Math.max(...targetsOf(item).map(uses)), read(item) ? 0 : 1,
    ];
    const [best] = items.filter(item => !picked.includes(item)).map((item, order) => ({ item, key: [...score(item), order] }))
      .sort((a, b) => { const i = a.key.findIndex((value, at) => value !== b.key[at]); return a.key[i] - b.key[i]; });
    picked.push(best.item);
  }
  return picked;
}

/* `level` impose un niveau (tests) ; `previousTargets` : déjà vus dans la partie. */
export function planM06Challenge(profile, index, { novelty = null, presented = false, previousTargets = [], sessionId = null, level = m06Level(profile, index) } = {}) {
  if (!M06_CHALLENGES[index]) throw new RangeError('Défi M06 inconnu');
  const sounds = new Set(m06Sounds(profile).known);
  if (novelty && presented) sounds.add(novelty);
  const admissible = item => writtenTexts(item).every(text => [...text.toLowerCase()].every(letter => sounds.has(letter)))
    && !(isWordItem(item, index) && targetsOf(item).some(word => wordInDifficulty(profile, word)));
  const views = new Map();
  for (const entry of profile.history || []) if (entry.missionId === MISSION_06.id) views.set(entry.itemId, (views.get(entry.itemId) || 0) + 1);
  const context = {
    seen: item => views.get(item.id) || 0, uses: recentWordUse(profile, sessionId), previous: new Set(previousTargets),
    read: item => targetsOf(item).every(word => syllablesOf(word).every(code => code.length === 1 || syllableReadiness(profile, code.toLowerCase(), 'read'))),
  };
  const bank = (at, kind) => M06_BANK[index].filter(item => item.level === at && (!kind || item.kind === kind) && admissible(item));
  const take = parts => {
    const items = [];
    for (const [pool, count, rank] of parts) {
      if (pool.length < count) return null;
      items.push(...choose(pool, count, { ...context, rank }, items));
    }
    return items;
  };
  const build = at => {
    if (index !== 4 || at === 'S') return take([[bank(at), PER_CHALLENGE]]);
    if (at === 'N1') {
      // La syllabe lue ici ouvre d'abord un mot des missions 1 à 5.
      const opening = openingSyllables(profile, [...R17_WORDS, ...M05_OPENABLE_WORDS], { canUse: graph => sounds.has(graph) });
      const useful = item => { const rank = opening.indexOf(item.text); return rank < 0 ? opening.length : rank; };
      return take([[bank('N1', 'syllable'), 1, useful], [bank('N1', 'word'), 2]]);
    }
    return at === 'N2' ? take([[bank('N2'), 2], [bank('N1', 'word'), 1]]) : take([[bank('N2'), 2], [bank('N3'), 1]]);
  };
  for (let at = level; at !== 'SG'; at = step(at, -1)) {
    const items = build(at);
    if (items) return { level: at, items };
  }
  const rescue = M06_BANK[index].filter(item => item.level === 'S');
  const free = level === 'SG' ? [] : choose(rescue.filter(admissible), PER_CHALLENGE, context);
  const guided = choose(rescue.filter(item => !free.includes(item)), PER_CHALLENGE - free.length, context, free).map(item => ({ ...item, guided: true }));
  return { level: free.length ? 'S' : 'SG', items: [...free, ...guided] };
}

/* Démonstrations hors score, montrées une seule fois : consonne finale, puis phrase. */
export function m06Demo(profile, item) {
  if (!item || item.guided) return null;
  const done = profile.m06Demos || {};
  if (!done.sentence && item.text?.includes('.')) return 'sentence';
  return !done.final && writtenTexts(item).some(endsWithConsonant) ? 'final' : null;
}
