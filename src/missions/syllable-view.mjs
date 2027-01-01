// Dessin des questions des missions 7 à 15, et textes de l'adulte. Une même mécanique
// change de décor à chaque défi (`syllable-scenes.mjs`, `syllable.css`).
import { stadiumImageArt } from './stadium-game.mjs';
import { objectArt } from './park-view.mjs';
import { esc, soundOf } from './park-help.mjs';
import { compareHtml, isFirstMiss, struck, struckParts, struckChip, HINTS } from './error-help.mjs';
import { oralJudgeHtml } from './autonomy.mjs';
import { syllableSet, readingDecor, soundDecor, missionOf } from './syllable-scenes.mjs';
import { splitWord, NEW_IMAGES, imageFile } from './syllable-missions.mjs';

const lower = value => String(value).toLowerCase();
const off = flag => flag ? 'disabled' : '';
const text = value => `<span class="case-text">${esc(value)}</span>`;
const PARK = ['tutu', 'tipi', 'tatami', 'radar', 'vis', 'radis'];
export const wordArt = name => NEW_IMAGES.includes(name) ? `<img class="park-object" src="./consolidation/${imageFile(name)}" alt=""/>` : PARK.includes(name) ? objectArt(name) : stadiumImageArt(name);
const slowly = word => word.length < 3 ? `${[...word].map(soundOf).join('… ')}… ${lower(word)}` : `${splitWord(word).map(lower).join('… ')}… ${lower(word)}`;

/* Une syllabe sur son support : wagon, assiette ou planète. */
const holder = (code, { state = '', attribute = '', disabled = false, label = '', i = 0, html = null } = {}) => `<button class="syl-block syl-tone-${i % 4} ${state} ${code ? '' : 'empty'}" ${attribute} ${label ? `aria-label="${esc(label)}"` : ''} ${off(disabled)}>${html ? `<span class="case-text"><span>${html}</span></span>` : code ? text(code) : '<b aria-hidden="true">?</b>'}</button>`;
const choices = (options, input, done, className = '') => `<div class="syl-choices ${className}">${options.map((code, i) => { const used = input.held === i || input.slots.includes(i); return `<button class="syl-tile ${input.held === i ? 'selected' : ''}" data-syl-tile="${i}" aria-pressed="${used}" ${off(done || input.slots.includes(i))}>${text(code)}</button>`; }).join('')}</div>`;

/* Premier raté : lettres fausses barrées sur le support, sans rien montrer d'autre. */
const struckOn = (first, given, wanted) => first && given !== wanted ? struck(given, wanted) : null;
function missingView(item, { input, feedback }, done) {
  const first = isFirstMiss(feedback);
  const parts = splitWord(item.word), chosen = item.options[input.held];
  const blocks = parts.map((code, i) => i !== item.hole ? holder(code, { disabled: true, i }) : holder(first ? feedback.response : done ? item.answer : chosen, { html: struckOn(first, feedback?.response, item.answer), state: first ? 'wrong' : done ? 'good' : 'hole', disabled: true, i, label: chosen ? `Place choisie : ${chosen}` : 'Place vide' })).join('');
  return `<p class="child-copy">Quelle syllabe manque ?</p>${syllableSet(item, blocks)}${done ? '' : choices(item.options, input, done)}`;
}
function buildView(item, { input, feedback }, done) {
  const first = isFirstMiss(feedback);
  const blocks = item.path.map((code, i) => { const given = done ? feedback.response[i] : item.options[input.slots[i]]; return holder(given, { html: struckOn(first, given, code), state: done ? given === code ? first ? 'placed' : 'good' : 'wrong' : given ? 'placed' : 'hole', disabled: done || !given, attribute: `data-syl-unplace="${i}"`, label: given ? `Retirer ${given}` : `Place ${i + 1}`, i }); }).join('');
  return `<p class="child-copy">Écris le mot avec deux syllabes.</p>${syllableSet(item, blocks)}${done ? '' : choices(item.options, input, done)}`;
}
function changeView(item, { input, feedback }, done) {
  const first = isFirstMiss(feedback), from = splitWord(item.from), shown = done ? feedback.response : changedParts(item, input);
  const blocks = shown.map((code, i) => holder(code, { html: struckOn(first, code, item.path[i]), state: done ? code === item.path[i] ? first ? '' : 'good' : 'wrong' : code !== from[i] ? 'placed' : 'target', disabled: done, attribute: `data-syl-slot="${i}"`, i })).join('');
  return `<p class="child-copy">Change une seule syllabe.</p>${syllableSet(item, blocks)}${done ? '' : choices(item.options, input, done)}`;
}
export const changedParts = (item, input) => splitWord(item.from).map((code, i) => input.changed?.at === i ? item.options[input.changed.tile] : code);

