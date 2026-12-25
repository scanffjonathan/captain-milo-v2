// Dessin des questions des missions 7, 8 et 9, et textes de l'adulte. Une même mécanique
// change de décor selon la mission : wagons, assiettes ou planètes (`syllable.css`).
import { stadiumImageArt } from './stadium-game.mjs';
import { objectArt } from './park-view.mjs';
import { esc, soundOf } from './park-help.mjs';
import { compareHtml } from './error-help.mjs';
import { oralJudgeHtml } from './autonomy.mjs';
import { splitWord, NEW_IMAGES } from './syllable-missions.mjs';

const lower = value => String(value).toLowerCase();
const off = flag => flag ? 'disabled' : '';
const text = value => `<span class="case-text">${esc(value)}</span>`;
const PARK = ['tutu', 'tipi', 'tatami', 'radar', 'vis', 'radis'];
export const wordArt = name => NEW_IMAGES.includes(name) ? `<img class="park-object" src="./consolidation/${name}.webp" alt=""/>` : PARK.includes(name) ? objectArt(name) : stadiumImageArt(name);
const slowly = word => word.length < 3 ? `${[...word].map(soundOf).join('… ')}… ${lower(word)}` : `${splitWord(word).map(lower).join('… ')}… ${lower(word)}`;

/* Petits personnages dessinés par le code : ils tiennent la pancarte à lire. */
const FRIENDS = [
  ['#5aa9f2', '<circle cx="60" cy="52" r="17" fill="#fff" stroke="#172945" stroke-width="5"/><circle cx="60" cy="54" r="7" fill="#172945"/>', '<path d="M38 24 32 6M82 24 88 6" />'],
  ['#6cc66a', '<g fill="#fff" stroke="#172945" stroke-width="4"><circle cx="44" cy="52" r="12"/><circle cx="76" cy="52" r="12"/></g><circle cx="45" cy="54" r="5"/><circle cx="75" cy="54" r="5"/>', '<path d="M34 26 24 6l22 12M86 26 96 6 74 18" fill="#ffe08a"/>'],
  ['#ff9f43', '<circle cx="44" cy="54" r="7"/><circle cx="76" cy="54" r="7"/>', '<path d="M30 28 22 12l16 8 6-14 12 12 6-14 8 14 12-10 2 14 14-4-8 14" fill="#ff9f43"/>'],
];
/* Mission 9 : les extraterrestres de ses images. */
const stalk = (x, y) => `<path d="M60 34 ${x} ${y}"/><g fill="#fff"><circle cx="${x}" cy="${y}" r="13"/></g><circle cx="${x}" cy="${y + 2}" r="4" fill="#172945"/>`;
const ALIENS = [
  ['#a56fd0', '', `${stalk(26, 18)}${stalk(94, 18)}${stalk(60, 14)}`],
  ['#7ac943', FRIENDS[1][1], '<path d="M40 24 28 8M80 24 92 8"/><g fill="#7ac943"><circle cx="27" cy="8" r="7"/><circle cx="93" cy="8" r="7"/></g>'],
  ['#ee6d9f', FRIENDS[1][1], '<path d="M20 100Q2 126 24 124T40 112Q44 132 60 124T80 112Q92 132 104 122T100 100" fill="#ee6d9f"/>'],
];
const friend = (i, lit, cast = FRIENDS) => { const [color, eyes, top] = cast[i % 3]; return `<svg class="syl-friend ${lit ? 'lit' : ''}" viewBox="0 0 120 130" aria-hidden="true"><g stroke="#172945" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none">${top}</g><path d="M60 18C94 18 106 46 106 78s-14 46-46 46-46-14-46-46S26 18 60 18Z" fill="${color}" stroke="#172945" stroke-width="5"/>${eyes}<path d="${lit ? 'M38 82Q60 108 82 82Z' : 'M46 90q14 8 28 0'}" fill="${lit ? '#8c2338' : 'none'}" stroke="#172945" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`; };

