// Fins de mission de Milo et de Mila : pantins articulés, dessinés par le code.
// `drawVictory(ctx, 'milo' | 'mila', t, …)` dessine l'instant `t` (secondes) : aucune image,
// aucun état. Chaque gadget est attaché à une articulation, il suit donc toutes les poses.
// Repère de la scène : hauteur 800, largeur W variable, sol à GROUND.
// Repère du corps : unités de l'image d'origine (1100 × 1430), x à droite, y en haut, z vers nous.
import { DRAGON_WING } from './missions/syllable-gadgets.mjs';

const GROUND = 672, K = .4, LW = 15, DIST = 1900, TAU = Math.PI * 2, RAD = Math.PI / 180, R = 151;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, k) => a + (b - a) * k;
const EASE = { smooth: k => k * k * (3 - 2 * k), lin: k => k, in: k => k * k, out: k => 1 - (1 - k) ** 2, back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2 };

/* ---------- Matrices ---------- */
const rx = d => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [1, 0, 0, 0, c, s, 0, -s, c]; }; // + : le membre part vers l'avant
const ry = d => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
const rz = d => { const c = Math.cos(d * RAD), s = Math.sin(d * RAD); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
const mul = (a, b) => { const o = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return o; };
const app = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const lerp3 = (a, b, k) => a.map((v, i) => mix(v, b[i], k));

/* ---------- Personnages ---------- */
const HEROES = {
  milo: {
    ink: '#14171a', suit: '#03a8a5', glove: '#28345a', belt: '#3b3a3a', hair: '#5a2e12', skin: '#f5c296', mask: '#2a3860', bolt: true, turn: ['#7ff0ea', '#ffe36b', '#fff'],
    hairline: [[-149, 17], [-125, 52], [-90, 74], [-55, 83], [-25, 70], [10, 67], [40, 75], [63, 93], [105, 77], [135, 47], [149, 12]],
    maskShape: [[-137, 7], [-85, 25], [0, 30], [85, 25], [140, 10], [130, -55], [75, -41], [0, -38], [-75, -45], [-128, -55]],
  },
  mila: {
    ink: '#1f1d20', suit: '#e91c62', glove: '#5c1f4c', belt: '#5c1f4c', hair: '#7a4414', skin: '#f5caa0', mask: '#561a4c', bolt: false, turn: ['#ff9bdc', '#ffe36b', '#c9a7ff'],
    hairline: [[-149, 6], [-95, 28], [-40, 47], [25, 53], [48, 72], [65, 98], [80, 74], [100, 48], [149, 8]],
    lock: [[-60, 41], [-15, 63], [-22, 46], [-38, 33], [-8, 38], [28, 54], [40, 80], [-40, 90]],
    maskShape: [[-134, 12], [-80, 25], [0, 30], [80, 26], [140, 14], [131, -50], [70, -40], [0, -37], [-70, -43], [-127, -56]],
  },
};
const BOLT = [[20, 62], [-36, -13], [2, -13], [-24, -70], [44, 14], [6, 14]];
const starPoints = (r, inner = .45, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / n, d = i % 2 ? r * inner : r; return [Math.cos(a) * d, Math.sin(a) * d]; });
const disc = (r, n = 20) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * TAU) * r, Math.sin(i / n * TAU) * r]);
// Contours portés du casque de Milo, repris de `island-reward.mjs` (origine : centre de la tête).
const HELMET = [
  ['#9e263e', [[-137, 95], [-129, 135], [-108, 160], [-60, 170], [-82, 58], [-160, 58]], true], ['#542637', [[-168, 23], [-74, 41], [-16, 21], [-35, -34], [-144, -40]], true],
  ['#a8b4c4', [[-160, -60], [-90, -45], [0, -74], [90, -45], [160, -60], [137, -132], [47, -169], [-47, -169], [-137, -132]], false],
];

/* ---------- Poses : angles en degrés. r… = côté droit du héros (à gauche quand il nous regarde). ---------- */
const REST = {
  x: 0, lift: 0, air: 0, yaw: 0, roll: 0, bend: 0, q: 0, nod: 0, tilt: 0, turnHead: 0, smile: 0, wide: 1, wink: 0, thumb: 0, reach: 1, spin: 0, capeUp: 6,
  rAb: 22, rFwd: 0, rYw: 0, rEl: 8, lAb: 22, lFwd: 0, lYw: 0, lEl: 8,
  rLeg: 2, rHip: 0, rKnee: 0, rTw: 0, rFoot: 0, lLeg: 2, lHip: 0, lKnee: 0, lTw: 0, lFoot: 0,
};
const both = (name, v) => ({ ['r' + name]: v, ['l' + name]: v });
const crouch = k => ({ ...both('Hip', 58 * k), ...both('Knee', 104 * k), ...both('Foot', 46 * k), ...both('Leg', 2 + 12 * k), bend: 24 * k });
const TUCK = { ...both('Hip', 132), ...both('Knee', 132), ...both('Foot', -12), ...both('Leg', 4), ...both('Ab', 8), ...both('Fwd', 48), ...both('El', 62), bend: 48, nod: 52 };
const OPEN = { ...crouch(0), ...both('Leg', 2), ...both('El', 0), nod: 0 };

