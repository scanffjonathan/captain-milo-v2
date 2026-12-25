// Chorégraphies des compagnons : chaque image est une fonction pure du temps `t`
// (secondes depuis le toucher de la friandise ; t < 0 = attente). Aucun son.
// Repère : hauteur 800, largeur W variable, sol à GROUND. Sprites 640 × 640, sol en (320, 600).
import { paintCompanionGadgets } from './companion-gadgets.mjs';
const H = 800, GROUND = 650, TAU = Math.PI * 2, INK = '#15151b';
// Bas des pieds, en fraction de la hauteur de l'image du héros.
const FEET = { milo: 0.8867, mila: 0.8916 };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const mix = (a, b, k) => a + (b - a) * k;
const smooth = k => k * k * (3 - 2 * k);
const back = k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
const elastic = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2 ** (-9 * k) * Math.sin((k * 9 - .75) * TAU / 3);
const hop = k => 4 * k * (1 - k);
// Écrasement qui s'amortit après l'instant `at`.
const squash = (t, at, amp = .16) => t < at ? 0 : amp * Math.exp(-(t - at) * 9) * Math.cos((t - at) * 22);

export const SHOWS = {
  dog: { duration: 9.4, images: ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], hero: 'milo', scale: .74 },
  unicorn: { duration: 11.6, images: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'], hero: 'mila', scale: .74 },
};
export const treatSpot = W => ({ x: W / 2 + 70, y: 738 });

