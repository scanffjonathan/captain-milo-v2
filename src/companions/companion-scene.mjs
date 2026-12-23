// L'animal aux côtés de son héros sur tous les écrans, et la friandise donnée au repaire.
import { COMPANIONS, getCompanion, giveTreat } from './companion.mjs';
import { SHOWS, drawShow } from './companion-show.mjs';
import './companions.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BONE = '<svg viewBox="-68 -40 136 80" aria-hidden="true"><g fill="#fff6df" stroke="#15151b" stroke-width="11"><rect x="-40" y="-11" width="80" height="22"/><circle cx="-44" cy="-13" r="17"/><circle cx="-44" cy="13" r="17"/><circle cx="44" cy="-13" r="17"/><circle cx="44" cy="13" r="17"/></g><g fill="#fff6df"><rect x="-44" y="-11" width="88" height="22"/><circle cx="-44" cy="-13" r="15"/><circle cx="-44" cy="13" r="15"/><circle cx="44" cy="-13" r="15"/><circle cx="44" cy="13" r="15"/></g></svg>';
const CARROT = '<svg viewBox="-92 -40 164 80" aria-hidden="true"><g stroke="#15151b" stroke-width="5" stroke-linejoin="round"><g fill="#19c9c4"><ellipse cx="-24" rx="25" ry="10" transform="translate(-34) rotate(-29)"/><ellipse cx="-24" rx="25" ry="10" transform="translate(-34) rotate(29)"/></g><ellipse cx="-58" rx="25" ry="10" fill="#5ce6c4"/><path d="M-36-20Q-46 0-36 20 10 22 62 2 64 0 62-2 10-22-36-20Z" fill="#ff8a1f"/></g></svg>';
/* Où l'animal se place : une nouvelle mission qui garde ces zones l'affiche sans rien ajouter. */
const SPOTS = '.home-milo-col,.exercise-milo,.victory-hero,.milo-display';

/* À appeler après chaque rendu. `profiles` : le profil de chaque héros affiché ; `save` et
   `rerender` servent au repaire. Sans animal gagné, la page n'est pas touchée. */
export function decorateCompanions({ root, profiles, save, rerender }) {
  for (const [hero, profile] of Object.entries(profiles)) {
    const companion = getCompanion(profile, hero); if (!companion) continue;
    const kind = COMPANIONS[hero], portal = root.querySelector(hero === 'captain-milo' ? '.portal-milo' : '.portal-mila');
    const spots = portal ? [portal] : root.querySelectorAll(SPOTS);
    // Immobile pendant les exercices : la même image, quelle que soit la réponse.
    spots.forEach(spot => spot.insertAdjacentHTML('beforeend', `<img class="companion-beside companion-${kind.id}" src="${kind.image}" alt=""/>`));
    const lair = root.querySelector('.lair-layout');
    if (!lair || portal) continue;
    if (companion.name) lair.querySelector('.milo-display').insertAdjacentHTML('beforeend', `<span class="companion-label ${kind.childReads ? 'companion-read' : ''}">${esc(companion.name)}</span>`);
    const { available } = companion.treats;
    if (!available) continue;
    lair.insertAdjacentHTML('afterend', `<button type="button" class="companion-give" data-companion-give>${kind.id === 'dog' ? BONE : CARROT}<span>Donner ${kind.id === 'dog' ? 'un os' : 'une carotte'} à ${esc(companion.name || kind.the)}</span><b aria-label="${available} en réserve">${available}</b></button>`);
    root.querySelector('[data-companion-give]').addEventListener('click', async event => {
      event.currentTarget.disabled = true;
      const eaten = await playTreat(kind.id, lair.querySelector('.milo-figure,.mila-figure'));
      if (eaten && giveTreat(profile, hero)) save(hero);
      rerender();
    });
  }
}

const loadImage = src => new Promise((resolve, reject) => { const im = new Image(); im.onload = () => resolve(im); im.onerror = reject; im.src = src; });

