// Un décor par défi dans les missions 7 à 12 : deux défis d'une même mission ne se
// ressemblent jamais, même quand leur jeu est proche (demande du créateur).

const K = 'stroke="#172945" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const svg = (name, box, art) => `<svg class="syl-art ${name}" viewBox="${box}" aria-hidden="true">${art}</svg>`;
const LOCO = svg('syl-loco', '0 0 190 190', `<path d="M8 26h74v124H8z" fill="#e5484d" ${K}/><path d="M22 42h46v40H22z" fill="#d5effb" ${K}/><path d="M0 14h92v14H0z" fill="#a52a33" ${K}/><path d="M82 82h70q24 0 24 34t-24 34H82z" fill="#4aa3ee" ${K}/><path d="M122 82V48h-10V32h40v16h-10v34z" fill="#39414f" ${K}/><path d="M164 150h24l-14-26" fill="#ffd84a" ${K}/><circle cx="46" cy="154" r="28" fill="#39414f" ${K}/><circle cx="46" cy="154" r="9" fill="#ffd84a"/><circle cx="110" cy="162" r="20" fill="#39414f" ${K}/><circle cx="152" cy="162" r="20" fill="#39414f" ${K}/><g fill="#fff" stroke="#a7b8cb" stroke-width="4"><circle cx="146" cy="16" r="11"/><circle cx="166" cy="6" r="6"/></g>`);
const TAIL = svg('syl-rocket-tail', '0 0 120 160', `<path d="M58 44Q-24 80 58 116Z" fill="#ff9f1c" ${K}/><path d="M58 60Q10 80 58 100Z" fill="#ffe36b"/><path d="M117 30Q66 14 52 2 50 34 78 48M117 130Q66 146 52 158 50 126 78 112" fill="#e5383b" ${K}/><path d="M117 24H76Q54 80 76 136H117Z" fill="#8a97ab" ${K}/>`);
const NOSE = svg('syl-rocket-nose', '0 0 120 160', `<path d="M3 24Q90 34 116 80 90 126 3 136Z" fill="#e5383b" ${K}/><path d="M20 48q34 6 54 20" fill="none" stroke="#ff9a94" stroke-width="8" stroke-linecap="round"/>`);
const POT = svg('syl-pot', '0 0 560 260', `<path d="M28 88H4v44h36M532 88h24v44h-36" fill="none" stroke="#172945" stroke-width="22" stroke-linejoin="round"/><path d="M28 88H4v44h36M532 88h24v44h-36" fill="none" stroke="#7d8aa0" stroke-width="10" stroke-linejoin="round"/><path d="M26 60H534L504 226Q500 252 470 252H90Q60 252 56 226Z" fill="#62728a" ${K}/><path d="M58 110l18 104" stroke="#93a3ba" stroke-width="14" stroke-linecap="round"/><ellipse cx="280" cy="60" rx="256" ry="42" fill="#465469" ${K}/><ellipse cx="280" cy="64" rx="228" ry="30" fill="#f08a3c" ${K}/><g fill="#ffc078"><circle cx="90" cy="60" r="9"/><circle cx="468" cy="66" r="11"/><circle cx="278" cy="78" r="8"/></g>`);
const KNOBS = '<span class="syl-knobs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';

const SUB = svg('syl-sub', '0 0 620 250', `<path d="M270 62V22h96v40" fill="#ffd23f" ${K}/><path d="M318 22V6h40" fill="none" ${K}/><path d="M36 148H8M8 104v88" ${K} fill="none"/><path d="M36 148Q46 56 190 56H430Q590 60 596 148 590 236 430 240H190Q46 240 36 148Z" fill="#ffd23f" ${K}/><path d="M46 178Q74 236 190 238H430Q570 236 590 178Z" fill="#e39a1c"/><path d="M36 148Q46 56 190 56H430Q590 60 596 148 590 236 430 240H190Q46 240 36 148Z" fill="none" ${K}/><path d="M592 124h26v50h-26" fill="#8a97ab" ${K}/>`);

