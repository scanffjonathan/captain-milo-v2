// Rendu des items de la mission 04 « L'atelier des fées ».
// Aucun indice avant la réponse : cartes identiques, zones neutres, et pour la
// consigne double aucun retour avant la coche.
import { M04_ASSET_FILES, imgTag, garlandSvg, groupSvg, sizeSvg, rowSvg, supportSvg, placedSvg, zoneStyle, animalStyle } from './m04-art.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];

/* Placement juste montré en correction : ce que l'enfant a bien placé reste. */
export function solvePlaceTwo(item, answer = {}) {
  const zone = id => item.zones.find(z => z.id === id);
  const fits = (id, relation) => { const z = zone(id); return !!z && z.surface === (relation === 'next' ? 'floor' : relation); };
  const [first, second] = item.relations;
  const solve = r => (fits(answer[r.object], r.relation) ? answer[r.object] : item.zones.find(z => fits(z.id, r.relation)).id);
  if (!['front', 'behind'].includes(second.relation)) return { [first.object]: solve(first), [second.object]: solve(second) };
  const ref = fits(answer[first.object], 'rug') ? answer[first.object] : 'rug2';
  const toRight = (item.facing[first.object] === 'D') === (second.relation === 'front');
  const spots = [...item.zones].sort((a, b) => a.x - b.x).map(z => z.id);
  const ok = id => zone(id) && (toRight ? zone(id).x > zone(ref).x : zone(id).x < zone(ref).x);
  return { [first.object]: ref, [second.object]: ok(answer[second.object]) ? answer[second.object] : spots[spots.indexOf(ref) + (toRight ? 1 : -1)] };
}

/* Phrase de correction : seulement la ou les relations à corriger. */
export function placeTwoCorrection(item, relations = []) {
  const where = r => ({ on: 'sur la table', under: 'sous la table', next: 'à côté de la table', rug: 'sur le tapis', front: `devant le ${r.ref}`, behind: `derrière le ${r.ref}` }[r.relation]);
  const wrong = relations.filter(r => r.correct !== true);
  return `Regarde, ${(wrong.length ? wrong : item.relations).map(r => `le ${r.object} va ${where(r)}`).join(' et ')}.`;
}

export const M04_VIEW = {
  goal: { emoji: '🧚', label: 'L’atelier des fées' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M04_ASSET_FILES.introduction)}" alt="Wonder Mila arrive dans l’atelier des fées, où la grande baguette a perdu sa magie"/>`,
  introProvisional: () => false,
  correctionText: (item, cur) => (item.mechanic_id === 'place_two' ? placeTwoCorrection(item, last(cur)?.relations) : item.correction),

  selectOne(item, cur, { challengeId, esc, phaseClass, locked, star }) {
    const options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    const inner = o => {
      if (challengeId === 'D3') return imgTag(o.thing);
      if (challengeId === 'D4') return groupSvg(o.groups, item.item_id + o.id);
      if (challengeId === 'D6') return o.row ? rowSvg(item.object, o.row) : sizeSvg(item.object, o.size);
      return imgTag(`${o.shape}-${o.color}`, '', o.rotate ? `transform:rotate(${o.rotate}deg)` : '');
    };
    const shown = cur.phase === 'success' ? last(cur).answer : correcting(cur) ? item.accepted_answers[0] : null;
    const garland = item.sequence ? `<div class="m04-garland" aria-label="La guirlande">${garlandSvg(item.sequence, item.options.find(o => o.id === shown))}</div>` : '';
    const kind = challengeId === 'D6' && item.options[0].row ? 'd6-rows' : challengeId.toLowerCase();
    return `${garland}<div class="m01-options m04-options m04-${kind} count-${options.length}">${options.map(o => `<button class="m01-option m04-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="Carte" ${locked(cur) ? 'aria-disabled="true"' : ''}><span class="m04-art">${inner(o)}</span>${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</button>`).join('')}</div>`;
  },

  place(item, cur, { esc, star, reserve, shownZone, last: answered }) {
    const tried = correcting(cur) ? answered?.answer : null;
    const extra = shownZone ? placedSvg(item.support, shownZone, item.object.id) : '';
    return `<div class="m01-place m04-place">${reserve(imgTag(item.object.id))}<div class="m01-stage m04-stage ${shownZone ? `shown ${cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}` : ''}">${supportSvg(item.support, { facing: item.facing, extra })}${item.zones.map(z => `<button class="m01-zone ${tried === z.id ? 'is-tried' : ''}" data-m01-zone="${esc(z.id)}" style="${zoneStyle(item.support, z.id)}" aria-label="Zone"></button>`).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  },

  /* Deux animaux visibles ensemble, repositionnables, puis coche neutre. */
  placeTwo(item, cur, { work, esc, star }) {
    const interactive = ['first', 'retry'].includes(cur.phase);
    const answer = interactive ? work.placements : last(cur).answer;
    const shown = correcting(cur) ? solvePlaceTwo(item, answer) : answer;
    // Un repère peut être retourné : son sens est visible dès la réserve.
    const art = o => imgTag(o, item.facing?.[o] === 'G' ? 'm04-flip' : '');
    const cls = o => `${interactive && work.selected === o ? 'selected' : ''} ${!interactive && shown[o] !== answer[o] ? 'm04-moved' : ''}`;
    const tag = (o, extra, style = '') => (interactive ? `<button class="m04-animal ${extra} ${cls(o)}" data-m04-obj="${esc(o)}" aria-label="Animal à placer"${style ? ` style="${style}"` : ''}>${art(o)}</button>` : `<span class="m04-animal ${extra} ${cls(o)}"${style ? ` style="${style}"` : ''}>${art(o)}</span>`);
    const slot = o => `<div class="m04-slot">${shown[o] ? '' : tag(o, '')}</div>`;
    const placed = item.objects.filter(o => shown[o]).map(o => {
      const mates = item.objects.filter(x => shown[x] === shown[o]);
      return tag(o, 'on-stage', animalStyle(item.support, shown[o], o, mates.indexOf(o), mates.length));
    }).join('');
    return `<div class="m01-place m04-place m04-two"><div class="m04-side"><div class="m04-reserve" data-m04-reserve aria-label="La réserve">${item.objects.map(slot).join('')}</div>${interactive ? '<button class="m03-check m04-check" data-m04-check aria-label="J’ai terminé">✔</button>' : ''}</div><div class="m01-stage m04-stage ${interactive ? '' : cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}">${supportSvg(item.support)}${item.zones.map(z => `<button class="m01-zone" data-m04-zone="${esc(z.id)}" style="${zoneStyle(item.support, z.id)}" aria-label="Zone"></button>`).join('')}${placed}${cur.phase === 'success' ? star : ''}</div></div>`;
  }
};
