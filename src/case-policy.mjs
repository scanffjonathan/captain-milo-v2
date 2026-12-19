// Les activités qui comparent volontairement les deux casses conservent leurs
// lettres d'origine ; toutes les autres pages autorisent le choix A/a.
export const hasMixedCase = values => values.some(value=>/[a-zà-ÿ]/.test(value)) && values.some(value=>/[A-ZÀ-Ý]/.test(value));

export function visualCaseAvailable(item) {
  return item.caseSensitive !== true && !hasMixedCase(item.choices || []) && !/\b[A-Z]\s+(?:et|ou)\s+[a-z]\b/.test(item.prompt || '');
}

export function zooCaseAvailable(item) {
  if (item.caseSensitive === true) return false;
  return !(item.type === 'graph' && item.direction === 'decode' && hasMixedCase([item.graph || '']));
}