/* Lecture à voix haute : trois objets, un par mot, qui réagissent quand il est lu. */
const signal = lit => svg(`syl-signal ${lit ? 'lit' : ''}`, '0 0 90 130', `<path d="M45 0v20" ${K}/><rect x="17" y="18" width="56" height="106" rx="18" fill="#2f3b52" ${K}/><circle cx="45" cy="48" r="18" fill="${lit ? '#6b2a31' : '#ff5a55'}" ${K}/><circle cx="45" cy="94" r="18" fill="${lit ? '#4ee07f' : '#24563a'}" ${K}/>`);
const DISHES = [
  '<ellipse cx="70" cy="86" rx="40" ry="14" fill="#e0a052"/><path d="M34 84Q70 46 106 84Z" fill="#ffd84a" stroke="#172945" stroke-width="5"/><g fill="#e5383b"><circle cx="60" cy="74" r="6"/><circle cx="80" cy="76" r="6"/></g>',
  '<path d="M30 78q40-46 80 0-40 26-80 0Z" fill="#ffe08a" stroke="#172945" stroke-width="5"/><path d="M46 76q12-22 24-6t24-4" fill="none" stroke="#d99a1c" stroke-width="5"/><circle cx="70" cy="54" r="10" fill="#b5522f" stroke="#172945" stroke-width="5"/>',
  '<path d="M44 88l6-26h40l6 26z" fill="#c98a4b" stroke="#172945" stroke-width="5"/><path d="M42 64q-2-30 28-30t28 30Z" fill="#ff9fc8" stroke="#172945" stroke-width="5"/><circle cx="70" cy="30" r="8" fill="#e5383b" stroke="#172945" stroke-width="5"/>',
];
const cloche = (lit, i) => svg(`syl-cloche ${lit ? 'lit' : ''}`, '0 0 140 120', `<ellipse cx="70" cy="98" rx="64" ry="15" fill="#fff" ${K}/>${lit ? DISHES[i] : `<path d="M18 94Q18 34 70 34T122 94Z" fill="#c4cedb" ${K}/><circle cx="70" cy="26" r="9" fill="#ffd84a" ${K}/><path d="M36 82Q38 54 62 48" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`}`);
const launch = lit => { const n = lit.filter(Boolean).length; return `<div class="syl-launch" style="--step:${n}">${svg('syl-stages', '0 0 60 150', lit.map((on, i) => `<circle cx="30" cy="${128 - i * 50}" r="19" fill="${on ? '#4ee07f' : '#43518f'}" ${K}/>`).join(''))}${svg('syl-liftoff', '0 0 90 170', `<path d="M27 122Q45 ${n ? 176 : 122} 63 122Z" fill="#ff9f1c" ${K}/><path d="M22 84 4 128l22-8M68 84l18 44-22-8" fill="#e5383b" ${K}/><path d="M45 6Q84 50 66 122H24Q6 50 45 6Z" fill="#ffd23f" ${K}/><path d="M45 6Q64 26 70 50H20Q26 26 45 6Z" fill="#e5383b" ${K}/><circle cx="45" cy="76" r="13" fill="#a9e0f7" ${K}/>`)}</div>`; };
const READ = { 7: lit => `<div class="syl-row">${lit.map(signal).join('')}</div>`, 8: lit => `<div class="syl-row">${lit.map(cloche).join('')}</div>`, 9: launch };

export const missionOf = item => Number(item.id.slice(1, 3));
/* Les deux syllabes dans leur décor : billet, train, fusée, marmite ou tableau de bord. */
export function syllableSet(item, blocks) {
  const key = `${missionOf(item)}-${item.kind}`, [before, after] = { '7-build': ['', LOCO], '9-build': [TAIL, NOSE], '8-change': [POT, ''], '9-change': ['', KNOBS], '11-build': [SUB, ''] }[key] || ['', ''];
  return `<div class="syl-set syl-set-${key}">${before}${blocks}${after}</div>`;
}
/* Prénoms : le personnage du moment est au premier plan. Images du créateur. */
const portraits = (item, session) => `<div class="syl-faces">${session.questions.map((_, i) => `<span class="syl-face ${i === session.itemIndex || session.questions.length === 1 ? 'now' : ''} ${session.lit[i] ? 'lit' : ''}"><img src="./consolidation/perso-${missionOf(item)}-${i + 1}.webp" alt=""/></span>`).join('')}</div>`;
export const readingDecor = (item, session) => item.kind === 'names' ? portraits(item, session) : READ[missionOf(item)](session.questions.map((_, i) => !!session.lit[i]));
/* Le loup et son cri. Le modèle OU n'est montré qu'à la première question. */
export const soundDecor = (item, session) => `<div class="syl-howl"><span class="syl-face now ${session.lit[session.itemIndex] ? 'lit' : ''}"><img src="./consolidation/perso-12-1.webp" alt=""/></span>${item.model && !session.feedback ? '<span class="syl-model"><b class="case-text">O</b><i>+</i><b class="case-text">U</b><i>➜</i><b class="case-text">OU</b></span>' : ''}</div>`;
