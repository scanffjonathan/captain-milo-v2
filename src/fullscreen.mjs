// Contrôle unique, extérieur au rendu des missions : ne modifie aucun profil.
export function createFullscreenController(doc, button, status) {
  const root=doc.documentElement;
  const request=root.requestFullscreen || root.webkitRequestFullscreen;
  const exit=doc.exitFullscreen || doc.webkitExitFullscreen;
  const active=()=>!!(doc.fullscreenElement || doc.webkitFullscreenElement);
  const available=()=>!!request && !!exit && (doc.fullscreenEnabled!==false || doc.webkitFullscreenEnabled===true);
  const update=()=>{
    const on=active();
    button.disabled=!available();
    button.textContent=on?'Quitter le plein écran':'⛶ Plein écran';
    button.setAttribute('aria-pressed',String(on));
    button.title=available()?'':'Plein écran indisponible sur ce navigateur';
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
  return {setVisible(visible){button.parentElement.hidden=!visible;},update};
}
