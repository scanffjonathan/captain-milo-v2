// Mission de révision de Captain Milo, « L'os enterré » : 8 exercices des missions 5 à 15.
// On révise des mots, pas des exercices : un mot réussi revient dans un autre jeu.
// Choix : 3 difficultés au plus, 2 exigeants réussis, le reste en acquis anciens.
// Fiche : docs/pedagogie/Captain_Milo_Mission_revision_L_os_enterre_v1_0.md.
// Ici, rien n'est écrit dans le profil, sauf la session ouverte par `startMiloReview`.
import { MISSION_05 } from './mission-05.mjs';
import { m05BalloonChoices, m05BuildWord, m05DeliveryItems, m05LockerOptions, m05PrefixOptions, m05WordBlocks } from './mission-05-plan.mjs';
import { shuffleM05Item } from './mission-05-engine.mjs';
import { MISSION_06, M06_CHALLENGES } from './mission-06.mjs';
import { M06_BANK } from './mission-06-data.mjs';
import { M06_LEVELS, endsWithConsonant, m06Sounds, planM06Challenge, syllablesOf, writtenTexts } from './mission-06-plan.mjs';
import { emptyInput, shuffleM06Item } from './mission-06-engine.mjs';
import { SYLLABLE_MISSIONS, SYLLABLE_MECHANICS } from './syllable-missions.mjs';
import { readableSounds, easierItem, shuffleItem, writtenIn, emptyInput as emptySyllableInput } from './syllable-engine.mjs';

export const REVIEW_ID = 'milo-revision';
export const REVIEW_TITLE = 'L’os enterré';
export const REVIEW_SIZE = 8;
const DIFFICULTIES = 3, READ_ALOUD = 2, SAME_GAME = 2;
/* Après deux erreurs de suite, la même chose revient plus facile. */
const EASIER_AFTER = 2;

const GAMES = ['stone_path', 'word_machine', 'clue_crates', 'written_list', 'parent_read', 'sentence_scene'];
const rank = item => M06_LEVELS.indexOf(item.level) - 1; // S : 0, N1 : 1, N2 : 2, N3 : 3
const indexOfChallenge = id => M06_CHALLENGES.findIndex(c => c.id === id);
const bankItem = (index, id) => M06_BANK[index]?.find(item => item.id === id);
const isSentence = (item, index) => index === 4 && item.kind === 'sentence' || index === 5 && item.level !== 'S';
const sentenceKey = (item, index) => `phrase|${index}|${item.kind}|${item.level}`;
const word = value => `mot|${value}`, syllable = value => `syllabe|${value}`;

/* ---------- Lecture de l'historique ---------- */
/* Chemin manqué : seuls les mots et les syllabes des mauvaises pierres sont en cause. */
function pathOutcomes(entry, steps) {
  const words = String(entry.target).split(' '), results = [];
  let at = 0;
  for (const w of words) {
    const mine = [];
    for (let size = 0; size < w.length && at < steps.length; at++) { mine.push(steps[at]); size += steps[at].expected.length; }
    results.push([word(w), mine.every(s => s.correct)]);
  }
  return [...results, ...steps.map(s => [syllable(s.expected), s.correct])];
}
/* Ce que la réponse montre : [[clé, réussi]], l'essentiel d'abord. */
export function reviewOutcomes(entry) {
  const ok = !!entry.correct, target = String(entry.target || '').toUpperCase(), objective = entry.primaryObjective || '';
  if (entry.missionId === MISSION_06.id) {
    const index = indexOfChallenge(entry.challengeId), item = bankItem(index, entry.itemId);
    if (!item) return [];
    if (index === 0) return pathOutcomes(entry, entry.itemDetails?.pierres || []);
    if (isSentence(item, index)) return [[sentenceKey(item, index), ok]];
    if (index === 3 && item.level !== 'S') return Object.entries(entry.wordResults || {}).map(([w, right]) => [word(w), right]);
    if (index === 3) return [[syllable(item.words[0]), ok]];
    const isSyllable = index < 3 && item.level === 'S' || index === 4 && (item.level === 'S' || item.kind === 'syllable');
    const touched = index === 1 && ok ? (entry.secondaryNotions || []).map(id => id.split('.')[1]?.toUpperCase()).filter(code => code?.length === 2 && code !== target).map(code => [syllable(code), true]) : [];
    return [[(isSyllable ? syllable : word)(target), ok], ...touched];
  }
  // Missions 7 à 15 : un prénom inventé n'est pas un mot à revoir.
  if (SYLLABLE_MISSIONS.some(mission => mission.id === entry.missionId)) {
    if (objective === 'WORD_READ.invented') return [];
    if (entry.wordResults) return Object.entries(entry.wordResults).map(([w, right]) => [word(w), right]);
    return [[(/^SYL_(READ|ENC)/.test(objective) ? syllable : word)(target), ok]];
  }
  if (objective.startsWith('WORD_PREFIX')) return [[`debut|${target}`, ok]];
  if (!/^[A-Z]{2,}$/.test(target)) return [];
  if (/^WORD_(READ|BUILD|RECOG|COMP)/.test(objective)) return [[word(target), ok]];
  return /^SYL_(ENC|READ|MAN)/.test(objective) ? [[syllable(target), ok]] : [];
}

