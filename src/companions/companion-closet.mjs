// Armoire de l'animal, au repaire, à côté de celle de son héros. Affichée dès que
// l'animal est gagné, même vide. Un gadget se range d'après son `slot`.
import { COMPANIONS, getCompanion } from './companion.mjs';
import { COMPANION_GADGETS, ownedCompanionGadgets, wornCompanionGadgets } from './companion-gadgets.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* De haut en bas, comme sur le corps. */
export const COMPANION_SHELVES = [['head', 'neck'], ['back'], ['feet']];

export function companionClosetHtml(profile, hero) {
  const companion = getCompanion(profile, hero); if (!companion) return '';
  const owned = ownedCompanionGadgets(profile, hero), worn = wornCompanionGadgets(profile, hero), { the, childReads } = COMPANIONS[hero];
  const button = id => `<button type="button" class="closet-gadget ${worn.includes(id) ? 'equipped' : ''}" data-companion-gadget="${id}" aria-pressed="${worn.includes(id)}">${COMPANION_GADGETS[id].closetArt}<span>${esc(COMPANION_GADGETS[id].name)}</span></button>`;
  const shelves = COMPANION_SHELVES.map(slots => `<div class="closet-shelf" data-shelf="${slots.join(' ')}">${owned.filter(id => slots.includes(COMPANION_GADGETS[id].slot)).map(button).join('')}</div>`).join('');
  return `<div class="secret-closet milo-closet companion-closet" aria-label="Armoire pour ${esc(companion.name || the)}"><h2>Pour <span class="${childReads ? 'companion-read' : ''}">${esc(companion.name || the)}</span></h2>${shelves}</div>`;
}