export const VICTORIES = {
  milo: {
    duration: 8.6,
    steps: [[0, 'Grand sourire'], [.6, 'Les bras vers le ciel, poings fermés'], [1.55, 'Il s’envole en tournant'], [3.2, 'Salto'], [4.05, 'Il redescend'], [4.75, 'Roulade'], [5.75, 'Il se relève'], [6.25, 'Le pouce en l’air']],
    keys: [
      [0, { x: 20 }], [.12, { smile: 0, wide: 1 }], [.4, { smile: 1, wide: 1.16 }, 'back'],
      [.5, { ...both('Ab', 22), ...both('El', 8), ...crouch(0) }], [.72, { ...both('Ab', 34), ...both('El', 95), ...crouch(.35) }], [1.0, { ...both('Ab', 171), ...both('El', 0), ...crouch(0), reach: 1.34, wide: 1.05 }, 'back'],
      [1.4, { ...crouch(0), lift: 0, air: 0, yaw: 0, x: 20, reach: 1.34 }], [1.66, { ...crouch(.72), yaw: -28 }], [1.78, { ...OPEN, air: 0, lift: 0, ...both('Foot', -50), yaw: 0, capeUp: 4, spin: 0, ...both('Fwd', 0) }, 'in'],
      [1.95, { air: 1, spin: 1 }], [2.9, { spin: 1 }], [3.05, { lift: 430, yaw: 1170, x: -190, ...both('Leg', 1), ...both('Ab', 172), reach: 1.34 }, 'out'],
      [3.2, { roll: 0, spin: 0, ...both('Fwd', 0), ...both('Ab', 172), ...both('Hip', 0), ...both('Knee', 0), bend: 0, nod: 0, ...both('El', 0) }], [3.42, { ...TUCK, reach: 1, capeUp: 18, lift: 490 }], [3.86, { ...TUCK, lift: 430 }], [4.12, { roll: -360, ...OPEN, bend: 0, ...both('Ab', 150), ...both('Fwd', 0), ...both('Foot', -20), capeUp: 50 }, 'lin'],
      [4.45, { lift: 0, air: 1, x: -170 }, 'in'], [4.46, { ...both('Ab', 60), ...both('Fwd', 20), ...crouch(.1), capeUp: 60 }], [4.52, { air: 0 }], [4.66, { ...crouch(.8), ...both('Fwd', 60), ...both('Ab', 10), capeUp: 16, x: -165 }, 'out'],
      [4.78, { roll: -360 }], [4.95, { ...TUCK, bend: 62, nod: 74, capeUp: 2 }], [5.5, { ...TUCK, bend: 62, nod: 74 }], [5.68, { roll: -720, x: 95 }, 'lin'], [5.76, { ...crouch(.85), ...both('Fwd', 50), ...both('El', 20), nod: 6 }],
      [5.8, { yaw: 1170, x: 100 }], [6.15, { ...OPEN, ...crouch(0), ...both('Fwd', 0), ...both('Ab', 20), ...both('El', 10), yaw: 1092, x: 60, capeUp: 14 }],
      [6.3, { thumb: 0, wide: 1.05, rYw: 0, rEl: 60, rFwd: 10, bend: 0 }], [6.62, { thumb: 1, rAb: 6, rFwd: 84, rYw: 21, rEl: 0, reach: 1.15, lAb: 27, lEl: 14, lFwd: 0, turnHead: 5, tilt: -5, wide: 1.12, bend: -3, capeUp: 8 }, 'back'],
      [6.95, { wink: 0 }], [7.05, { wink: 1 }], [7.4, { wink: 1 }], [7.5, { wink: 0 }],
    ],
  },
  mila: {
    duration: 10.2,
    steps: [[0, 'Sourire'], [.45, 'Les deux bras tendus en avant'], [1.05, 'Jambes croisées, gauche devant'], [1.95, 'Jambes croisées, gauche derrière'], [2.95, 'Elle s’envole en tourbillonnant'], [5.0, 'Elle redescend à la verticale'], [6.05, 'Grand écart'], [7.15, 'Elle se relève'], [7.85, 'Le pouce levé']],
    keys: [
      [0, { x: 0 }], [.1, { smile: 0, wide: 1 }], [.35, { smile: 1, wide: 1.1 }, 'back'],
      [.45, { ...both('Fwd', 0), ...both('Ab', 22), ...both('El', 8), yaw: 0 }], [.62, { ...both('El', 70), ...both('Fwd', 20) }], [.9, { ...both('Fwd', 86), ...both('Ab', 4), ...both('El', 0), yaw: -32, turnHead: 14 }, 'back'],
      [1.05, { lift: 0, ...both('Leg', 2), ...both('Hip', 0) }], [1.22, { lift: 62, ...both('Leg', 15) }, 'out'], [1.42, { lift: 0, lLeg: -25, rLeg: -25, lHip: 15, rHip: -13, tilt: 7 }, 'in'],
      [1.95, { yaw: -32, turnHead: 14, lift: 0, lLeg: -25, rLeg: -25, lHip: 15, rHip: -13, tilt: 7 }], [2.12, { lift: 62, ...both('Leg', 15), ...both('Hip', 0) }, 'out'], [2.32, { lift: 0, lLeg: -25, rLeg: -25, lHip: -13, rHip: 15, tilt: -7, yaw: 32, turnHead: -14 }, 'in'],
      [2.8, { lLeg: -25, rLeg: -25, lHip: -13, rHip: 15, tilt: -7, ...both('Fwd', 86), ...both('Ab', 4), yaw: 32, turnHead: -14, ...both('Knee', 0), ...both('Foot', 0), bend: 0 }],
      [3.05, { ...crouch(.6), ...both('Fwd', 0), ...both('Ab', 70), yaw: -20, turnHead: 0, tilt: 0, lift: 0, air: 0 }], [3.22, { ...OPEN, ...both('Foot', -45), ...both('Ab', 90), capeUp: 6, spin: 0 }, 'in'],
      [3.4, { air: 1, spin: 1 }], [4.7, { lift: 440, spin: 1 }, 'smooth'], [5.0, { yaw: 1440, lift: 440, spin: 0, capeUp: 10 }, 'smooth'],
      [5.15, { ...both('Leg', 2), ...both('Tw', 0), ...both('Foot', -45), ...both('Ab', 90) }], [5.7, { ...both('Leg', 58), ...both('Tw', 60), ...both('Ab', 125), capeUp: 45 }], [6.02, { lift: -262, ...both('Leg', 87), ...both('Tw', 88), ...both('Foot', -28), ...both('Ab', 80) }, 'in'],
      [6.06, { air: 0 }], [6.07, { lift: 0 }], [6.4, { ...both('Ab', 138), capeUp: 4, wide: 1.16 }, 'back'], [7.1, { ...both('Leg', 87), ...both('Tw', 88), ...both('Foot', -28), ...both('Ab', 138), lift: 0 }], [7.25, { ...both('Ab', 60) }],
      [7.55, { ...both('Leg', 8), ...both('Tw', 0), ...both('Foot', 0), ...both('Ab', 30), lift: 40 }, 'out'], [7.75, { lift: 0, ...both('Leg', 2), yaw: 1440 }, 'in'],
      [7.9, { thumb: 0, rYw: 0, rEl: 60, rFwd: 10, lAb: 24, lEl: 8 }], [8.22, { thumb: 1, rAb: 6, rFwd: 84, rYw: 21, rEl: 0, reach: 1.15, lAb: 27, lEl: 14, lFwd: 0, yaw: 1446, turnHead: 5, tilt: -6, wide: 1.12, capeUp: 8 }, 'back'],
      [8.6, { wink: 0 }], [8.7, { wink: 1 }], [9.05, { wink: 1 }], [9.15, { wink: 0 }],
    ],
  },
};
// Une piste par paramètre : chaque clé ne déplace que ce qu'elle nomme.
for (const show of Object.values(VICTORIES)) {
  show.tracks = {};
  for (const [time, pose, ease = 'smooth'] of show.keys) for (const [name, v] of Object.entries(pose)) (show.tracks[name] ||= [[0, REST[name], 'lin'], ...(time > .5 ? [[time - .35, REST[name], 'lin']] : [])]).push([time, v, ease]);
}
export function poseAt(hero, t) {
  const pose = { ...REST };
  for (const [name, track] of Object.entries(VICTORIES[hero].tracks)) {
    let i = 0; while (i + 1 < track.length && track[i + 1][0] <= t) i++;
    const a = track[i], b = track[i + 1]; pose[name] = b ? mix(a[1], b[1], EASE[b[2]](seg(t, a[0], b[0]))) : a[1];
  }
  return pose;
}

