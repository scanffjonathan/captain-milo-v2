// Traitement de l'erreur commun aux missions de Milo : ce qui a été répondu, ce
// qu'il fallait, la phrase à dire, puis un nouvel essai. Aucun effet sur les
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
const chip=(label,html,kind)=>`<span class="error-chip ${kind}"><small>${label}</small><b>${html}</b></span>`;
export const compareHtml=(response,target)=>`<div class="error-compare">${chip('✗ Ta réponse',marked(response,target),'given')}${chip('✓ Il fallait',marked(target,response),'wanted')}</div>`;

/* `html` montre l'écart à l'enfant, `adult` remplace la consigne de l'adulte. */
export function errorHelp(item,response){
 const target=plain(item.target),given=plain(response);
 if(item.type==='read')return {
  html:`<div class="error-compare">${chip('Morceau par morceau',readingBlocks(target).map(esc).join('<i>·</i>'),'wanted')}</div>`,
  adult:`Montrez chaque morceau et lisez avec l’enfant : « ${spokenBlocks(target)} ». Ensuite, laissez-le relire seul.`};
 if(item.type==='comprehension')return {
  html:compareHtml(given,target),
  adult:`Montrez le mot écrit et lisez-le ensemble : « ${spokenBlocks(target)} ». L’image choisie est : ${lower(given)}.`};
 if(item.type==='build')return {
  html:compareHtml(given,target),
  adult:`Suivez les lettres du doigt : « ${spokenBlocks(target)} ». Comparez avec ce qui a été fabriqué, puis laissez l’enfant recommencer.`};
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
 return {html:'',adult:'Reprenez avec l’enfant les réponses corrigées, puis laissez-le recommencer.'};
}

const button=(text,attribute)=>`<button class="primary visual-validate" ${attribute}>${text}</button>`;
/* `helpHtml` remplace l'explication commune (mission 6).
   Message et boutons après une réponse. `feedback` : correct, interpretable,
   retried (deuxième essai) et response. `prefix` distingue les écrans. */
export function feedbackHtml({feedback,item,prefix,replayLater=false,helpHtml=null}){
 const next=button('Continuer ➜',`data-${prefix}-next`);
 if(feedback.interpretable===false)return `<div class="feedback-message try"><p>On n’a pas pu savoir. Ce n’est pas une erreur.</p></div><div class="feedback-actions">${button('Relire ↻',`data-${prefix}-again`)}<button class="quiet-btn" data-${prefix}-next>Passer</button></div>`;
 const later=replayLater?'<p class="feedback-later">Rejoue ce défi sans erreur pour gagner sa pièce.</p>':'';
 if(feedback.correct)return `<div class="feedback-message success"><p>${feedback.retried?'Bravo, tu as corrigé !':'Bravo !'}</p>${later}</div>${next}`;
 return `<div class="feedback-row"><div class="feedback-message try"><p>${feedback.retried?'Regardons encore.':'Regardons ensemble.'}</p>${helpHtml??errorHelp(item,feedback.response).html}${feedback.retried?later:''}</div>${feedback.retried?next:button('On réessaie ↻',`data-${prefix}-retry`)}</div>`;
}

/* Bouton proposé en fin de mission et avant une nouvelle partie. */
export const replayLabel=(count,pending=false)=>`${pending?'Reprendre':'Rejouer seulement'} ${count>1?`les ${count} défis manqués`:'le défi manqué'}`;
