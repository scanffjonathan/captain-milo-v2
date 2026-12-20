// FIXTURES DE TEST NON PRODUCTIVES : items fictifs servant uniquement à tester
// le moteur Wonder Mila. Ils ne doivent jamais être proposés à l'enfant ;
// validateBank les refuse hors tests (fixture: true).
export const fixtureSelectOne = (n = 1, extra = {}) => ({
  fixture: true, item_id: `fixture.select_one.${n}`, content_version: 1, mechanic_id: 'select_one',
  primary_objective: 'gra.size.recognize', target: 'grand', level: 1, mode: 'independent_action',
  secondary_notions: [], parent_instruction: 'Fixture : touche le plus grand.',
  options: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }, { id: 'c', label: 'C' }],
  accepted_answers: ['b'], ...extra
});

export const fixtureParentOral = (extra = {}) => ({
  fixture: true, item_id: 'fixture.parent_oral.1', content_version: 1, mechanic_id: 'parent_oral',
  primary_objective: 'col.name', target: 'rouge', level: 1, mode: 'parent_oral',
  parent_instruction: 'Fixture : demande le nom de la couleur.', ...extra
});