const hullOf = pts => { // enveloppe convexe, toujours dans le même sens
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = list => { const h = []; for (const p of list) { while (h.length > 1 && (h.at(-1)[0] - h.at(-2)[0]) * (p[1] - h.at(-2)[1]) - (h.at(-1)[1] - h.at(-2)[1]) * (p[0] - h.at(-2)[0]) <= 0) h.pop(); h.push(p); } h.pop(); return h; };
  return half(pts).concat(half(pts.slice().reverse()));
};
const oriented = poly => { let s = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; s += a[0] * b[1] - b[0] * a[1]; } return s < 0 ? poly.slice().reverse() : poly; };

/* ---------- Le pantin ---------- */
export function drawHero(ctx, hero, pose, { cx, gadgets = {}, clock = 0, k = 1 }) {
  const C = HEROES[hero], P = pose, S = K * k, parts = [], has = name => !!gadgets[name];
  const B = mul(rz(P.roll), ry(P.yaw)), pivot = [0, 170, 0], fromPelvis = v => app(B, add(v, [0, -170, 0]));
  const Mc = mul(B, rx(-P.bend)), waist = fromPelvis([0, 60, 0]), chest = v => add(waist, app(Mc, [v[0], v[1] - 60, v[2]]));
  const Mh = mul(mul(mul(Mc, ry(P.turnHead)), rx(-P.nod)), rz(-P.tilt)), neck = chest([0, 392, 0]), headC = add(neck, app(Mh, [0, 188, 6]));
  const limbs = {};
  for (const [side, n] of [[-1, 'r'], [1, 'l']]) {
    const Ma = mul(Mc, mul(ry(side * -P[n + 'Yw'] * -1), mul(rz(side * P[n + 'Ab']), rx(P[n + 'Fwd'])))), sh = chest([side * 150, 345, 0]), len = 152 * P.reach;
    const el = add(sh, app(Ma, [0, -len, 0])), Mf = mul(Ma, rx(P[n + 'El'])), ha = add(el, app(Mf, [0, -len - 14, 0]));
    const Ml = mul(B, mul(rz(side * P[n + 'Leg']), mul(ry(side * P[n + 'Tw']), rx(P[n + 'Hip'])))), hip = fromPelvis([side * 66, 6, 0]), kn = add(hip, app(Ml, [0, -140, 0]));
    const Ms = mul(Ml, rx(-P[n + 'Knee'])), an = add(kn, app(Ms, [0, -130, 0])), Mft = mul(Ms, rx(P[n + 'Foot'])), foot = [[-24, -14], [24, -14], [-24, 40], [24, 40]].map(([x, z]) => add(an, app(Mft, [x, -26, z])));
    limbs[n] = { side, Ma, sh, el, Mf, ha, Ml, hip, kn, Ms, an, Mft, foot };
  }
  // Hauteur : posé au sol sur le point le plus bas du corps, ou libre en l'air (`air`).
  const low = [...['r', 'l'].flatMap(n => [...limbs[n].foot.map(p => p[1] - 58), limbs[n].kn[1] - 64, limbs[n].ha[1] - 56]), headC[1] - 166, ...[[-1, -70], [1, -70], [-1, 80], [1, 80]].flatMap(([a, z]) => [fromPelvis([a * 120, 0, z])[1] - 18, chest([a * 120, 330, z])[1] - 18])];
  const rest = -Math.min(...low), yc = Math.max(rest, mix(rest, 512, P.air) + P.lift * mix(1, 1, P.air));
  const px = cx, scr = p => { const s = DIST / (DIST - p[2]); return [px + S * p[0] * s * (1 + P.q), GROUND - S * (yc + p[1] * s) * (1 - P.q), s]; };

  const put = (key, draw) => parts.push([key, draw]);
  const trace = polys => { ctx.beginPath(); for (const poly of polys) { poly.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); } };
  const solid = (polys, fill, ink = C.ink, lw = LW) => { trace(polys); ctx.lineJoin = 'round'; if (lw) { ctx.lineWidth = lw * 2 * S; ctx.strokeStyle = ink; ctx.stroke(); } ctx.fillStyle = fill; ctx.fill(); };
  const line = (pts, color, w) => { if (pts.length < 2) return; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = w * S; ctx.strokeStyle = color; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(); };
  const ball = (p, r, n = 24) => { const [x, y, s] = scr(p); return Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * TAU) * r * s * S, y + Math.sin(i / n * TAU) * r * s * S]); };
  const tube = (pts, r) => pts.slice(1).map((p, i) => hullOf([...ball(pts[i], Array.isArray(r) ? r[i] : r), ...ball(p, Array.isArray(r) ? r[i + 1] : r)]));
  // Dessin à plat posé en `o` dans le repère `M` (plan x, y du repère).
  const decal = (M, o, pts, s = 1) => pts.map(([x, y]) => scr(add(o, app(M, [x * s, y * s, 0]))));
  const facing = (M, axis = 2) => M[6 + axis];

  /* Jambes, chaussures et crampons */
  for (const n of ['r', 'l']) {
    const L = limbs[n], depth = (L.kn[2] + L.an[2]) / 2, boots = has('stadiumBoots'), fairy = has('fairyBoots');
    put(depth - 30, () => solid(tube([L.hip, L.kn, L.an], [47, 46, 43]), C.suit));
    put(depth - 29 + (L.foot[2][2] - L.an[2]) * .3, () => {
      const shoe = () => [hullOf(L.foot.flatMap(p => ball(p, 42)))];
      if (fairy) { // bottes de fée : revers blanc, étoile devant, petite aile sur le côté
        const ink = '#5c1f4a', top = lerp3(L.kn, L.an, .28), out = add(lerp3(L.kn, L.an, .5), app(L.Ms, [L.side * 48, 0, 0]));
        const wing = [[0, -14], [34, -26], [70, -14], [62, 6], [92, 20], [78, 36], [100, 58], [60, 60], [0, 22]].map(([x, y]) => [x * L.side, y]);
        if (Math.abs(facing(L.Ms)) > .2) solid([oriented(decal(L.Ms, out, wing))], '#fff', ink, 7);
        solid([...shoe(), ...tube([top, L.an], 50)], '#c9a0f2', ink);
        solid(tube([top, lerp3(L.kn, L.an, .4)], 53), '#fff', ink, 9);
        if (facing(L.Ms) > .12) solid([oriented(decal(L.Ms, add(lerp3(L.kn, L.an, .8), app(L.Ms, [0, 0, 52])), starPoints(36)))], '#ffd23f', ink, 5);
        return;
      }
      if (!boots) return solid(shoe(), C.glove);
      const cuff = lerp3(L.kn, L.an, .52), ink = '#102e50', blue = '#1677bf';
      solid([...shoe(), ...tube([cuff, L.an], 50)], blue, ink);
      const front = add(lerp3(cuff, L.an, .75), app(L.Ms, [0, 0, 50])); if (facing(L.Ms) > .12) solid([oriented(decal(L.Ms, front, BOLT, .62))], '#ffdf43', ink, 0);
      const out = add(lerp3(cuff, L.an, .75), app(L.Ms, [L.side * 50, 0, 0])), Mo = mul(L.Ms, ry(L.side * 90)); if (facing(Mo) > .5) solid([oriented(decal(Mo, out, BOLT, .55))], '#ffdf43', ink, 0);
    });
  }

  /* Tronc, ceinture, emblème */
  const ring = (w, d, y, f) => Array.from({ length: 20 }, (_, i) => { const a = i / 20 * TAU, c = Math.cos(a), s = Math.sin(a), p = v => Math.sign(v) * Math.abs(v) ** .55; return f([p(c) * w, y, p(s) * d]); });
  const trunk = () => hullOf([...ring(136, 66, 2, fromPelvis), ...ring(146, 74, 150, chest), ...ring(162, 72, 355, chest), ...ring(100, 40, 384, chest)].map(scr));
  put(-6, () => solid(tube([chest([0, 370, 0]), add(headC, app(Mh, [0, -120, 0]))], 36), C.skin));
  put(0, () => {
    solid([trunk()], C.suit); ctx.save(); trace([trunk()]); ctx.clip();
    const belt = [hullOf([...ring(140, 69, -8, fromPelvis), ...ring(144, 72, 52, fromPelvis)].map(scr))]; solid(belt, C.belt, C.ink, 9);
    if (facing(B) > .05) solid([oriented(decal(B, fromPelvis([0, 24, 72]), [[-24, -32], [24, -32], [24, 34], [-24, 34]]))], '#ffce12', C.ink, 9);
    ctx.restore();
    if (facing(Mc) > .1) {
      const o = chest([0, 258, 74]); solid([oriented(decal(Mc, o, disc(68, 28)))], '#ffc91a', C.ink, 13);
      solid([oriented(decal(Mc, o, C.bolt ? BOLT : starPoints(50)))], C.bolt ? C.suit : C.glove, C.ink, C.bolt ? 8 : 4);
      if (has('pearlNecklace')) { const beads = [[-100, 383, 0], [-84, 366, 1], [-64, 353, 0], [-43, 344, 2], [-22, 338, 0], [22, 338, 0], [43, 344, 2], [64, 353, 0], [84, 366, 1], [100, 383, 0]]; for (const [x, y, c] of beads) solid([ball(chest([x, y, 70 - Math.max(0, y - 355)]), 12)], ['#fff', '#ff6ec7', '#7fd6ff'][c], '#5c1f4a', 5); solid([oriented(decal(Mc, chest([0, 332, 86]), starPoints(36)))], '#ffd23f', '#5c1f4a', 6); }
      if (has('magicWhistle')) { // au bout d'un long cordon, sous l'emblème
        const side = x => [[x * 100, 383], [x * 78, 300], [x * 42, 215], [0, 165]].map(([a, y]) => chest([a, y, 78])), w = chest([0, 128, 88]);
        for (const x of [-1, 1]) solid(tube(side(x), 5), '#a45be0', '#5c1f4a', 5);
        solid([oriented(decal(Mc, w, [[-80, 34], [8, 34], [-40, 2], [-80, 2]])), oriented(decal(Mc, w, disc(42).map(([a, b]) => [a + 6, b - 8])))], '#ffd23f', '#5c1f4a', 7); solid([oriented(decal(Mc, add(w, app(Mc, [6, -8, 4])), starPoints(28)))], '#fff', '#5c1f4a', 4);
      }
    }
  });
  if (has('binoculars')) { // rangées à la ceinture : les deux mains restent libres
    const o = fromPelvis([-128, -8, 60]), Mb = mul(B, ry(-28)); put(app(Mb, [0, 0, 1])[2] > -.2 ? o[2] + 10 : -60, () => { const f = pts => [oriented(decal(Mb, o, pts, .95))]; solid(f([[-34, 58], [-8, 58], [-8, 26], [8, 26], [8, 58], [34, 58], [58, -6], [-58, -6]]), '#25bdc3', '#15346d', 7); for (const x of [-38, 38]) { const c = disc(29).map(([a, b]) => [a + x, b - 24]), e = disc(15).map(([a, b]) => [a + x, b - 24]); solid(f(c), '#ffd44d', '#15346d', 7); solid(f(e), '#3279b7', '#15346d', 5); } });
  }

  if (has('lasso')) { // enroulé à la ceinture, à la place des jumelles
    const o = fromPelvis([-128, -20, 60]), Mb = mul(B, ry(-28)), loop = (r, y = 0) => Array.from({ length: 21 }, (_, i) => add(o, app(Mb, [Math.sin(i / 20 * TAU) * r, Math.cos(i / 20 * TAU) * r + y, 0])));
    put(app(Mb, [0, 0, 1])[2] > -.2 ? o[2] + 10 : -60, () => { for (const r of [58, 38]) solid(tube(loop(r), 9), '#e8b45a', '#5a3413', 7); solid([oriented(decal(Mb, o, [[-15, -24], [15, -24], [15, -66], [-15, -66]]))], '#e5383b', '#5a3413', 6); });
  }

  if (has('hammer')) { // dans le dos, en travers : les deux mains restent libres
    const Mb = mul(Mc, rz(32)), o = chest([-40, 215, -112]), box = (x0, x1, y0, y1, d) => [hullOf([-d, d].flatMap(z => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => scr(add(o, app(Mb, [x, y, z - d]))))))], navy = '#172945', seen = facing(Mc) < 0;
    put(seen ? 130 + 120 * -facing(Mc) : -420, () => {
      solid(box(-17, 17, -300, 150, 14), '#a8652b', navy, 11); solid(box(-26, 26, -322, -284, 20), '#ffd23f', navy, 9);
      solid(box(-128, 128, 140, 330, 48), '#93a1b8', navy, 13);
      for (const x of [-1, 1]) { solid(box(x * 118 - 14, x * 118 + 14, 128, 342, 54), '#ffd23f', navy, 9); solid(box(x * 156 - 26, x * 156 + 26, 128, 342, 54), '#d5dde9', navy, 11); }
      if (seen && facing(Mc) < -.15) { const c = add(o, app(Mb, [0, 235, -100])); solid([oriented(decal(Mb, c, disc(58)))], '#ffd23f', navy, 9); solid([oriented(decal(Mb, c, BOLT, .75))], '#12b3ac', navy, 6); }
    });
  }

  /* Ailes de dragon : deux ailes plates qui battent, plus fort quand Milo quitte le sol */
  if (has('dragonWings')) {
    const flap = .35 + .3 * Math.sin(clock * (P.lift > 30 ? 14 : 4)), behind = facing(Mc) > 0;
    const bend = ([a, ...rest]) => { const out = [a]; for (let i = 0; i < rest.length; i += 2) { const s = out.at(-1), [c, e] = [rest[i], rest[i + 1]]; for (let k = 1; k <= 6; k++) { const t = k / 6, r = 1 - t; out.push([0, 1].map(j => r * r * s[j] + 2 * r * t * c[j] + t * t * e[j])); } } return out; };
    put(behind ? -390 : 100 + 120 * -facing(Mc), () => { for (const side of [-1, 1]) {
      const at = pts => bend(pts).map(([x, y]) => scr(chest([side * (26 + x * .95 * Math.cos(flap)), 250 - y * .95, -84 - x * .95 * Math.sin(flap)])));
      solid([oriented(at(DRAGON_WING.skin))], '#ffb52e', '#172945', 13); for (const rib of DRAGON_WING.ribs) line(at(rib), '#e5383b', 12);
      line(at(DRAGON_WING.arm), '#172945', 40); line(at(DRAGON_WING.arm), '#e5383b', 21); solid([oriented(at(DRAGON_WING.claw))], '#fff3d6', '#172945', 10);
    } });
  }

  /* Cape : un tissu en grille, qui se soulève avec `capeUp` et s'évase quand on tourne */
  if (has('cape') || has('starCape')) {
    const red = has('cape'), cols = 12, rows = 8, len = red ? 560 : 580, grid = [], facingUp = B[4], X = app(Mc, [1, 0, 0]), Z = app(Mc, [0, 0, 1]); let mid = chest([0, 362, -78]);
    for (let j = 0; j <= rows; j++) {
      const v = j / rows, up = (P.capeUp * (.4 + v) + P.spin * 34 * v) * RAD, w = mix(122, 245 + 70 * P.spin, v) * (1 - .3 * clamp(P.bend / 40));
      // Le tissu part du dos, puis retombe vers le sol quelle que soit la position du corps.
      if (j) { const d = add(app(Mc, [0, -Math.cos(up), -Math.sin(up)]), [0, -.75 * v * Math.min(1, Math.abs(Math.sin(P.roll * RAD / 2)) * 2), 0]), m = Math.hypot(...d) || 1; mid = add(mid, d.map(c => c / m * len / rows)); }
      grid.push(Array.from({ length: cols + 1 }, (_, i) => { const u = i / cols * 2 - 1, z = -12 * v * Math.sin(clock * 5 + u * 3 + v * 4) - (1 - u * u) * 14 * v, fold = j === rows ? 26 * Math.abs(Math.sin(u * Math.PI)) : 0; const p = mid.map((c, a) => c + X[a] * u * w + Z[a] * z + (a === 1 ? fold * facingUp : 0)); p[1] = Math.max(p[1], -yc + 6); return p; }));
    }
    const quads = () => grid.slice(1).flatMap((row, j) => row.slice(1).map((p, i) => oriented([grid[j][i], grid[j][i + 1], p, row[i]].map(scr)))), behind = facing(Mc) > 0;
    put(behind ? -400 : 90 + 120 * -facing(Mc), () => {
      solid(quads(), red ? '#eb4252' : '#8e44c9', red ? '#721c36' : '#4a1a6b', 13);
      const Mv = mul(Mc, rx(-P.capeUp)); if (red) { if (!behind && facing(Mc) < -.15) solid([oriented(decal(Mv, grid[4][6], BOLT, 1.5))], '#ffdc4c', '#721c36', 7); } else if (Math.abs(facing(Mc)) > .15) for (const [j, i] of [[6, 2], [6, 10], [4, 6], [7, 6]]) solid([oriented(decal(Mv, grid[j][i], starPoints(j === 4 ? 44 : 32)))], '#ffe36b', '#ffe36b', 1);
    });
  }

  /* Bras, poings, pouce, bracelet, bouclier, baguette */
  for (const n of ['r', 'l']) {
    const A = limbs[n], back = facing(Mc) < 0 ? 0 : -12, key = Math.max(A.el[2], (A.el[2] + A.ha[2]) / 2) + back;
    put(key, () => { solid(tube([A.sh, A.el, lerp3(A.el, A.ha, .86)], [36, 34, 32]), C.suit); });
    if (n === 'r' && has('fairyBracelet')) put(Math.max(key, A.ha[2] + back) + .5, () => { solid(tube([lerp3(A.el, A.ha, .62), lerp3(A.el, A.ha, .74)], 38), '#ffd23f', '#5c1f4a', 8); const p = lerp3(A.el, A.ha, .66), s = add(p, [0, 0, 44]); solid([oriented(starPoints(30).map(([x, y]) => scr(add(s, app(rz(P.roll), [x, y, 0])))))], '#fff', '#5c1f4a', 7); });
    put(A.ha[2] > A.el[2] ? Math.max(key, A.ha[2]) + 14 : A.ha[2] + back - 1, () => {
      const th = n === 'r' ? P.thumb : 0, up = v => add(A.ha, app(A.Mf, v));
      if (th > .02) solid(tube([up([0, -6, 22]), up([0, -4, 30 + 72 * th]), up([-8, 0, 40 + 84 * th])], [22, 20, 18]), C.glove);
      solid([ball(A.ha, 43 + 11 * th)], C.glove);
      const [x, y, s] = scr(A.ha), u = s * S * (1 + .15 * th), a = th > .5 ? 0 : Math.atan2(scr(A.ha)[1] - scr(A.el)[1], scr(A.ha)[0] - scr(A.el)[0]) + Math.PI / 2;
      if (th > .5) for (let i = 0; i < 3; i++) line([[x - 30 * u, y + (-12 + i * 19) * u], [x - 6 * u, y + (-15 + i * 19) * u], [x + 12 * u, y + (-10 + i * 19) * u]], C.ink, 9);
      else { ctx.save(); ctx.translate(x, y); ctx.rotate(a); for (const d of [-11, 11]) { ctx.beginPath(); ctx.arc(d * u, -12 * u, 12 * u, .2, Math.PI - .2); ctx.lineWidth = 9 * S; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.stroke(); } ctx.restore(); }
    });
    if (n === 'l' && has('shield')) { const o = lerp3(A.el, A.ha, .55), X = app(Mc, [1, 0, 0]), Y = app(Mc, [0, 1, 0]), w = Math.max(.38, Math.abs(X[0])), front = facing(Mc) > -.1, c = add(o, [0, 0, front ? 46 : -46]); put(front ? Math.max(key, A.ha[2]) + 30 : -90, () => {
      const f = pts => oriented(pts.map(([x, y]) => scr(add(c, [(x * 2.333 * w) * Math.cos(P.roll * RAD) - y * 2.333 * Math.sin(P.roll * RAD), (x * 2.333 * w) * Math.sin(P.roll * RAD) + y * 2.333 * Math.cos(P.roll * RAD), 0]))));
      solid([f([[0, 42], [33, 29], [33, 1], [27, -20], [0, -41], [-27, -20], [-33, 1], [-33, 29]])], '#41c8e5', '#12346d', 11); solid([f([[0, 40], [31, 28], [31, 1], [25, -19], [0, -38]])], '#3189da', '#12346d', 0);
      if (front) solid([f([[4, 24], [-14, -3], [-1, -3], [-6, -22], [15, 5], [3, 5]])], '#ffdc4c', '#12346d', 3); }); }
    if (n === 'l' && has('starShield')) { const X = app(Mc, [1, 0, 0]), w = Math.max(.38, Math.abs(X[0])), front = facing(Mc) > -.1, c = add(lerp3(A.el, A.ha, .75), [40, -30, front ? 46 : -46]), r0 = P.roll * RAD; put(front ? Math.max(key, A.ha[2]) + 30 : -90, () => {
      // Bouclier étoilé : rond, deux fois plus gros que le premier (190 : même rapport que dans les poses).
      const K = 190 / 45.5, f = pts => oriented(pts.map(([x, y]) => scr(add(c, [x * K * w * Math.cos(r0) - y * K * Math.sin(r0), x * K * w * Math.sin(r0) + y * K * Math.cos(r0), 0]))));
      const arc = (r, a = 0, b = 2 * Math.PI, m = 28) => Array.from({ length: m }, (_, i) => { const t = a + (b - a) * i / m; return [r * Math.cos(t), r * Math.sin(t)]; });
      solid([f(arc(43))], '#f5b52a', '#15151b', 11); solid([f(arc(34))], '#fff3d6', '#15151b', 7); if (!front) return;
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; solid([f([[0, 0], ...arc(33, a - Math.PI / 8, a + Math.PI / 8 + .1, 8)])], '#e5403f', '#e5403f', 0); }
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; solid([f(arc(2.6, 0, 2 * Math.PI, 8).map(([x, y]) => [x + 38.5 * Math.cos(a), y + 38.5 * Math.sin(a)]))], '#fff3b0', '#15151b', 3); }
      solid([f(Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 10.5 : 23; return [r * Math.cos(a), r * Math.sin(a)]; }))], '#ffd83d', '#15151b', 7); }); }
    if (n === 'l' && has('wand')) { const lean = mul(Mc, rz(-12 - 34 * clamp(P.lFwd / 86) * (P.yaw < 0 ? 1 - 3.2 * clamp(-P.yaw / 24) : 1) - 14 * clamp((P.lAb - 100) / 60))), a = add(A.ha, app(lean, [0, -70, 10])), b = add(A.ha, app(lean, [0, 170, 10])); put(A.ha[2] + 12 + (A.ha[2] > A.el[2] ? 14 : 0), () => { solid(tube([a, b], 7), '#c9a7ff', '#5c1f4a', 8); const Mr = rz(P.roll - 12); solid([oriented(starPoints(62).map(p => scr(add(b, app(Mr, [p[0], p[1] + 20, 0])))))], '#ffd23f', '#5c1f4a', 9); }); }
  }

  /* Tête : une sphère. Le visage est décalqué dessus, il tourne donc avec elle. */
  const on = (x, y, r = R) => { const z = Math.sqrt(Math.max(0, r * r - x * x - y * y)); return app(Mh, [x, y, z]); };
  const surf = p => { const n = Math.hypot(...p); if (p[2] >= 0) return scr(add(headC, p)); const m = Math.hypot(p[0], p[1]) || 1; return scr(add(headC, [p[0] / m * n, p[1] / m * n, 0])); };
  const dense = (pts, closed = true, step = 14) => pts.flatMap((p, i) => { const q = pts[i + 1] || (closed ? pts[0] : null); if (!q) return [p]; const m = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)); return Array.from({ length: m }, (_, j) => [mix(p[0], q[0], j / m), mix(p[1], q[1], j / m)]); });
  const patch = (pts, fill, lw, ink = C.ink) => { const v = dense(pts).map(p => on(...p)); if (v.reduce((s, p) => s + p[2], 0) / v.length < -20 || !v.some(p => p[2] > 6)) return; solid([oriented(v.map(surf))], fill, ink, lw); };
  const stripe = (pts, color, w) => { let run = []; for (const v of dense(pts, false, 8).map(p => on(...p))) if (v[2] > 0) run.push(surf(v)); else { line(run, color, w); run = []; } line(run, color, w); };
  const drawHead = () => {
    const helmet = has('islandHelmet');
    if (helmet) {
      const prof = [[178, 30], [171, 66], [156, 104], [134, 134], [104, 158], [68, 172], [30, 178], [-30, 177], [-76, 169], [-116, 152], [-150, 124], [-174, 88], [-186, 44]], navy = '#172945';
      const shell = hullOf(prof.flatMap(([y, w]) => Array.from({ length: 32 }, (_, i) => scr(add(headC, app(Mh, [Math.cos(i / 32 * TAU) * w, y, Math.sin(i / 32 * TAU) * w * .98]))))));
      solid([shell], '#d5dbe5', navy); ctx.save(); trace([shell]); ctx.clip();
      const width = y => { for (let i = 1; i < prof.length; i++) if (y >= prof[i][0]) return mix(prof[i][1], prof[i - 1][1], seg(y, prof[i][0], prof[i - 1][0])); return 40; };
      const wrap = (pts, fill, lw) => { const v = dense(pts).map(([x, y]) => { const w = width(y) + 2; return app(Mh, [clamp(x, -w, w), y, Math.sqrt(Math.max(0, w * w - x * x))]); }); if (v.reduce((s, p) => s + p[2], 0) / v.length > -20) solid([oriented(v.map(p => { if (p[2] < 0) { const m = Math.hypot(p[0], p[1]) || 1, g = Math.hypot(...p) / m; return scr(add(headC, [p[0] * g, p[1] * g, 0])); } return scr(add(headC, p)); }))], fill, navy, lw); };
      for (const [fill, pts, mirror] of HELMET) { wrap(pts, fill, 7); if (mirror) wrap(pts.map(([x, y]) => [-x, y]), fill, 7); }
      if (facing(Mh) > .05) { const c = add(headC, app(Mh, [0, -124, 158])); solid([oriented(decal(Mh, c, disc(33)))], '#526479', navy, 8); line(decal(Mh, c, [[-19, 0], [19, 0]]), '#cfd9e3', 12); }
      ctx.restore(); return;
    }
    solid([ball(headC, R, 64)], C.hair); ctx.save(); trace([ball(headC, R, 64)]); ctx.clip();
    // Peau : bandes verticales sous la racine des cheveux.
    const line0 = C.hairline.map(([x, y]) => [Math.atan2(x, Math.sqrt(Math.max(0, R * R - x * x - y * y))), Math.asin(y / R)]);
    const top = lon => { const a = Math.abs(lon), last = line0.at(-1); if (a >= last[0]) return mix(last[1], -1.15, EASE.smooth(seg(a, 1.7, 2.15))); for (let i = 1; i < line0.length; i++) if (lon <= line0[i][0]) return mix(line0[i - 1][1], line0[i][1], seg(lon, line0[i - 1][0], line0[i][0])); return last[1]; };
    const sph = (lon, lat) => app(Mh, [Math.sin(lon) * Math.cos(lat) * R, Math.sin(lat) * R, Math.cos(lon) * Math.cos(lat) * R]);
    const N = 72, cells = [], edge = []; let run = [];
    for (let i = 0; i < N; i++) { const a = -Math.PI + i / N * TAU, b = a + TAU / N, ta = top(a), tb = top(b); for (let j = 0; j < 9; j++) { const q = [sph(a, mix(-Math.PI / 2, ta, j / 9)), sph(b, mix(-Math.PI / 2, tb, j / 9)), sph(b, mix(-Math.PI / 2, tb, (j + 1) / 9)), sph(a, mix(-Math.PI / 2, ta, (j + 1) / 9))]; if (q.some(p => p[2] > 0)) cells.push(oriented(q.map(surf))); } const e = sph(a, ta); if (e[2] > 0) run.push(surf(e)); else if (run.length) { edge.push(run); run = []; } }
    edge.push(run); trace(cells); ctx.fillStyle = C.skin; ctx.fill(); ctx.lineWidth = .7; ctx.strokeStyle = C.skin; ctx.stroke(); for (const e of edge) line(e, C.ink, 14);
    if (C.lock) { patch(C.lock, C.hair, 0); stripe(C.lock.slice(0, 7), C.ink, 12); }
    patch(C.maskShape, C.mask, 6.5);
    for (const side of [-1, 1]) {
      const wink = side > 0 ? P.wink : 0, o = [side * 57, -15];
      if (wink > .5) { stripe([[o[0] - 26, o[1] - 8], [o[0] - 12, o[1] + 7], [o[0], o[1] + 11], [o[0] + 12, o[1] + 7], [o[0] + 26, o[1] - 8]], '#fff', 13); continue; }
      const r = 26 * P.wide; patch(disc(r).map(([x, y]) => [o[0] + x, o[1] + y * (1 - wink)]), '#fff', 0); patch(disc(12.5).map(([x, y]) => [o[0] + x, o[1] + y * (1 - wink)]), C.ink, 0);
    }
    const s = clamp(P.smile, 0, 1.15), curve = (y0, d, w) => Array.from({ length: 13 }, (_, i) => { const u = i / 6 - 1; return [u * w, y0 - d * (1 - u * u)]; });
    if (s < .12) stripe(curve(-92, 24, 57), C.ink, 14);
    else { const w = 57 + 8 * s, up = curve(-84, 9, w), low = curve(-84, 20 + 42 * s, w), mouth = [...up, ...low.reverse()]; patch(mouth, '#7d1d2d', 6); patch([...curve(-86, 9, w - 6), ...curve(-86, 9 + 15 * s, w - 6).reverse()], '#fff', 0); patch(disc(1, 16).map(([x, y]) => [x * 26, -84 - 18 - 36 * s + 10 + y * 9 * s]), '#ff8593', 0); }
    ctx.restore();
    if (hero === 'milo') for (const side of [-1, 1]) { const e = app(Mh, [side * R, -18, -4]); if (e[2] > 45) { const g = seg(e[2], 45, 110); solid([ball(add(headC, e), 27 * g)], C.skin, C.ink, 11); } }
  };
  put(headC[2] + 45, drawHead);
  if (has('wingedHelmet')) { // casque ouvert : calotte, joues, bandeau, puis une grande aile de chaque côté
    const navy = '#172945', ringH = (y, r) => Array.from({ length: 32 }, (_, i) => scr(add(headC, app(Mh, [Math.cos(i / 32 * TAU) * r, y, Math.sin(i / 32 * TAU) * r]))));
    put(headC[2] + 47, () => {
      for (const side of [-1, 1]) if (app(Mh, [side, 0, .25])[2] > -.35) solid([oriented([[62, 60], [104, 60], [84, -92], [70, -100]].map(([a, y]) => { const g = a * RAD, c = Math.sqrt(Math.max(0, 1 - (y / 190) ** 2)); return scr(add(headC, app(Mh, [side * Math.sin(g) * 162 * c, y, Math.cos(g) * 162 * c]))); }))], '#c3cddc', navy, 9);
      solid([hullOf([[178, 34], [170, 74], [154, 106], [128, 134], [96, 152]].flatMap(([y, r]) => ringH(y, r)))], '#c3cddc', navy);
      solid([hullOf([...ringH(106, 148), ...ringH(88, 157)])], '#ffd23f', navy, 9);
    });
    for (const side of [-1, 1]) {
      const Mw = mul(Mh, ry(side * 38)), o = add(headC, app(Mh, [side * 156, 62, -6])), out = app(Mh, [side, 0, 0])[2];
      const wing = [[-26, -26], [40, -24], [98, 28], [76, 34], [146, 100], [120, 98], [168, 178], [176, 250], [60, 190], [-6, 96]].map(([x, y]) => [side * x, y]);
      put(headC[2] + (out > .1 ? 49 : 46), () => { solid([oriented(decal(Mw, o, wing))], '#fff', navy, 12); if (out > -.5) solid([ball(o, 26)], '#ffd23f', navy, 9); });
    }
  }
  if (hero === 'mila') for (const side of [-1, 1]) { // couettes : elles s'ouvrent quand elle tourne
    const sway = P.spin * 62 + (P.lift > 5 && P.lift < 480 && !P.spin ? 14 : 0) + 3 * Math.sin(clock * 3.2 + side), at = (x, y) => { const a = side * sway * RAD, c = Math.cos(a), s = Math.sin(a), X = side * x, Y = y; return add(headC, app(Mh, [side * 150 + X * c - Y * s, 44 + X * s + Y * c, -14])); };
    const pts = [at(8, -4), at(52, -8), at(74, -62), at(70, -112), at(98, -138)], z = pts[1][2];
    put(z > headC[2] ? headC[2] + 46 : headC[2] + 44 - 80, () => solid(tube(pts, [20, 40, 38, 30, 5]), C.hair));
  }
  if (has('tiara')) { const art = [[-60, 0], [-56, 46], [-28, 24], [0, 60], [28, 24], [56, 46], [60, 0]], wrapT = ([x, y]) => { const a = x / 60 * 1.25; return add(headC, app(Mh, [Math.sin(a) * 104 * (1 + y / 400), 116 + y * 1.65, Math.cos(a) * 92 - 10])); }; put(headC[2] + (facing(Mh) > -.1 ? 47 : 43), () => { const pts = dense(art, true, 8); solid([oriented(pts.map(p => scr(wrapT(p))))], '#ffd23f', '#5c1f4a', 9); if (facing(Mh) > .1) for (const [x, y, r, c] of [[0, 26, 15, '#e91e63'], [-36, 13, 8, '#7fd6ff'], [36, 13, 8, '#7fd6ff']]) solid([ball(wrapT([x, y]), r)], c, '#5c1f4a', r > 10 ? 6 : 0); }); }

  parts.sort((a, b) => a[0] - b[0]).forEach(p => p[1]());
  return { hands: { r: scr(limbs.r.ha), l: scr(limbs.l.ha) }, body: scr([0, 0, 0]), low: GROUND - S * (yc - rest), feet: ['r', 'l'].map(n => scr(limbs[n].an)) };
}