/* Une réussite aidée ou d'après modèle n'est ni une réussite ni une erreur. */
function readHistory(profile) {
  const units = new Map(), plays = new Map(), won = GAMES.map(() => 0);
  (profile.history || []).forEach((entry, order) => {
    if (entry.interpretable === false || entry.mode === 'discovery') return;
    plays.set(entry.itemId, (plays.get(entry.itemId) || 0) + 1);
    const aided = entry.help || entry.nearModel;
    if (entry.missionId === MISSION_06.id && entry.correct && !aided) {
      const index = indexOfChallenge(entry.challengeId), item = bankItem(index, entry.itemId);
      if (item) won[index] = Math.max(won[index], rank(item));
    }
    for (const [key, ok] of reviewOutcomes(entry)) {
      const unit = units.get(key) || { key, value: key.split('|')[1], ok: null, errors: 0, errorAt: -1 };
      units.set(key, unit);
      Object.assign(unit, { lastAt: order, lastGame: entry.miniGame === 'oral_reading' ? 'parent_read' : entry.miniGame, lastItem: entry.itemId });
      if (!ok) Object.assign(unit, { ok: false, errors: unit.errors + 1, errorAt: order });
      else if (!aided) Object.assign(unit, { ok: true, errors: 0 });
    }
  });
  return { units, plays, won };
}

/* ---------- Exercices possibles ---------- */
const park = (item, index) => ({
  source: 'park', index, item, game: GAMES[index], rank: rank(item), sentence: isSentence(item, index),
  words: isSentence(item, index) ? [] : item.word ? item.word.split(' ') : item.answer ? [item.answer] : item.words || [item.target || item.text],
  onWord: index === 0 || isSentence(item, index) || (item.level !== 'S' && item.kind !== 'syllable'),
});
const stadium = (item, index) => item && { source: 'stadium', index, item, game: item.mechanic, rank: 1, words: item.isWord ? [item.target] : [], onWord: !!item.isWord || item.type === 'prefix' };

/* Missions 7 à 15 : `source` est la clé de la mission, qui prête son écran. */
const syllableGame = (item, index, source) => ({ source, index, item, game: SYLLABLE_MECHANICS[item.kind], rank: 1, words: [item.word || item.text], onWord: true });

/* Moins de propositions, sans rien inventer : la réponse et un ou deux pièges de la fiche. */
function eased({ item, ...rest }) {
  const less = (list, wanted, extra) => { const keep = list.filter(x => wanted.includes(x)); return [...keep, ...list.filter(x => !wanted.includes(x)).slice(0, extra)]; };
  if (item.kind && SYLLABLE_MISSIONS.some(mission => mission.key === rest.source)) return { ...rest, item: { ...easierItem(item), eased: true } };
  const next = { ...item, eased: true };
  if (item.stones) next.stones = item.stones.map((row, i) => less(row, [item.path[i]], 1));
  else if (item.from && item.target) next.tiles = less(item.tiles, [...item.target].filter((letter, i) => letter !== item.from[i]), 1);
  else if (item.answers && item.images) next.images = less(item.images, item.answers, 2);
  else if (item.type === 'comprehension') next.images = less(item.images, [item.answer], 2);
  else if (item.type === 'wordChoice') next.choices = less(item.choices, [item.target], 2);
  return { ...rest, item: next };
}
const CAN_EASE = ['stone_path', 'word_machine', 'word_image_match', 'written_word_recognition', 'written_list', 'missing_syllable', 'syllable_blocks', 'syllable_change', 'image_word_choice'];

