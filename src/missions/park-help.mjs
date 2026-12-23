// Textes de la mission 6 : phrases de l'adulte, explication après une erreur, noms des scènes.
import { R17_SOUNDS } from './r17-content.mjs';
import { compareHtml, spokenBlocks } from './error-help.mjs';
import { syllablesOf, wordsIn } from './mission-06-plan.mjs';

export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lower = value => String(value).toLowerCase();
export const soundOf = letter => (R17_SOUNDS[lower(letter)]?.sound || lower(letter)).replaceAll('/', '');
const quote = value => `« ${value} »`;
/* « tuuu… tu » : morceaux du mot, puis le mot entier. */
const slowly = word => { const parts = syllablesOf(word); return parts.length === 1 ? spokenBlocks(word) : `${parts.map(lower).join('… ')}… ${lower(word)}`; };
const pieces = word => { const parts = syllablesOf(word); return (parts.length === 1 && word.length > 1 ? [...word] : parts).map(esc).join('<i>·</i>'); };

/* Indice dit par l'adulte : le son, jamais le nom de la lettre. */
export function clueText({ place, not, letter }) {
  const sound = quote(soundOf(letter));
  if (place === 'in') return not ? `On n'entend pas ${sound}.` : `On entend ${sound}.`;
  const verb = { start: 'commence', end: 'finit' }[place];
  return not ? `Le mot ne ${verb} pas par ${sound}.` : `Le mot ${verb} par ${sound}.`;
}
export function clueAccepts({ place, not, letter }, word) {
  const text = lower(word), found = place === 'in' ? text.includes(letter) : place === 'start' ? text.startsWith(letter) : text.endsWith(letter);
  return found !== not;
}

/* « milo-bu » : Milo a bu. « papi-milo » : Papi salit Milo. Le chien se dit IL dans les phrases à lire. */
export const SCENE_ACTIONS = ['bu', 'lu', 'ri'];
export const parseScene = id => { const [who, what] = id.split('-'); return SCENE_ACTIONS.includes(what) ? { who, action: what } : { who, action: 'sali', target: what }; };
const NAMES = { milo: 'MILO', papi: 'PAPI', chien: 'LE CHIEN' };
export function sceneCaption(id, nameOnly = false) {
  const { who, action, target } = parseScene(id), subject = who === 'chien' ? 'IL' : NAMES[who];
  return nameOnly ? NAMES[who] : `${subject} A ${action.toUpperCase()}${target ? ` ${NAMES[target]}` : ''}`;
}
/* Même action, rôles échangés. */
export const isReversal = (expected, given) => { const a = parseScene(expected), b = parseScene(given || ''); return !!a.target && a.who === b.target && a.target === b.who; };

/* Le mot formé par un chemin, une fois la question terminée. L'enfant le lit d'abord. */
const MEANINGS = { TATAMI: 'le tapis du judo', SALAMI: 'un gros saucisson', SAFARI: 'un voyage pour voir les animaux sauvages', LAVABO: 'là où on se lave les mains', DOMINO: 'le jeu avec des points', BONOBO: 'un grand singe', TIPI: 'une tente pointue', RAVI: 'très content', 'PUMA RAVI': 'un puma très content', 'LAMA DODU': 'un lama bien rond' };
export function pathWordNote({ path, word }) {
  const meaning = MEANINGS[word];
  return { text: `Demandez : « Quel mot as-tu fabriqué ? » Laissez l’enfant relire les pierres à la suite, puis dites : « ${path.map(lower).join('… ')}… ${lower(word)}${meaning ? `, ${meaning}` : ''}. »` };
}

/* Consigne de l'adulte avant la réponse. */
export function adultNote(item, session) {
  const guided = item.guided ? guidedNote(item) : '';
  if (item.stones) {
    const at = Math.min(session.input.path.filter(Boolean).length, item.path.length), oneByOne = ['S', 'N1'].includes(item.level);
    const text = oneByOne && at < item.path.length ? `Dites : « Va sur la pierre… ${lower(item.path[at])}. » Puis donnez la suivante.` : `Dites : « Traverse en suivant ce chemin : ${item.path.map(lower).join(', ')}. »`;
    return { text: `${guided}${text}${item.word ? ' Ne dites pas encore le mot.' : ''}` };
  }
  if (item.tiles) {
    const verb = item.target.length > item.from.length ? 'Ajoute une pièce' : changes(item).length > 1 ? 'Change deux pièces' : 'Change une pièce';
    return { text: `${guided}Dites : « Il est écrit ${lower(item.from)}. ${verb} pour écrire ${lower(item.target)}. »` };
  }
  if (item.clues) {
    const said = item.clues.slice(0, session.input.clue + 1).map(clueText);
    return { text: `${guided}Dites : « ${session.input.clue ? '' : 'La corde est dans une caisse. Écoute l’indice et élimine les caisses impossibles. '}<b>${esc(said.at(-1))}</b> » Ne lisez pas les étiquettes.${said.length > 1 ? `<small>Déjà dit : ${said.slice(0, -1).map(esc).join(' ')}</small>` : ''}` };
  }
  if (item.answers && item.images) return { text: guided + (item.level === 'S' ? 'Dites : « Lis ce morceau. Quel objet commence comme cela ? »' : 'Dites : « Lis la liste et mets dans le sac ce qui est écrit. » Vous pouvez nommer toutes les images, sans désigner la réponse.') };
  if (!item.options) return { text: `${guided}Dites : « Lis ce qui est écrit. » Ne prononcez pas la réponse.` };
  const il = /\bIL\b/.test(item.text) ? ' « Il, c’est le petit chien. »' : '';
  const phrase = item.kind === 'order' ? `Regarde l’image. Remets les mots dans l’ordre.${il ? ' »' + il : ' »'}` : item.kind === 'pair' ? 'Lis les deux phrases et mets les images dans l’ordre. »' : item.level === 'S' ? 'Lis ce nom. Qui est-ce ? »' : `Lis la phrase. Quelle image raconte la même chose ? »${il}`;
  return { text: `${guided}Dites : « ${phrase} Ne lisez pas les mots à sa place.` };
}

