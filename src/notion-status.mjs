// Statut observé d'une notion Captain Milo, calculé à partir de ses preuves.
// Seuils inchangés : 5 preuves, 3 items, 2 sessions, 80 % de réussites autonomes.
export function notionStatusFromEvidence(evidence = []) {
  if (!evidence.length) return 'non abordée';
  const recent = evidence.slice(-10);
  const distinct = new Set(evidence.map(x => x.itemId)).size;
  const sessions = new Set(evidence.map(x => x.sessionId)).size;
  const success = recent.filter(x => x.correct && x.autonomous).length / recent.length;
  return evidence.length >= 5 && distinct >= 3 && sessions >= 2 && success >= .8 ? 'acquise' : 'acquisition';
}
