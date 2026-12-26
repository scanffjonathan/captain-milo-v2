// Traitement de l'erreur commun aux missions de Milo. Premier raté : seule la partie
// fausse est barrée, jamais la solution. Second raté : la solution et son explication. Aucun effet sur les
// pièces : seul un défi réussi sans erreur les donne.
import { R17_SOUNDS, R17_WORDS } from './r17-content.mjs';
import { M05_OPENABLE_WORDS } from './mission-05-plan.mjs';

const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BLOCKS=new Map([...M05_OPENABLE_WORDS,...R17_WORDS].map(({word,syllables})=>[word,syllables]));
const plain=value=>(Array.isArray(value)?value.join(''):String(value??'')).replace(/_/g,' ').toUpperCase();
const lower=value=>plain(value).toLowerCase();

// Morceaux à montrer du doigt : syllabes d'un mot, codes d'une suite ou lettres.
export function readingBlocks(target){
 const text=plain(target);
 if(text.includes('–'))return text.split('–');
 return BLOCKS.get(text)||[...text];
}
// « llll… aaa… la » pour une syllabe, « pa… pi… papi » pour un mot.
export function spokenBlocks(target){
 const text=plain(target),blocks=readingBlocks(text);
 if(text.includes('–'))return blocks.map(lower).join('… ');
 return [...blocks.map(block=>block.length===1&&!BLOCKS.has(text)?R17_SOUNDS[block.toLowerCase()]?.sound||lower(block):lower(block)),lower(text)].join('… ');
}

export const marked=(text,other)=>{
 const mine=[...text],theirs=[...other],different=mine.map((char,i)=>char!==theirs[i]);
 // Au-delà de la moitié des lettres, souligner n'aide plus à voir l'écart.
 if(mine.length!==theirs.length||different.filter(Boolean).length>mine.length/2)return esc(text);
 return mine.map((char,i)=>different[i]?`<u>${esc(char)}</u>`:esc(char)).join('');
};
/* Premier raté du problème : rien à l'écran ni dans la phrase de l'adulte ne doit donner la solution. */
export const isFirstMiss=feedback=>!!feedback&&!feedback.correct&&feedback.interpretable!==false&&!feedback.retried;
/* Lettres fausses barrées ; tout est barré quand la réponse est trop différente. */
export function struck(text,other){
 const mine=[...String(text)],theirs=[...String(other)],wrong=mine.map((char,i)=>char!==theirs[i]),count=wrong.filter(Boolean).length;
 const all=mine.length!==theirs.length||count>mine.length/2;
 if(all)return `<s>${esc(text)}</s>`;
 return mine.map((char,i)=>wrong[i]?`<s>${esc(char)}</s>`:esc(char)).join('');
}
/* Réponse construite morceau par morceau (lettres, syllabes ou mots). */
export const struckParts=(parts,expected,separator='')=>parts.map((part,i)=>part===expected[i]?esc(part):struck(part,expected[i]??'')).join(separator);
export const struckChip=(html,label='✗ Ta réponse')=>`<div class="error-compare">${chip(label,html,'given')}</div>`;
export const HINTS={
 wrong:'<br/><b>La partie barrée est fausse.</b> Ne donnez pas la réponse : laissez l’enfant chercher encore.',
 missing:'<br/><b>Il en manque.</b> Ne montrez pas lesquels : laissez l’enfant chercher encore.',
 both:'<br/><b>Ce qui est barré est en trop, et il en manque.</b> Ne montrez pas lesquels : laissez l’enfant chercher encore.',
 read:'<br/><b>À relire.</b> Montrez chaque morceau du doigt, sans le prononcer, et laissez l’enfant essayer encore.',
};
export const pickHint=(missed,extra)=>missed?extra?HINTS.both:HINTS.missing:HINTS.wrong;
export const missingHtml=missed=>missed?'<p>Il en manque.</p>':'';
const chip=(label,html,kind)=>`<span class="error-chip ${kind}"><small>${label}</small><b>${html}</b></span>`;
export const compareHtml=(response,target)=>`<div class="error-compare">${chip('✗ Ta réponse',marked(response,target),'given')}${chip('✓ Il fallait',marked(target,response),'wanted')}</div>`;