/* Une syllabe sur son support : wagon, assiette ou planète. */
const holder = (code, { state = '', attribute = '', disabled = false, label = '', i = 0 } = {}) => `<button class="syl-block syl-tone-${i % 4} ${state} ${code ? '' : 'empty'}" ${attribute} ${label ? `aria-label="${esc(label)}"` : ''} ${off(disabled)}>${code ? text(code) : '<b aria-hidden="true">?</b>'}</button>`;
const choices = (options, input, done, className = '') => `<div class="syl-choices ${className}">${options.map((code, i) => { const used = input.held === i || input.slots.includes(i); return `<button class="syl-tile ${input.held === i ? 'selected' : ''}" data-syl-tile="${i}" aria-pressed="${used}" ${off(done || input.slots.includes(i))}>${text(code)}</button>`; }).join('')}</div>`;

function missingView(item, { input }, done) {
  const parts = splitWord(item.word), chosen = item.options[input.held];
  const blocks = parts.map((code, i) => i !== item.hole ? holder(code, { disabled: true, i }) : holder(done ? item.answer : chosen, { state: done ? 'good' : 'hole', disabled: true, i, label: chosen ? `Place choisie : ${chosen}` : 'Place vide' })).join('');
  return `<p class="child-copy">Quelle syllabe manque ?</p><div class="syl-train">${blocks}</div>${done ? '' : choices(item.options, input, done)}`;
}
function buildView(item, { input, feedback }, done) {
  const blocks = item.path.map((code, i) => { const given = done ? feedback.response[i] : item.options[input.slots[i]]; return holder(given, { state: done ? given === code ? 'good' : 'wrong' : given ? 'placed' : 'hole', disabled: done || !given, attribute: `data-syl-unplace="${i}"`, label: given ? `Retirer ${given}` : `Place ${i + 1}`, i }); }).join('');
  return `<p class="child-copy">Écris le mot avec deux syllabes.</p><div class="syl-train">${blocks}</div>${done ? '' : choices(item.options, input, done)}`;
}
function changeView(item, { input, feedback }, done) {
  const from = splitWord(item.from), shown = done ? feedback.response : changedParts(item, input);
  const blocks = shown.map((code, i) => holder(code, { state: done ? code === item.path[i] ? 'good' : 'wrong' : code !== from[i] ? 'placed' : 'target', disabled: done, attribute: `data-syl-slot="${i}"`, i })).join('');
  return `<p class="child-copy">Change une seule syllabe.</p><div class="syl-train">${blocks}</div>${done ? '' : choices(item.options, input, done)}`;
}
export const changedParts = (item, input) => splitWord(item.from).map((code, i) => input.changed?.at === i ? item.options[input.changed.tile] : code);

