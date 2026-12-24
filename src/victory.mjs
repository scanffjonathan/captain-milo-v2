// Fin de mission commune à Captain Milo et Wonder Mila. La fête suit ce qui a
// réellement été gagné dans la partie : gadget (présenté en grand), pièces, ou
// simplement la mission terminée. La chorégraphie (`victory-show.mjs`) est jouée à
// chaque fin de mission, même sans pièce gagnée. Puzzle complet : lien en image vers le puzzle.
export const HEROES={
 milo:{name:'Milo',lair:'equipment',confetti:['#ffd84a','#25c3b8','#ff6b6b','#7cc7ff','#ffffff']},
 mila:{name:'Mila',lair:'mila-lair',confetti:['#ffd23f','#ff6ec7','#c9a7ff','#7fd6ff','#ffffff']},
};

export function victoryLevel({gained=0,pieces=0,total}){
 if(!gained)return 'end';
 return pieces>=total?'gadget':'mission';
}
export const confetti=(count,colors)=>`<div class="victory-confetti" aria-hidden="true">${Array.from({length:count},(_,i)=>`<i style="left:${(i*37+5)%100}%;background:${colors[i%colors.length]};animation-delay:${(i*7%12)/10}s;--drift:${(i*53%120)-60}px"></i>`).join('')}</div>`;
const pieceRow=(pieces,gained,total)=>`<div class="victory-pieces" role="img" aria-label="${pieces} pièces sur ${total}, dont ${gained} gagnées dans cette partie">${Array.from({length:total},(_,i)=>i>=pieces?'<span class="missing">🧩</span>':i>=pieces-gained?`<span class="new" style="animation-delay:${.35+(i-pieces+gained)*.15}s">🧩</span>`:'<span>🧩</span>').join('')}</div>`;
const puzzleLink=({image,attribute,completed})=>`<button class="victory-puzzle" ${attribute}><img src="${image}" alt=""/><span>🧩 ${completed?'Revoir le puzzle':'Faire le puzzle'} ➜</span></button>`;

/* Accès direct au repaire, en premier et en bouton principal quand un gadget vient d'être gagné.
   `data-lair` donne l'écran à ouvrir ; `render()` de main.js le branche pour toutes les missions. */
const lairButton=(name,lair,won)=>`<button class="${won?'primary':'quiet-btn'}" data-lair="${lair}">Repaire de ${name}</button>`;

/* `figure`, `title`, `text`, `reward`, `rewardArt`, `note`, `actions`, `extra` et
   les champs de `puzzle` ({image, attribute, completed}) sont du HTML déjà échappé.
   `rewardText` : textes à la place de ceux du gadget (compagnon de la mission 6).
   `figure` : le héros en pose `success`, avec ses gadgets portés. */
export function victoryHtml({hero='milo',figure,title,text,pieces,gained=0,total,reward,rewardArt,rewardText={},puzzle,note='',actions,extra=''}){
 const {name,lair,confetti:colors}=HEROES[hero],level=victoryLevel({gained,pieces,total}),complete=pieces>=total;
 const count=gained?`<b>+${gained} ${gained>1?'pièces':'pièce'}</b> · ${pieces}/${total}`:`${pieces}/${total} pièces du puzzle`;
 const art=`<span class="gadget-art">${rewardArt}</span>`,{won='Nouveau gadget !',had='Gadget déjà gagné',place:where=`À retrouver dans le repaire de ${name}.`}=rewardText,place=`<small>${where}</small>`;
 const gadget=level==='gadget'?`<div class="victory-reward">${art}<div><p>${won}</p><b>${reward}</b>${place}</div></div>`:complete?`<div class="gadget-unlock">${art}<div><b>${had} : ${reward}</b>${place}</div></div>`:'';
 return `<main class="complete victory victory-${level} victory-${hero}" data-celebrate="${hero}">${level==='end'?'':confetti(level==='gadget'?36:16,colors)}<div class="victory-hero">${figure}</div><section class="victory-panel"><h1>${title}</h1><div class="victory-text">${text}</div>${gadget}${pieceRow(pieces,gained,total)}<p class="victory-count">${count}</p>${note?`<p class="small">${note}</p>`:''}<div class="victory-bottom">${complete?puzzleLink(puzzle):''}<div class="victory-actions">${level==='gadget'?lairButton(name,lair,true)+actions:actions+lairButton(name,lair,false)}</div></div>${extra}</section></main>`;
}
