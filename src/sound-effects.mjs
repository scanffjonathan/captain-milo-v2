// Effets sonores courts de Captain Milo, calculés par le navigateur : aucun
// fichier à charger et aucune voix, qui reste celle du parent. Une erreur ne
// déclenche jamais de son. Notes : [fréquence en Hz, début et durée en secondes].
export const SOUND_EFFECTS={
 // Bonne réponse, y compris au nouvel essai : discret, sans annoncer de pièce.
 success:[[659,0,.14],[880,.09,.26]],
 // Pièce de puzzle réellement gagnée.
 piece:[[784,0,.14],[988,.09,.14],[1319,.18,.45]],
 // Mission finie sans nouvelle pièce.
 end:[[523,0,.25],[659,.17,.45]],
 // Mission finie avec au moins une nouvelle pièce.
 mission:[[523,0,.2],[659,.14,.2],[784,.28,.2],[1047,.42,.75],[659,.42,.75],[784,.42,.75]],
 // Gadget débloqué.
 gadget:[[523,0,.18],[523,.14,.12],[659,.26,.18],[784,.4,.18],[1047,.54,.35],[784,.8,.16],[1047,.94,.95],[1319,.94,.95],[784,.94,.95],[1568,1.12,.3],[2093,1.24,.6]]
};
const VOLUME=.16;

export function scheduleEffect(context,destination,name,start=context.currentTime){
 for(const [frequency,offset,duration] of SOUND_EFFECTS[name]){
  const note=context.createOscillator(),envelope=context.createGain(),at=start+offset;
  note.type='triangle';note.frequency.value=frequency;
  envelope.gain.setValueAtTime(.0001,at);
  envelope.gain.exponentialRampToValueAtTime(VOLUME,at+.015);
  envelope.gain.exponentialRampToValueAtTime(.0001,at+duration);
  note.connect(envelope).connect(destination);
  note.start(at);note.stop(at+duration+.02);
 }
}

// Sons actifs par défaut ; le réglage est gardé dans le profil de Milo.
export const soundsEnabled=profile=>profile?.settings?.sounds!==false;
export function setSoundsEnabled(profile,enabled){profile.settings ||= {};profile.settings.sounds=!!enabled;}

/* Sans audio disponible, le jeu continue en silence. */
export function createSoundPlayer({enabled=()=>true,AudioContextClass=globalThis.AudioContext||globalThis.webkitAudioContext}={}){
 let context=null,output=null;
 const silence=()=>{output?.disconnect();output=null;};
 async function play(name){
  if(!Object.hasOwn(SOUND_EFFECTS,name)||!enabled()||!AudioContextClass)return false;
  try{
   context ||= new AudioContextClass();
   silence();
   const mine=output=context.createGain();
   mine.connect(context.destination);
   if(context.state!=='running')await context.resume();
   // Un son plus récent, ou la coupure des sons, a pris la place.
   if(output!==mine)return false;
   scheduleEffect(context,mine,name,context.currentTime+.01);
   return true;
  }catch{return false;}
 }
 return {play,silence};
}