export function drawShow(ctx, kind, t, { W, images, clock = 0, reduced = false, worn = [] }) {
  const show = SHOWS[kind], K = show.scale, homeX = W / 2 + 70, treat0 = treatSpot(W), heroX = W / 2 - 250;

  const shadow = (x, w, lift = 0) => { const k = 1 / (1 + lift / 160); ctx.save(); ctx.globalAlpha *= .28 * k; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x, GROUND + 2, w * (.6 + .4 * k), 15 * (.6 + .4 * k), 0, 0, TAU); ctx.fill(); ctx.restore(); };
  /* Pose posée en (x, y) ; q > 0 écrase, q < 0 étire ; rotation autour du corps.
     `after` dessine dans le repère du sprite (gueule, corne, roue…). */
  const sprite = (name, x, y, { q = 0, rot = 0, flip = 1, k = 1, alpha = 1, before, after } = {}) => {
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(K * k * flip * (1 + q), K * k * (1 - q));
    if (rot) { ctx.translate(0, -180); ctx.rotate(rot); ctx.translate(0, 180); }
    ctx.translate(-320, -600); before?.(); if (worn.length) paintCompanionGadgets(ctx, name, worn, true); ctx.drawImage(images[name], 0, 0, 640, 640); if (worn.length) paintCompanionGadgets(ctx, name, worn); after?.(); ctx.restore();
  };
  // Position à l'écran d'un point (u, v) d'une pose.
  const at = (x, y, u, v, rot = 0, q = 0) => { let a = u - 320, b = v - 420; const c = Math.cos(rot), s = Math.sin(rot); [a, b] = [a * c - b * s, a * s + b * c]; return { x: x + a * K * (1 + q), y: y + (b - 180) * K * (1 - q) }; };
  const puff = (x, y, age, dir = 1, size = 1) => { if (age < 0 || age > .6) return; const k = age / .6; ctx.save(); ctx.globalAlpha = (1 - k) * .85; ctx.fillStyle = '#f3ead8'; ctx.strokeStyle = INK; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { const r = (9 + i * 4) * size * (.5 + k); ctx.beginPath(); ctx.arc(x + dir * (18 + i * 17) * (0.4 + k * 1.3) * size, y - 6 - i * 5 * k * size, r, 0, TAU); ctx.stroke(); ctx.fill(); } ctx.restore(); };
  const land = (x, age) => { puff(x, GROUND, age, 1); puff(x, GROUND, age, -1); };
  const starPath = (r, n = 5, inner = .45) => { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, d = i % 2 ? r * inner : r; ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d); } ctx.closePath(); };
  const star = (x, y, r, color, rot = 0, n = 5) => { if (r <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); starPath(r, n, n === 4 ? .3 : .45); ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = color; ctx.fill(); ctx.restore(); };
  const burst = (x, y, age, life, count, colors, reach = 130, gravity = 160, n = 5) => { if (age < 0 || age > life) return; const k = age / life; for (let i = 0; i < count; i++) { const a = i * 2.39996, d = reach * (.55 + .45 * ((i * 37 % 10) / 10)) * (1 - (1 - k) ** 2); star(x + Math.cos(a) * d, y + Math.sin(a) * d + gravity * k * k, (9 + i % 3 * 4) * (1 - k), colors[i % colors.length], a + k * 4, n); } };

  const bone = (x, y, rot = 0, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    const shape = () => { ctx.beginPath(); ctx.roundRect(-40, -11, 80, 22, 8); for (const [a, b] of [[-44, -13], [-44, 13], [44, -13], [44, 13]]) { ctx.moveTo(a + 17, b); ctx.arc(a, b, 17, 0, TAU); } };
    shape(); ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); shape(); ctx.fillStyle = '#fff6df'; ctx.fill();
    ctx.strokeStyle = '#e3cf9f'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-28, 6); ctx.lineTo(28, 6); ctx.stroke(); ctx.restore();
  };
  const carrot = (x, y, rot = 0, s = 1) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = INK;
    for (const [a, c] of [[-.5, '#19c9c4'], [.5, '#19c9c4'], [0, '#5ce6c4']]) { ctx.save(); ctx.translate(-34, 0); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(-24, 0, 25, 10, 0, 0, TAU); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-36, -20); ctx.quadraticCurveTo(-46, 0, -36, 20); ctx.quadraticCurveTo(10, 22, 62, 2); ctx.quadraticCurveTo(64, 0, 62, -2); ctx.quadraticCurveTo(10, -22, -36, -20); ctx.fillStyle = '#ff8a1f'; ctx.fill(); ctx.lineWidth = 5.5; ctx.stroke();
    ctx.strokeStyle = '#d9620b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, -14); ctx.lineTo(-14, -4); ctx.moveTo(6, 13); ctx.lineTo(9, 4); ctx.moveTo(24, -9); ctx.lineTo(26, -2); ctx.stroke(); ctx.restore();
  };
  const sparkle = (x, y, time) => { for (let i = 0; i < 6; i++) { const p = (time * .7 + i / 6) % 1, a = i * 2.4; star(x + Math.cos(a) * 66, y + Math.sin(a) * 30 - p * 26, 11 * Math.sin(p * Math.PI), ['#ffe36b', '#fff', '#ff8fd6'][i % 3], 0, 4); } };
  const treat = kind === 'dog' ? bone : (x, y, r, s) => { sparkle(x, y, clock); carrot(x, y, r, s); };

  /* Yeux qui jaillissent : redessinés par-dessus la pose, de plus en plus grands.
     Chaque œil : centre, rayons, inclinaison, centre et rayon de la pupille. */
  const popEyes = (eyes, grow, nose) => {
    if (grow <= 1.001) return;
    for (const [cx, cy, rx, ry, tilt, px, py, pr] of eyes) {
      const by = cy + ry * .75; ctx.save(); ctx.translate(cx, by); ctx.scale(grow, grow * 1.04); ctx.translate(-cx, -by);
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, tilt, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, pr, 0, TAU); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.arc(px + 1, py - pr * .4, pr * .36, 0, TAU); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
    }
    if (nose) { ctx.save(); ctx.beginPath(); ctx.ellipse(...nose, 0, 0, TAU); ctx.fillStyle = '#242326'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
  };
  const eyePulse = (t, a) => { const k = t - a; return k < 0 ? 1 : 1 + .3 * elastic(seg(k, 0, .5)) + .05 * Math.sin(k * 16); };

  const drawHero = () => { const im = images[show.hero], h = 470, feet = kind === 'dog' ? FEET.milo : FEET.mila, w = h * im.width / im.height; shadow(heroX, 85); ctx.drawImage(im, heroX - w / 2, GROUND - h * feet, w, h); };

  // ---------- Animations réduites : poses simples, sans vol, course ni éclat ----------
  if (reduced && t >= 0) {
    drawHero(); shadow(homeX, 120);
    const p = kind === 'dog' ? 'C' : 'L', pose = t < 1.4 ? p + 2 : t < 3.4 ? p + 4 : p + 1;
    sprite(kind === 'dog' && pose === 'C4' ? 'C5' : pose, homeX, GROUND);
    if (t < 1.4) treat(treat0.x, treat0.y, 0, 1);
    return;
  }

  // ---------- Le chien ----------
  if (kind === 'dog') {
    const glowing = t >= 7.15 && t < 8.75;
    if (!glowing) drawHero();
    const farX = homeX + 130, jumpUp = 190;
    if (t < .22) { // attente, puis surprise
      const q = t < 0 ? .012 * Math.sin(clock * 2.6) : .1 * seg(t, 0, .2);
      shadow(homeX, 115); sprite('C1', homeX, GROUND, { q });
      bone(treat0.x, treat0.y + (t < 0 ? Math.sin(clock * 3) * 5 : 0), t < 0 ? Math.sin(clock * 2.2) * .12 : 0, t < 0 ? 1 + .04 * Math.sin(clock * 4) : 1.1);
      return;
    }
    if (t < 1.7) { // yeux énormes
      const crouch = .14 * smooth(seg(t, 1.42, 1.66));
      shadow(homeX, 115);
      sprite('C2', homeX, GROUND, { q: squash(t, .22, -.2) + crouch + .015 * Math.sin(t * 24), k: 1.04, after: () => popEyes([[419, 250, 39, 56, -.2, 434, 276, 22], [349, 264, 47, 61, -.12, 368, 291, 22]], t > 1.42 ? mix(1.3, 1, seg(t, 1.42, 1.62)) : eyePulse(t, .3), [447, 309, 24, 18]) });
      if (t < 1.15) bone(treat0.x + Math.sin(t * 40) * 4, treat0.y - 14 * hop(seg(t, .22, .55)), Math.sin(t * 30) * .1, 1.12);
      else { const k = seg(t, 1.15, 2.1); const p = boneThrow(k); bone(p.x, p.y, k * 9, 1.1); }
      return;
    }
    if (t < 2.62) { // bond et attrapé au vol à 2,1 s
      const k = seg(t, 1.7, 2.58), p = dogLeap(t), m = at(p.x, p.y, 470, 405, p.rot);
      shadow(p.x, 130, GROUND - p.y); puff(homeX, GROUND, t - 1.7, -1);
      sprite('C3', p.x, p.y, { rot: p.rot, q: -.05 * (1 - k) });
      if (t < 2.1) { const b = boneThrow(seg(t, 1.15, 2.1)); bone(b.x, b.y, seg(t, 1.15, 2.1) * 9, 1.1); } else bone(m.x, m.y, p.rot + .12, 1);
      burst(m.x, m.y, t - 2.1, .45, 7, ['#ffe36b', '#fff'], 100, 40, 4);
      return;
    }
    if (t < 4.25) { // jeté très haut, puis rattrapé
      const up = 2.95, down = 3.95, wait = t > up && t < down, q = squash(t, 2.62) + squash(t, down, .14) + (t < up ? .1 * hop(seg(t, 2.74, up)) : 0), m = at(farX, GROUND, 366, 250, 0, q);
      shadow(farX, 115); land(farX, t - 2.62);
      const k = seg(t, up, down), y = m.y - 330 * hop(k), sway = Math.sin(t * 9) * .03;
      sprite('C4', farX, GROUND, { q, rot: wait ? sway : 0 });
      bone(m.x, t < up || t > down ? m.y : y, .1 + (wait ? k * TAU * 2.5 : t >= down ? Math.PI : 0), 1);
      burst(m.x, m.y, t - down, .4, 6, ['#ffe36b', '#fff'], 80, 30, 4);
      return;
    }
    if (t < 5.95) { // il croque
      const c = t - 4.25, chew = Math.sin(c * 21), m = at(farX, GROUND, 395, 340);
      shadow(farX, 115); sprite('C5', farX, GROUND, { q: squash(t, 4.25, .12) + .035 * chew, rot: .025 * Math.sin(c * 10.5) });
      ctx.fillStyle = '#fff6df'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
      for (let i = 0; i < 16; i++) { const a = c - i * .085; if (a < 0 || a > .55) continue; const dx = (i % 2 ? 1 : -1) * (70 + i * 23 % 90) * a, dy = -120 * a + 620 * a * a; ctx.beginPath(); ctx.arc(m.x + (i % 2 ? 48 : -30) + dx, m.y + dy, 4 + i % 3 * 2, 0, TAU); ctx.fill(); ctx.stroke(); }
      return;
    }
    if (t < 7.15) { // deux sauts, quatre pattes en l'air
      const n = t < 6.55 ? 0 : 1, a = 5.95 + n * .6, k = seg(t, a, a + .6), x = mix(farX, homeX, (n + k) / 2), y = GROUND - 170 * hop(k);
      shadow(x, 125, GROUND - y); land(mix(farX, homeX, n / 2), t - a);
      sprite('C6', x, y, { q: -.08 * hop(k) + (n ? squash(t, a, .14) : 0), rot: mix(-.16, .16, k) });
      return;
    }
    if (t < 8.75) { // surbrillance
      const g = elastic(seg(t, 7.2, 7.75)) * (1 - smooth(seg(t, 8.5, 8.75))), lift = 95 * smooth(seg(t, 7.15, 7.5)) * (1 - seg(t, 8.52, 8.75) ** 2), y = GROUND - lift, a = t - 7.2;
      shadow(homeX, 125, lift); aura(homeX, y - 200 * K, g, a); drawHero();
      sprite('C6', homeX + Math.sin(t * 75) * 3.5 * g, y + Math.cos(t * 67) * 2.5 * g, { k: 1 + .07 * g });
      burst(homeX, y - 150, a - .1, 1.3, 14, ['#ffe36b', '#fff', '#ffb52e'], 390, 0);
      return;
    }
    shadow(homeX, 115); land(homeX, t - 8.75); sprite('C1', homeX, GROUND, { q: squash(t, 8.75) });
    return;
  }

  // ---------- La licorne ----------
  const hx = homeX + 30;
  const horn = (u, v, glow) => { ctx.save(); const g = ctx.createRadialGradient(u, v, 4, u, v, 120); g.addColorStop(0, `rgba(255,250,190,${.95 * glow})`); g.addColorStop(.35, `rgba(255,222,70,${.55 * glow})`); g.addColorStop(1, 'rgba(255,222,70,0)'); ctx.fillStyle = g; ctx.fillRect(u - 120, v - 120, 240, 240); ctx.strokeStyle = `rgba(255,240,150,${glow})`; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6 + .2, r = 72 + 10 * glow; ctx.beginPath(); ctx.moveTo(u + Math.cos(a) * r, v + Math.sin(a) * r); ctx.lineTo(u + Math.cos(a) * (r + 30 * glow), v + Math.sin(a) * (r + 30 * glow)); ctx.stroke(); } ctx.restore(); };
  // Deux éclats par seconde au plus, en variation douce.
  const blink = a => .5 - .5 * Math.cos(a * TAU * 1.9);
  if (t < 6.95 || t >= 10.45) drawHero();
  if (t < .22) {
    const q = t < 0 ? .012 * Math.sin(clock * 2.6) : .09 * seg(t, 0, .2);
    shadow(hx, 130); sprite('L1', hx, GROUND, { q });
    treat(treat0.x, treat0.y + (t < 0 ? Math.sin(clock * 3) * 5 : 0), t < 0 ? Math.sin(clock * 2.2) * .12 : 0, t < 0 ? 1.05 + .04 * Math.sin(clock * 4) : 1.12);
    return;
  }
  if (t < 1.95) { // yeux énormes, corne qui clignote
    const crouch = .12 * smooth(seg(t, 1.68, 1.92));
    shadow(hx, 130);
    sprite('L2', hx, GROUND, { q: squash(t, .22, -.17) + crouch + .012 * Math.sin(t * 24), k: 1.03, after: () => { popEyes([[479, 278, 31, 39, 0, 486, 293, 18], [409, 270, 39, 43, 0, 426, 284, 19]], t > 1.68 ? mix(1.3, 1, seg(t, 1.68, 1.88)) : eyePulse(t, .3)); horn(460, 125, blink(t - .35) * seg(t, .35, .4)); } });
    if (t < 1.4) treat(treat0.x + Math.sin(t * 40) * 4, treat0.y - 14 * hop(seg(t, .22, .55)), Math.sin(t * 30) * .1, 1.15);
    else { const k = seg(t, 1.4, 2.35), p = carrotThrow(k); treat(p.x, p.y, k * 9, 1.1); }
    return;
  }
  if (t < 2.9) { // attrapée au vol à 2,35 s
    const p = uniLeap(t), m = at(p.x, p.y, 528, 330, p.rot);
    shadow(p.x, 120, GROUND - p.y); puff(hx, GROUND, t - 1.95, -1);
    sprite('L3', p.x, p.y, { rot: p.rot });
    if (t < 2.35) { const k = seg(t, 1.4, 2.35), b = carrotThrow(k); treat(b.x, b.y, k * 9, 1.1); } else carrot(m.x + 8, m.y, p.rot + .1, 1);
    burst(m.x, m.y, t - 2.35, .5, 9, ['#ffe36b', '#fff', '#ff8fd6'], 110, 40, 4);
    return;
  }
  const fx = hx + 70;
  if (t < 4.4) { // elle croque, avec des étoiles
    const c = t - 2.9, chew = Math.sin(c * 19), m = at(fx, GROUND, 460, 370);
    shadow(fx, 130); land(fx, t - 2.9);
    sprite('L4', fx, GROUND, { q: squash(t, 2.9, .14) + .03 * chew, rot: .02 * Math.sin(c * 9.5) });
    for (let i = 0; i < 14; i++) { const a = c - i * .095; if (a < 0 || a > .8) continue; const s = i % 2 ? 1 : -1; star(m.x + s * (75 + (40 + i * 17 % 60) * a), m.y - 90 * a + 90 * a * a + (i * 29 % 50) - 25, 15 * Math.sin(a / .8 * Math.PI), ['#ffe36b', '#ff8fd6', '#7fe9f2', '#fff'][i % 4], a * 3, i % 3 ? 5 : 4); }
    return;
  }
  if (t < 6.95) { // queue en hélice, envol, vol plané, descente
    const a = t - 4.4, up = smooth(seg(a, .65, 1.35)), down = smooth(seg(a, 1.85, 2.45)), lift = 215 * (up - down) + 10 * Math.sin(a * 6) * (up - down), x = fx + 45 * Math.sin(seg(a, .65, 2.45) * Math.PI), y = GROUND - lift;
    const rate = Math.min(1, a / .8) * (1 - .6 * seg(a, 2.2, 2.55)), turn = a < .8 ? 14 * a * a : 14 * .64 + (a - .8) * 24;
    shadow(x, 125, lift);
    for (let i = 0; i < 5; i++) { const p = (a * 2 + i / 5) % 1; if (lift > 12 && lift < 120) puff(x - 60, GROUND, p * .5, i % 2 ? 1 : -1, .8); }
    sprite('L5', x, y, { rot: -.1 * up * (1 - down) + .05 * Math.sin(a * 7) * (up - down), q: squash(t, 6.85, .12) + (a < .65 ? .06 * seg(a, .3, .65) : 0), before: () => rotor(178, 330, turn, rate) });
    return;
  }
  if (t < 10.45) { // course folle en rond autour de Mila
    const T = 3.5, s = (t - 6.95) / T, turns = 5, ph = u => { const v = clamp(u); return TAU * turns * (v < .35 ? v * v / .7 / .825 : (v - .175) / .825); };
    const rx = Math.min(410, W / 2 - 130), ox = fx - rx * .5, ry = 78, start = .0;
    // Départ à droite du cercle : on tourne vers le fond d'abord.
    const place = u => { const a = ph(u) + start, x = mix(fx, ox + rx * Math.cos(a), smooth(seg(u, 0, .12))), depth = -Math.sin(a), endk = smooth(seg(u, .9, 1)); return { x: mix(x, hx, endk), y: mix(GROUND - 6 + (ry * depth - 18) * smooth(seg(u, 0, .1)), GROUND, endk), depth, k: mix(.86 + .14 * depth, 1, Math.max(endk, 1 - seg(u, 0, .1))), dir: Math.sin(a) }; };
    const runner = (u, alpha) => { const p = place(u), face = u > .9 || u < .03 ? 1 : clamp(-p.dir * 5, -1, 1); const f = Math.abs(face) < .3 ? (face < 0 ? -.3 : .3) : face; sprite('L6', p.x, p.y, { flip: f, k: p.k * .92, alpha, rot: .06 * Math.sin(t * 40), after: () => wheel(186, 548, t) }); };
    const p = place(s), fast = smooth(seg(s, .1, .35)) * (1 - seg(s, .9, 1));
    const run = () => {
      for (let i = 7; i > 0; i--) { const age = i * .055, q = place(s - age / T); if (s - age / T > 0) puff(q.x, q.y + 4, age, -Math.sign(-q.dir || 1), .9 * q.k); }
      for (let i = 3; i > 0; i--) if (fast > .3) runner(s - i * .011, .16 * fast);
      runner(s, 1);
    };
    if (p.depth < 0) { run(); drawHero(); } else { drawHero(); run(); }
    return;
  }
  // freinage, crinière secouée
  const b = t - 10.45; shadow(hx, 130); puff(hx + 60, GROUND, b, 1, 1.3); puff(hx + 30, GROUND, b - .1, 1, 1);
  sprite('L1', hx + 26 * Math.exp(-b * 6), GROUND, { q: squash(t, 10.45, .13), rot: .12 * Math.exp(-b * 5) * Math.cos(b * 5) + .03 * Math.sin(b * 34) * Math.exp(-b * 4) });
  burst(hx + 60, GROUND - 330, b - .15, .9, 12, ['#ffe36b', '#ff8fd6', '#7fe9f2', '#fff'], 190, 60);

  // ---------- Trajectoires et effets ----------
  function dogLeap(time) { const k = seg(time, 1.7, 2.58); return { x: mix(homeX, homeX + 130, k), y: GROUND - 190 * hop(k), rot: mix(-.3, .28, k) }; }
  function boneThrow(k) { const p = dogLeap(2.1), m = at(p.x, p.y, 470, 405, p.rot); return arc(treat0, m, k); }
  function uniLeap(time) { const k = seg(time, 1.95, 2.86); return { x: mix(hx, hx + 70, k), y: GROUND - 170 * hop(k), rot: mix(-.12, .3, k) }; }
  function carrotThrow(k) { const p = uniLeap(2.35), m = at(p.x, p.y, 528, 330, p.rot); return arc(treat0, m, k); }
  // Lancer en cloche, qui passe au-dessus du point d'arrivée avant d'y retomber.
  function arc(a, b, k) { const side = Math.min(170, W / 2 - 330); return { x: mix(a.x, b.x, k) + side * hop(k) * (1 - k * .5), y: mix(a.y, b.y, k) - 190 * hop(k) }; }
  function aura(x, y, g, a) {
    if (g <= .01) return;
    const spikes = (r1, r2, n, color, rot, line) => { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const an = i * Math.PI / n + rot, w = 1 + .1 * Math.sin(i * 2.3 + a * 9), r = (i % 2 ? r2 : r1 * w) * g; ctx.lineTo(x + Math.cos(an) * r * 1.12, y + Math.sin(an) * r); } ctx.closePath(); if (line) { ctx.lineWidth = 7; ctx.lineJoin = 'miter'; ctx.strokeStyle = INK; ctx.stroke(); } ctx.fillStyle = color; ctx.fill(); };
    const pulse = .5 + .5 * Math.sin(a * TAU * 1.5);
    spikes(335, 235, 22, '#ffc21f', a * .25, true); spikes(272 + 12 * pulse, 200, 22, '#ffe169', -a * .3); spikes(205 + 10 * pulse, 160, 18, '#fff6c4', a * .4);
  }
  // Queue en hélice : une tige vers le haut, puis des mèches qui tournent à plat.
  function rotor(u, v, turn, rate) {
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const colors = ['#8d17a8', '#ff3a97', '#14dfe0'], stem = () => { ctx.beginPath(); ctx.moveTo(222, 470); ctx.bezierCurveTo(175, 470, 160, 410, u, v); };
    stem(); ctx.strokeStyle = INK; ctx.lineWidth = 36; ctx.stroke(); stem(); ctx.strokeStyle = colors[0]; ctx.lineWidth = 20; ctx.stroke();
    const R = 190, F = .34;
    if (rate > .55) { ctx.globalAlpha = .7 * (rate - .55) / .45; const g = ctx.createRadialGradient(0, 0, 20, 0, 0, R); g.addColorStop(0, '#ff3a97'); g.addColorStop(.5, '#b04be0'); g.addColorStop(1, '#14dfe0'); ctx.save(); ctx.translate(u, v); ctx.scale(1, F); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; }
    const blades = [0, 1, 2].map(i => ({ a: turn + i * TAU / 3, c: colors[i] })).sort((p, q) => Math.sin(p.a) - Math.sin(q.a));
    for (const { a, c } of blades) { // mèche bombée au bout enroulé
      const ex = Math.cos(a) * R, ey = Math.sin(a) * R * F, bx = Math.cos(a - .5) * R * .6, by = Math.sin(a - .5) * R * .6 * F - 10;
      const lock = () => { ctx.beginPath(); ctx.moveTo(u, v); ctx.quadraticCurveTo(u + bx, v + by, u + ex, v + ey); };
      lock(); ctx.strokeStyle = INK; ctx.lineWidth = 38; ctx.stroke(); lock(); ctx.strokeStyle = c; ctx.lineWidth = 21; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(u, v, 17, 0, TAU); ctx.fillStyle = '#ffc800'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    if (rate > .55) { ctx.strokeStyle = `rgba(255,255,255,${.8 * rate})`; ctx.lineWidth = 6; for (const o of [0, 2.1, 4.2]) { ctx.beginPath(); ctx.ellipse(u, v, R + 14, (R + 14) * F, 0, turn * .7 + o, turn * .7 + o + .8); ctx.stroke(); } }
    ctx.restore();
  }
  // Pattes arrière changées en roue floue.
  function wheel(u, v, time) {
    ctx.save(); ctx.lineCap = 'round';
    for (const [dx, r, d] of [[62, 62, .5], [0, 76, 0]]) {
      ctx.save(); ctx.translate(u + dx, v); ctx.scale(1.08, 1); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#d9b8f6'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke();
      ctx.rotate(time * 26 + d);
      for (const [k, c, w] of [[.78, '#ffc800', 13], [.5, '#a26bd8', 9], [.27, '#ffffff', 7]]) { ctx.strokeStyle = c; ctx.lineWidth = w; for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(0, 0, r * k, j * Math.PI + k * 5, j * Math.PI + k * 5 + 2.1); ctx.stroke(); } }
      ctx.restore();
    }
    ctx.restore();
  }
}
