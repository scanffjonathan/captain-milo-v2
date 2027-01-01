// Référentiel Wonder Mila v1.0 (docs/pedagogie/Wonder_Mila_Referentiel_pedagogique_v1.md).
// Identifiants stables des notions, propres au parcours Mila : ils ne partagent
// rien avec les correspondances ou statuts de lecture de Captain Milo.

export const MILA_TRACK = 'wonder-mila';

export const MILA_DOMAINS = {
  GRA: { label: 'Grandeurs', notions: ['gra.size.recognize', 'gra.size.order', 'gra.height', 'gra.length'] },
  ESP: { label: 'Espace', notions: ['esp.on', 'esp.under', 'esp.above', 'esp.below', 'esp.front', 'esp.behind', 'esp.inside', 'esp.outside', 'esp.next_to', 'esp.between', 'esp.path', 'esp.grid'] },
  NUM: { label: 'Quantités', notions: ['num.recite', 'num.instant', 'num.count', 'num.make', 'num.one_to_one', 'num.compare.more', 'num.compare.less', 'num.compare.equal', 'num.digit.recognize', 'num.digit.quantity', 'num.digit.order', 'num.add', 'num.remove'] },
  COL: { label: 'Couleurs', notions: ['col.recognize', 'col.name'] },
  FOR: { label: 'Formes', notions: ['for.recognize', 'for.name', 'for.match', 'for.compose'] },
  TRI: { label: 'Tri', notions: ['tri.color', 'tri.shape', 'tri.size', 'tri.category', 'tri.two_criteria'] },
  LOG: { label: 'Logique', notions: ['log.match_identical', 'log.different', 'log.match_function', 'log.intruder', 'log.missing_detail', 'log.clues', 'log.recall'] },
  MOT: { label: 'Motifs', notions: ['mot.copy', 'mot.continue', 'mot.complete_gap', 'mot.find_error'] },
  TEM: { label: 'Chronologie', notions: ['tem.before', 'tem.after', 'tem.order', 'tem.day'] },
  LAN: { label: 'Langage', notions: ['lan.object', 'lan.action', 'lan.body', 'lan.opposites', 'lan.instruction.one', 'lan.instruction.two', 'lan.expression'] },
  ECR: { label: 'Éveil à l’écrit', notions: ['ecr.name.match', 'ecr.name.recognize', 'ecr.letter.match', 'ecr.letter.recognize', 'ecr.letter.name', 'ecr.syllable.segment', 'ecr.sound.similar'] }
};

/* Le référentiel impose un seul identifiant primaire pour le tri par couleur
   (col.sort / tri.color) et par forme (for.sort / tri.shape). Les alias sont
   ramenés à l'identifiant de tri pour éviter tout double comptage. */
export const MILA_NOTION_ALIASES = { 'col.sort': 'tri.color', 'for.sort': 'tri.shape' };

const NOTION_DOMAIN = Object.fromEntries(Object.entries(MILA_DOMAINS).flatMap(([domain, d]) => d.notions.map(id => [id, domain])));

export const canonicalNotion = id => MILA_NOTION_ALIASES[id] || id;
export const isMilaNotion = id => typeof id === 'string' && !!NOTION_DOMAIN[canonicalNotion(id)];
export const notionDomain = id => NOTION_DOMAIN[canonicalNotion(id)] || null;

export const DECLARATION_STATUSES = ['connu', 'partiel', 'indetermine'];
export const DECLARATION_LABELS = { connu: 'Connu', partiel: 'Partiel', indetermine: 'Indéterminé' };

/* Profil initial déclaré, recopié du référentiel §1 (libellés et statuts exacts).
   `notions` relie chaque ligne aux identifiants suivis ; « notion/cible » vise
   une cible concrète. Ces déclarations ne créent jamais d'observation. */
export const MILA_INITIAL_DECLARATIONS = [
  { key: 'colors', label: 'Couleurs principales', status: 'connu', notions: ['col.recognize', 'col.name'] },
  { key: 'colorSort', label: 'Tri par couleur', status: 'connu', notions: ['tri.color'] },
  { key: 'shapes', label: 'Formes simples', status: 'connu', notions: ['for.recognize'] },
  { key: 'size', label: 'Petit/grand', status: 'partiel', notions: ['gra.size.recognize'] },
  { key: 'onUnder', label: 'Dessus/dessous', status: 'partiel', notions: ['esp.on', 'esp.under'] },
  { key: 'frontBehind', label: 'Devant/derrière', status: 'partiel', notions: ['esp.front', 'esp.behind'] },
  { key: 'count3', label: 'Dénombrer réellement 3 objets', status: 'partiel', notions: ['num.count/n=3'] },
  { key: 'colorPatterns', label: 'Suites simples de couleurs', status: 'partiel', notions: ['mot.continue'] },
  { key: 'count5', label: 'Dénombrer 5 objets', status: 'indetermine', notions: ['num.count/n=5'] },
  { key: 'digits13', label: 'Chiffres 1 à 3', status: 'indetermine', notions: ['num.digit.recognize/n=1', 'num.digit.recognize/n=2', 'num.digit.recognize/n=3'] },
  { key: 'letters', label: 'Lettres', status: 'indetermine', notions: ['ecr.letter.recognize', 'ecr.letter.name'] }
];

/* Statut déclaré pour une notion (et une cible facultative). Toute notion
   absente du profil déclaré est indéterminée (référentiel §1). */
export function declaredStatus(declarations, notion, target = '') {
  const id = canonicalNotion(notion);
  const wanted = target ? [`${id}/${target}`, id] : [id];
  for (const entry of wanted) {
    const found = Object.values(declarations || {}).find(d => (d.notions || []).includes(entry));
    if (found) return found.status;
  }
  return 'indetermine';
}