/* ---------- La scène : effets autour du pantin ---------- */
export function drawVictory(ctx, hero, t, { W, gadgets = {}, clock = 0, reduced = false }) {
  const show = VICTORIES[hero], C = HEROES[hero], INK = '#15151b';
  if (reduced) { const stop = hero === 'milo' ? [1.2, 7] : [6.6, 8.6]; t = t < 0 ? -1 : t < 1.6 ? .4 : t < 3.6 ? stop[0] : stop[1]; }
  const P = poseAt(hero, Math.max(0, t)), x = W / 2 + P.x;
  const squash = (at, amp) => t < at ? 0 : amp * Math.exp(-(t - at) * 9) * Math.cos((t - at) * 20);
  const lands = hero === 'milo' ? [[4.45, .1], [5.72, .05]] : [[1.42, .06], [2.32, .06], [6.05, .12], [7.75, .06]];
  if (!reduced) for (const l of lands) P.q += squash(...l); if (P.air < .5 || t < 1) P.q += .007 * Math.sin(clock * 3);
  const star = (sx, sy, r, color, rot = 0, n = 5) => { if (r <= .5) return; ctx.save(); ctx.translate(sx, sy); ctx.rotate(rot); ctx.beginPath(); for (const p of starPoints(r, n === 4 ? .3 : .45, n)) ctx.lineTo(p[0], -p[1]); ctx.closePath(); ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = color; ctx.fill(); ctx.restore(); };
  const burst = (sx, sy, at, life, count, reach, gravity = 120) => { const k = (t - at) / life; if (reduced || k < 0 || k > 1) return; for (let i = 0; i < count; i++) { const a = i * 2.39996, d = reach * (.55 + .045 * (i * 37 % 10)) * (1 - (1 - k) ** 2); star(sx + Math.cos(a) * d, sy + Math.sin(a) * d + gravity * k * k, (12 + i % 3 * 5) * (1 - k), C.turn[i % 3], a + k * 4, i % 4 ? 5 : 4); } };
  const puff = (sx, at) => { const k = (t - at) / .6; if (reduced || k < 0 || k > 1) return; ctx.save(); ctx.globalAlpha = (1 - k) * .85; ctx.fillStyle = '#f3ead8'; ctx.strokeStyle = INK; ctx.lineWidth = 3; for (const dir of [-1, 1]) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(sx + dir * (34 + i * 22) * (.6 + k * 1.3), GROUND - 6 - i * 6 * k, (9 + i * 4) * (.5 + k), 0, TAU); ctx.stroke(); ctx.fill(); } ctx.restore(); };
  // Rubans du tourbillon : la moitié arrière passe derrière le corps.
  const body = GROUND - .4 * (512 + P.lift), ribbon = frontHalf => { if (P.spin < .05 || reduced) return; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const y = body - 150 + i * 105, rr = (hero === 'mila' ? 190 : 125) * (.72 + .12 * i), start = -P.yaw * RAD * .8 + i * 1.7; for (let j = 0; j < 22; j++) { const a = start + j * .085; if (Math.sin(a) > 0 !== frontHalf) continue; ctx.globalAlpha = P.spin * .8 * (j / 22); ctx.strokeStyle = C.turn[i % 3]; ctx.lineWidth = 3 + j * .28; ctx.beginPath(); ctx.ellipse(x, y, rr, rr * .2, 0, a, a + .1); ctx.stroke(); } } ctx.restore(); };

  const h = Math.max(0, P.air * (P.lift + (hero === 'mila' && t > 5 ? 262 : 0))) * .4, wide = 78 + (hero === 'mila' ? 75 * seg(P.rLeg, 20, 87) : 0), f = 1 / (1 + h / 160);
  ctx.save(); ctx.globalAlpha = .3 * f; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x, GROUND + 2, wide * (.6 + .4 * f), 14 * (.6 + .4 * f), 0, 0, TAU); ctx.fill(); ctx.restore();
  // Arcs du salto
  if (hero === 'milo' && !reduced && t > 3.3 && t < 4.2) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 2; i++) for (let j = 0; j < 16; j++) { const a = -P.roll * RAD + i * Math.PI - 1.4 + j * .08; ctx.globalAlpha = .7 * j / 16 * Math.sin(seg(t, 3.3, 4.2) * Math.PI); ctx.strokeStyle = C.turn[i]; ctx.lineWidth = 3 + j * .4; ctx.beginPath(); ctx.arc(x, body, 150, a, a + .1); ctx.stroke(); } ctx.restore(); }
  ribbon(false);
  const at = drawHero(ctx, hero, P, { cx: x, gadgets, clock });
  ribbon(true);
  if (!reduced && P.spin > .1) for (let i = 0; i < 9; i++) { const p = (clock * .9 + i / 9) % 1; star(x + Math.sin(i * 2.4) * 130, body + 190 + p * 90, 13 * Math.sin(p * Math.PI) * P.spin, C.turn[i % 3], p * 5 + i, i % 2 ? 4 : 5); }

  if (hero === 'milo') {
    for (const n of ['r', 'l']) burst(at.hands[n][0], at.hands[n][1], 1.0, .55, 7, 95, 20);
    puff(W / 2 + 20, 1.78); puff(W / 2 - 170, 4.45); puff(W / 2 + 95, 5.7);
    burst(at.hands.r[0], at.hands.r[1] - 40, 6.6, .9, 12, 170, 90);
  } else {
    puff(W / 2, 1.42); puff(W / 2, 2.32); puff(W / 2, 3.2); puff(W / 2, 7.75);
    if (t > 6.02) { puff(W / 2 - 60, 6.04); puff(W / 2 + 60, 6.04); } burst(W / 2, GROUND - 120, 6.08, 1, 18, 330, 90);
    burst(at.hands.r[0], at.hands.r[1] - 40, 8.2, .9, 12, 170, 90);
  }
}
