// Les observations anciennes peuvent partager gp.x.x entre plusieurs sens ;
// leur mode et leur mécanique sont donc nécessaires avant de les réutiliser.
const ORAL_MODES = new Set(['parent_oral', 'oral_parent']);
const AUTO_MODES = new Set(['automatic', 'auto', 'auto_oral_prompt']);

export function graphWasTaught(profile, graph) {
  return (profile.history || []).some(entry=>entry.primaryObjective==='READ_INIT.image.phoneme' && String(entry.target || '').toLowerCase()===graph) || profile.parentDeclarations?.[graph] === 'known' || !!profile.m03TaughtGraphs?.[graph] || !!profile.r17TaughtGraphs?.[graph] || (profile.knownGraphemes || []).includes(graph) || ['découverte','acquise','consolidée'].includes(profile.notions?.[`gp.${graph}.${graph}`]?.status) || ['ENC','DEC'].some(direction=>['acquise','consolidée'].includes(profile.notions?.[`GP_${direction}.gp.${graph}.${graph}`]?.status));
}

export function graphReadiness(profile, graph, direction) {
  if (!['encode', 'decode'].includes(direction)) throw new Error('Direction inconnue');
  const taught = graphWasTaught(profile, graph);
  const observations = (profile.history || []).filter(entry => {
    if (entry.help || entry.nearModel || entry.interpretable === false) return false;
    if (entry.primaryObjective !== `gp.${graph}.${graph}` && entry.primaryObjective !== `GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${graph}.${graph}`) return false;
    const oral = entry.validation === 'parent' || ORAL_MODES.has(entry.mode);
    const automatic = entry.validation === 'automatic' || AUTO_MODES.has(entry.mode);
    return direction === 'decode' ? oral : automatic && !oral;
  });
  const recent = observations.slice(-2);
  if(recent.length===2 && recent.every(entry=>!entry.correct))return false;
  const directional = profile.notions?.[`GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${graph}.${graph}`]?.status;
  return !!taught && (profile.parentDeclarations?.[graph] === 'known' || observations.some(entry=>entry.correct) || ['acquise', 'consolidée'].includes(directional));
}

// La disponibilité après une réussite ne signifie pas une maîtrise durable.
export function graphMastered(profile, graph, direction) {
  const key = `GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${graph}.${graph}`;
  const acquired = status => ['acquise', 'consolidée'].includes(status);
  return graphReadiness(profile, graph, direction) && (profile.parentDeclarations?.[graph] === 'known' || acquired(profile.notions?.[key]?.status) || acquired(profile.notions?.[`gp.${graph}.${graph}`]?.status));
}

// Une association réussie entre une lettre écrite et une image rend la lettre
// utilisable pour lire ; elle ne crée pas une preuve son → lettre ni une maîtrise.
export function graphReadyForReading(profile, graph) {
  const observations=(profile.history || []).filter(entry=>entry.primaryObjective==='READ_INIT.image.phoneme' && String(entry.target || '').toLowerCase()===graph && entry.interpretable!==false && !entry.help && !entry.nearModel);
  const recent=observations.slice(-2);
  if(recent.length===2 && recent.every(entry=>entry.correct===false))return false;
  return observations.some(entry=>entry.correct===true) || (graphReadiness(profile,graph,'encode') && graphReadiness(profile,graph,'decode'));
}

export function graphEncodingDifficulty(profile, graph) {
  const recent=(profile.history || []).filter(entry=>{
    if(entry.interpretable===false || entry.help || entry.nearModel)return false;
    if(![`gp.${graph}.${graph}`,`GP_ENC.gp.${graph}.${graph}`].includes(entry.primaryObjective))return false;
    const oral=entry.validation==='parent' || ORAL_MODES.has(entry.mode);
    return !oral && (entry.validation==='automatic' || AUTO_MODES.has(entry.mode));
  }).slice(-2);
  return recent.length===2 && recent.every(entry=>entry.correct===false);
}

