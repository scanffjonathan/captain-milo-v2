// Récompenses de Milo : lasso (mission 8), marteau géant (mission 11), casque ailé (mission 12), bouclier étoilé (mission 13), ailes de dragon (mission 15).
// Les missions 7, 9, 10 et 14 récompensent son chien
// (`src/companions/companion-gadgets.mjs`). Le lasso se tient dans la même main que les jumelles.
export const LASSO = '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M50 50 Q30 92 74 94" stroke="#5a3413" stroke-width="13"/><path d="M50 50 Q30 92 74 94" stroke="#e8b45a" stroke-width="6"/><g stroke="#5a3413" stroke-width="13"><ellipse cx="50" cy="44" rx="37" ry="34"/><ellipse cx="50" cy="46" rx="25" ry="22"/></g><g stroke="#e8b45a" stroke-width="6"><ellipse cx="50" cy="44" rx="37" ry="34"/><ellipse cx="50" cy="46" rx="25" ry="22"/></g><path d="M50 8v22M20 24l14 12M80 24 66 36" stroke="#a86f24" stroke-width="4"/></g><rect x="40" y="62" width="20" height="22" rx="5" fill="#e5383b" stroke="#5a3413" stroke-width="5"/></svg>';
/* Marteau géant (mission 11) et casque ailé (mission 12), tracés dans le repère de l'image de
   chaque pose, comme le casque (`island-reward.mjs`) : à retracer si elle change. */
const INK = 'stroke="#172945" stroke-linejoin="round" stroke-linecap="round"';
const worn = (width, height, art, transform = '') => `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" style="overflow:visible"><g${transform ? ` transform="${transform}"` : ''}>${art}</g></svg>`;
// Origine : la main. Le manche monte jusqu'à la tête du marteau.
const HAMMER_ART = `<path d="M0 84V-250" fill="none" stroke-width="58" ${INK}/><path d="M0 84V-250" fill="none" stroke="#a8652b" stroke-width="34" stroke-linecap="round"/><path d="M-15 40 15 22M-15-40 15-58M-15-90 15-108M-15-140 15-158" fill="none" stroke="#6b3a14" stroke-width="10" stroke-linecap="round"/><circle cy="96" r="26" fill="#ffd23f" stroke-width="14" ${INK}/><path d="M-120-418H120V-222H-120Z" fill="#93a1b8" stroke-width="16" ${INK}/><path d="M-120-418H120V-372H-120Z" fill="#b9c5d8"/><path d="M-176-412Q-176-436-152-436H-112V-204H-152Q-176-204-176-228ZM176-412Q176-436 152-436H112V-204H152Q176-204 176-228Z" fill="#d5dde9" stroke-width="16" ${INK}/><path d="M-112-436V-204M112-436V-204" fill="none" stroke-width="34" ${INK}/><path d="M-112-430V-210M112-430V-210" fill="none" stroke="#ffd23f" stroke-width="16"/><circle cy="-320" r="66" fill="#ffd23f" stroke-width="13" ${INK}/><path d="M16-374-30-312H-4L-18-266 32-332H5Z" fill="#12b3ac" stroke-width="9" ${INK}/>`;
const held = (x, y, angle, scale) => `translate(${x} ${y}) rotate(${angle}) scale(${scale})`;
export const HAMMER = `<svg viewBox="-190 -450 380 590" aria-hidden="true">${HAMMER_ART}</svg>`;
/* Placé derrière Milo : son poing recouvre le manche. */
export const HAMMER_WORN = {
  neutral: worn(1100, 1430, HAMMER_ART, held(400, 795, -156, .9)), success: worn(1100, 1430, HAMMER_ART, held(320, 395, -54, .9)), try: worn(1100, 1430, HAMMER_ART, held(390, 895, -154, .84)),
  run: worn(1199, 1312, HAMMER_ART, held(360, 680, -58, .86)), tuck: worn(1312, 1199, HAMMER_ART, held(715, 715, 72, .86)), fly: worn(1774, 887, HAMMER_ART, held(1540, 410, 14, .8)),
};
const feathers = d => `<path d="${d}" fill="#fff" stroke-width="16" ${INK}/>`;
const band = d => `<path d="${d}" fill="none" stroke-width="46" ${INK}/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
const WING = `${feathers('M398 304Q326 306 276 252 296 252 306 246 232 216 198 146 224 154 240 150 178 92 176 10 316 58 376 164 404 214 410 262Z')}<path d="M306 246Q340 256 372 256M240 150Q300 196 366 212" fill="none" stroke-width="10" ${INK}/>`;
const CHEEK = `<path d="M374 300 420 302Q404 380 428 446L398 462Q358 390 362 306Z" fill="#c3cddc" stroke-width="14" ${INK}/>`;
const mirror = art => `<g transform="translate(1094) scale(-1 1)">${art}</g>`;
/* `turned` : visage tourné vers la droite de l'image ; la joue du fond est cachée, pour laisser l'œil visible. */
const openHelmet = turned => { const c = turned ? 592 : 547, dip = turned ? 294 : 306; return `${WING}${mirror(WING)}${CHEEK}${turned ? '' : mirror(CHEEK)}<path d="M376 304Q372 144 547 144 722 144 718 ${turned ? 288 : 304} ${turned ? 660 : 632} 262 ${c} ${dip - 4} 462 262 376 304Z" fill="#c3cddc" stroke-width="16" ${INK}/><path d="M424 246Q436 186 492 170" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M547 146Q${c} 200 ${c} ${dip - 16}" fill="none" stroke-width="34" ${INK}/><path d="M547 146Q${c} 200 ${c} ${dip - 16}" fill="none" stroke="#ffd23f" stroke-width="14"/>${band(`M380 304Q462 ${turned ? 262 : 272} ${c} ${dip} ${turned ? 660 : 632} ${turned ? 256 : 272} 714 ${turned ? 280 : 304}`)}<circle cx="386" cy="294" r="28" fill="#ffd23f" stroke-width="13" ${INK}/><circle cx="708" cy="${turned ? 268 : 294}" r="${turned ? 22 : 28}" fill="#ffd23f" stroke-width="13" ${INK}/>`; };
const OPEN_FRONT = openHelmet(false);
const OPEN_PROFILE = `<path d="M522 392Q506 180 705 180 862 182 878 306 800 296 724 326 620 372 522 392Z" fill="#c3cddc" stroke-width="16" ${INK}/><path d="M760 214Q806 226 830 256" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M596 366 692 338Q708 420 690 486L648 474Q600 436 596 366Z" fill="#c3cddc" stroke-width="14" ${INK}/>${band('M874 308Q796 300 716 332 624 372 530 390')}${feathers('M672 356Q596 366 530 322 552 320 562 314 476 290 430 222 458 228 474 222 402 164 388 70 542 112 626 208 682 272 694 326Z')}<path d="M562 314Q600 320 640 312M474 222Q548 262 626 264" fill="none" stroke-width="10" ${INK}/><circle cx="672" cy="342" r="30" fill="#ffd23f" stroke-width="13" ${INK}/>`;
export const WINGED_HELMET = `<svg viewBox="160 0 774 480" aria-hidden="true">${OPEN_FRONT}</svg>`;
export const WINGED_HELMET_WORN = {
  neutral: worn(1100, 1430, openHelmet(true), 'translate(-9 2)'), success: worn(1100, 1430, OPEN_FRONT), try: worn(1100, 1430, OPEN_FRONT, 'translate(518 350) rotate(-14) scale(1.03) translate(-547 -342)'),
  run: worn(1199, 1312, OPEN_PROFILE), tuck: worn(1312, 1199, OPEN_PROFILE, 'translate(627 383) rotate(39) scale(1.2) translate(-630 -408)'), fly: worn(1774, 887, OPEN_PROFILE, 'translate(1047 328) scale(1.32) translate(-630 -408)'),
};
/* Bouclier étoilé (mission 13), rond et deux fois plus gros que le premier (demande du créateur). Tracé dans le
   repère de l'image de chaque pose, décalé vers l'extérieur pour laisser le visage visible. */
