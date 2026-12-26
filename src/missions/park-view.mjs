// Dessin des six défis du parc. Chaque fonction reçoit la question, la partie et
// `done` (réponse donnée) ; `locked` empêche de jouer pendant une présentation.
import { esc, sceneCaption, parseScene, sentenceWords } from './park-help.mjs';
import { isFirstMiss, struck, struckParts } from './error-help.mjs';
import { stadiumImageArt } from './stadium-game.mjs';
import { oralJudgeHtml } from './autonomy.mjs';

const ROOT = './mission-06/';
const OWN_ART = new Set(['tutu', 'tipi', 'tatami', 'radar', 'vis', 'radis']);
export const objectArt = name => OWN_ART.has(name) ? `<img class="park-object" src="${ROOT}${name}.webp" alt=""/>` : stadiumImageArt(name);
const ROPE = '<svg class="park-rope" viewBox="0 0 120 70" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="#5b3a12" stroke-width="15"><ellipse cx="60" cy="42" rx="44" ry="18"/><ellipse cx="60" cy="30" rx="38" ry="16"/><path d="M96 34 Q112 44 106 62"/></g><g stroke="#e2b061" stroke-width="9"><ellipse cx="60" cy="42" rx="44" ry="18"/><ellipse cx="60" cy="30" rx="38" ry="16"/><path d="M96 34 Q112 44 106 62"/></g></g></svg>';
const off = flag => flag ? 'disabled' : '';
/* `first` : premier raté, la bonne réponse n'est pas signalée. */
const mark = (expected, chosen, done, first = false) => first ? chosen ? expected ? 'selected' : 'wrong' : '' : done ? expected ? 'good' : chosen ? 'wrong' : '' : chosen ? 'selected' : '';

function pathView(item, { input }, done, locked, feedback) {
  const first = isFirstMiss(feedback);
  const oneByOne = ['S', 'N1'].includes(item.level), next = item.stones.findIndex((_, i) => !input.path[i]), at = next < 0 ? item.stones.length : next;
  const columns = item.stones.map((stones, step) => `<div class="park-step ${!done && step === at ? 'current' : ''}" role="group" aria-label="Pas ${step + 1}">${stones.map(code => `<button class="park-stone ${mark(done && code === item.path[step], input.path[step] === code, done, first)}" data-park-stone="${step}:${esc(code)}" aria-pressed="${input.path[step] === code}" ${off(done || locked || oneByOne && step > at)}><span class="case-text">${first && input.path[step] === code && code !== item.path[step] ? struck(code, item.path[step]) : esc(code)}</span></button>`).join('')}</div>`).join('');
  // Le mot écrit apparaît quand la question est finie.
  const found = done && item.word && (feedback.correct || feedback.retried);
  const top = found ? `<div class="park-found">${item.path.map(code => `<span class="case-text">${esc(code)}</span>`).join('<i>+</i>')}<i>➜</i><b class="case-text">${esc(item.word)}</b></div>` : `<p class="child-copy">${done ? 'Regarde les pierres du chemin.' : 'Écoute le mot et choisis ses pierres.'}</p>`;
  return `${top}<div class="park-path park-steps-${item.stones.length}">${columns}</div>`;
}

export const machineLetters = (item, input) => {
  const size = Math.max(item.from.length, item.target.length);
  return Array.from({ length: size }, (_, i) => input.letters[i] === undefined ? item.from[i] || '' : item.tiles[input.letters[i]]);
};
function machineView(item, { input }, done, locked, feedback) {
  const first = isFirstMiss(feedback), used = Object.values(input.letters), placed = machineLetters(item, input);
  const slots = placed.map((letter, i) => `<button class="park-slot ${input.letters[i] !== undefined ? 'changed' : ''} ${letter ? '' : 'empty'} ${first ? letter && letter !== item.target[i] ? 'wrong' : '' : done && input.letters[i] !== undefined ? letter === item.target[i] ? 'good' : 'wrong' : ''}" data-park-slot="${i}" aria-label="${letter ? `Emplacement ${i + 1} : ${esc(letter)}` : `Emplacement ${i + 1}, vide`}" ${off(done || locked)}><span class="case-text">${first && letter ? struckParts([letter], [item.target[i]]) : esc(letter || '+')}</span></button>`).join('');
  const tiles = item.tiles.map((letter, i) => `<button class="park-tile ${input.held === i ? 'selected' : ''}" data-park-tile="${i}" aria-pressed="${input.held === i}" ${off(done || locked || used.includes(i))}><span class="case-text">${esc(letter)}</span></button>`).join('');
  return `<p class="child-copy">Touche une pièce, puis l’endroit où la poser.</p><div class="park-machine ${done ? feedback.correct ? 'stopped' : 'smoking' : 'running'}"><img src="${ROOT}machine.webp" alt="La machine du Docteur Panne"/><div class="park-panel">${slots}</div><i class="park-smoke" aria-hidden="true"></i></div>${done ? '' : `<div class="park-tiles">${tiles}</div>`}`;
}

