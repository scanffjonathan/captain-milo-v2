// Contrôle unique, extérieur au rendu des missions : ne modifie aucun profil.
// Bouton complet au choix du héros ; petite icône sur tous les autres écrans, car la
// mise en veille de la tablette fait quitter le plein écran en cours d'exercice.
const icon=on=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export function createFullscreenController(doc, button, status) {
  const root=doc.documentElement;
  const request=root.requestFullscreen || root.webkitRequestFullscreen;
  const exit=doc.exitFullscreen || doc.webkitExitFullscreen;
  const active=()=>!!(doc.fullscreenElement || doc.webkitFullscreenElement);
  const available=()=>!!request && !!exit && (doc.fullscreenEnabled!==false || doc.webkitFullscreenEnabled===true);
  let compact=false;
  const update=()=>{
    const on=active(), label=on?'Quitter le plein écran':'Plein écran';
    // Sans plein écran possible, le message du choix du héros suffit.
    button.parentElement.hidden=compact&&!available();
    button.disabled=!available();
    if(compact)button.innerHTML=icon(on);
    else button.textContent=on?label:`⛶ ${label}`;
    button.setAttribute('aria-label',label);
    button.setAttribute('aria-pressed',String(on));
    button.title=available()?(compact?label:''):'Plein écran indisponible sur ce navigateur';
    if(!available())status.textContent='Plein écran indisponible sur ce navigateur.';
  };
  const toggle=async()=>{
    if(!available())return;
    status.textContent='';
    try {
      if(active()) await exit.call(doc);
      else await request.call(root,{navigationUI:'hide'});
    } catch {
      status.textContent='Le plein écran n’a pas pu être activé. Vérifiez les réglages du navigateur.';
    }
    update();
  };
  button.addEventListener('click',toggle);
  doc.addEventListener('fullscreenchange',update);
  doc.addEventListener('webkitfullscreenchange',update);
  update();
  return {setCompact(value){compact=value;button.parentElement.classList.toggle('compact',compact);update();},update};
}
