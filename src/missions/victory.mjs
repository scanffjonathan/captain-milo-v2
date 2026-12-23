// Fin de mission commune aux missions de Milo. La fête suit ce qui a réellement
// été gagné dans la partie : gadget, pièces, ou simplement la mission terminée.
const CONFETTI=['#ffd84a','#25c3b8','#ff6b6b','#7cc7ff','#ffffff'];

export function victoryLevel({gained=0,pieces=0,total}){
 if(!gained)return 'end';
 return pieces>=total?'gadget':'mission';
}
const confetti=count=>`<div class="victory-confetti" aria-hidden="true">${Array.from({length:count},(_,i)=>`<i style="left:${(i*37+5)%100}%;background:${CONFETTI[i%CONFETTI.length]};animation-delay:${(i*7%12)/10}s;--drift:${(i*53%120)-60}px"></i>`).join('')}</div>`;
const pieceRow=(pieces,gained,total)=>`<div class="victory-pieces" role="img" aria-label="${pieces} pièces sur ${total}, dont ${gained} gagnées dans cette partie">${Array.from({length:total},(_,i)=>i>=pieces?'<span class="missing">🧩</span>':i>=pieces-gained?`<span class="new" style="animation-delay:${.35+(i-pieces+gained)*.15}s">🧩</span>`:'<span>🧩</span>').join('')}</div>`;

/* `title`, `text`, `note`, `reward` et `actions` sont du HTML déjà échappé. */
export function victoryHtml({miloPose,title,text,pieces,gained=0,total,reward,rewardArt,note='',actions}){
 const level=victoryLevel({gained,pieces,total}),complete=pieces>=total;
 const count=gained?`<b>+${gained} ${gained>1?'pièces':'pièce'}</b> · ${pieces}/${total}`:`${pieces}/${total} pièces du puzzle`;
 return `<main class="complete victory victory-${level}">${level==='end'?'':confetti(level==='gadget'?36:16)}<div class="victory-milo">${miloPose('success')}</div><section class="victory-panel"><h1>${title}</h1><p>${text}</p>${pieceRow(pieces,gained,total)}<p class="victory-count">${count}</p>${complete?`<div class="gadget-unlock"><span class="gadget-art">${rewardArt}</span><div><b>${level==='gadget'?'Nouvel équipement':'Équipement déjà gagné'} : ${reward}</b><small>À retrouver dans le repaire de Milo.</small></div></div>`:''}${note?`<p class="small">${note}</p>`:''}<div class="victory-actions">${actions}</div></section></main>`;
}
