// Pièce gagnée dans un défi (Milo et Mila) : elle apparaît en grand au milieu de
// l'écran, puis rejoint le compteur, qui augmente à son arrivée. À appeler une
// seule fois par pièce, après l'affichage de l'écran de jeu. Sans effet sur les
// données : un nouvel affichage de l'écran arrête l'animation, compteur à jour.
export const countBefore=text=>text.replace(/(\d+)(?=\/)/,n=>String(Math.max(0,n-1)));

export function playPieceAward(){
 const shell=document.querySelector('.game-shell'),counter=shell?.querySelector('.piece-live');
 if(!counter||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const piece=document.createElement('span'),after=counter.textContent;
 piece.className='piece-award';piece.setAttribute('aria-hidden','true');piece.textContent='🧩';
 shell.append(piece);
 const from=piece.getBoundingClientRect(),to=counter.getBoundingClientRect();
 // Arrivée sur le dessin de la pièce, à gauche du compteur.
 piece.style.setProperty('--fly-x',`${to.left+22-(from.left+from.width/2)}px`);
 piece.style.setProperty('--fly-y',`${to.top+to.height/2-(from.top+from.height/2)}px`);
 piece.classList.add('flying');
 counter.textContent=countBefore(after);
 piece.addEventListener('animationend',()=>{piece.remove();counter.textContent=after;counter.classList.add('received');});
}