function catalogue(profile, images, { units, plays, won }) {
  const sounds = new Set(m06Sounds(profile).known), laterSounds = readableSounds(sounds);
  const readable = item => writtenTexts(item).every(text => [...text.toLowerCase()].every(letter => sounds.has(letter)));
  // Jamais au-dessus du niveau déjà réussi dans ce défi, sauf une question déjà rencontrée.
  const all = M06_BANK.flatMap((items, index) => items.filter(item => readable(item) && (rank(item) <= Math.max(1, won[index]) || plays.has(item.id) || index === 4 && units.has(word(item.text)))).map(item => park(item, index)));
  // Seulement les missions déjà jouées. Relier trois mots, lire deux mots ou choisir une syllabe ne ciblent pas un mot : absents ici.
  const played = new Set((profile.history || []).map(entry => entry.missionId));
  const later = SYLLABLE_MISSIONS.filter(mission => played.has(mission.id)).flatMap(mission => mission.challenges.flatMap(({ kind, bank }, index) => ['match', 'duo', 'sound'].includes(kind) ? [] : bank.filter(item => !item.invented && writtenIn(item).every(text => [...text.toLowerCase()].every(letter => laterSounds.has(letter)))).map(item => syllableGame(item, index, mission.key))));
  const deliveries = m05DeliveryItems(profile, images);
  // Un mot déjà réussi se lit à voix haute sans attendre une preuve de chaque syllabe (règle de la mission 6).
  const read = w => m05WordBlocks(w) && [...w.toLowerCase()].every(letter => sounds.has(letter)) ? { id: `M05.D05.${w}.read`, type: 'read', mechanic: 'parent_read', objective: m05WordBlocks(w).length > 2 ? 'WORD_READ.3plus' : 'WORD_READ.2syl', target: w, mode: 'parent_oral', isWord: true } : null;
  const forWord = w => {
    const mine = all.filter(c => c.onWord && !c.sentence && c.words.length && c.words.length === 1 && c.words[0] === w), added = later.filter(c => c.words[0] === w);
    return [...mine, ...added, stadium(m05BuildWord(profile, w), 2), stadium(m05LockerOptions(profile, w), 3), stadium(deliveries.find(d => d.target === w), 5), [...mine, ...added].some(c => c.game === 'parent_read') ? null : stadium(read(w), 4)].filter(Boolean);
  };
  // Une syllabe manquée est reprise dans un mot quand c'est possible.
  const forSyllable = code => {
    const inside = c => c.index === 0 ? c.words.length === 1 && c.item.path.includes(code) : c.index === 1 && [...c.item.target].some((letter, i) => letter !== c.item.from[i] && sylAt(c.item.target, i) === code);
    const found = all.filter(inside);
    return found.length ? found : [...all.filter(c => c.index === 4 && c.item.text === code), stadium(m05BalloonChoices(profile, code), 0)].filter(Boolean);
  };
  const forSentence = (key, easier) => {
    const [, index, kind, level] = key.split('|'), same = all.filter(c => c.sentence && sentenceKey(c.item, c.index) === `phrase|${index}|${kind}|${level}`);
    if (!easier) return same;
    const below = all.filter(c => c.sentence && c.index === 5 && c.rank < M06_LEVELS.indexOf(level) - 1), top = Math.max(...below.map(c => c.rank));
    return below.length ? below.filter(c => c.rank === top) : same;
  };
  const of = unit => {
    const easier = unit.errors >= EASIER_AFTER, type = unit.key.split('|')[0];
    if (type === 'phrase') return forSentence(unit.key, easier);
    if (type === 'debut') return [stadium(m05PrefixOptions(profile, unit.value), 1)].filter(Boolean);
    const list = type === 'mot' ? forWord(unit.value) : forSyllable(unit.value);
    if (!easier) return list;
    const soft = list.filter(c => CAN_EASE.includes(c.game)), pool = soft.length ? soft : list, low = Math.min(...pool.map(c => c.rank));
    return pool.filter(c => c.rank === low).map(eased);
  };
  return { all, of };
}
function sylAt(target, i) { let start = 0; for (const code of syllablesOf(target)) { if (i < start + code.length) return code; start += code.length; } return null; }