function readView(item, session, done) {
  const named = item.kind === 'names', crowd = session.questions.map((_, i) => friend(i, session.lit[i], item.id.startsWith('M09') ? ALIENS : FRIENDS)).join('');
  return `<div class="syl-crowd">${crowd}</div><div class="park-sign syl-sign ${item.text.length < 3 ? '' : 'park-sign-medium'}">${text(item.text)}</div><p class="child-copy">${named ? 'Lis ce prénom.' : item.syllable ? 'Lis cette syllabe.' : 'Lis ce mot.'}</p>${done ? '' : oralJudgeHtml('syl', session.retrying)}`;
}
const card = (name, { state, chosen, done, extra = '', attribute }) => `<button class="word-card park-card ${state}" ${attribute} aria-label="${esc(name)}" aria-pressed="${chosen}" ${off(done)}>${extra}${wordArt(name)}${done ? `<b class="shown-word case-text">${esc(name.toUpperCase())}</b>` : ''}</button>`;
function imageView(item, { input, feedback }, done) {
  const picked = done ? feedback.response : input.chosen[0];
  return `<div class="park-sign syl-word">${text(item.word)}</div><p class="child-copy">Lis le mot et choisis l’image.</p><div class="syl-images syl-images-${item.images.length}">${item.images.map(name => card(name, { state: done ? name === item.answer ? 'good' : name === picked ? 'wrong' : '' : name === picked ? 'selected' : '', chosen: name === picked, done, attribute: `data-syl-image="${esc(name)}"` })).join('')}</div>`;
}
function pickView(item, { input, feedback }, done) {
  const picked = done ? feedback.response : input.chosen[0];
  return `<p class="child-copy">Écoute, puis choisis le mot écrit.</p><div class="syl-orders">${item.options.map((word, i) => `<button class="syl-order syl-tone-${i % 4} ${done ? word === item.word ? 'good' : word === picked ? 'wrong' : '' : word === picked ? 'selected' : ''}" data-syl-pick="${esc(word)}" aria-pressed="${word === picked}" ${off(done)}>${text(word)}</button>`).join('')}</div>`;
}
/* Relier : toucher un mot, puis son image. Le numéro du mot s'affiche sur l'image. */
function matchView(item, { input, feedback }, done) {
  const pairs = done ? feedback.response : input.pairs, at = name => item.words.findIndex(word => pairs[word] === name);
  const words = item.words.map((word, i) => `<button class="syl-order syl-tone-${i} ${done ? pairs[word] === lower(word) ? 'good' : 'wrong' : input.held === word ? 'selected' : pairs[word] ? 'linked' : ''}" data-syl-word="${esc(word)}" aria-pressed="${input.held === word}" ${off(done)}><i class="syl-number">${i + 1}</i>${text(word)}</button>`).join('');
  const images = item.images.map(name => { const i = at(name), wanted = item.words.findIndex(word => lower(word) === name), n = done ? wanted : i; return card(name, { state: done ? i >= 0 ? i === wanted ? 'good' : 'wrong' : '' : i >= 0 ? 'selected' : '', chosen: i >= 0, done, attribute: `data-syl-link="${esc(name)}"`, extra: n >= 0 ? `<i class="syl-number syl-tone-${n}">${n + 1}</i>` : '' }); }).join('');
  return `<p class="child-copy">Touche un mot, puis son image.</p><div class="syl-match"><div class="syl-words">${words}</div><div class="syl-images syl-images-${item.images.length}">${images}</div></div>`;
}
const VIEWS = { missing: missingView, build: buildView, change: changeView, read: readView, names: readView, image: imageView, pick: pickView, match: matchView };
/* Le mot entier écrit après une réussite, ou après le second essai : à relire ensemble. */
const found = item => `<div class="park-found">${splitWord(item.word).map(text).join('<i>+</i>')}<i>➜</i><b class="case-text">${esc(item.word)}</b></div>`;
export const showsWord = (item, feedback) => ['missing', 'build', 'change'].includes(item.kind) && !!feedback && (feedback.correct || !!feedback.retried);
export const questionHtml = (item, session, done) => (showsWord(item, session.feedback) ? found(item) : '') + VIEWS[item.kind](item, session, done);

/* Réponse prête à valider, ou null. Une réponse préremplie et inchangée n'est jamais valable. */
export function readyResponse(item, input) {
  if (item.kind === 'missing') return item.options[input.held] || null;
  if (item.kind === 'build') return input.slots.every(tile => tile !== null) ? input.slots.map(tile => item.options[tile]) : null;
  if (item.kind === 'change') return input.changed ? changedParts(item, input) : null;
  if (item.kind === 'match') return item.words.every(word => input.pairs[word]) ? { ...input.pairs } : null;
  return input.chosen[0] || null;
}
export function isRight(item, response) {
  if (item.kind === 'missing' || item.kind === 'image') return response === item.answer;
  if (item.kind === 'match') return item.words.every(word => response[word] === lower(word));
  return item.kind === 'pick' ? response === item.word : response.join() === item.path.join();
}

