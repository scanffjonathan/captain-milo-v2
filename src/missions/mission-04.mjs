import { graphWasTaught, syllableReadiness, syllableConstructionDifficulty } from './readiness.mjs';

export const MISSION_04 = Object.freeze({
  id:'mission.04.treasure_island', title:'L’île aux trésors', introductionImage:'./mission-04-introduction.webp', puzzleImage:'./mission-04-puzzle.webp',
  story:["Le Docteur Panne rêve de devenir le pirate le plus riche du monde.","Il a inventé une machine pour déterrer tous les trésors d'une île mystérieuse.","Mais sa machine s'est emballée et a projeté les coffres aux quatre coins de l'île !","Pour les retrouver et les ouvrir, il faut déchiffrer de mystérieuses inscriptions."],
  invitation:"Aide Captain Milo à retrouver les trésors de l'île !",
  challenges:['Déchiffrer la carte au trésor','Trier les objets échoués','Réparer le pont suspendu','Trouver le bon chemin','Entrer dans le temple secret','Ouvrir les coffres','Découvrir le trésor final'].map((title,i)=>({id:`M04.D0${i+1}`,title})),
});

const codes=['MA','MI','MO','LA','LI','LO'];
export const M04_SYLLABLES=Object.freeze(codes);
export const M04_SORT_BANK=Object.freeze([
 ['TRI1','initial',['M','L','A','I'],['maison','lapin','avion','igloo','moto','lama','arbre','image'],['M','L','A','I','M','L','A','I']],
 ['TRI2','final',['O','A','I'],['vélo','lama','lit','piano','avocat','kiwi'],['O','A','I','O','A','I']],
 ['TRI3','final',['O','A','I'],['moto','kiwi','lavabo','lama','piano','lit'],['O','I','O','A','O','I']],
 ['TRI4','initial',['A','M','I'],['arbre','moto','igloo','avion','micro','image'],['A','M','I','A','M','I']],
].map(([id,position,bins,words,answers])=>({id:`M04-${id}`,position,bins,words,answers})));
export const M04_PREFIX_BANK=Object.freeze([
 ['PRE1','ma',['MAGIE','MICRO','LAVABO','MARIN','LIT','MALADE'],['MAGIE','MARIN','MALADE']],
 ['PRE2','mi',['MAMAN','MINUTE','LICORNE','MITAINE','LAPIN','MICRO'],['MINUTE','MITAINE','MICRO']],
 ['PRE3','la',['LAMA','LIMACE','MAMAN','LAVABO','LIT','MICRO'],['LAMA','LAVABO']],
 ['PRE4','li',['LIBELLULE','LACET','MALADE','LILAS','MINUTE','LIT'],['LIBELLULE','LILAS','LIT']],
 ['PRE5','mo',['MOT','LOT','MAMAN','MICRO','LAPIN','LIT'],['MOT']],
 ['PRE6','lo',['MOT','LAMA','LIMACE','LOT','MINUTE','MAMAN'],['LOT']],
 ['PRE7','ma',['MADAME','MOT','LOT','MICRO','LAVABO','MARTEAU'],['MADAME','MARTEAU']],
 ['PRE8','li',['LOT','LICORNE','MALADE','MOT','LAPIN','LIMACE'],['LICORNE','LIMACE']],
 ['PRE9','ma',['MAMAN','MICRO','MALADE','MINUTE','MAGIE','AMI'],['MAMAN','MALADE','MAGIE']],
 ['PRE10','mi',['MINUTE','MAGIE','MICRO','MAMAN','MITAINE','AMI'],['MINUTE','MICRO','MITAINE']],
].map(([id,target,words,expected])=>({id:`M04-${id}`,target,words,expected})));
export const M04_MIXED_PREFIX_BANK=Object.freeze([
 {id:'M04-PRE-R1',target:'ma',rows:[['marteau','image'],['MAGIE','word'],['MICRO','word'],['lapin','image'],['MAMAN','word'],['LIT','word']],expected:['marteau','MAGIE','MAMAN']},
 {id:'M04-PRE-R2',target:'li',rows:[['limace','image'],['LIT','word'],['MAMAN','word'],['lapin','image'],['LICORNE','word'],['MICRO','word']],expected:['limace','LIT','LICORNE']},
]);
export const M04_FIND_BANK=Object.freeze([
 ['REP1','initial','m',['MAISON','LIT','MICRO','IGLOO','MOTO','LAPIN'],['MAISON','MICRO','MOTO']],
 ['REP2','initial','l',['MAMAN','LAMA','IMAGE','LUNE','AVION','LIMACE'],['LAMA','LUNE','LIMACE']],
 ['REP3','final','o',['VÉLO','MOTO','LAMA','PIANO','KIWI','AMI'],['VÉLO','MOTO','PIANO']],
 ['REP4','final','a',['LAMA','PAPA','VÉLO','KOALA','MOTO','KIWI'],['LAMA','PAPA','KOALA']],
 ['REP5','final','i',['PIANO','AMI','KIWI','LAMA','MIDI','MOTO'],['AMI','KIWI','MIDI']],
 ['REP6','initial','a',['AVION','MICRO','ARBRE','IGLOO','MAMAN','IMAGE'],['AVION','ARBRE']],
].map(([id,position,target,words,expected])=>({id:`M04-${id}`,position,target,words,expected})));
export const M04_SEQUENCES=Object.freeze([
 ['SEQ1','MO–LI',['MO–LI','MI–LI','LO–LI','MO–LA','LI–MO','MO–LO']],
 ['SEQ2','LO–MA',['LO–MA','LA–MA','MO–MA','LO–MI','MA–LO','LO–LI']],
 ['SEQ3','MA–LO',['MA–LO','MI–LO','LA–LO','MA–LI','LO–MA','MA–MO']],
 ['SEQ4','LI–MO',['LI–MO','LA–MO','MI–MO','LI–MA','MO–LI','LI–LO']],
 ['SEQ5','MO–MO',['MO–MO','LO–MO','MO–LO','MO–MI','MI–MO','LO–LO']],
 ['SEQ6','LO–LO',['LO–LO','MO–LO','LO–MO','LA–LO','LO–LI','MO–MO']],
 ['SEQ7','MI–LA',['MI–LA','MA–LA','LI–LA','LA–MI','MI–LI','MI–MA']],
 ['SEQ8','LA–MI',['LA–MI','MA–MI','LI–MI','MI–LA','LA–LI','LA–MA']],
 ['SEQ-R1','MO–MA',['MO–MA','MA–MO','MI–MA','MO–MI','MA–MA','MO–MO']],
 ['SEQ-R2','MI–MO',['MI–MO','MO–MI','MA–MO','MI–MA','MO–MO','MI–MI']],
].map(([id,target,choices])=>({id:`M04-${id}`,target,choices})));
export const M04_TRANSFORMS=Object.freeze([
 ['TRF1','MA','MO'],['TRF2','MO','LO'],['TRF3','LO','LI'],['TRF4','LI','MI'],['TRF5','MI','MA'],['TRF6','LA','LO'],['TRF7','LO','MO'],['TRF8','MA','LA'],['TRF9','MO','MI'],['TRF10','LI','LA'],['TRF11','MI','LI'],['TRF12','LA','MA'],['TRF-R1','MA','MI'],
].map(([id,from,target])=>({id:`M04-${id}`,from,target})));
export const M04_WORDS=Object.freeze([
 ['MOT1','lama',['LA','MA','LI','MI','MO','LO'],['LA','MA']],
 ['MOT2','ami',['A','MI','MA','LA','LI','MO'],['A','MI']],
 ['MOT3','Milo',['MI','LO','MA','MO','LA','LI'],['MI','LO']],
 ['MOT4','lama',['L','A','M','A','I','O'],['L','A','M','A']],
 ['MOT5','ami',['A','M','I','L','O'],['A','M','I']],
 ['MOT6','Milo',['M','I','L','O','A'],['M','I','L','O']],
].map(([id,target,choices,expected])=>({id:`M04-${id}`,target,choices,expected})));

