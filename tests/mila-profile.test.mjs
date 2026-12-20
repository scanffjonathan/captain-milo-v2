import test from 'node:test';
import assert from 'node:assert/strict';
import { MILA_STORAGE_KEY, freshMilaProfile, loadMilaProfile, saveMilaProfile, setMilaFirstName, cleanFirstName, setMilaDeclaration, startMilaSession } from '../src/mila/mila-profile.mjs';
import { loadMilaProfile as loadWithRewards } from '../src/mila/mila-rewards.mjs';
import { MILA_INITIAL_DECLARATIONS, declaredStatus, canonicalNotion, isMilaNotion } from '../src/mila/mila-notions.mjs';

const memory = () => { const data = {}; return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v; }, data }; };

test('déclarations initiales exactes du référentiel, sans aucune observation', () => {
  const p = freshMilaProfile();
  const expected = { 'Couleurs principales': 'connu', 'Tri par couleur': 'connu', 'Formes simples': 'connu', 'Petit/grand': 'partiel', 'Dessus/dessous': 'partiel', 'Devant/derrière': 'partiel', 'Dénombrer réellement 3 objets': 'partiel', 'Suites simples de couleurs': 'partiel', 'Dénombrer 5 objets': 'indetermine', 'Chiffres 1 à 3': 'indetermine', 'Lettres': 'indetermine' };
  assert.deepEqual(Object.fromEntries(Object.values(p.declarations).map(d => [d.label, d.status])), expected);
  assert.ok(Object.values(p.declarations).every(d => d.source === 'initial'));
  assert.deepEqual(p.history.attempts, []);
  assert.deepEqual(p.history.sessions, []);
  for (const d of MILA_INITIAL_DECLARATIONS) for (const n of d.notions) assert.ok(isMilaNotion(n.split('/')[0]), n);
});

test('statut déclaré par notion et cible ; toute autre notion est indéterminée', () => {
  const { declarations } = freshMilaProfile();
  assert.equal(declaredStatus(declarations, 'esp.under'), 'partiel');
  assert.equal(declaredStatus(declarations, 'num.count', 'n=3'), 'partiel');
  assert.equal(declaredStatus(declarations, 'num.count', 'n=5'), 'indetermine');
  assert.equal(declaredStatus(declarations, 'col.sort'), 'connu');
  assert.equal(canonicalNotion('col.sort'), 'tri.color');
  assert.equal(declaredStatus(declarations, 'tem.order'), 'indetermine');
});

test('le parent modifie une déclaration sans toucher aux observations', () => {
  const p = freshMilaProfile();
  assert.equal(setMilaDeclaration(p, 'size', 'connu', new Date('2026-12-21T10:00:00Z')), true);
  assert.equal(p.declarations.size.status, 'connu');
  assert.equal(p.declarations.size.source, 'parent');
  assert.equal(setMilaDeclaration(p, 'size', 'acquis'), false);
  assert.equal(setMilaDeclaration(p, 'inconnue', 'connu'), false);
  assert.deepEqual(p.history.attempts, []);
});

test('prénom facultatif, nettoyé et validé', () => {
  const p = freshMilaProfile();
  assert.equal(p.child.firstName, '');
  assert.equal(setMilaFirstName(p, '  Anne-Lise  '), 'Anne-Lise');
  assert.equal(cleanFirstName('Zoé'), 'Zoé');
  assert.equal(cleanFirstName('Mél’ane'), 'Mél\'ane');
  assert.equal(setMilaFirstName(p, '<b>x</b>'), null);
  assert.equal(p.child.firstName, 'Anne-Lise');
  assert.equal(cleanFirstName('A'.repeat(25)), null);
  assert.equal(setMilaFirstName(p, ''), '');
  assert.equal(p.child.firstName, '');
});

test('un profil v1 (récompenses seules) est complété sans perte et garde ses réglages', () => {
  const s = memory();
  s.setItem(MILA_STORAGE_KEY, JSON.stringify({ version: 1, rewards: { missions: { 'mila.x': { pieces: ['A'], puzzleCompleted: false } }, equipment: { wand: true }, equipped: { wand: true } } }));
  const p = loadWithRewards(s);
  assert.equal(p.version, 2);
  assert.deepEqual(p.rewards.missions['mila.x'].pieces, ['A']);
  assert.equal(p.rewards.equipped.wand, true);
  assert.equal(p.declarations.size.status, 'partiel');
  setMilaFirstName(p, 'Léa'); setMilaDeclaration(p, 'letters', 'partiel'); saveMilaProfile(p, s);
  const again = loadMilaProfile(s);
  assert.equal(again.child.firstName, 'Léa');
  assert.equal(again.declarations.letters.status, 'partiel');
  assert.equal(again.id, p.id);
});

test('la sauvegarde de Mila ne lit ni n’écrit celle de Captain Milo', () => {
  const s = memory();
  const milo = JSON.stringify({ history: [{ id: 'milo' }] });
  s.setItem('captain-milo-profile-v1', milo);
  const p = loadMilaProfile(s); startMilaSession(p); saveMilaProfile(p, s);
  assert.equal(s.data['captain-milo-profile-v1'], milo);
  assert.deepEqual(Object.keys(s.data).sort(), ['captain-milo-profile-v1', MILA_STORAGE_KEY].sort());
  assert.equal(JSON.parse(s.data[MILA_STORAGE_KEY]).track, 'wonder-mila');
});