function cratesView(item, { input }, done, locked, feedback) {
  const first = isFirstMiss(feedback);
  const crates = item.words.map(word => {
    const out = input.out.includes(word), rope = done && !first && word === item.answer, kept = done && !out;
    return `<button class="park-crate ${out && !rope ? 'out' : ''} ${rope ? 'open good' : kept ? 'wrong' : ''}" data-park-crate="${esc(word)}" aria-pressed="${out}" ${off(done || locked)}><img src="${ROOT}${rope ? 'caisse-ouverte' : 'caisse'}.webp" alt=""/>${rope ? ROPE : ''}<span class="park-label case-text">${esc(word)}</span>${out && !rope ? '<i aria-hidden="true">✕</i>' : ''}</button>`;
  }).join('');
  const last = input.clue + 1 >= item.clues.length;
  return `<p class="child-copy">Écoute l’indice et élimine les caisses impossibles.</p><div class="park-crates park-crates-${item.words.length}">${crates}</div>${done ? '' : `<div class="park-clues"><span>Indice ${input.clue + 1} sur ${item.clues.length}</span>${last ? '' : `<button class="quiet-btn" data-park-clue ${off(locked)}>Indice suivant ➜</button>`}</div>`}`;
}

const listCard = item => `<div class="park-list"><b aria-hidden="true">${item.level === 'S' ? '' : 'Dans le sac'}</b>${item.words.map(word => `<span class="case-text">${esc(word)}</span>`).join('')}</div>`;
function bagView(item, { input }, done, locked, feedback) {
  const first = isFirstMiss(feedback), inside = input.chosen.map(name => `<button class="park-inside" data-park-object="${esc(name)}" aria-label="Retirer du sac : ${esc(name)}" ${off(done || locked)}>${objectArt(name)}</button>`).join('');
  const objects = item.images.map(name => {
    const chosen = input.chosen.includes(name);
    return `<button class="word-card park-card ${mark(done && item.answers.includes(name), chosen, done, first)}" data-park-object="${esc(name)}" aria-label="${esc(name)}" aria-pressed="${chosen}" ${off(done || locked)}>${objectArt(name)}${done && (!first || chosen && !item.answers.includes(name)) ? `<b class="shown-word case-text">${esc(name.toUpperCase())}</b>` : ''}</button>`;
  }).join('');
  return `<p class="child-copy">${item.level === 'S' ? 'Lis ce morceau. Quel objet commence comme cela ?' : 'Lis la liste et remplis le sac.'}</p><div class="park-bag-layout"><div class="park-bag ${done && feedback.correct ? 'closed' : ''}">${listCard(item)}<div class="park-bag-art"><img src="${ROOT}sac.webp" alt="Le sac de Milo"/><div class="park-inside-row">${inside}</div></div></div><div class="park-objects park-objects-${item.images.length}">${objects}</div></div>`;
}

function readView(item, session, done) {
  const lamps = session.questions.map((_, i) => `<img class="${session.lit[i] ? 'lit' : ''}" src="${ROOT}lampe-${session.lit[i] ? 'allumee' : 'eteinte'}.webp" alt="${session.lit[i] ? 'Lampe allumée' : 'Lampe éteinte'}"/>`).join('');
  const size = item.text.length > 9 ? 'long' : item.text.length > 4 ? 'medium' : 'short';
  const judge = done ? '' : oralJudgeHtml('park', session.retrying);
  return `<div class="park-tunnel"><img class="park-shadow" src="./companions/dog/C1.webp" alt=""/><div class="park-lamps">${lamps}</div></div><div class="park-sign park-sign-${size}"><span class="case-text">${esc(item.text)}</span></div><p class="child-copy">Lis la pancarte pour allumer la lampe.</p>${judge}`;
}