// La déclaration rend le son disponible, sans constituer une preuve observée.
export function islandGraphReady(profile, graph) {
 const acquired=['acquise','consolidée'];
 const observations=(profile.history||[]).filter(entry=>{
  if(entry.interpretable===false||entry.help||entry.nearModel)return false;
  if(entry.primaryObjective==='READ_INIT.image.phoneme'&&String(entry.target||'').toLowerCase()===graph)return true;
  return [`gp.${graph}.${graph}`,`GP_DEC.gp.${graph}.${graph}`].includes(entry.primaryObjective) && (entry.validation==='parent'||['parent_oral','oral_parent'].includes(entry.mode));
 });
 const recent=observations.slice(-2);
 if(recent.length===2&&recent.every(entry=>entry.correct===false))return false;
 if(profile.parentDeclarations?.[graph]==='known')return true;
 if([`gp.${graph}.${graph}`,`GP_DEC.gp.${graph}.${graph}`].some(key=>acquired.includes(profile.notions?.[key]?.status)))return true;
 if(!graphWasTaught(profile,graph))return false;
 return observations.some(entry=>entry.correct===true);
}
export function planIslandProfile(profile) {
 const graphs=Object.fromEntries(['a','m','i','l','o'].map(g=>[g,islandGraphReady(profile,g)]));
 const prior=['a','m','i','l'].every(g=>graphs[g]);
 const oTaught=graphWasTaught(profile,'o');
 const missing=['a','m','i','l'].find(g=>!graphs[g]);
 const ready=Object.fromEntries(codes.map(code=>{
  const key=`syl.${code.toLowerCase()}.read`;
  const observed=(profile.history||[]).some(e=>e.interpretable!==false&&!e.help&&!e.nearModel&&e.correct===true&&e.primaryObjective==='SYL_READ.CV'&&(e.secondaryNotions||[]).includes(key)&&!(e.missionId==='mission.02.robots'&&e.miniGame==='m2read'));
  const acquired=['acquise','consolidée'].includes(profile.notions?.[key]?.status);
  return [code,syllableReadiness(profile,code.toLowerCase(),'read')&&(observed||acquired)];
 }));
 for(const code of ['MO','LO']) {
  const independent=(profile.history||[]).some(e=>e.interpretable!==false && !e.help && !e.nearModel && e.correct===true && e.primaryObjective==='SYL_READ.CV' && (e.secondaryNotions||[]).includes(`syl.${code.toLowerCase()}.read`));
  ready[code]=oTaught && ready[code] && (graphs.o || independent);
 }
 const oFunctional=graphs.o || (oTaught && (ready.MO || ready.LO));
 const fragile=['ma','mi','la','li'].some(code=>{
  if(syllableConstructionDifficulty(profile,code))return true;
  const recent=(profile.history||[]).filter(entry=>entry.interpretable!==false&&!entry.help&&!entry.nearModel&&entry.primaryObjective==='SYL_READ.CV'&&(entry.secondaryNotions||[]).includes(`syl.${code}.read`)).slice(-2);
  return recent.length===2&&recent.every(entry=>entry.correct===false);
 });
 return {graphs,prior,oTaught,oFunctional,missing,ready,fragile,canIntroduceO:prior&&!oTaught&&!fragile};
}
export function islandItemChoices(profile,{oPresented=false}={}) {
 const p=planIslandProfile(profile), g=p.graphs;
 if(!g.a||!g.m)return [];
 const allowO=(p.oTaught||oPresented)&&g.a&&g.m&&g.i;
 return codes.filter(code=>[...code.toLowerCase()].every(ch=>ch==='o'?allowO:g[ch]));
}
