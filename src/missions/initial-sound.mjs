// Une difficulté phonologique doit être observée sur la même cible : les
// erreurs de déchiffrage d'une consigne écrite ne suffisent pas à l'établir.
export function hasInitialSoundDifficulty(profile, target, type) {
  const key=String(target).toLowerCase();
  const prefix=type==='phoneme'?'PH_INIT.':'OR_SYL_INIT.';
  const observations=(profile.history || []).filter(entry=>{
    if (entry.interpretable === false || entry.help || entry.nearModel || !entry.primaryObjective?.startsWith(prefix)) return false;
    const recorded=entry.target ? String(entry.target).toLowerCase() : entry.primaryObjective.slice(prefix.length).toLowerCase();
    return recorded===key;
  }).slice(-2);
  return observations.length===2 && observations.every(entry=>entry.correct===false);
}

export function prepareInitialCards(profile, items, type, visit=0) {
  if (!items.length) throw new Error('Banque de cartes initiales vide');
  const simplify=hasInitialSoundDifficulty(profile,items[0].target,type);
  const bank=items.map(item=>({
    ...item, type:'cards', targetType:type, targetMode:'written',
    cards:simplify?reduceCards(item.cards):item.cards,
    objective:`READ_INIT.image.${type}`,
  }));
  const index=((visit%bank.length)+bank.length)%bank.length;
  return {...bank[index],bank};
}

function reduceCards(cards) {
  const correct=cards.filter(card=>card.expected);
  const distractors=cards.filter(card=>!card.expected);
  if (!correct.length || !distractors.length || cards.length<=3) return cards;
  const selected=[...correct.slice(0,1),...distractors.slice(0,2)];
  return [...selected,...cards.filter(card=>!selected.includes(card))].slice(0,3);
}

export function initialImageObjective(item) {
  return `READ_INIT.image.${item.targetType==='phoneme'?'phoneme':'syllable'}`;
}