/* ---------- Choix des 8 exercices ---------- */
/* Peut-on donner à chaque exercice un jeu, sans dépasser deux fois le même ? */
function gamesFit(slots) {
  const seats = new Map(), choices = slots.map(s => [...new Set(s.options.map(o => o.game))]);
  const place = (i, tried) => choices[i].some(game => {
    if (tried.has(game)) return false;
    tried.add(game);
    const seated = seats.get(game) || seats.set(game, []).get(game);
    if (seated.length < SAME_GAME) { seated.push(i); return true; }
    const moved = seated.findIndex(other => place(other, tried));
    if (moved < 0) return false;
    seated[moved] = i; return true;
  });
  return choices.every((_, i) => place(i, new Set()));
}
const shuffled = (list, rng) => list.map(x => [rng(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
const hardWord = w => endsWithConsonant(w) || syllablesOf(w).length > 2;

/* Coût d'un exercice à côté des autres : plus il est bas, mieux c'est. */
function costOf(slot, option, others, { plays, units }) {
  let cost = Math.min(3, plays.get(option.item.id) || 0) + (option.onWord ? 0 : 5);
  if (slot.role === 'known') cost += (option.game === slot.unit?.lastGame ? 5 : 0) + (option.item.id === slot.unit?.lastItem ? 5 : 0);
  if (slot.unit?.key.startsWith('syllabe') && !option.words.every(w => units.has(word(w)))) cost += 1;
  const same = others.filter(o => o.game === option.game).length;
  cost += same >= SAME_GAME ? 50 : same;
  cost += 60 * option.words.filter(w => others.some(o => o.words.includes(w))).length + (others.some(o => o.item.id === option.item.id) ? 200 : 0);
  if (option.game === 'parent_read' && others.filter(o => o.game === 'parent_read').length < READ_ALOUD) cost -= 40;
  return cost;
}
function choose(slots, context, rng) {
  let best = null;
  for (let start = 0; start < 8; start++) {
    const picked = slots.map(slot => slot.options[Math.floor(rng() * slot.options.length)]);
    // Départ avec deux lectures à voix haute, pour ne pas dépendre du hasard.
    const aloud = slots.map((slot, i) => [i, slot.options.filter(o => o.game === 'parent_read')]).filter(([, options]) => options.length);
    for (const [i, options] of shuffled(aloud, rng).slice(0, READ_ALOUD)) picked[i] = options[Math.floor(rng() * options.length)];
    let total = Infinity;
    for (let round = 0; round < 6; round++) {
      let sum = 0;
      slots.forEach((slot, i) => {
        const others = picked.filter((_, j) => j !== i);
        const [[cost, option]] = shuffled(slot.options, rng).map(o => [costOf(slot, o, others, context), o]).sort((a, b) => a[0] - b[0]);
        picked[i] = option; sum += cost;
      });
      if (sum >= total) break;
      total = sum;
    }
    total = slots.reduce((sum, slot, i) => sum + costOf(slot, picked[i], picked.filter((_, j) => j !== i), context), 0);
    if (!best || total < best.total) best = { total, picked: [...picked] };
  }
  return best.picked.map((option, i) => ({ ...option, role: slots[i].role }));
}

/* Un mot facile d'abord, une phrase réussie à la fin, jamais deux difficultés de suite. */
function arrange(chosen, rng) {
  const hard = chosen.filter(c => c.role === 'difficulty'), top = chosen.filter(c => c.role === 'demanding').sort((a, b) => !!b.sentence - !!a.sentence), calm = chosen.filter(c => c.role === 'known');
  const slots = Array(chosen.length).fill('calm');
  [1, 3, 6].slice(0, hard.length).forEach(i => { slots[i] = 'hard'; });
  [7, 5].slice(0, top.length).forEach(i => { slots[i] = 'top'; });
  const effort = c => c.rank + (c.words.some(hardWord) ? 1 : 0) + (c.words.length > 1 ? 1 : 0);
  let best = null;
  for (let n = 0; n < 300; n++) {
    const pools = { hard: shuffled(hard, rng), top: [...top], calm: shuffled(calm, rng) }, row = Array(slots.length);
    // `top` se remplit par la fin : la phrase est toujours le dernier exercice.
    for (let i = slots.length - 1; i >= 0; i--) row[i] = pools[slots[i]].shift();
    const cost = effort(row[0]) + row.reduce((sum, c, i) => sum + (i && c.game === row[i - 1].game ? 3 : 0), 0);
    if (!best || cost < best.cost) best = { cost, row };
  }
  return best.row;
}

/* [{ source: 'park' | 'stadium', index, item, role }], toujours 8 exercices différents. */
export function selectMiloReview(profile, { images = [], rng = Math.random } = {}) {
  const context = readHistory(profile), { units, won } = context, { all, of } = catalogue(profile, images, context);
  const list = [...units.values()], slots = [], taken = new Set();
  const add = (unit, role, options = of(unit)) => { if (!options.length || !gamesFit([...slots, { options }])) return false; slots.push({ role, unit, options }); if (unit) taken.add(unit.key); return true; };

  // Difficultés, les plus récentes d'abord ; une même réponse n'en crée qu'une.
  const answers = new Set(), kinds = new Set();
  for (const unit of list.filter(u => u.ok === false).sort((a, b) => b.errorAt - a.errorAt)) {
    const type = unit.key.split('|')[0], single = type === 'debut' || type === 'phrase';
    if (slots.length >= DIFFICULTIES || answers.has(unit.errorAt) || single && kinds.has(type)) continue;
    if (add(unit, 'difficulty')) { answers.add(unit.errorAt); kinds.add(type); }
  }
  // Exigeants : une phrase, puis une question d'un niveau élevé déjà réussi, sur des mots réussis.
  const level = u => M06_LEVELS.indexOf(u.key.split('|')[3]);
  const sentences = list.filter(u => u.ok && u.key.startsWith('phrase')), highest = Math.max(...sentences.map(level));
  sentences.filter(u => level(u) >= highest - 1).sort((a, b) => a.lastAt - b.lastAt).some(u => add(u, 'demanding'));
  const reviewed = new Set(slots.map(s => s.unit.value)), mastered = w => units.get(word(w))?.ok && !reviewed.has(w);
  const known = list.filter(u => u.ok && u.key.startsWith('mot')).sort((a, b) => a.lastAt - b.lastAt);
  const demanding = all.filter(c => c.index < 4 && c.rank >= 2 && c.rank <= won[c.index] && c.words.length && c.words.every(mastered));
  const high = Math.max(...demanding.map(c => c.rank));
  if (demanding.length) add(null, 'demanding', demanding.filter(c => c.rank === high));
  else [...known].reverse().filter(u => hardWord(u.value)).some(u => add(u, 'demanding'));

  // Acquis, les moins récemment vus d'abord ; ils remplacent aussi ce qui manque.
  const rest = list.filter(u => /^(mot|debut)/.test(u.key)).sort((a, b) => (b.ok === true) - (a.ok === true) || a.lastAt - b.lastAt);
  for (const unit of [...known, ...rest]) if (slots.length < REVIEW_SIZE && !taken.has(unit.key) && !reviewed.has(unit.value)) add(unit, 'known');
  // Historique trop court : questions les plus simples de la mission 6, toujours disponibles.
  if (slots.length < REVIEW_SIZE) {
    const spare = M06_CHALLENGES.flatMap((_, index) => planM06Challenge(profile, index, { level: 'N1' }).items.map(item => park(item, index)));
    const simple = [...all.filter(c => c.rank === 1), ...spare];
    while (slots.length < REVIEW_SIZE) slots.push({ role: 'known', unit: null, options: simple });
  }
  return arrange(choose(slots, context, rng), rng).map(({ source, index, item, role }) => ({ source, index, item, role }));
}

/* ---------- Partie ---------- */
/* Une question à la fois, dans la forme attendue par l'écran de sa mission. */
export function openReviewStep(state) {
  const { source, index, item, role } = state.plan[state.index], isPark = source === 'park', mission = SYLLABLE_MISSIONS.find(m => m.key === source);
  return {
    id: state.id, missionId: (mission || (isPark ? MISSION_06 : MISSION_05)).id, startedAt: state.startedAt, challengeIndex: index, itemIndex: 0, questions: [(mission ? shuffleItem : isPark ? shuffleM06Item : shuffleM05Item)(item)],
    answeredItems: [], challengeCorrect: true, hadAnswer: false, feedback: null, retrying: false, needsIntro: false, novelty: null, presented: false, deferred: false, completed: false,
    input: mission ? emptySyllableInput() : emptyInput(), lit: [], selected: [], tileIds: [], chaseWins: {}, previousTargets: [], modelled: state.modelled, review: { index: state.index, total: state.plan.length, role },
  };
}
export function startMiloReview(profile, makeId, { now = new Date(), ...options } = {}) {
  const state = { id: makeId(), startedAt: now.toISOString(), plan: selectMiloReview(profile, options), index: 0, modelled: [] };
  (profile.sessions ||= []).push({ id: state.id, mission: 'revision', missionId: REVIEW_ID, startedAt: state.startedAt, chaseWins: {} });
  return state;
}
/* `true` quand les 8 exercices sont terminés. */
export function advanceMiloReview(state, profile, now = new Date()) {
  if (++state.index < state.plan.length) return false;
  const saved = profile.sessions.find(entry => entry.id === state.id);
  if (saved) saved.finishedAt = now.toISOString();
  return true;
}
