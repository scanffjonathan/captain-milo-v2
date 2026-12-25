// Gadgets portés par l'animal (premier : le collier à grelot de la licorne, M07 de Mila).
// Gagné quand toutes les pièces de sa mission sont là, même si l'animal arrive après :
// le collier l'attend. Jamais porté automatiquement ; il s'attache au repaire.
// Rangé dans `rewards.companion.equipment` et `equipped`, donc copié par la sauvegarde.
import { COMPANIONS, getCompanion } from './companion.mjs';
import { toggleGadget } from '../gadget-slots.mjs';

const INK = '#15151b';
/* Pièces d'un gadget dessiné par tracés : [tracé, remplissage, épaisseur du contour, couleur du contour]. */
const ROCKET = [
  ['M-20 74 Q-30 118 0 142 Q30 118 20 74Z', '#ff8a1f', 7], ['M-10 76 Q-14 104 0 118 Q14 104 10 76Z', '#ffe36b', 0],
  ['M-32 18 Q-70 40 -66 92 Q-48 70 -26 72Z', '#2f7ed8', 8], ['M32 18 Q70 40 66 92 Q48 70 26 72Z', '#2f7ed8', 8],
  ['M-26 60 H26 L20 82 H-20Z', '#5d6b80', 7],
  ['M0 -98 C36 -72 48 -28 42 14 Q39 46 28 66 H-28 Q-39 46 -42 14 C-48 -28 -36 -72 0 -98Z', '#fff6e0', 8],
  ['M20 -66 C40 -36 40 24 24 62 H10 C26 20 28 -30 12 -84Z', '#ecd9b0', 0],
  ['M0 -98 C22 -82 34 -62 39 -40 Q0 -54 -39 -40 C-34 -62 -22 -82 0 -98Z', '#e5383b', 8], ['M-20 -58 Q-14 -72 -5 -80', 'none', 7, '#ff9a94'],
  ['M-20 -8a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z', '#5bc7f2', 8], ['M-9 -12 Q-6 -19 2 -20', 'none', 5, '#fff'],
  ['M-38 34 Q0 46 38 34', 'none', 10, '#25a9a4'],
];
const BOOT = [
  ['M-42 24 Q-50 -6 -34 -16 V-34 H34 V-16 Q52 -4 45 24 Q45 34 34 34 H-32 Q-42 34 -42 24Z', '#e5383b', 7], ['M-40 -44 H40 V-24 H-40Z', '#ffd23f', 7], ['M-41 21 H44', 'none', 6], ['M4 -18 -8 2 H4 L-2 16 16 -5 H4Z', '#ffd23f', 0],
];
/* Fusée : sangle, puis position sur le dos, devant la queue. Bottes : centre et angle de chaque patte.
   Si le dessin d'une pose change, retracer ses gadgets. */
const ROCKET_AT = {
  C1: [[196, 404, -20, .92], 'M250 404 Q290 412 306 392'], C2: [[208, 420, -18, .92], 'M262 424 Q296 430 314 412'],
  C3: [[232, 432, 66, .92], 'M266 470 Q286 500 280 536 M206 474 Q214 508 236 532'], C4: [[212, 436, -18, .92], 'M264 428 Q290 424 300 404'],
  C5: [[204, 440, -18, .92], 'M258 440 Q286 440 304 420'], C6: [[236, 432, 56, .92], 'M276 466 Q300 496 296 532 M218 478 Q228 512 250 536'],
};
const BOOTS_AT = {
  C1: [[232, 564, 0], [320, 566, 0], [408, 564, 0]], C2: [[256, 566, 0], [400, 562, 0], [337, 568, 0]], C3: [[96, 560, 52], [118, 604, 48], [520, 472, -100], [488, 510, -92]],
  C4: [[266, 566, 0], [412, 548, 0], [348, 568, 0]], C5: [[260, 566, 0], [406, 552, 0], [337, 568, 0]], C6: [[116, 550, 45], [186, 592, 40], [522, 482, -100], [410, 566, -22]],
};
const place = ([x, y, angle, scale = 1], parts, behind = false) => ({ x, y, angle, scale, parts, behind });
/* `slot` : endroit du corps (`gadget-slots.mjs`), un seul gadget porté par endroit ; il
   décide aussi de l'étagère. `poses` : le collier tracé dans le repère 640 × 640 de chaque pose : bande, puis
   position du grelot. Si le dessin d'une pose change, retracer son collier.
   `drawn(pose)`, à la place de `poses` : groupes de tracés, `behind` = sous l'animal. */
