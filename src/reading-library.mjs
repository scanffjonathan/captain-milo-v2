// Un mot n'entre dans la bibliothèque que si l'exercice évalue sa lecture
// complète. Un préfixe, une image nommée ou une construction ne suffisent pas.
const normalizeWord = value => {
  if (typeof value !== 'string') return null;
  const word = value.trim().normalize('NFC').toLocaleLowerCase('fr');
  return /^\p{L}+(?:[-'’]\p{L}+)*$/u.test(word) ? word : null;
};

function readWord(entry) {
  if (!entry.correct || entry.firstCorrect === false || entry.interpretable === false || entry.help || entry.nearModel !== false) return null;
  let evidence = entry.readingEvidence;
  // Les anciennes missions du zoo enregistraient déjà ces champs ; ils
  // permettent de retrouver les lectures sans modifier ni inventer d'historique.
  if (!evidence && entry.missionId === 'mission.03.zoo') {
    if (entry.primaryObjective === 'WORD_READ.2syl' && entry.miniGame === 'oral_reading') evidence = { kind:'oral', word:entry.target };
    if (entry.primaryObjective === 'WORD_COMP.same_initial' && entry.miniGame === 'word_to_image') evidence = { kind:'word_to_image', word:entry.target };
  }
  const word = normalizeWord(evidence?.word);
  if (!word) return null;
  if (evidence.kind === 'oral') return entry.validation === 'parent' && normalizeWord(entry.target) === word ? word : null;
  if (evidence.kind === 'word_to_image') return normalizeWord(entry.target) === word && normalizeWord(entry.response) === word && normalizeWord(entry.expected) === word ? word : null;
  if (evidence.kind === 'word_choice') return normalizeWord(entry.expected) === word && normalizeWord(entry.response) === word ? word : null;
  return null;
}

export function getReadWords(history = []) {
  const words = new Map();
  for (const entry of history) {
    const word = readWord(entry);
    if (!word) continue;
    const current = words.get(word) || { word, count:0, lastRead:null };
    current.count++;
    if (entry.timestamp && (!current.lastRead || entry.timestamp > current.lastRead)) current.lastRead = entry.timestamp;
    words.set(word, current);
  }
  return [...words.values()].sort((a,b)=>a.word.localeCompare(b.word,'fr'));
}
