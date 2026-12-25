// Restitue les réussites réellement attribuables à une syllabe, sans modifier
// les déclarations parentales ni transformer un entraînement en maîtrise.
const code = value => {
  if (typeof value !== 'string') return null;
  const result = value.trim().normalize('NFC').toLocaleUpperCase('fr');
  return /^\p{L}{2,5}$/u.test(result) ? result : null;
};

function fromSecondary(entry, direction) {
  return (entry.secondaryNotions || []).map(id => {
    const match = typeof id === 'string' && id.match(/^syl\.([\p{L}]+)\.(read|encode)$/u);
    return match && match[2] === direction ? code(match[1]) : null;
  }).filter(Boolean);
}

function activityFor(entry) {
  const objective=entry.primaryObjective || '';
  if (objective === 'SYL_READ.CV' && (entry.validation === 'parent' || entry.mode === 'parent_oral')) return { label:'Lecture', codes:fromSecondary(entry,'read') };
  if (objective === 'SYL_ENC.CV') return { label:entry.miniGame === 'syllable_builder' || entry.miniGame === 'm2build' ? 'Construction' : 'Choix du code entendu', codes:fromSecondary(entry,'encode') };
  // Mission 6 : mot écrit en choisissant ses syllabes, chacune enregistrée.
  if (entry.miniGame === 'stone_path' && objective.startsWith('WORD_BUILD')) return { label:'Construction', codes:fromSecondary(entry,'encode') };
  // Missions 7 à 9 : mot assemblé, ou complété, avec ses syllabes.
  if (['syllable_blocks', 'missing_syllable'].includes(entry.miniGame)) return { label:'Construction', codes:fromSecondary(entry,'encode') };
  if (/^SYL_MAN\.(replace_|add)/.test(objective)) return { label:'Transformation', codes:fromSecondary(entry,'encode') };
  if (objective === 'FUS.CV' && (entry.validation === 'parent' || entry.mode === 'parent_oral')) return {label:'Fusion orale',codes:[]};
  if (objective === 'SYL_SEQ.two_CV' && typeof entry.target === 'string') return {label:'Séquence de syllabes',codes:entry.target.split(/[–—-]/).map(code).filter(Boolean),sequence:true};
  return null;
}

export function getSucceededSyllables(history = []) {
  const syllables=new Map();
  for (const entry of history) {
    if (!entry.correct || entry.interpretable === false || entry.mode === 'discovery') continue;
    const activity=activityFor(entry);
    if (!activity) continue;
    // Les anciens choix de code de M01 n'enregistraient que l'identifiant.
    const legacy = entry.missionId === 'mission.01.blackout' && entry.miniGame === 'code' ? entry.itemId?.match(/^CODE-([A-Z]+)$/)?.[1] : null;
    const codes=activity.codes.length ? activity.codes : activity.sequence ? [] : [code(entry.target) || code(legacy)].filter(Boolean);
    const assisted=entry.help || entry.nearModel === true || entry.firstCorrect === false || (entry.missionId === 'mission.02.robots' && entry.miniGame === 'm2read');
    const label=activity.label+(assisted ? ' · après aide ou modèle' : entry.nearModel === false ? '' : ' · conditions non précisées');
    for (const value of new Set(codes)) {
      if (!syllables.has(value)) syllables.set(value,new Set());
      syllables.get(value).add(label);
    }
  }
  return [...syllables].map(([syllable,activities])=>({syllable,activities:[...activities].sort((a,b)=>a.localeCompare(b,'fr'))})).sort((a,b)=>a.syllable.localeCompare(b.syllable,'fr'));
}
