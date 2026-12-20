// VISUELS PROVISOIRES — Mission 01 de Wonder Mila.
// Dessins SVG simples, à remplacer par les illustrations définitives (voir
// docs/MILA_IMPLEMENTATION_STATUS.md, section « Illustrations M01 »).
// Les objets restent recolorables ; les scènes D2/D4 sont composées sur des
// ancrages fixés une fois par meuble (fiche M01 §7.3), jamais au hasard.
//
// Pour brancher une illustration définitive, renseigner son chemin dans
// M01_ASSET_FILES (fichiers à placer dans public/mila/m01/) : le code utilise
// alors l'image fournie à la place du dessin provisoire.

export const M01_ASSET_FILES = {
  introduction: null, // public/mila/m01/introduction.png (16:9)
  puzzle: null        // public/mila/m01/puzzle.png (4:3 ou 16:9, découpé en 720 × 400)
};

const INK = '#4a2a3a';
export const PALETTE = { rouge: '#e53935', bleu: '#1e6fd9', jaune: '#ffc400', vert: '#2e9e4f' };
const stroke = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

/* Objets dessinés dans une boîte 100 × 100, posés sur le bas (y = 100). */
const OBJECTS = {
  nounours: () => `<g ${stroke}><circle cx="30" cy="22" r="11" fill="#a0673a"/><circle cx="70" cy="22" r="11" fill="#a0673a"/><ellipse cx="50" cy="74" rx="30" ry="25" fill="#b97a45"/><circle cx="50" cy="38" r="23" fill="#b97a45"/><ellipse cx="50" cy="46" rx="10" ry="7" fill="#e8c39a"/><circle cx="42" cy="34" r="2.6" fill="${INK}"/><circle cx="58" cy="34" r="2.6" fill="${INK}"/><ellipse cx="30" cy="94" rx="11" ry="6" fill="#a0673a"/><ellipse cx="70" cy="94" rx="11" ry="6" fill="#a0673a"/></g>`,
  ballon: c => `<g ${stroke}><circle cx="50" cy="56" r="42" fill="${c || '#ff7043'}"/>${c ? '' : '<path d="M14 40 Q50 64 86 40 L86 52 Q50 78 14 52 Z" fill="#fff"/>'}<path d="M30 28 Q38 20 48 18" fill="none" stroke="#fff" stroke-width="5"/></g>`,
  voiture: c => `<g ${stroke}><path d="M8 78 L8 58 Q10 50 20 48 L30 30 Q34 24 42 24 L66 24 Q72 24 76 30 L86 48 Q94 50 94 60 L94 78 Z" fill="${c || '#26a69a'}"/><path d="M34 46 L40 32 L50 32 L50 46 Z M56 46 L56 32 L66 32 L74 46 Z" fill="#cfefff"/><circle cx="28" cy="80" r="12" fill="#444"/><circle cx="74" cy="80" r="12" fill="#444"/><circle cx="28" cy="80" r="4" fill="#ddd"/><circle cx="74" cy="80" r="4" fill="#ddd"/></g>`,
  canard: c => `<g ${stroke}><path d="M10 64 Q10 96 50 96 Q88 96 92 66 Q80 72 66 66 Q66 52 56 46 Z" fill="${c || '#ffca28'}"/><circle cx="62" cy="34" r="20" fill="${c || '#ffca28'}"/><path d="M80 36 L98 40 L80 46 Z" fill="#ff8f00"/><circle cx="66" cy="30" r="3" fill="${INK}"/></g>`,
  tambour: () => `<g ${stroke}><path d="M12 30 L12 84 Q50 100 88 84 L88 30 Z" fill="#e57373"/><path d="M12 40 L30 84 L50 40 L70 84 L88 40" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="50" cy="30" rx="38" ry="12" fill="#fff3e0"/><path d="M60 4 L44 26 M84 8 L58 28" stroke-width="5"/></g>`,
  livre: () => `<g ${stroke}><rect x="14" y="16" width="72" height="80" rx="6" fill="#7e57c2"/><rect x="14" y="16" width="14" height="80" rx="4" fill="#5e35b1"/><rect x="40" y="34" width="34" height="18" rx="4" fill="#ede7f6"/></g>`,
  chat: () => `<g ${stroke}><path d="M30 26 L34 6 L46 20 Z M70 26 L66 6 L54 20 Z" fill="#9e9e9e"/><ellipse cx="50" cy="74" rx="28" ry="24" fill="#9e9e9e"/><circle cx="50" cy="34" r="22" fill="#9e9e9e"/><circle cx="42" cy="32" r="3" fill="${INK}"/><circle cx="58" cy="32" r="3" fill="${INK}"/><path d="M46 42 L50 45 L54 42" fill="none"/><path d="M76 84 Q96 80 92 60" fill="none" stroke-width="6"/></g>`,
  cube: c => `<g ${stroke}><path d="M16 36 L50 22 L84 36 L84 82 L50 96 L16 82 Z" fill="${c || '#ab47bc'}"/><path d="M16 36 L50 50 L84 36 M50 50 L50 96" fill="none"/><path d="M50 22 L84 36 L50 50 L16 36 Z" fill="#fff" fill-opacity=".35"/></g>`,
  seau: c => `<g ${stroke}><path d="M24 30 Q50 -6 76 30" fill="none" stroke-width="5"/><path d="M14 32 L24 96 L76 96 L86 32 Z" fill="${c || '#8d6e63'}"/><ellipse cx="50" cy="32" rx="36" ry="8" fill="#fff" fill-opacity=".45"/></g>`
};