/* Le héros tel qu'il est au repaire, gadgets portés compris, en une seule image. */
async function paintHero(figure) {
  const base = await loadImage(figure.querySelector('.equipment-milo,.equipment-mila').src), W = base.naturalWidth, H = base.naturalHeight;
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  // Le dessin est centré dans sa case (object-fit: contain).
  const scale = Math.min(figure.clientWidth / W, figure.clientHeight / H), left = (figure.clientWidth - W * scale) / 2, top = (figure.clientHeight - H * scale) / 2;
  const layers = [...figure.children].map(el => ({ el, z: +getComputedStyle(el).zIndex || 0 })).sort((a, b) => a.z - b.z);
  for (const { el } of layers) {
    if (el.tagName === 'IMG') { ctx.drawImage(base, 0, 0); continue; }
    const svg = el.matches('svg') ? el : el.querySelector('svg'); if (!svg) continue;
    const full = svg === el, w = full ? figure.clientWidth : el.offsetWidth, h = full ? figure.clientHeight : el.offsetHeight, x = full ? 0 : el.offsetLeft, y = full ? 0 : el.offsetTop;
    const copy = svg.cloneNode(true); copy.setAttribute('width', w / scale); copy.setAttribute('height', h / scale);
    try {
      const art = await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(copy)));
      const css = getComputedStyle(el).transform, m = new DOMMatrix(css === 'none' ? '' : css);
      ctx.save(); ctx.translate((x - left + w / 2) / scale, (y - top + h / 2) / scale); ctx.transform(m.a, m.b, m.c, m.d, m.e / scale, m.f / scale);
      ctx.drawImage(art, -w / scale / 2, -h / scale / 2, w / scale, h / scale); ctx.restore();
    } catch { /* gadget non dessiné : la scène continue sans lui */ }
  }
  return canvas;
}

/* Joue la chorégraphie en plein écran. Répond `true` si elle est allée au bout ;
   fermée avant la fin, ou images introuvables, la friandise reste en réserve. */
async function playTreat(id, figure) {
  const show = SHOWS[id], images = {}, folder = `./companions/${id}/`;
  try {
    const poses = await Promise.all([paintHero(figure), ...show.images.map(name => loadImage(`${folder}${name}.webp`))]);
    [show.hero, ...show.images].forEach((name, i) => { images[name] = poses[i]; });
  } catch { return false; }
  if (!figure.isConnected) return false;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches, end = reduced ? 4.4 : show.duration;
  const colors = id === 'dog' ? ['#2a72b8', '#0b2856', '#123a70'] : ['#a83c93', '#3d1055', '#5c1a70'];
  const stage = document.createElement('div');
  stage.className = 'companion-stage'; stage.setAttribute('role', 'dialog'); stage.setAttribute('aria-modal', 'true'); stage.setAttribute('aria-label', id === 'dog' ? 'Le chien mange son os' : 'La licorne mange sa carotte enchantée');
  stage.innerHTML = '<canvas></canvas><button type="button" class="quiet-btn">Fermer</button>';
  document.body.append(stage);
  const canvas = stage.firstChild, ctx = canvas.getContext('2d'), close = stage.lastChild;
  close.focus({ preventScroll: true });
  return new Promise(resolve => {
    let t = 0, last = performance.now(), frame = 0;
    const finish = eaten => { cancelAnimationFrame(frame); removeEventListener('keydown', escape); stage.remove(); resolve(eaten); };
    const escape = event => { if (event.key === 'Escape') finish(false); else if (event.key === 'Tab') event.preventDefault(); };
    const paint = () => {
      const w = innerWidth, h = innerHeight, d = Math.min(2, devicePixelRatio || 1);
      if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) { canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); }
      const s = Math.min(h / 800, w / 1000), top = (h - 800 * s) / 2;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const light = ctx.createRadialGradient(w / 2, h * .45, 20, w / 2, h * .45, Math.max(w, h) * .7); light.addColorStop(0, colors[0]); light.addColorStop(1, colors[1]);
      ctx.fillStyle = light; ctx.fillRect(0, 0, w, h); ctx.fillStyle = colors[2]; ctx.fillRect(0, top + 612 * s, w, h);
      ctx.setTransform(d * s, 0, 0, d * s, 0, d * top);
      drawShow(ctx, id, t, { W: w / s, images, clock: t, reduced });
    };
    // Une page mise en veille reprend là où elle s'était arrêtée.
    const tick = now => { t += Math.min(.05, Math.max(0, now - last) / 1000); last = now; if (t >= end) { finish(true); return; } paint(); frame = requestAnimationFrame(tick); };
    close.addEventListener('click', () => finish(false)); addEventListener('keydown', escape);
    paint(); frame = requestAnimationFrame(tick);
  });
}