const MEANINGS = { PITA: 'un petit pain rond', SUMO: 'un lutteur japonais', SAMU: 'l’ambulance qui vient aider', RAVI: 'très content', BOA: 'un très gros serpent', DADA: 'un cheval, pour les petits', LUNA: 'un prénom', MIDI: 'l’heure du déjeuner', LOTO: 'le jeu avec des numéros', POLO: 'un tee-shirt avec un col', SODA: 'une boisson avec des bulles' };
const meaning = word => MEANINGS[word] ? ` (${MEANINGS[word]})` : '';
/* Consigne de l'adulte avant la réponse. */
export function adultNote(item) {
  const letters = item.guided ? [...new Set(targets(item).join('').toLowerCase())] : [];
  const guided = item.guided ? `<b>Avec votre aide.</b> Dites le son des lettres (${letters.map(letter => `${letter.toUpperCase()} : « ${esc(soundOf(letter))} »`).join(', ')}), montrez la réponse, puis laissez l’enfant faire.<br/>` : '';
  const said = `<b>${esc(item.word || '')}</b>`;
  return guided + {
    missing: () => `Dites : « Le mot est ${said}. Quelle syllabe manque ? »${meaning(item.word)}`,
    build: () => `Dites : « Écris le mot ${said}. »${meaning(item.word)}`,
    pick: () => `Dites : « Trouve le mot ${said}. »${meaning(item.word)}`,
    change: () => `Dites : « Il est écrit ${lower(item.from)}. Change une syllabe pour écrire ${said}. »${meaning(item.word)}`,
    image: () => 'Dites : « Lis le mot et choisis l’image. » Vous pouvez nommer toutes les images, sans désigner la réponse.',
    match: () => 'Dites : « Lis chaque mot et trouve son image. » Une image est en trop. Vous pouvez nommer les images, pas les mots.'.replace(' Une image est en trop.', item.images?.length > 3 ? ' Une image est en trop.' : ''),
    names: () => `Dites : « Lis ce prénom. »${item.invented ? ' Il est inventé : l’enfant doit vraiment le déchiffrer.' : ''} Ne le prononcez pas. Si vous cachez une syllabe avec le doigt, choisissez « Lu avec aide ».`,
    read: () => `Dites : « Lis ${item.syllable ? 'cette syllabe' : 'ce mot'}. » Ne ${item.syllable ? 'la' : 'le'} prononcez pas.${item.syllable ? '' : ' Si vous cachez une syllabe avec le doigt, choisissez « Lu avec aide ».'}`,
  }[item.kind]();
}
const targets = item => item.words || [item.word || item.text];
export const rereadNote = item => `Dites : « Relis le mot que tu as écrit. » Montrez les syllabes : « ${slowly(item.word)}. »`;

/* Après une erreur : l'écart pour l'enfant (`html`), la phrase pour l'adulte. */
export function errorNote(item, response) {
  const blocks = word => `<div class="error-compare"><span class="error-chip wanted"><small>Morceau par morceau</small><b>${(word.length < 3 ? [...word] : splitWord(word)).map(esc).join('<i>·</i>')}</b></span></div>`;
  if (item.kind === 'read' || item.kind === 'names') return { html: blocks(item.text), adult: `« Lis chaque morceau, puis tout ensemble : ${slowly(item.text)}. » Ensuite, laissez-le relire seul.` };
  if (item.kind === 'missing') return { html: compareHtml(response, item.answer), adult: `« Avec ${lower(response)}, on lirait ${splitWord(item.word).map((code, i) => lower(i === item.hole ? response : code)).join('')}. On veut ${lower(item.word)} : ${slowly(item.word)}. Quelle lettre change ? »` };
  if (item.kind === 'match') {
    const wrong = item.words.filter(word => response[word] !== lower(word));
    return { html: `<div class="park-list-help"><p>À relire : ${wrong.map(word => `<b>${esc(word)}</b>`).join(', ')}</p></div>`, adult: `« Relis ce mot morceau par morceau : ${slowly(wrong[0])}. » Laissez l’enfant trouver l’image.` };
  }
  if (item.kind === 'image') return { html: compareHtml(response.toUpperCase(), item.word), adult: `« Relis le mot : ${slowly(item.word)}. Tu as choisi ${response}. »` };
  const given = item.kind === 'pick' ? response : response.join('');
  return { html: compareHtml(given, item.word), adult: `« Ici, on lit ${slowly(given)}. On veut ${slowly(item.word)}. Quelle syllabe change ? »` };
}
