// Scène animée en plein écran : une page dessinée sur un `canvas`, par-dessus l'écran affiché.
// `draw(ctx, t, W)` dessine l'instant `t` (secondes) dans un repère de hauteur 800 et de largeur W.
// Répond `true` si la scène est allée au bout, `false` si elle a été fermée avant.
export const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

export function playStage({ label, closeText, colors, floor, duration, draw, tapToClose = false }) {
  const stage = document.createElement('div'), [light, dark, ground] = colors;
  stage.className = 'show-stage'; stage.setAttribute('role', 'dialog'); stage.setAttribute('aria-modal', 'true'); stage.setAttribute('aria-label', label);
  stage.innerHTML = `<canvas></canvas><button type="button" class="quiet-btn">${closeText}</button>`;
  document.body.append(stage);
  const canvas = stage.firstChild, ctx = canvas.getContext('2d'), close = stage.lastChild;
  close.focus({ preventScroll: true });
  return new Promise(resolve => {
    let t = 0, last = performance.now(), frame = 0;
    const finish = done => { cancelAnimationFrame(frame); removeEventListener('keydown', keys); stage.remove(); resolve(done); };
    const keys = event => { if (event.key === 'Escape') finish(false); else if (event.key === 'Tab') event.preventDefault(); };
    const paint = () => {
      const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
      const s = Math.min(h / 800, w / 1000), top = (h - 800 * s) / 2;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const glow = ctx.createRadialGradient(w / 2, h * .45, 20, w / 2, h * .45, Math.max(w, h) * .7); glow.addColorStop(0, light); glow.addColorStop(1, dark);
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h); ctx.fillStyle = ground; ctx.fillRect(0, top + floor * s, w, h);
      ctx.setTransform(d * s, 0, 0, d * s, 0, d * top);
      draw(ctx, t, w / s);
    };
    // Une page mise en veille reprend là où elle s'était arrêtée.
    const tick = now => { t += Math.min(.05, Math.max(0, now - last) / 1000); last = now; if (t >= duration) { finish(true); return; } paint(); frame = requestAnimationFrame(tick); };
    // Un double toucher sur « Continuer » ne doit pas fermer la scène à peine ouverte.
    if (tapToClose) stage.addEventListener('click', () => { if (t > .6) finish(false); });
    else close.addEventListener('click', () => finish(false));
    addEventListener('keydown', keys);
    paint(); frame = requestAnimationFrame(tick);
  });
}