function readView(item, session, done) {
  const named = item.kind === 'names';
  return `${readingDecor(item, session)}<div class="park-sign syl-sign ${item.text.length < 3 ? '' : 'park-sign-medium'}">${text(item.text)}</div><p class="child-copy">${item.syllable ? 'Lis cette syllabe.' : named ? 'Lis ce prénom.' : 'Lis ce mot.'}</p>${done ? '' : oralJudgeHtml('syl', session.retrying)}`;
}
/* Deux mots proches : l'enfant lit les deux, l'adulte juge l'ensemble. */
function duoView(item, session, done) {
  return `<p class="child-copy">${item.words.length > 1 ? 'Lis les deux mots.' : 'Lis ce mot.'}</p><div class="syl-duo ${session.lit[session.itemIndex] ? 'lit' : ''}">${item.words.map(word => `<div class="syl-twin">${text(word)}</div>`).join('')}</div>${done ? '' : oralJudgeHtml('syl', session.retrying)}`;
}
const card = (name, { state, chosen, done, extra = '', attribute, named = done }) => `<button class="word-card park-card ${state}" ${attribute} aria-label="${esc(name)}" aria-pressed="${chosen}" ${off(done)}>${extra}${wordArt(name)}${named ? `<b class="shown-word case-text">${esc(name.toUpperCase())}</b>` : ''}</button>`;
function imageView(item, { input, feedback }, done) {
  const first = isFirstMiss(feedback);
  const picked = done ? feedback.response : input.chosen[0];
  return `<div class="park-sign syl-word">${text(item.word)}</div><p class="child-copy">Lis le mot et choisis l’image.</p><div class="syl-images syl-images-${item.images.length}">${item.images.map(name => card(name, { state: done ? name === item.answer ? first ? '' : 'good' : name === picked ? 'wrong' : '' : name === picked ? 'selected' : '', chosen: name === picked, done, named: done && (!first || name === picked), attribute: `data-syl-image="${esc(name)}"` })).join('')}</div>`;
}
function orders(item, { input, feedback }, done, wanted) {
  const first = isFirstMiss(feedback), picked = done ? feedback.response : input.chosen[0];
  return `<div class="syl-orders syl-orders-${item.options.length}">${item.options.map((word, i) => `<button class="syl-order syl-tone-${i % 4} ${done ? word === wanted ? first ? '' : 'good' : word === picked ? 'wrong' : '' : word === picked ? 'selected' : ''}" data-syl-pick="${esc(word)}" aria-pressed="${word === picked}" ${off(done)}>${first && word === picked ? `<span class="case-text">${struck(word, wanted)}</span>` : text(word)}</button>`).join('')}</div>`;
}
const pickView = (item, session, done) => `<p class="child-copy">Écoute, puis choisis le mot écrit.</p>${orders(item, session, done, item.word)}`;
/* L'image est donnée, l'enfant cherche son mot parmi des mots proches. */
const labelView = (item, session, done) => `<p class="child-copy">Trouve le mot de l’image.</p><div class="syl-label"><div class="syl-picture">${wordArt(lower(item.word))}</div>${orders(item, session, done, item.word)}</div>`;
/* Son OU : la première question montre le modèle (`model`), les suivantes non. */
const soundView = (item, session, done) => `${soundDecor(item, session)}<p class="child-copy">Écoute, puis choisis la syllabe.</p>${orders(item, session, done, item.answer)}`;
/* Relier : toucher un mot, puis son image. Le numéro du mot s'affiche sur l'image. */
function matchView(item, { input, feedback }, done) {
  const first = isFirstMiss(feedback), pairs = done ? feedback.response : input.pairs, at = name => item.words.findIndex(word => pairs[word] === name);
  const words = item.words.map((word, i) => `<button class="syl-order syl-tone-${i} ${done ? pairs[word] === lower(word) ? first ? 'linked' : 'good' : 'wrong' : input.held === word ? 'selected' : pairs[word] ? 'linked' : ''}" data-syl-word="${esc(word)}" aria-pressed="${input.held === word}" ${off(done)}><i class="syl-number">${i + 1}</i>${text(word)}</button>`).join('');
  const images = item.images.map(name => { const i = at(name), wanted = item.words.findIndex(word => lower(word) === name), n = done && !first ? wanted : i; return card(name, { state: done ? i >= 0 ? i === wanted ? first ? 'selected' : 'good' : 'wrong' : '' : i >= 0 ? 'selected' : '', chosen: i >= 0, done, named: done && !first, attribute: `data-syl-link="${esc(name)}"`, extra: n >= 0 ? `<i class="syl-number syl-tone-${n}">${n + 1}</i>` : '' }); }).join('');
  return `<p class="child-copy">Touche un mot, puis son image.</p><div class="syl-match"><div class="syl-words">${words}</div><div class="syl-images syl-images-${item.images.length}">${images}</div></div>`;
}
const VIEWS = { missing: missingView, build: buildView, change: changeView, read: readView, names: readView, image: imageView, pick: pickView, match: matchView, duo: duoView, label: labelView, sound: soundView };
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
  if (['missing', 'image', 'sound'].includes(item.kind)) return response === item.answer;
  if (item.kind === 'match') return item.words.every(word => response[word] === lower(word));
  return ['pick', 'label'].includes(item.kind) ? response === item.word : response.join() === item.path.join();
}