export const COMPANION_GADGETS = {
  rocketPack: {
    hero: 'captain-milo', slot: 'back', name: 'Fusée dorsale', the: 'la fusée dorsale',
    drawn: pose => [place([0, 0, 0], [[ROCKET_AT[pose][1], 'none', 24], [ROCKET_AT[pose][1], 'none', 12, '#2f7ed8']]), place(ROCKET_AT[pose][0], ROCKET)],
  },
  dogBoots: {
    hero: 'captain-milo', slot: 'feet', name: 'Bottes éclair', the: 'les bottes du chien',
    drawn: pose => BOOTS_AT[pose].map(at => place(at, BOOT)),
  },
  bell: {
    hero: 'wonder-mila', name: 'Collier à grelot doré', slot: 'neck',
    poses: {
      L1: ['M358 362 Q384 410 440 402', 393, 407], L2: ['M346 374 Q372 420 428 414', 381, 418], L3: ['M364 358 Q392 404 450 394', 398, 402],
      L4: ['M343 388 Q370 432 442 420', 383, 427], L5: ['M384 394 Q404 442 454 438', 414, 440], L6: ['M331 400 Q348 452 398 446', 360, 444]
    },
    closetArt: '<svg viewBox="0 0 140 110" aria-hidden="true"><path d="M14 16 Q20 74 70 74 Q120 74 126 16" fill="none" stroke="#15151b" stroke-width="24" stroke-linecap="round"/><path d="M14 16 Q20 74 70 74 Q120 74 126 16" fill="none" stroke="#e0218a" stroke-width="13" stroke-linecap="round"/><g stroke="#15151b" stroke-width="5"><circle cx="70" cy="80" r="22" fill="#ffc928"/><path d="M50 78 H90 M70 88 V100" fill="none" stroke-linecap="round"/><circle cx="70" cy="87" r="4" fill="#15151b"/></g></svg>'
  }
};
const partSvg = ([d, fill, width, stroke = INK]) => `<path d="${d}" fill="${fill}"${width ? ` stroke="${stroke}" stroke-width="${width}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`;
const groupSvg = ({ x, y, angle, scale, parts }) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${parts.map(partSvg).join('')}</g>`;
COMPANION_GADGETS.rocketPack.closetArt = `<svg viewBox="-75 -110 150 260" aria-hidden="true">${ROCKET.map(partSvg).join('')}</svg>`;
COMPANION_GADGETS.dogBoots.closetArt = `<svg viewBox="-60 -56 230 104" aria-hidden="true">${groupSvg(place([0, 0, 0], BOOT))}${groupSvg(place([112, 0, 0], BOOT))}</svg>`;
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

const gadgetSvg = (id, pose, behind = false) => {
  const { drawn } = COMPANION_GADGETS[id];
  if (drawn) return drawn(pose).filter(group => group.behind === behind).map(groupSvg).join('');
  if (behind) return '';
  const [band, x, y] = COMPANION_GADGETS[id].poses[pose];
  return `${LAYERS.map(([color, width]) => `<path d="${band}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`).join('')}<g transform="translate(${x} ${y})" stroke="#15151b" stroke-width="5"><circle r="${BELL_R}" fill="#ffc928"/><path d="M-17 -2 H17 M0 7 V17" fill="none" stroke-linecap="round"/><circle cy="6" r="3" fill="#15151b"/></g>`;
};
/* L'animal debout, avec ses gadgets : une seule image, qui garde les mêmes styles. */
export function companionPicture(profile, hero, cls = '') {
  const { image } = COMPANIONS[hero], worn = wornCompanionGadgets(profile, hero);
  if (!worn.length) return `<img class="${cls}" src="${image}" alt=""/>`;
  const pose = image.match(/(\w+)\.webp$/)[1];
  return `<svg class="${cls}" viewBox="0 0 640 640" aria-hidden="true">${worn.map(id => gadgetSvg(id, pose, true)).join('')}<image href="${image}" width="640" height="640"/>${worn.map(id => gadgetSvg(id, pose)).join('')}</svg>`;
}
/* Même dessin sur la toile des chorégraphies, dans le repère de la pose. */
export function paintCompanionGadgets(ctx, pose, worn, behind = false) {
  for (const id of worn) {
    const { drawn } = COMPANION_GADGETS[id];
    if (drawn) {
      for (const group of drawn(pose).filter(group => group.behind === behind)) {
        ctx.save(); ctx.translate(group.x, group.y); ctx.rotate(group.angle * Math.PI / 180); ctx.scale(group.scale, group.scale); ctx.lineCap = ctx.lineJoin = 'round';
        for (const [d, fill, width, stroke = INK] of group.parts) { const path = new Path2D(d); if (fill !== 'none') { ctx.fillStyle = fill; ctx.fill(path); } if (width) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(path); } }
        ctx.restore();
      }
      continue;
    }
    if (behind) continue;
    const [band, x, y] = COMPANION_GADGETS[id].poses[pose], path = new Path2D(band);
    ctx.save(); ctx.lineCap = 'round';
    for (const [color, width] of LAYERS) { ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(path); }
    ctx.translate(x, y); ctx.strokeStyle = '#15151b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, BELL_R, 0, Math.PI * 2); ctx.fillStyle = '#ffc928'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-17, -2); ctx.lineTo(17, -2); ctx.moveTo(0, 7); ctx.lineTo(0, 17); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 6, 3, 0, Math.PI * 2); ctx.fillStyle = '#15151b'; ctx.fill(); ctx.stroke(); ctx.restore();
  }
}
