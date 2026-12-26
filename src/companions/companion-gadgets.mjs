// Gadgets portés par l'animal (premier : le collier à grelot de la licorne, M07 de Mila).
// Gagné quand toutes les pièces de sa mission sont là, même si l'animal arrive après :
// le collier l'attend. Jamais porté automatiquement ; il s'attache au repaire.
// Rangé dans `rewards.companion.equipment` et `equipped`, donc copié par la sauvegarde.
import { COMPANIONS, getCompanion } from './companion.mjs';
import { toggleGadget } from '../gadget-slots.mjs';

const INK = '#15151b';
/* Pièces d'un gadget dessiné par tracés : [tracé, remplissage, épaisseur du contour, couleur du contour]. */
const TANK = (x, body, shade) => [
  [`M${x - 15} 74 Q${x - 23} 108 ${x} 136 Q${x + 23} 108 ${x + 15} 74Z`, '#ff8a1f', 7], [`M${x - 7} 78 Q${x - 10} 98 ${x} 112 Q${x + 10} 98 ${x + 7} 78Z`, '#ffe36b', 0],
  [`M${x - 13} 56 H${x + 13} L${x + 19} 80 H${x - 19}Z`, '#5d6b80', 7],
  [`M${x - 25} -46 Q${x - 25} -84 ${x} -84 Q${x + 25} -84 ${x + 25} -46 V44 Q${x + 25} 62 ${x + 8} 62 H${x - 8} Q${x - 25} 62 ${x - 25} 44Z`, body, 8],
  [`M${x + 8} -36 H${x + 21} V44 Q${x + 21} 58 ${x + 8} 58Z`, shade, 0],
  [`M${x - 25} -38 V-46 Q${x - 25} -84 ${x} -84 Q${x + 25} -84 ${x + 25} -46 V-38Z`, '#e5383b', 8], [`M${x - 13} -52 Q${x - 12} -66 ${x - 3} -71`, 'none', 6, '#ff9a94'],
];
/* Un jetpack : deux réservoirs le long du dos, flammes en bas, sans aileron ni hublot (demande du créateur). */
const ROCKET = [...TANK(-24, '#e3e8f0', '#b9c3d3'), ...TANK(24, '#f7f9fc', '#cfd7e4'), ['M-47 14 H47', 'none', 20], ['M-47 14 H47', 'none', 9, '#25a9a4']];
const BOOT = [
  ['M-42 24 Q-50 -6 -34 -16 V-34 H34 V-16 Q52 -4 45 24 Q45 34 34 34 H-32 Q-42 34 -42 24Z', '#e5383b', 7], ['M-40 -44 H40 V-24 H-40Z', '#ffd23f', 7], ['M-41 21 H44', 'none', 6], ['M4 -18 -8 2 H4 L-2 16 16 -5 H4Z', '#ffd23f', 0],
];
/* Fusée : sangle, puis position sur le dos, devant la queue. Bottes : centre et angle de chaque patte.
   Si le dessin d'une pose change, retracer ses gadgets. */
const ROCKET_AT = {
  C1: [[212, 440, 20, .84], 'M246 392 Q284 396 304 384 M232 470 Q254 490 274 488'], C2: [[222, 452, 20, .84], 'M258 404 Q290 410 312 398 M244 484 Q262 502 282 500'],
  C3: [[238, 424, 62, .84], 'M282 420 Q312 452 306 500 M222 450 Q240 488 262 524'], C4: [[222, 456, 18, .84], 'M256 404 Q284 404 300 392 M246 488 Q260 504 278 502'],
  C5: [[220, 460, 20, .84], 'M256 412 Q286 420 306 408 M244 492 Q260 508 278 506'], C6: [[240, 424, 56, .84], 'M286 424 Q316 456 312 502 M226 456 Q244 492 268 524'],
};
const BOOTS_AT = {
  C1: [[232, 564, 0], [320, 566, 0], [408, 564, 0]], C2: [[256, 566, 0], [400, 562, 0], [337, 568, 0]], C3: [[96, 560, 52], [118, 604, 48], [520, 472, -100], [488, 510, -92]],
  C4: [[266, 566, 0], [412, 548, 0], [348, 568, 0]], C5: [[260, 566, 0], [406, 552, 0], [337, 568, 0]], C6: [[116, 550, 45], [186, 592, 40], [522, 482, -100], [410, 566, -22]],
};
/* Lunettes d'aviateur, posées sur le front : l'expression reste visible. */
const lens = x => [[`M${x - 34} 0a34 31 0 1 0 68 0a34 31 0 1 0 -68 0Z`, '#b5722f', 8], [`M${x - 21} 0a21 19 0 1 0 42 0a21 19 0 1 0 -42 0Z`, '#8fe0f7', 6], [`M${x - 11} -4 Q${x - 7} -12 ${x + 1} -13`, 'none', 5, '#fff']];
const GOGGLES = [['M-84 8 Q-60 -6 0 -8 Q60 -6 80 6', 'none', 28], ['M-84 8 Q-60 -6 0 -8 Q60 -6 80 6', 'none', 14, '#6b3f1d'], ...lens(-37), ...lens(37)];
const GOGGLES_AT = { C1: [354, 188, -5, .88], C2: [366, 172, -6, .88], C3: [398, 286, -24, .66], C4: [224, 176, -62, .7], C5: [342, 190, -4, .92], C6: [404, 264, -20, .74] };
/* Bandana : noué autour du cou, par-dessus le collier. */
const BANDANA = [
  ['M-84 -22 L-112 -34 -106 -2Z', '#c22a3a', 7], ['M-86 -24 Q0 14 82 -24 L78 4 Q40 74 4 104 Q-46 66 -84 4Z', '#e5383b', 8], ['M-84 -4 Q0 34 80 -4', 'none', 5, '#a8202f'],
  ['M12 30a22 22 0 1 0 10 34a17 17 0 1 1 -10 -34Z', '#fff3b8', 0], ['M-46 28h.1M-38 54h.1M44 26h.1', 'none', 11, '#fff'],
];
const BANDANA_AT = { C1: [346, 388, 0, .84], C2: [342, 416, 8, .84], C3: [392, 460, 24, .8], C4: [344, 390, 2, .88], C5: [342, 402, 0, .88], C6: [396, 466, 12, .86] };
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
  goggles: {
    hero: 'captain-milo', slot: 'head', name: 'Lunettes d’aviateur', the: 'les lunettes d’aviateur du chien',
    drawn: pose => [place(GOGGLES_AT[pose], GOGGLES)],
  },
  bandana: {
    hero: 'captain-milo', slot: 'neck', name: 'Bandana de la lune', the: 'le bandana du chien',
    drawn: pose => [place(BANDANA_AT[pose], BANDANA)],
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
COMPANION_GADGETS.rocketPack.closetArt = `<svg viewBox="-75 -96 150 244" aria-hidden="true">${ROCKET.map(partSvg).join('')}</svg>`;
COMPANION_GADGETS.dogBoots.closetArt = `<svg viewBox="-60 -56 230 104" aria-hidden="true">${groupSvg(place([0, 0, 0], BOOT))}${groupSvg(place([112, 0, 0], BOOT))}</svg>`;
COMPANION_GADGETS.goggles.closetArt = `<svg viewBox="-104 -48 208 96" aria-hidden="true">${GOGGLES.map(partSvg).join('')}</svg>`;
COMPANION_GADGETS.bandana.closetArt = `<svg viewBox="-122 -46 218 162" aria-hidden="true">${BANDANA.map(partSvg).join('')}</svg>`;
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
