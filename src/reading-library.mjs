import { FIRST_NAMES } from './missions/syllable-missions.mjs';

// La bibliothèque contient les mots entiers réussis, sans leur attribuer de maîtrise.
// Une simple exposition ou la copie d'une solution déjà révélée ne suffit pas.
const normalizeWord = value => {
  if (typeof value !== 'string') return null;
  const word = value.trim().normalize('NFC').toLocaleLowerCase('fr');
  return /^\p{L}+(?:[-'’]\p{L}+)*$/u.test(word) ? word : null;
};
const assembledWord = value => normalizeWord(Array.isArray(value) ? value.join('') : value);

function successfulWord(entry) {
  if (!entry.correct || entry.interpretable === false || entry.solutionRevealedBeforeResponse === true) return null;
  let evidence = entry.readingEvidence;
  // Reconstituer uniquement les anciennes traces M03 identifiables ; un titre,
  // une image ou un préfixe ne démontrent pas un exercice sur le mot entier.
  if (!evidence && entry.missionId === 'mission.03.zoo') {
    if (entry.primaryObjective === 'WORD_READ.2syl' && entry.miniGame === 'oral_reading') evidence = { kind:'oral', word:entry.target };
    if (entry.primaryObjective === 'WORD_COMP.same_initial' && entry.miniGame === 'word_to_image') evidence = { kind:'word_to_image', word:entry.target };
    if (entry.primaryObjective === 'WORD_BUILD.2syl' && entry.miniGame === 'word_builder' && /^M03-MOT[1-4]$/.test(entry.itemId || '')) evidence = { kind:'word_build', word:entry.target };
  }
  const word = normalizeWord(evidence?.word);
  if (!word) return null;
  // Les nouveaux essais historiques ne précisent pas si la solution a été
  // révélée. Ne les accepter que lorsque l'exercice enregistre explicitement
  // qu'elle ne l'a pas été. Les anciennes constructions du zoo sont sûres au
  // premier essai, même lorsque nearModel signale une exposition antérieure.
  const isRetry = entry.firstCorrect === false || Number(entry.attempts) > 1;
  if (isRetry && entry.solutionRevealedBeforeResponse !== false) return null;
  const legacyBuild = evidence.kind === 'word_build' && entry.missionId === 'mission.03.zoo' && /^M03-MOT[1-4]$/.test(entry.itemId || '') && entry.miniGame === 'word_builder';
  if (entry.solutionRevealedBeforeResponse !== false && !legacyBuild && (entry.help || entry.nearModel !== false)) return null;
  if (evidence.kind === 'oral') return entry.validation === 'parent' && normalizeWord(entry.target) === word ? word : null;
  if (evidence.kind === 'word_to_image') return normalizeWord(entry.target) === word && normalizeWord(entry.response) === word && normalizeWord(entry.expected) === word ? word : null;
  if (evidence.kind === 'word_choice' || evidence.kind === 'image_to_word') return normalizeWord(entry.expected) === word && normalizeWord(entry.response) === word ? word : null;
  if (evidence.kind === 'word_build') return assembledWord(entry.expected) === word && assembledWord(entry.response) === word && normalizeWord(entry.target) === word ? word : null;
  return null;
}

// Liste d'objets à trouver (mission 6) : chaque mot dont l'objet a été choisi est lu,
// même si un autre a été oublié. Un objet en trop empêche de l'affirmer.
function wordsOfList(entry) {
  if (entry.readingEvidence?.kind !== 'word_list' || entry.interpretable === false || entry.help || entry.solutionRevealedBeforeResponse !== false || entry.falsePositives?.length) return [];
  const chosen = new Set((entry.response || []).map(normalizeWord));
  return (entry.readingEvidence.words || []).map(normalizeWord).filter(word => word && chosen.has(word));
}

/* Mots reliés à leur image (missions 8 et 9) : seuls ceux bien reliés comptent. */
function wordsOfMatch(entry) {
  if (entry.readingEvidence?.kind !== 'word_match' || entry.interpretable === false || entry.help || entry.solutionRevealedBeforeResponse !== false) return [];
  return (entry.readingEvidence.words || []).filter(word => entry.wordResults?.[word] === true).map(normalizeWord).filter(Boolean);
}
/* Deux mots proches lus à voix haute (missions 10 à 12) : jugés ensemble. */
const wordsOfPair = entry => entry.readingEvidence?.kind === 'oral_words' && entry.correct && entry.interpretable !== false && !entry.help && entry.validation === 'parent' && entry.solutionRevealedBeforeResponse === false ? entry.readingEvidence.words.map(normalizeWord).filter(Boolean) : [];
const NAMES = new Set(['milo', ...FIRST_NAMES]);
const shown = word => NAMES.has(word) ? word[0].toLocaleUpperCase('fr') + word.slice(1) : word;

export function getReadWords(history = []) {
  const words = new Set();
  for (const entry of history) {
    const word = successfulWord(entry);
    if (word) words.add(word);
    for (const listed of [...wordsOfList(entry), ...wordsOfMatch(entry), ...wordsOfPair(entry)]) words.add(listed);
  }
  return [...words].sort((a,b)=>a.localeCompare(b,'fr')).map(word=>({word:shown(word)}));
}
