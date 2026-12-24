// Rapport Markdown descriptif, écrit uniquement à partir de l'export JSON :
// les deux fichiers ne peuvent donc pas se contredire.
import { groupBy, statsFor, showValue, STATUSES } from './export-common.mjs';

const FEW = 5;
const cell = v => String(v ?? '—').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');
const table = (head, rows) => rows.length ? [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map(r => `| ${r.map(cell).join(' | ')} |`)].join('\n') : '_Aucune donnée dans la sélection._';
const pct = r => r.items ? `${r.pourcentage} % (${r.reussites}/${r.items})` : '— (0 item)';
const day = iso => iso ? new Date(iso).toLocaleDateString('fr-FR') : 'date inconnue';
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

export function buildMarkdown(data) {
  const { items, observations_parentales: observations, statistiques_selection: stats, filtre } = data;
  const missionTitle = id => data.missions.find(m => m.mission_id === id)?.titre || id || 'Mission inconnue';
  const challengeTitle = (mission, id, old) => { const t = data.missions.find(m => m.mission_id === mission)?.defis.find(d => d.defi_id === id)?.titre; return old ? `${id} (ancienne version du défi)` : t ? `${id} – ${t}` : id || 'Défi inconnu'; };
  const notionTitle = id => data.couverture_notions.notions.find(n => n.notion === id)?.libelle || id || 'Notion non enregistrée';
  const dates = items.map(i => i.date).filter(Boolean).sort();
  const selection = { tout: 'Tout l’historique', mission: `Mission « ${missionTitle(filtre.mission_id)} »`, periode: `Du ${filtre.du ? day(`${filtre.du}T00:00:00`) : 'début'} au ${filtre.au ? day(`${filtre.au}T00:00:00`) : 'dernier jour'}`, depuis_dernier_export: filtre.dernier_export ? `Depuis l’export du ${new Date(filtre.dernier_export).toLocaleString('fr-FR')}` : 'Depuis le dernier export (aucun export précédent : tout l’historique)' }[filtre.type];
  const statRow = list => { const s = statsFor(list); return [s.items_evalues, pct(s.premier_essai), pct(s.premier_essai_autonome), pct(s.resultat_final), s.par_statut.reussite_avec_aide]; };
  const head = ['Items évalués', 'Premier essai', 'Dont sans aide connue', 'Résultat final', 'Réussites avec aide'];
  const played = [...groupBy(items, i => i.mission_id)];
  const byChallenge = [...groupBy(items, i => JSON.stringify([i.mission_id, i.defi_id, i.version_du_defi === 'ancienne_version']))].sort(([a], [b]) => a.localeCompare(b));
  const recurring = data.confusions.filter(c => c.occurrences > 1), single = data.confusions.filter(c => c.occurrences === 1);
  const helps = items.filter(i => i.statut === 'reussite_avec_aide');
  const only = helps.filter(i => !i.aides.aide_parent_signalee && !i.aides.aide_du_parcours && i.aides.modele_recent).length;
  const times = items.filter(i => i.temps_reponse_ms !== null).length;
  const out = [];
  const add = (...lines) => out.push(...lines, '');

  add(`# Rapport pédagogique – ${data.profil.univers}`);
  if (data.donnees_de_test) add('> **DONNÉES DE TEST FICTIVES.** Ce rapport ne décrit aucun enfant réel.');
  add(`Export du ${new Date(data.date_export).toLocaleString('fr-FR')}, format ${data.version_format}. Rapport descriptif : il ne contient ni diagnostic ni recommandation.`);
  add('## Période et volume');
  add(...[`- Sélection : ${selection}`, `- Dates des exercices : ${dates.length ? `${day(dates[0])} au ${day(dates.at(-1))}` : 'aucun exercice'}`, `- Sessions : ${stats.nombre_sessions}`, `- Missions réalisées : ${played.length ? played.map(([id]) => missionTitle(id)).join(', ') : 'aucune'}`, `- Items présentés : ${stats.items_presentes}, dont ${stats.items_evalues} évalués`]);
  add('## Résultats d’ensemble');
  add(...[`- Réussite au premier essai : ${pct(stats.premier_essai)}`, `- Dont sans aide connue : ${pct(stats.premier_essai_autonome)}`, `- Réussite finale : ${pct(stats.resultat_final)}`, `- Réussites avec aide : ${stats.par_statut.reussite_avec_aide}${only ? `, dont ${only} uniquement parce que la cible venait d’être montrée ou travaillée` : ''}`]);
  add(table(['Statut', 'Items'], Object.entries(stats.par_statut).filter(([, n]) => n).map(([s, n]) => [STATUSES[s], n])));
  add('Ces taux décrivent les exercices de la sélection. Ils ne mesurent pas la maîtrise, présentée plus bas selon les règles de l’application. Avec moins de 5 items, un pourcentage est très instable.');
  add('## Bilan par mission');
  add(table(['Mission', 'Sessions', ...head], played.map(([id, list]) => [missionTitle(id), new Set(list.map(i => i.session_id)).size, ...statRow(list)])));
  const reviewed = items.filter(i => i.revision);
  if (reviewed.length) { add('## Mission de révision'); add('Exercices refaits pendant la révision, déjà comptés dans le bilan de leur mission d’origine.'); add(table(['Choisis parce que', ...head], [...groupBy(reviewed, i => i.motif_revision)].map(([why, list]) => [why, ...statRow(list)]))); }
  add('## Bilan par défi');
  add(table(['Mission', 'Défi', ...head], byChallenge.map(([key, list]) => { const [m, d, old] = JSON.parse(key); return [missionTitle(m), challengeTitle(m, d, old), ...statRow(list)]; })));
  add('## Bilan par notion');
  add(table(['Notion', 'Identifiant', ...head], [...groupBy(items.filter(i => i.statut !== 'demonstration'), i => i.notion_principale)].map(([id, list]) => [notionTitle(id), id, ...statRow(list)])));
  add('## Erreurs et confusions');
  add('Relevées sur le premier essai. Récurrente signifie observée au moins deux fois.');
  add(table(['Notion', 'Type', 'Cible', 'Attendu', 'Donné', 'Fois'], recurring.map(c => [notionTitle(c.notion), c.type, showValue(c.cible), c.attendu, c.donne, c.occurrences])));
  if (single.length) add(`${single.length > 1 ? `${single.length} erreurs observées` : '1 erreur observée'} une seule fois : ${single.slice(0, 15).map(c => `${showValue(c.cible)} (${c.attendu} → ${c.donne})`).join(' ; ')}${single.length > 15 ? ' ; suite dans le fichier JSON' : ''}.`);
  const silent = items.filter(i => i.reussite_premier_essai === false && !i.tentatives.some(t => t.reponse !== null)).length;
  if (silent) add(`${plural(silent, 'item')} en erreur sans réponse détaillée : lecture orale validée par le parent ou donnée ancienne.`);
  add('## Observations parentales');
  if (!observations.length) add('_Aucune observation dans la sélection._');
  for (const [key, list] of groupBy(observations, o => JSON.stringify([o.mission_id, o.defi_id]))) {
    const [m, d] = JSON.parse(key);
    add(`### ${missionTitle(m)} – ${challengeTitle(m, d)}`);
    add(...list.map(o => `- ${day(o.date)}, item ${o.item_id || 'non précisé'} : ${[o.motifs.map(x => x.libelle).join(', '), o.commentaire && `« ${o.commentaire.replace(/\s+/g, ' ')} »`].filter(Boolean).join(' – ')}`));
  }
  add('## États de maîtrise de l’application');
  add('État à la date de l’export, calculé sur tout l’historique avec les seuils propres à chaque univers.');
  add(table(['Notion', 'Cible', 'État', 'Réussites autonomes', 'Essais autonomes'], data.etats_de_maitrise.map(s => [`${s.libelle}${s.modalite ? ` (${{ recognition: 'reconnaissance', manipulation: 'manipulation', oral: 'oral', reproduction: 'reproduction' }[s.modalite] || s.modalite})` : ''}`, s.cible || s.notion, s.etat.replace(/_/g, ' '), s.reussites_autonomes, s.essais_autonomes ?? s.preuves_autonomes])));
  if (data.bibliotheques) {
    add('## Bibliothèques');
    add(...[`- Syllabes réussies : ${data.bibliotheques.syllabes_reussies.map(s => s.syllabe).join(', ') || 'aucune'}`, `- Mots réussis : ${data.bibliotheques.mots_reussis.join(', ') || 'aucun'}`, `- Sons déclarés connus : ${data.declarations_parentales.sons.filter(s => s.declaration === 'connu').map(s => s.son).join(', ') || 'aucun'}`]);
  }
  add('## Notions peu ou pas évaluées');
  add(`Moins de ${FEW} items évalués dans la sélection.`);
  const low = data.couverture_notions.notions.filter(n => n.items_evalues < FEW);
  const inMissions = low.filter(n => n.travaillee_dans_une_mission !== false), outside = low.filter(n => n.travaillee_dans_une_mission === false);
  add(table(['Notion', 'Identifiant', 'Items évalués'], inMissions.map(n => [n.libelle, n.notion, n.items_evalues])));
  if (outside.length) add(`Notions du référentiel sans mission à ce jour : ${outside.map(n => n.notion).join(', ')}.`);
  if (data.couverture_notions.sons_dans_les_cibles) add(`Sons peu présents dans les cibles : ${data.couverture_notions.sons_dans_les_cibles.filter(s => s.items_evalues < FEW).map(s => `${s.son} (${s.items_evalues})`).join(', ') || 'aucun'}.`);
  add('## Limites des données');
  const missing = groupBy(items.filter(i => i.statut !== 'interrompu').flatMap(i => i.indisponible), x => x);
  const names = { consigne: 'consigne exacte', propositions: 'propositions', reponse_attendue: 'réponse attendue', reponse_donnee: 'réponse donnée', temps_reponse_ms: 'temps de réponse', version_contenu: 'version du contenu', cible: 'cible' };
  add(...(missing.size ? [...missing].map(([field, list]) => `- ${names[field]} indisponible pour ${plural(list.length, 'item')} sur ${items.length}`) : ['- Aucun champ manquant.']), `- Temps de réponse connu pour ${plural(times, 'item')}. Un temps long n’est pas interprété comme une difficulté.`);
  return `${out.join('\n').trim()}\n`;
}
