// Complète uniquement les notions secondaires M03, sans créer de seconde
// réponse brute ni modifier le calcul des missions existantes.
export function updateZooSecondaryEvidence(profile, entry) {
  if (entry.missionId !== 'mission.03.zoo' || entry.mode === 'discovery' || entry.interpretable === false) return;
  for (const id of new Set(entry.secondaryNotions || [])) {
    const notion = profile.notions[id] || {status:'non abordée',evidence:[],nextReview:null};
    notion.evidence ||= [];
    notion.evidence.push({correct:entry.correct,sessionId:entry.sessionId,itemId:entry.itemId,timestamp:entry.timestamp,autonomous:!entry.help&&!entry.nearModel,nearModel:!!entry.nearModel});
    const recent=notion.evidence.slice(-10),distinct=new Set(notion.evidence.map(e=>e.itemId)).size,sessions=new Set(notion.evidence.map(e=>e.sessionId)).size;
    const accuracy=recent.filter(e=>e.correct&&e.autonomous).length/recent.length;
    notion.status='acquisition';
    if(notion.evidence.length>=5&&distinct>=3&&sessions>=2&&accuracy>=.8){notion.status='acquise';notion.nextReview=new Date(Date.now()+86400000).toISOString();}
    profile.notions[id]=notion;
  }
}
