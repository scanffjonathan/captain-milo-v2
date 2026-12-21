// Rendu des items de la mission 02 « Les animaux cachés ».
// Aucun indice avant le premier essai : la tête ou la queue, la limite de
// l'enclos et les paires de fanions ne sont soulignées qu'en correction.
import { M02_ASSET_FILES, frontBehindCard, insideOutsideCard, groupCard, d4Scene, d4Zones, d5Scene, d5Zones, flagSvg, garlandSvg, sprite, spriteWidth } from './m02-art.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const reserveArt = id => {
  const h = Math.min(84, 84 * 84 / spriteWidth(id, 84));
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${sprite(id, 50, 94, h)}</svg>`;
};

export const M02_VIEW = {
  goal: { emoji: '🧺', label: 'Le goûter du parc' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M02_ASSET_FILES.introduction)}" alt="Wonder Mila cherche les animaux cachés dans le parc"/>`,
  introProvisional: () => false,

  selectOne(item, cur, { challengeId, esc, phaseClass, locked, star }) {
    const options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    const isRight = o => item.accepted_answers.includes(o.id);
    const inner = o => {
      if (challengeId === 'D1') return frontBehindCard(item.landmark, item.object, o.facing, o.mobileSide, correcting(cur) && isRight(o) ? (o.relation === 'front' ? 'head' : 'tail') : null);
      if (challengeId === 'D2') return insideOutsideCard(item.container, item.object, o.where, { near: item.near, outsideSide: item.outsideSide, highlight: correcting(cur) && isRight(o) });
      if (challengeId === 'D3') return groupCard(item.object, o.count, item.layout);
      if (challengeId === 'D6') return flagSvg(o.color);
      return esc(o.label);
    };
    const last = cur.answers[cur.answers.length - 1];
    const garland = item.sequence ? `<div class="m02-garland" aria-label="La guirlande de fanions">${garlandSvg(item.sequence, { filled: cur.phase === 'success' ? last.answer : correcting(cur) ? item.accepted_answers[0] : null, pairs: correcting(cur) })}</div>` : '';
    return `${garland}<div class="m01-options m02-options m02-${challengeId.toLowerCase()} count-${options.length}">${options.map(o => `<button class="m01-option m02-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="${esc(o.label)}" ${locked(cur) ? 'aria-disabled="true"' : ''}><span class="m02-card-art">${inner(o)}</span>${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</button>`).join('')}</div>`;
  },

  place(item, cur, { challengeId, esc, star, reserve, shownZone, last }) {
    const d4 = challengeId === 'D4';
    const zones = d4 ? d4Zones(item) : d5Zones(item);
    const tried = correcting(cur) ? last?.answer : null;
    const scene = d4 ? d4Scene(item, shownZone) : d5Scene(item, shownZone);
    return `<div class="m01-place m02-place m02-${challengeId.toLowerCase()}">${reserve(reserveArt(item.object.id))}<div class="m01-stage m02-stage ${shownZone ? `shown ${cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}` : ''}">${scene}${zones.map(z => `<button class="m01-zone ${tried === z.id ? 'is-tried' : ''}" data-m01-zone="${esc(z.id)}" style="left:${z.left}%;top:${z.top}%;width:${z.width}%;height:${z.height}%" aria-label="Zone"></button>`).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  }
};