const STAR_SHIELD_ART = '<circle cx="50" cy="50" r="43" fill="#f5b52a" stroke="#15151b" stroke-width="5"/><path d="M50 50L81.4 37.0A34 34 0 0 1 81.4 63.0Z" fill="#e5403f"/><path d="M50 50L81.4 63.0A34 34 0 0 1 63.0 81.4Z" fill="#fff3d6"/><path d="M50 50L63.0 81.4A34 34 0 0 1 37.0 81.4Z" fill="#e5403f"/><path d="M50 50L37.0 81.4A34 34 0 0 1 18.6 63.0Z" fill="#fff3d6"/><path d="M50 50L18.6 63.0A34 34 0 0 1 18.6 37.0Z" fill="#e5403f"/><path d="M50 50L18.6 37.0A34 34 0 0 1 37.0 18.6Z" fill="#fff3d6"/><path d="M50 50L37.0 18.6A34 34 0 0 1 63.0 18.6Z" fill="#e5403f"/><path d="M50 50L63.0 18.6A34 34 0 0 1 81.4 37.0Z" fill="#fff3d6"/><circle cx="50" cy="50" r="34" fill="none" stroke="#15151b" stroke-width="3"/><circle cx="88.5" cy="50.0" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="77.2" cy="77.2" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="50.0" cy="88.5" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="22.8" cy="77.2" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="11.5" cy="50.0" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="22.8" cy="22.8" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="50.0" cy="11.5" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><circle cx="77.2" cy="22.8" r="2.6" fill="#fff3b0" stroke="#15151b" stroke-width="1.4"/><polygon points="50.0,27.0 56.2,41.5 71.9,42.9 60.0,53.2 63.5,68.6 50.0,60.5 36.5,68.6 40.0,53.2 28.1,42.9 43.8,41.5" fill="#ffd83d" stroke="#15151b" stroke-width="3.5" stroke-linejoin="round"/>';
export const STAR_SHIELD = `<svg viewBox="0 0 100 100" aria-hidden="true">${STAR_SHIELD_ART}</svg>`;
const onArm = (x, y, radius) => `translate(${x} ${y}) scale(${radius / 45.5}) translate(-50 -50)`;
export const STAR_SHIELD_WORN = {
  neutral: worn(1100, 1430, STAR_SHIELD_ART, onArm(840, 910, 294)), success: worn(1100, 1430, STAR_SHIELD_ART, onArm(980, 470, 267)), try: worn(1100, 1430, STAR_SHIELD_ART, onArm(860, 970, 294)),
  run: worn(1199, 1312, STAR_SHIELD_ART, onArm(1000, 720, 276)), tuck: worn(1312, 1199, STAR_SHIELD_ART, onArm(980, 850, 286)), fly: worn(1774, 887, STAR_SHIELD_ART, onArm(1600, 610, 290)),
};
/* Ailes de dragon (mission 15), derrière Milo, à la place de la cape. Aile droite, attachée au dos en 0, 0.
   Les points servent aussi au pantin des chorégraphies (`hero-show.mjs`) : départ, puis courbes [contrôle, arrivée]. */