const MEANINGS = { PITA: 'un petit pain rond', SUMO: 'un lutteur japonais', SAMU: 'l’ambulance qui vient aider', RAVI: 'très content', BOA: 'un très gros serpent', DADA: 'un cheval, pour les petits', LUNA: 'un prénom', MIDI: 'l’heure du déjeuner', LOTO: 'le jeu avec des numéros', POLO: 'un tee-shirt avec un col', SODA: 'une boisson avec des bulles', DODU: 'bien rond', POLI: 'qui dit bonjour et merci', PUNI: 'qui a fait une bêtise', LUDO: 'un prénom', TATOU: 'un animal avec une carapace', MATOU: 'un gros chat', MINOU: 'un petit chat', FILOU: 'un petit coquin', LOULOU: 'un petit nom gentil', NOUNOU: 'la dame qui garde les enfants', JOUJOU: 'un jouet', ZÉBU: 'une vache avec une bosse', ZÉRO: 'le chiffre', ZOÉ: 'un prénom', NOÉ: 'un prénom', PANÉ: 'comme le poisson pané', FANÉ: 'comme une fleur qui a séché', DÉFI: 'un jeu difficile à réussir', SALÉ: 'avec du sel', RATÉ: 'pas réussi', JOUÉ: 'comme « j’ai joué »', ROULÉ: 'comme « le ballon a roulé »', LOUPÉ: 'raté', BOUDÉ: 'comme « il a boudé »', NOUÉ: 'comme un lacet noué', VOULU: 'comme « j’ai voulu »', MÉROU: 'un gros poisson', ZOULOU: 'un peuple d’Afrique', VOLÉ: 'comme « l’oiseau a volé »' };
const meaning = word => MEANINGS[word] ? ` (${MEANINGS[word]})` : '';
/* Consigne de l'adulte avant la réponse. */
export function adultNote(item) {
  const letters = item.guided ? [...new Set(targets(item).join('').toLowerCase().match(/ou|./g))] : [];
  const guided = item.guided ? `<b>Avec votre aide.</b> Dites le son des lettres (${letters.map(letter => `${letter.toUpperCase()} : « ${letter === 'ou' ? 'ouuu' : esc(soundOf(letter))} »`).join(', ')}), montrez la réponse, puis laissez l’enfant faire.<br/>` : '';
  const said = `<b>${esc(item.word || '')}</b>`;
  return guided + {
    missing: () => `Dites : « Le mot est ${said}. Quelle syllabe manque ? »${meaning(item.word)}`,
    build: () => `Dites : « Écris le mot ${said}. »${meaning(item.word)}`,
    pick: () => `Dites : « Trouve le mot ${said}. »${meaning(item.word)}`,
    change: () => `Dites : « Il est écrit ${lower(item.from)}. Change une syllabe pour écrire ${said}. »${meaning(item.word)}`,
    image: () => `Dites : « Lis le mot et choisis l’image. » Vous pouvez nommer toutes les images${missionOf(item) >= 13 ? ` (${[...item.images].sort((a, b) => a.localeCompare(b, 'fr')).join(', ')})` : ''}, sans désigner la réponse.`,
    match: () => 'Dites : « Lis chaque mot et trouve son image. » Une image est en trop. Vous pouvez nommer les images, pas les mots.'.replace(' Une image est en trop.', item.images?.length > 3 ? ' Une image est en trop.' : ''),
    duo: () => `Dites : « Lis ${item.words.length > 1 ? 'les deux mots' : 'ce mot'}. » ${item.words.length > 1 ? 'Ils se ressemblent. Ne les prononcez pas.' : 'Ne le prononcez pas.'} Si vous cachez une syllabe avec le doigt, choisissez « Lu avec aide ».`,
    label: () => 'Dites : « Trouve le mot de l’image. » Vous pouvez nommer l’image, pas lire les mots.',
    sound: () => `${item.model && missionOf(item) === 13 ? 'Montrez la lettre et son petit accent : « Avec l’accent, on dit <b>é</b>, comme dans vélo. » En majuscule ou en minuscule, c’est le même son. Puis dites' : item.model ? 'Montrez O et U : « Ensemble, ces deux lettres font <b>ou</b>, comme le cri du loup : ouuuu. » Puis dites' : 'Dites'} : « Trouve <b>${lower(item.text)}</b>, comme dans ${item.example}. »`,
    names: () => item.syllable ? 'Dites : « Lis cette syllabe. » Ne la prononcez pas.' : `Dites : « Lis ce prénom. »${item.invented ? ' Il est inventé : l’enfant doit vraiment le déchiffrer.' : ''} Ne le prononcez pas. Si vous cachez une syllabe avec le doigt, choisissez « Lu avec aide ».`,
    read: () => `Dites : « Lis ${item.syllable ? 'cette syllabe' : 'ce mot'}. » Ne ${item.syllable ? 'la' : 'le'} prononcez pas.${item.syllable ? '' : ' Si vous cachez une syllabe avec le doigt, choisissez « Lu avec aide ».'}`,
  }[item.kind]();
}
const targets = item => item.words || [item.word || item.text];
export const rereadNote = item => `Dites : « Relis le mot que tu as écrit. » Montrez les syllabes : « ${slowly(item.word)}. »`;