/* Premier raté : `html` barre la partie fausse, `adult` s'ajoute à la consigne de l'adulte. */
export function firstMissHelp(item,response){
 const target=plain(item.target);
 if(item.type==='read')return {html:`<div class="error-compare">${chip('Morceau par morceau',readingBlocks(target).map(esc).join('<i>·</i>'),'given')}</div>`,adult:HINTS.read};
 // Une image est fausse en entier : son mot n'est pas comparé lettre à lettre.
 if(item.type==='comprehension')return {html:struckChip(`<s>${esc(plain(response))}</s>`,'✗ Ton image'),adult:HINTS.wrong};
 if(item.type==='build'||item.type==='transform'){const expected=item.type==='build'?item.expected:[...target];return {html:struckChip(struckParts(response,expected,target.includes('–')?'–':'')),adult:HINTS.wrong};}
 if(item.type==='choice'||item.type==='wordChoice')return {html:struckChip(struck(plain(response),target)),adult:HINTS.wrong};
 if(item.type==='prefix'||item.type==='cards'){
  const expected=item.type==='prefix'?item.expected:item.cards.filter(card=>card.expected).map(card=>card.id);
  const missed=expected.some(value=>!response?.includes(value)),extra=(response||[]).some(value=>!expected.includes(value));
  return {html:missingHtml(missed),adult:pickHint(missed,extra)};
 }
 return {html:'',adult:HINTS.wrong};
}
/* Second raté : `html` montre l'écart à l'enfant, `adult` remplace la consigne de l'adulte. */
export function errorHelp(item,response){
 const target=plain(item.target),given=plain(response);
 if(item.type==='read')return {
  html:`<div class="error-compare">${chip('Morceau par morceau',readingBlocks(target).map(esc).join('<i>·</i>'),'wanted')}</div>`,
  adult:`Montrez chaque morceau et lisez avec l’enfant : « ${spokenBlocks(target)} ». Ensuite, laissez-le relire.`};
 if(item.type==='comprehension')return {
  html:compareHtml(given,target),
  adult:`Montrez le mot écrit et lisez-le ensemble : « ${spokenBlocks(target)} ». L’image choisie est : ${lower(given)}.`};
 if(item.type==='build')return {
  html:compareHtml(given,target),
  adult:`Suivez les lettres du doigt : « ${spokenBlocks(target)} ». Comparez avec ce qui a été fabriqué.`};
 if(item.type==='transform')return {
  html:compareHtml(given,target),
  adult:`Partez de ${lower(item.from)} et montrez la seule lettre à changer pour faire ${lower(target)} : « ${spokenBlocks(target)} ».`};
 if(item.type==='choice'||item.type==='wordChoice')return {
  html:compareHtml(given,target),
  adult:`Montrez la différence : ici, c’est écrit « ${spokenBlocks(given)} ». On cherchait « ${spokenBlocks(target)} ».`};
 if(item.type==='prefix'){
  const missed=item.expected.filter(word=>!response?.includes(word)),extra=(response||[]).filter(word=>!item.expected.includes(word));
  const list=words=>words.map(word=>`<b>${esc(word)}</b>`).join(', ');
  return {html:`${missed.length?`<p>À ouvrir aussi : ${list(missed)}</p>`:''}${extra.length?`<p>À laisser fermé : ${list(extra)}</p>`:''}`,
   adult:`Montrez seulement le début de ces mots. On cherchait ceux qui commencent par « ${spokenBlocks(target)} ».`};
 }
 if(item.type==='cards')return {html:'',adult:`Dites le début de chaque mot marqué « À retrouver » ou « Intrus », et comparez avec « ${R17_SOUNDS[lower(target)]?.sound||lower(target)} ».`};
 return {html:'',adult:'Reprenez avec l’enfant les réponses corrigées.'};
}

const button=(text,attribute)=>`<button class="primary visual-validate" ${attribute}>${text}</button>`;
/* `helpHtml` remplace l'explication commune (mission 6).
   Message et boutons après une réponse. `feedback` : correct, interpretable,
   retried (deuxième essai) et response. `prefix` distingue les écrans. */
export function feedbackHtml({feedback,item,prefix,replayLater=false,helpHtml=null,oral=false}){
 const next=button('Continuer ➜',`data-${prefix}-next`);
 if(feedback.interpretable===false)return `<div class="feedback-message try"><p>On n’a pas pu savoir. Ce n’est pas une erreur.</p></div><div class="feedback-actions">${button('Relire ↻',`data-${prefix}-again`)}<button class="quiet-btn" data-${prefix}-next>Passer</button></div>`;
 const later=replayLater?'<p class="feedback-later">Rejoue ce défi sans erreur pour gagner sa pièce.</p>':'';
 if(feedback.correct)return `<div class="feedback-message success"><p>${feedback.retried?'Bravo, tu as corrigé !':'Bravo !'}</p>${later}</div>${next}`;
 return `<div class="feedback-row"><div class="feedback-message try"><p>${feedback.retried?'Regardons ensemble.':item.type==='read'||oral?'Pas encore. Relis tranquillement.':'Pas encore. Cherche encore !'}</p>${helpHtml??(feedback.retried?errorHelp:firstMissHelp)(item,feedback.response).html}${feedback.retried?later:''}</div>${feedback.retried?next:button('On réessaie ↻',`data-${prefix}-retry`)}</div>`;
}

/* Bouton proposé en fin de mission et avant une nouvelle partie. */
export const replayLabel=(count,pending=false)=>`${pending?'Reprendre':'Rejouer seulement'} ${count>1?`les ${count} défis manqués`:'le défi manqué'}`;