const photo = id => `<img src="${ROOT}scene-${id}.webp" alt=""/>`;
/* Description neutre pour les lecteurs d'écran : ce que l'on voit, pas la réponse. */
const sceneAlt = id => { const { who, action, target } = parseScene(id), name = { milo: 'Milo', papi: 'Papi', chien: 'le petit chien' }; return target ? `${name[who]} salit ${name[target]}` : `${name[who]} : ${{ bu: 'boire', lu: 'lire', ri: 'rire' }[action]}`; };
function scenesView(item, { input }, done, locked, feedback) {
  const first = isFirstMiss(feedback), pair = item.kind === 'pair', wide = item.options.some(id => parseScene(id).target);
  const cards = item.options.map(id => {
    const at = input.chosen.indexOf(id), wanted = item.answers.indexOf(id), right = done && (pair ? wanted >= 0 : wanted === 0), chosen = at >= 0;
    const missed = first && chosen && item.answers[at] !== id;
    const state = first ? missed ? 'wrong' : chosen ? 'selected' : '' : done ? right && (!chosen || at === wanted) ? 'good' : chosen ? 'wrong' : '' : chosen ? 'selected' : '';
    return `<button class="park-photo ${state}" data-park-scene="${id}" aria-label="${sceneAlt(id)}" aria-pressed="${chosen}" ${off(done || locked)}>${photo(id)}${pair && (done && !first ? right : chosen) ? `<i class="park-order">${(done && !first ? wanted : at) + 1}</i>` : ''}${done && (!first || missed && !pair) ? `<b class="shown-word case-text">${esc(sceneCaption(id, item.level === 'S'))}</b>` : ''}</button>`;
  }).join('');
  const written = item.text.split(/(?<=\.) /).map(sentence => `<span class="case-text">${esc(sentence)}</span>`).join('');
  return `<div class="park-sentence">${written}</div><p class="child-copy">${item.level === 'S' ? 'Lis ce nom. Qui est-ce ?' : pair ? 'Touche les deux images, dans l’ordre des phrases.' : 'Lis, puis choisis l’image qui raconte la même chose.'}</p><div class="park-album park-album-${item.options.length} ${wide ? 'wide' : ''}">${cards}</div>`;
}
function orderView(item, { input }, done, locked, feedback) {
  const wanted = sentenceWords(item), { length } = wanted, first = isFirstMiss(feedback);
  const line = Array.from({ length }, (_, i) => { const word = item.options[input.chosen[i]], missed = first && word !== wanted[i]; return `<button class="park-word ${word ? missed ? 'wrong' : '' : 'empty'}" data-park-unplace="${i}" ${off(done || locked || !word)}><span class="case-text">${missed ? `<s>${esc(word)}</s>` : esc(word || ' ')}</span></button>`; }).join('');
  const words = item.options.map((word, i) => `<button class="park-word" data-park-word="${i}" ${off(done || locked || input.chosen.includes(i))}><span class="case-text">${esc(word)}</span></button>`).join('');
  return `<p class="child-copy">Regarde l’image. Remets les mots dans l’ordre.</p><div class="park-photo park-shown">${photo(item.answers[0])}</div><div class="park-line">${line}<b>.</b></div>${done ? '' : `<div class="park-words">${words}</div>`}`;
}

export function challengeHtml(item, session, { done, locked }) {
  const draw = item.stones ? pathView : item.tiles ? machineView : item.clues ? cratesView : item.images ? bagView : !item.options ? readView : item.kind === 'order' ? orderView : scenesView;
  return draw(item, session, done, locked, session.feedback);
}

/* Réponse prête à valider, ou null tant qu'il n'y a rien à valider. */
export function readyResponse(item, input) {
  if (item.stones) return item.stones.every((_, i) => input.path[i]) ? [...input.path] : null;
  if (item.tiles) return Object.keys(input.letters).length ? machineLetters(item, input).filter(Boolean) : null;
  if (item.clues) { const left = item.words.filter(word => !input.out.includes(word)); return left.length === 1 && input.clue + 1 >= item.clues.length ? left[0] : null; }
  if (item.images) return input.chosen.length ? [...input.chosen] : null;
  if (!item.options) return null;
  if (item.kind === 'order') return input.chosen.length === item.text.replace('.', '').split(' ').length ? input.chosen.map(i => item.options[i]) : null;
  return input.chosen.length === item.answers.length ? [...input.chosen] : null;
}
export function isRight(item, response) {
  if (item.stones) return response.join() === item.path.join();
  if (item.tiles) return response.join('') === item.target;
  if (item.clues) return response === item.answer;
  if (item.images) return [...response].sort().join() === [...item.answers].sort().join();
  return item.kind === 'order' ? `${response.join(' ')}.` === item.text : response.join() === item.answers.join();
}

/* Démonstrations hors score, une seule fois. */
export function demoHtml(kind) {
  const [title, art, adult] = kind === 'final'
    ? ['Un son de plus à la fin', '<b class="case-text">SU</b><i>+</i><b class="case-text">R</b><i>=</i><b class="case-text">SUR</b>', 'Montrez et lisez : « ssss… uuu… su. J’ajoute rrrr. su… rrrr… sur. » Faites-le redire une fois. Rien n’est noté.']
    : ['Lire une phrase', '<b class="case-text">PAPA A RI.</b>', 'Suivez les mots du doigt en lisant : « papa… a… ri. Papa a ri. » Le point dit que la phrase est finie. Rien n’est noté.'];
  return `<div class="park-demo"><p class="child-copy">${title}</p><div class="park-demo-art">${art}</div><details class="parent-note" open><summary>Pour l’adulte</summary><p>${adult}</p></details><button class="primary" data-park-demo>C’est montré ✓</button></div>`;
}