const changes = item => [...item.target].map((letter, i) => i).filter(i => item.from[i] !== item.target[i]);
export const changedPlaces = changes;

function guidedNote(item) {
  const words = item.path || [item.target || item.answer || item.text || item.words.join(' ')], letters = [...new Set(words.join('').toLowerCase().match(/[a-z]/g))];
  const shown = item.images ? `${lower(item.words[0])}, comme ${item.answers[0]}` : words.map(lower).join(', ');
  return `<b>Avec votre aide.</b> Dites le son des lettres (${letters.map(letter => `${letter.toUpperCase()} : ${quote(soundOf(letter))}`).join(', ')}), montrez la réponse (${esc(shown)}), puis laissez l’enfant faire.<br/>`;
}

const chip = (label, html, kind = 'wanted') => `<span class="error-chip ${kind}"><small>${label}</small><b>${html}</b></span>`;
const underline = (word, { place, letter }) => [...word].map((char, i) => lower(char) === letter && (place === 'in' || (place === 'start' ? i === 0 : i === word.length - 1)) ? `<u>${esc(char)}</u>` : esc(char)).join('');

/* `html` montre l'écart à l'enfant ; `adult` remplace la consigne de l'adulte. */
export function parkHelp(item, response) {
  if (item.stones) {
    const wrong = item.path.map((code, i) => i).filter(i => response[i] !== item.path[i]), i = wrong[0];
    return { html: compareHtml(response[i], item.path[i]), adult: `Pierre ${i + 1}. « Tu as choisi ${lower(response[i])}. Écoute : ${spokenBlocks(item.path[i])}. Quelle lettre change ? »` };
  }
  if (item.tiles) return { html: compareHtml(response.join(''), item.target), adult: `« Ici, on lit ${lower(response.join(''))}. On veut ${lower(item.target)}. Écoute le début, le milieu et la fin : ${slowly(item.target)}. »` };
  if (item.clues) {
    const clue = item.clues.find(c => !clueAccepts(c, response));
    return { html: `<div class="error-compare">${chip(esc(clueText(clue)), underline(response, clue), 'given')}${chip('✓ La corde était ici', esc(item.answer))}</div>`, adult: `« Relisons cette étiquette : ${slowly(response)}. Est-ce qu’on entend ${soundOf(clue.letter)}${{ start: ' au début', end: ' à la fin', in: '' }[clue.place]} ? »` };
  }
  if (item.images) {
    const missed = item.answers.filter(name => !response.includes(name)), extra = response.filter(name => !item.answers.includes(name));
    const list = names => names.map(name => `<b>${esc(name.toUpperCase())}</b>`).join(', ');
    const word = item.level === 'S' ? item.words[0] : (missed[0] || item.answers[0]).toUpperCase();
    return { html: `<div class="park-list-help">${missed.length ? `<p>Il manque : ${list(missed)}</p>` : ''}${extra.length ? `<p>En trop : ${list(extra)}</p>` : ''}</div>`, adult: `« Relis ce mot morceau par morceau : ${slowly(word)}. »` };
  }
  if (!item.options) {
    const words = wordsIn(item.text);
    return { html: `<div class="error-compare">${chip('Morceau par morceau', words.map(pieces).join('&ensp;'))}</div>`, adult: `« Lis chaque morceau, puis tout ensemble : ${words.length > 1 ? lower(item.text) : slowly(item.text)} » Ensuite, laissez-le relire seul.` };
  }
  if (item.kind === 'order') return { html: `<div class="error-compare">${chip('✗ Ta phrase', esc(response.join(' ')) + '.', 'given')}${chip('✓ Il fallait', esc(item.text))}</div>`, adult: `« Qui a sali l’autre sur l’image ? Lisons : ${lower(item.text)} »` };
  const at = item.answers.findIndex((id, i) => id !== response[i]);
  const seen = sceneCaption(response[at], item.level === 'S'), wanted = item.level === 'S' ? item.text : `${item.text.split('.')[at].trim()}`;
  return { html: `<div class="error-compare">${chip('✗ Ton image', esc(seen), 'given')}${chip('✓ C’est écrit', esc(wanted))}</div>`, adult: item.level === 'S' ? `« Lisons ce nom : ${slowly(item.text)}. Montre-le sur les images. »` : `« Lisons : ${lower(wanted)}. Qui ? Qu’est-ce qu’il a fait ? » Comparez avec l’image choisie.` };
}
