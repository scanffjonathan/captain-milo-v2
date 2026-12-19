// Les observations anciennes peuvent partager gp.x.x entre plusieurs sens ;
// leur mode et leur mécanique sont donc nécessaires avant de les réutiliser.
const ORAL_MODES = new Set(['parent_oral', 'oral_parent']);
const AUTO_MODES = new Set(['automatic', 'auto', 'auto_oral_prompt']);

export function graphReadiness(profile, graph, direction) {
  if (!['encode', 'decode'].includes(direction)) throw new Error('Direction inconnue');
  const declared = profile.parentDeclarations?.[graph] === 'known';
  const taught = declared || (profile.notions?.[`gp.${graph}.${graph}`]?.status && profile.notions[`gp.${graph}.${graph}`].status !== 'non abordée');
  const observations = (profile.history || []).filter(entry => {
    if (!entry.correct || entry.help || entry.nearModel || entry.interpretable === false) return false;
    if (entry.primaryObjective !== `gp.${graph}.${graph}` && entry.primaryObjective !== `GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${graph}.${graph}`) return false;
    const oral = entry.validation === 'parent' || ORAL_MODES.has(entry.mode);
    const automatic = entry.validation === 'automatic' || AUTO_MODES.has(entry.mode);
    return direction === 'decode' ? oral : automatic && !oral;
  });
  const directional = profile.notions?.[`GP_${direction === 'encode' ? 'ENC' : 'DEC'}.gp.${graph}.${graph}`]?.status;
  return !!taught && (observations.length > 0 || ['acquise', 'consolidée'].includes(directional));
}

export function planGraphReview(profile) {
  const missing = ['a', 'm', 'i'].find(graph => !graphReadiness(profile, graph, 'encode') || !graphReadiness(profile, graph, 'decode'));
  if (missing) return { focus: missing, introduceL: false, reason: 'prerequisite' };
  const lReady = graphReadiness(profile, 'l', 'encode') && graphReadiness(profile, 'l', 'decode');
  const lTaught = profile.parentDeclarations?.l === 'known' || (profile.notions?.['gp.l.l']?.status && profile.notions['gp.l.l'].status !== 'non abordée');
  return { focus: 'l', introduceL: !lTaught, lReady, reason: lReady ? 'review' : 'l_not_ready' };
}

export function syllableReadiness(profile, code, direction = 'read') {
  if (!['read', 'encode'].includes(direction)) throw new Error('Direction inconnue');
  const notion = `syl.${code.toLowerCase()}.${direction}`;
  if (['acquise', 'consolidée'].includes(profile.notions?.[notion]?.status)) return true;
  return (profile.history || []).some(entry => {
    if (!entry.correct || entry.help || entry.nearModel || entry.interpretable === false) return false;
    const oral = entry.validation === 'parent' || ORAL_MODES.has(entry.mode);
    const matchesNotion = entry.primaryObjective === notion || (entry.secondaryNotions || []).includes(notion);
    const matchingObjective = direction === 'read' ? entry.primaryObjective?.startsWith('SYL_READ') : entry.primaryObjective?.startsWith('SYL_ENC');
    return matchesNotion && matchingObjective && (direction === 'read' ? oral : !oral);
  });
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