const inPieces = (word, kind) => `<div class="error-compare"><span class="error-chip ${kind}"><small>Morceau par morceau</small><b>${(word.length < 3 ? [...word] : splitWord(word)).map(esc).join('<i>·</i>')}</b></span></div>`;
/* Premier raté : la partie fausse barrée, et un conseil ajouté à la consigne. Jamais la solution. */
export function firstMissNote(item, response) {
  if (item.kind === 'read' || item.kind === 'names') return { html: inPieces(item.text, 'given'), adult: HINTS.read };
  if (item.kind === 'duo') return { html: item.words.map(word => inPieces(word, 'given')).join(''), adult: HINTS.read };
  if (item.kind === 'match' || item.kind === 'image') return { html: '', adult: HINTS.wrong };
  return { html: struckChip(item.kind === 'missing' ? struck(response, item.answer) : ['pick', 'label', 'sound'].includes(item.kind) ? struck(response, item.word || item.text) : struckParts(response, item.path)), adult: HINTS.wrong };
}
/* Lettre confondue : « N se dit nnnn ». */
const letterHint = (given, wanted) => { const letter = [...wanted].find((value, i) => value !== given[i]); return `${letter} se dit « ${esc(soundOf(letter))} »`; };
/* Second raté : l'écart pour l'enfant (`html`), la phrase pour l'adulte. */
export function errorNote(item, response) {
  if (item.kind === 'duo') return { html: item.words.map(word => inPieces(word, 'wanted')).join(''), adult: `« Lis chaque mot morceau par morceau : ${item.words.map(slowly).join(', puis ')}. » Ensuite, laissez-le relire.` };
  if (item.kind === 'sound') return { html: compareHtml(response, item.text), adult: `« Ici, c’est écrit ${lower(response)}. On cherche ${lower(item.text)}, comme dans ${item.example}. ${missionOf(item) === 12 || item.text.includes('OU') !== response.includes('OU') ? 'O et U ensemble font ou' : letterHint(response, item.text)}. »` };
  if (item.kind === 'read' || item.kind === 'names') return { html: inPieces(item.text, 'wanted'), adult: `« Lis chaque morceau, puis tout ensemble : ${slowly(item.text)}. » Ensuite, laissez-le relire.` };
  if (item.kind === 'missing') return { html: compareHtml(response, item.answer), adult: `« Avec ${lower(response)}, on lirait ${splitWord(item.word).map((code, i) => lower(i === item.hole ? response : code)).join('')}. On veut ${lower(item.word)} : ${slowly(item.word)}. Quelle lettre change ? »` };
  if (item.kind === 'match') {
    const wrong = item.words.filter(word => response[word] !== lower(word));
    return { html: `<div class="park-list-help"><p>À relire : ${wrong.map(word => `<b>${esc(word)}</b>`).join(', ')}</p></div>`, adult: `« Relis ce mot morceau par morceau : ${slowly(wrong[0])}. » Puis montrez son image.` };
  }
  if (item.kind === 'image') return { html: compareHtml(response.toUpperCase(), item.word), adult: `« Relis le mot : ${slowly(item.word)}. Tu as choisi ${response}. »` };
  const given = item.kind === 'pick' || item.kind === 'label' ? response : response.join('');
  return { html: compareHtml(given, item.word), adult: `« Ici, on lit ${slowly(given)}. On veut ${slowly(item.word)}. Quelle syllabe change ? »` };
}
