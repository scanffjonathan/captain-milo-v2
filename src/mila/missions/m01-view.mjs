// Rendu des items de la mission 01 (déplacé de mila-mission-ui.mjs sans
// changement de balisage). Chaque mission fournit son propre `view`.
import { scaledObjectSvg, sceneSvg, furnitureZones, boxSvg, chestSvg, sockSvg, objectSvg, introProvisionalSvg, m01IntroIsProvisional, M01_ASSET_FILES } from './m01-art.mjs';

export const M01_VIEW = {
  goal: { emoji: '🧸', label: 'Chambre rangée' },
  introArt(esc) {
    return M01_ASSET_FILES.introduction ? `<img class="m01-intro-art" src="${esc(M01_ASSET_FILES.introduction)}" alt="La chambre de Wonder Mila en désordre"/>` : `<div class="m01-intro-art">${introProvisionalSvg()}<img class="m01-intro-mila" src="./wonder-mila-standing.webp" alt="Wonder Mila"/></div>`;
  },
  introProvisional: () => m01IntroIsProvisional(),

  selectOne(item, cur, { challengeId, esc, phaseClass, locked, star }) {
    const inner = option => {
      if (challengeId === 'D1') return `<span class="m01-d1-slot">${scaledObjectSvg(item.object, option.scale)}</span>`;
      if (challengeId === 'D2') return `<span class="m01-card-scene">${sceneSvg(item.furniture, option.relation, item.object)}</span>`;
      if (challengeId === 'D3') return `<span class="m01-box">${boxSvg(option.count, item.color)}</span>`;
      if (challengeId === 'D6') return `<span class="m01-sock">${sockSvg(option.color, option.pattern)}</span>`;
      return esc(option.label);
    };
    const options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    const model = item.model ? `<div class="m01-clothesline" aria-label="La chaussette modèle"><span class="m01-line"></span><span class="m01-peg"></span><span class="m01-sock m01-model">${sockSvg(item.model.color, item.model.pattern)}</span></div>` : '';
    const tag = challengeId === 'D3' ? 'div role="button" tabindex="0"' : 'button';
    const close = challengeId === 'D3' ? 'div' : 'button';
    return `${model}<div class="m01-options m01-${challengeId.toLowerCase()} count-${options.length}">${options.map(o => `<${tag} class="m01-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="${esc(o.label)}" ${locked(cur) ? 'aria-disabled="true"' : ''}>${inner(o)}${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</${close}>`).join('')}</div>`;
  },

  place(item, cur, { challengeId, esc, star, reserve, shownZone, last }) {
    if (challengeId === 'D5') {
      const chests = item.zones.map(z => {
        const here = shownZone === z.id;
        const cls = here ? (cur.phase === 'success' ? 'is-success' : 'is-correct-shown') : (['correction', 'final'].includes(cur.phase) && last?.answer === z.id ? 'is-tried' : '');
        return `<button class="m01-chest m01-zone ${cls}" data-m01-zone="${esc(z.id)}" aria-label="Coffre">${here ? `<span class="m01-in-chest">${objectSvg(item.object.id, item.object.color)}</span>` : ''}${chestSvg(z.chest, here)}${cls === 'is-success' ? star : ''}</button>`;
      }).join('');
      return `<div class="m01-place m01-d5">${reserve(objectSvg(item.object.id, item.object.color))}<div class="m01-chests count-${item.zones.length}">${chests}</div></div>`;
    }
    const zones = furnitureZones(item.furniture, item.zones.map(z => z.id));
    const tried = ['correction', 'final'].includes(cur.phase) ? last?.answer : null;
    return `<div class="m01-place m01-d4">${reserve(objectSvg(item.object.id, item.object.color))}<div class="m01-stage ${shownZone ? `shown ${cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}` : ''}">${sceneSvg(item.furniture, shownZone, item.object.id, item.object.color)}${zones.map(z => `<button class="m01-zone ${tried === z.id ? 'is-tried' : ''}" data-m01-zone="${esc(z.id)}" style="left:${z.left}%;top:${z.top}%;width:${z.width}%;height:${z.height}%" aria-label="Zone"></button>`).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  }
};