export const objectArt = (id, color) => (OBJECTS[id] || OBJECTS.ballon)(color ? PALETTE[color] : null);
export const objectSvg = (id, color, cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${objectArt(id, color)}</svg>`;

/* Objet mis à l'échelle de façon uniforme, posé sur la même ligne de sol (D1). */
export const scaledObjectSvg = (id, scale) => `<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(${50 * (1 - scale)} ${100 * (1 - scale)}) scale(${scale})">${objectArt(id)}</g></svg>`;

/* Meubles vus de face dans une scène 420 × 220 ; sol à y = 210, meuble centré
   en x = 160 ; la zone « à côté » est à droite (opposée à la réserve). */
export const SCENE = { width: 420, height: 220, ground: 210 };
const FURNITURE = {
  table: {
    art: `<g ${stroke}><rect x="52" y="100" width="216" height="16" rx="4" fill="#c58b52"/><rect x="62" y="116" width="14" height="94" fill="#a86f3d"/><rect x="244" y="116" width="14" height="94" fill="#a86f3d"/></g>`,
    size: 70, anchors: { on: { cx: 160, bottom: 100 }, under: { cx: 160, bottom: 210 }, next: { cx: 350, bottom: 210 } },
    zones: { on: [52, 14, 216, 86], under: [78, 118, 164, 94], next: [292, 96, 120, 116] }
  },
  lit: {
    art: `<g ${stroke}><rect x="34" y="46" width="22" height="164" rx="6" fill="#8e5ba8"/><rect x="56" y="100" width="220" height="24" rx="10" fill="#fff3f8"/><rect x="56" y="122" width="220" height="18" rx="4" fill="#b07cc6"/><rect x="66" y="140" width="14" height="70" fill="#8e5ba8"/><rect x="252" y="140" width="14" height="70" fill="#8e5ba8"/><rect x="62" y="88" width="52" height="16" rx="8" fill="#ffd1e3"/></g>`,
    size: 60, anchors: { on: { cx: 175, bottom: 100 }, under: { cx: 166, bottom: 210 }, next: { cx: 352, bottom: 210 } },
    zones: { on: [58, 22, 216, 78], under: [82, 142, 168, 70], next: [292, 110, 120, 102] }
  },
  chaise: {
    art: `<g ${stroke}><rect x="108" y="36" width="104" height="86" rx="10" fill="#4db6ac"/><rect x="100" y="120" width="120" height="14" rx="4" fill="#26a69a"/><rect x="104" y="134" width="12" height="76" fill="#00897b"/><rect x="204" y="134" width="12" height="76" fill="#00897b"/></g>`,
    size: 58, anchors: { on: { cx: 160, bottom: 120 }, under: { cx: 160, bottom: 210 }, next: { cx: 350, bottom: 210 } },
    zones: { on: [86, 24, 148, 96], under: [118, 136, 84, 76], next: [282, 110, 130, 102] }
  }
};

const placedObject = (furniture, relation, objectId, color) => {
  const f = FURNITURE[furniture], a = f.anchors[relation], s = f.size;
  return `<svg x="${a.cx - s / 2}" y="${a.bottom - s}" width="${s}" height="${s}" viewBox="0 0 100 100" class="placed-object">${objectArt(objectId, color)}</svg>`;
};

const floor = `<rect x="0" y="210" width="${SCENE.width}" height="10" fill="#e6d3c3"/>`;

/* Carte D2 : même meuble, même objet, seule la relation change. */
export const sceneSvg = (furniture, relation, objectId, color) => `<svg viewBox="0 0 ${SCENE.width} ${SCENE.height}" aria-hidden="true">${floor}${relation === 'on' ? FURNITURE[furniture].art + placedObject(furniture, relation, objectId, color) : (relation ? placedObject(furniture, relation, objectId, color) : '') + FURNITURE[furniture].art}</svg>`;

/* Zones de dépôt D4 en pourcentage de la scène (larges, sans chevauchement). */
export const furnitureZones = (furniture, relations) => relations.map(r => {
  const [x, y, w, h] = FURNITURE[furniture].zones[r];
  return { id: r, left: (x / SCENE.width) * 100, top: (y / SCENE.height) * 100, width: (w / SCENE.width) * 100, height: (h / SCENE.height) * 100 };
});

/* D3 : boîte ouverte identique, balles de même taille et même espacement. */
export const boxSvg = (count, color, marked = []) => {
  const r = 15, gap = 40, start = 100 - ((count - 1) * gap) / 2;
  const balls = Array.from({ length: count }, (_, i) => `<g class="m01-ball ${marked.includes(i) ? 'marked' : ''}" data-ball="${i}"><circle cx="${start + i * gap}" cy="78" r="${r}" fill="${PALETTE[color]}" ${stroke}/><circle cx="${start + i * gap - 5}" cy="72" r="4" fill="#fff" fill-opacity=".7"/>${marked.includes(i) ? `<circle cx="${start + i * gap}" cy="78" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>` : ''}</g>`).join('');
  return `<svg viewBox="0 0 200 120" aria-hidden="true"><path d="M14 46 L30 112 L170 112 L186 46 Z" fill="#d7b98e" ${stroke}/><path d="M14 46 L4 30 L60 30 L70 46 M186 46 L196 30 L140 30 L130 46" fill="#e8d2ae" ${stroke}/>${balls}</svg>`;
};

/* D5 : coffres de même forme, ne différant que par la couleur, avec pastille. */
export const chestSvg = (color, open = false) => `<svg viewBox="0 0 160 140" aria-hidden="true"><g ${stroke}>${open ? `<path d="M18 58 L30 10 L130 10 L142 58 Z" fill="${PALETTE[color]}" fill-opacity=".8"/>` : `<path d="M14 58 Q14 26 80 26 Q146 26 146 58 Z" fill="${PALETTE[color]}"/>`}<rect x="14" y="58" width="132" height="74" rx="8" fill="${PALETTE[color]}"/><circle cx="80" cy="95" r="16" fill="#fff"/><circle cx="80" cy="95" r="10" fill="${PALETTE[color]}"/></g></svg>`;

/* D6 : chaussette de forme fixe, couleur et grands motifs blancs. */
const PATTERNS = {
  etoiles: () => [[38, 30], [62, 52], [36, 74], [64, 96], [44, 118]].map(([x, y]) => `<path transform="translate(${x} ${y}) scale(.9)" d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3 Z" fill="#fff"/>`).join(''),
  rayures: () => [26, 54, 82, 110].map(y => `<rect x="20" y="${y}" width="70" height="12" fill="#fff"/>`).join(''),
  pois: () => [[38, 30], [64, 46], [40, 66], [64, 88], [46, 110], [80, 124]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff"/>`).join(''),
  coeurs: () => [[40, 32], [62, 60], [38, 86], [66, 112]].map(([x, y]) => `<path transform="translate(${x} ${y})" d="M0 9 C-14 0 -10 -10 -4 -10 C-1 -10 0 -7 0 -5 C0 -7 1 -10 4 -10 C10 -10 14 0 0 9 Z" fill="#fff"/>`).join('')
};
let sockSeq = 0;
export const sockSvg = (color, pattern) => {
  const id = `m01sock${++sockSeq}`;
  const shape = 'M26 8 L74 8 L74 98 Q74 112 88 118 Q104 126 98 144 Q92 158 70 150 L40 140 Q22 132 24 112 Z';
  return `<svg viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="${PALETTE[color]}"/><g clip-path="url(#${id})">${PATTERNS[pattern]()}</g><rect x="24" y="4" width="52" height="16" rx="5" fill="#fff" ${stroke}/><path d="${shape}" fill="none" ${stroke}/></svg>`;
};

const PROVISIONAL_LABEL = (w, h) => `<rect x="${w - 214}" y="${h - 36}" width="206" height="28" rx="14" fill="#ffffffcc"/><text x="${w - 111}" y="${h - 16}" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="700" fill="#7b2471">Image provisoire</text>`;

/* Illustration provisoire d'introduction : chambre en désordre (Mila est
   ajoutée par-dessus avec son image validée, jamais redessinée). */
export const introProvisionalSvg = () => `<svg viewBox="0 0 720 400" aria-label="Chambre en désordre (image provisoire)"><rect width="720" height="400" fill="#fde7f1"/><rect y="300" width="720" height="100" fill="#e9cdb6"/><rect x="470" y="40" width="150" height="120" rx="8" fill="#bfe6ff" ${stroke}/><path d="M545 40 L545 160 M470 100 L620 100" ${stroke}/><path d="M490 80 q20 -20 40 0 t40 0 M500 130 q20 -20 40 0 t40 0" fill="none" stroke="#7fb3d9" stroke-width="5" stroke-linecap="round"/><g transform="translate(40 150) scale(.9)">${FURNITURE.lit.art}</g><g transform="translate(60 300) rotate(-30) scale(.6)">${OBJECTS.nounours()}</g><g transform="translate(330 320) scale(.55)">${OBJECTS.ballon()}</g><g transform="translate(420 330) rotate(20) scale(.5)">${OBJECTS.voiture(PALETTE.rouge)}</g><g transform="translate(250 220) rotate(-15) scale(.45)">${sockSvg('bleu', 'etoiles').replace('<svg', '<svg width="120" height="160"')}</g><g transform="translate(600 300) rotate(40) scale(.45)">${sockSvg('jaune', 'pois').replace('<svg', '<svg width="120" height="160"')}</g>${PROVISIONAL_LABEL(720, 400)}</svg>`;

/* Illustration provisoire du puzzle (720 × 400) : chambre rangée. */
export const puzzleProvisionalSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 400" width="720" height="400"><rect width="720" height="400" fill="#fff4d6"/><rect y="300" width="720" height="100" fill="#f2c9a0"/><circle cx="610" cy="80" r="46" fill="#ffd54f"/><rect x="40" y="70" width="250" height="14" rx="4" fill="#a86f3d"/>${[0.5, 0.7, 0.85, 1].map((s, i) => `<g transform="translate(${50 + i * 60} ${70 - 60 * s}) scale(${0.6 * s})">${OBJECTS.nounours()}</g>`).join('')}<g transform="translate(330 120) scale(.9)">${FURNITURE.lit.art}<g transform="translate(150 40) scale(.6)">${OBJECTS.chat()}</g></g>${['rouge', 'bleu', 'jaune'].map((c, i) => `<g transform="translate(${40 + i * 95} 280) scale(.55)">${chestSvg(c, true).replace(/<\/?svg[^>]*>/g, '')}</g>`).join('')}<path d="M330 40 L560 40" stroke="${INK}" stroke-width="3"/>${[['bleu', 'etoiles'], ['bleu', 'etoiles'], ['rouge', 'pois'], ['rouge', 'pois']].map(([c, p], i) => `<g transform="translate(${340 + i * 52} 36) scale(.35)">${sockSvg(c, p).replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>')}</g>`).join('')}${PROVISIONAL_LABEL(720, 400)}</svg>`;

const dataUri = svg => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
export const m01PuzzleImage = () => M01_ASSET_FILES.puzzle || dataUri(puzzleProvisionalSvg());
export const m01IntroIsProvisional = () => !M01_ASSET_FILES.introduction;