export function planGraphReview(profile) {
  const missing = ['a', 'm', 'i'].find(graph => !graphReadyForReading(profile,graph));
  if (missing) return { focus: missing, introduceL: false, reason: 'prerequisite' };
  const lReady = graphReadyForReading(profile,'l');
  const lTaught = graphWasTaught(profile, 'l');
  if (!lReady) return { focus: 'l', introduceL: !lTaught, lReady, reason: 'l_not_ready' };
  const review = ['l', 'a', 'm', 'i'].find(graph => ['encode', 'decode'].some(direction => !graphMastered(profile, graph, direction)));
  return { focus: review || 'l', introduceL: false, lReady, reason: review ? 'review' : 'mastered' };
}

export function syllableReadiness(profile, code, direction = 'read') {
  if (!['read', 'encode'].includes(direction)) throw new Error('Direction inconnue');
  const notion = `syl.${code.toLowerCase()}.${direction}`;
  const observations=(profile.history || []).filter(entry => {
    if (entry.help || entry.nearModel || entry.interpretable === false) return false;
    // En M02, la lecture de MI suit toujours sa construction et son modèle
    // dans la même session, même si les anciennes traces ne l'indiquent pas.
    if (entry.missionId === 'mission.02.robots' && entry.miniGame === 'm2read') return false;
    const oral = entry.validation === 'parent' || ORAL_MODES.has(entry.mode);
    const matchesNotion = entry.primaryObjective === notion || (entry.secondaryNotions || []).includes(notion);
    const matchingObjective = direction === 'read' ? entry.primaryObjective?.startsWith('SYL_READ') : entry.primaryObjective?.startsWith('SYL_ENC');
    return matchesNotion && matchingObjective && (direction === 'read' ? oral : !oral);
  });
  const recent=observations.slice(-2);
  if(recent.length===2&&recent.every(entry=>!entry.correct))return false;
  return !!profile.parentSyllableFamilies?.[code.toLowerCase()[0]] || ['acquise', 'consolidée'].includes(profile.notions?.[notion]?.status)||observations.some(entry=>entry.correct);
}

// Une syllabe déjà exercée peut être reproposée sans montrer systématiquement
// le modèle, sans pour autant la déclarer acquise ou lue de façon autonome.
export function syllableWasPracticed(profile, code) {
  const syllable=code.toLowerCase();
  const observations=(profile.history || []).filter(entry=>{
    if (entry.interpretable === false || !/^(SYL_READ|SYL_ENC|SYL_MAN)\./.test(entry.primaryObjective || '')) return false;
    return (entry.secondaryNotions || []).some(id=>id===`syl.${syllable}.read` || id===`syl.${syllable}.encode`) || String(entry.target || '').toLowerCase()===syllable;
  });
  const recent=observations.filter(entry=>!entry.help&&!entry.nearModel).slice(-2);
  if(recent.length===2 && recent.every(entry=>entry.correct===false))return false;
  return observations.some(entry=>entry.correct===true);
}

export function syllableConstructionDifficulty(profile, code) {
  const syllable=code.toLowerCase();
  const recent=(profile.history || []).filter(entry=>{
    if (entry.interpretable === false || entry.help || entry.nearModel || !/^(SYL_ENC|SYL_MAN)\./.test(entry.primaryObjective || '')) return false;
    return (entry.secondaryNotions || []).includes(`syl.${syllable}.encode`) || String(entry.target || '').toLowerCase()===syllable;
  }).slice(-2);
  return recent.length===2 && recent.every(entry=>entry.correct===false);
}

// Aucun mot entier ni syllabe en L n'est proposé quand les prérequis sont
// absents. Les sept identifiants restent des modèles de défis, pas des preuves.
export function planMission03(profile) {
  const graph = planGraphReview(profile);
  const ready = Object.fromEntries(['ma','mi','la','li'].map(code => [code, syllableReadiness(profile, code, 'read')]));
  const oldCodesReady = ready.ma && ready.mi;
  const lReady = graph.lReady === true;
  const newCodesReady = lReady && ready.la && ready.li;
  const usableCodes = ['ma','mi', ...(graph.lReady ? ['la','li'] : [])].filter(code => ready[code]);
  return {
    graph,
    readyCodes: usableCodes,
    allowWrittenFallback: oldCodesReady && graph.reason !== 'prerequisite',
    allowWrittenNew: newCodesReady && oldCodesReady,
    allowDoubleSequence: newCodesReady && oldCodesReady,
    allowLama: lReady && ready.la && ready.ma,
    allowAmi: graph.reason !== 'prerequisite' && ready.mi,
  };
}
