// Gadgets portés par l'animal (premier : le collier à grelot de la licorne, M07 de Mila).
// Gagné quand toutes les pièces de sa mission sont là, même si l'animal arrive après :
// le collier l'attend. Jamais porté automatiquement ; il s'attache au repaire.
// Rangé dans `rewards.companion.equipment` et `equipped`, donc copié par la sauvegarde.
import { COMPANIONS, getCompanion } from './companion.mjs';
import { toggleGadget } from '../gadget-slots.mjs';

/* `slot` : endroit du corps (`gadget-slots.mjs`), un seul gadget porté par endroit ; il
   décide aussi de l'étagère. `poses` : le collier tracé dans le repère 640 × 640 de chaque pose : bande, puis
   position du grelot. Si le dessin d'une pose change, retracer son collier. */
export const COMPANION_GADGETS = {
  bell: {
    hero: 'wonder-mila', name: 'Collier à grelot doré', slot: 'neck',
    poses: {
      L1: ['M358 362 Q384 410 440 402', 393, 407], L2: ['M346 374 Q372 420 428 414', 381, 418], L3: ['M364 358 Q392 404 450 394', 398, 402],
      L4: ['M343 388 Q370 432 442 420', 383, 427], L5: ['M384 394 Q404 442 454 438', 414, 440], L6: ['M331 400 Q348 452 398 446', 360, 444]
    },
    closetArt: '<svg viewBox="0 0 140 110" aria-hidden="true"><path d="M14 16 Q20 74 70 74 Q120 74 126 16" fill="none" stroke="#15151b" stroke-width="24" stroke-linecap="round"/><path d="M14 16 Q20 74 70 74 Q120 74 126 16" fill="none" stroke="#e0218a" stroke-width="13" stroke-linecap="round"/><g stroke="#15151b" stroke-width="5"><circle cx="70" cy="80" r="22" fill="#ffc928"/><path d="M50 78 H90 M70 88 V100" fill="none" stroke-linecap="round"/><circle cx="70" cy="87" r="4" fill="#15151b"/></g></svg>'
  }
};
const LAYERS = [['#15151b', 23], ['#e0218a', 12]];
const BELL_R = 19;

/* Gadgets portés, ou liste vide. */
export function wornCompanionGadgets(profile, hero) {
  const c = getCompanion(profile, hero);
  return c ? Object.keys(COMPANION_GADGETS).filter(id => COMPANION_GADGETS[id].hero === hero && c.equipment[id] && c.equipped[id]) : [];
}
export const ownedCompanionGadgets = (profile, hero) => Object.keys(COMPANION_GADGETS).filter(id => COMPANION_GADGETS[id].hero === hero && getCompanion(profile, hero)?.equipment[id]);

/* Réconcilie avec les pièces cumulées, sans jamais rien retirer. Sans animal, rien n'est écrit. */
export function unlockCompanionGadgets(profile, hero, missions, now = new Date()) {
  const c = getCompanion(profile, hero), won = [];
  if (!c) return won;
  for (const mission of missions) {
    const id = mission.companionGadget, pieces = profile.rewards?.missions?.[mission.id]?.pieces || [];
    if (!id || COMPANION_GADGETS[id]?.hero !== hero || c.equipment[id] || !mission.challenges?.length || !mission.challenges.every(ch => pieces.includes(ch.id))) continue;
    c.equipment[id] = true; c.updatedAt = now.toISOString(); won.push(id);
  }
  return won;
}

export function toggleCompanionGadget(profile, hero, id, now = new Date()) {
  const c = getCompanion(profile, hero);
  if (!c?.equipment[id]) return false;
  c.updatedAt = now.toISOString();
  return toggleGadget(c, COMPANION_GADGETS, id);
}

const gadgetSvg = (id, pose) => {
  const [band, x, y] = COMPANION_GADGETS[id].poses[pose];
  return `${LAYERS.map(([color, width]) => `<path d="${band}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`).join('')}<g transform="translate(${x} ${y})" stroke="#15151b" stroke-width="5"><circle r="${BELL_R}" fill="#ffc928"/><path d="M-17 -2 H17 M0 7 V17" fill="none" stroke-linecap="round"/><circle cy="6" r="3" fill="#15151b"/></g>`;
};
/* L'animal debout, avec ses gadgets : une seule image, qui garde les mêmes styles. */
export function companionPicture(profile, hero, cls = '') {
  const { image } = COMPANIONS[hero], worn = wornCompanionGadgets(profile, hero);
  if (!worn.length) return `<img class="${cls}" src="${image}" alt=""/>`;
  const pose = image.match(/(\w+)\.webp$/)[1];
  return `<svg class="${cls}" viewBox="0 0 640 640" aria-hidden="true"><image href="${image}" width="640" height="640"/>${worn.map(id => gadgetSvg(id, pose)).join('')}</svg>`;
}
/* Même dessin sur la toile des chorégraphies, dans le repère de la pose. */
export function paintCompanionGadgets(ctx, pose, worn) {
  for (const id of worn) {
    const [band, x, y] = COMPANION_GADGETS[id].poses[pose], path = new Path2D(band);
    ctx.save(); ctx.lineCap = 'round';
    for (const [color, width] of LAYERS) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(path); }
    ctx.translate(x, y); ctx.strokeStyle = '#15151b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, BELL_R, 0, Math.PI * 2); ctx.fillStyle = '#ffc928'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-17, -2); ctx.lineTo(17, -2); ctx.moveTo(0, 7); ctx.lineTo(0, 17); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 6, 3, 0, Math.PI * 2); ctx.fillStyle = '#15151b'; ctx.fill(); ctx.stroke(); ctx.restore();
  }
}