export const DRAGON_WING = {
  skin: [[0, 40], [40, -150], [165, -270], [330, -262], [455, -120], [372, -70], [380, 50], [292, 42], [244, 150], [170, 92], [92, 168], [40, 120], [0, 40]],
  ribs: [[[165, -262], [330, -140], [374, 40]], [[165, -262], [240, -60], [240, 138]], [[165, -262], [120, -60], [94, 156]]],
  arm: [[0, 40], [40, -150], [165, -270]], claw: [[142, -262], [150, -330], [204, -338], [184, -300], [190, -258]],
};
const curve = ([start, ...rest], closed = '') => `M${start.join(' ')}${rest.map((point, i) => `${i % 2 ? '' : 'Q'}${point.join(' ')}`).join(' ')}${closed}`;
const WING_ART = `<path d="${curve(DRAGON_WING.skin, 'Z')}" fill="#ffb52e" stroke-width="17" ${INK}/>${DRAGON_WING.ribs.map(rib => `<path d="${curve(rib)}" fill="none" stroke="#e5383b" stroke-width="15" stroke-linecap="round"/>`).join('')}<path d="${curve(DRAGON_WING.arm)}" fill="none" stroke-width="50" ${INK}/><path d="${curve(DRAGON_WING.arm)}" fill="none" stroke="#e5383b" stroke-width="27" stroke-linecap="round"/><path d="${curve(DRAGON_WING.claw)}" fill="#fff3d6" stroke-width="13" ${INK}/>`;
const wing = (x, y, angle, scale, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${flip * scale} ${scale})">${WING_ART}</g>`;
export const DRAGON_WINGS = `<svg viewBox="-490 -350 980 540" aria-hidden="true">${wing(18, 0, 0, 1)}${wing(-18, 0, 0, 1, -1)}</svg>`;
export const DRAGON_WINGS_WORN = {
  neutral: worn(1100, 1430, wing(600, 690, 0, .9) + wing(520, 690, 0, .9, -1)), success: worn(1100, 1430, wing(600, 740, 6, .98) + wing(500, 740, -6, .98, -1)), try: worn(1100, 1430, wing(600, 700, 26, .84) + wing(490, 700, -26, .84, -1)),
  run: worn(1199, 1312, wing(640, 620, 22, .8, -1) + wing(600, 640, -8, .95, -1)), tuck: worn(1312, 1199, wing(520, 560, 30, .8, -1) + wing(470, 620, 2, .95, -1)), fly: worn(1774, 887, wing(900, 520, 44, .78, -1) + wing(850, 540, 16, .95, -1)),
};
/* `shelf` : étagère de l'armoire. */
export const SYLLABLE_GADGETS = Object.freeze({
  lasso: { name: 'Lasso', the: 'le lasso', shelf: 'body', art: LASSO },
  hammer: { name: 'Marteau géant', the: 'le marteau géant', shelf: 'body', art: HAMMER },
  wingedHelmet: { name: 'Casque ailé', the: 'le casque ailé', shelf: 'head', art: WINGED_HELMET },
  starShield: { name: 'Bouclier étoilé', the: 'le bouclier étoilé', shelf: 'body', art: STAR_SHIELD },
  dragonWings: { name: 'Ailes de dragon', the: 'les ailes de dragon', shelf: 'body', art: DRAGON_WINGS },
});
