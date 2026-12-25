// Section « Export pédagogique » des deux espaces parents. Les fichiers sont
// fabriqués dans le navigateur et téléchargés localement : aucun envoi.
import { buildExport, movesLastExport } from './export-common.mjs';
import { buildMarkdown } from './export-report.mjs';
import './feedback.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FILTERS = [['tout', 'Tout l’historique'], ['mission', 'Une mission'], ['periode', 'Une période'], ['depuis_dernier_export', 'Depuis le dernier export']];

export const exportFileName = (data, extension) => { const d = new Date(data.date_export), pad = n => String(n).padStart(2, '0'); return `${data.donnees_de_test ? 'DONNEES-DE-TEST-' : ''}export-${data.profil.id}-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.${extension}`; };

export function downloadFile(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/* `sources` : [{ id, label, getProfile, save, missions, read }], un par univers.
   `read(profile)` renvoie la source normalisée du seul profil demandé. */
export function createExportPanel({ sources }) {
  let form = null, prepared = null, error = '';
  const source = () => sources.find(s => s.id === form.profile);
  const reset = id => { form = { profile: id, type: 'tout', missionId: '', du: '', au: '' }; prepared = null; error = ''; };

  function body() {
    const s = source(), last = s.getProfile().lastPedagogicalExportAt;
    const select = (name, options, value) => `<select name="${name}">${options.map(([v, l]) => `<option value="${esc(v)}" ${v === value ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    const extra = form.type === 'mission' ? `<label>Mission${select('missionId', s.missions.map(m => [m.id, m.title]), form.missionId || s.missions[0]?.id)}</label>` : form.type === 'periode' ? `<label>Du<input type="date" name="du" value="${esc(form.du)}"/></label><label>Au<input type="date" name="au" value="${esc(form.au)}"/></label>` : '';
    const stats = prepared?.data.statistiques_selection;
    const result = !prepared ? '' : `<div class="export-result" role="status"><p><b>${stats.items_presentes}</b> exercice${stats.items_presentes > 1 ? 's' : ''}, <b>${stats.nombre_sessions}</b> session${stats.nombre_sessions > 1 ? 's' : ''}, <b>${prepared.data.observations_parentales.length}</b> observation${prepared.data.observations_parentales.length > 1 ? 's' : ''}.</p><div class="export-downloads"><button type="button" class="primary" data-export-file="json">Télécharger le JSON détaillé</button><button type="button" class="primary" data-export-file="md">Télécharger le rapport Markdown</button></div></div>`;
    return `<h2>Export pédagogique</h2><p class="small">Crée deux fichiers à donner à Claude Code ou à Codex pour préparer la suite. Ils restent sur cet appareil : rien n’est envoyé. Les données du jeu ne sont pas modifiées.</p><div class="export-fields"><label>Univers${select('profile', sources.map(x => [x.id, x.label]), form.profile)}</label><label>Contenu${select('type', FILTERS, form.type)}</label>${extra}</div><p class="small">Dernier export complet : ${last ? esc(new Date(last).toLocaleString('fr-FR')) : 'aucun'}. L’export d’une seule mission ou d’une période ne change pas ce repère.</p><button type="button" class="primary" data-export-prepare>Préparer l’export</button>${error ? `<p class="small" role="alert">${esc(error)}</p>` : ''}${result}<p class="small">Les commentaires libres sont exportés tels quels : évitez d’y écrire un nom.</p>`;
  }

  function refresh() { const el = document.querySelector('[data-export-panel]'); if (el) { el.innerHTML = body(); bindInside(el); } }

  function prepare() {
    error = ''; prepared = null;
    if (form.type === 'periode' && !form.du && !form.au) error = 'Choisissez au moins une date.';
    else if (form.type === 'periode' && form.du && form.au && form.du > form.au) error = 'La date de début est après la date de fin.';
    else {
      const s = source(), profile = s.getProfile();
      // Un échec doit se voir : sans message, le bouton semble seulement inactif.
      try {
        const data = buildExport(s.read(profile), { filter: { ...form, missionId: form.missionId || s.missions[0]?.id }, lastExportAt: profile.lastPedagogicalExportAt || null });
        prepared = { data, source: s, json: JSON.stringify(data, null, 2), md: buildMarkdown(data) };
      } catch (e) { console.error(e); error = `L’export n’a pas pu être préparé. Les données de l’enfant sont intactes. Détail à transmettre : ${e.message}`; }
    }
    refresh();
  }

  function bindInside(el) {
    el.querySelectorAll('select,input').forEach(field => field.addEventListener('change', () => {
      form[field.name] = field.value;
      if (field.name === 'profile') form.missionId = '';
      prepared = null; error = ''; refresh();
    }));
    el.querySelector('[data-export-prepare]')?.addEventListener('click', prepare);
    el.querySelectorAll('[data-export-file]').forEach(button => button.addEventListener('click', () => {
      const kind = button.dataset.exportFile;
      downloadFile(exportFileName(prepared.data, kind), prepared[kind], kind === 'json' ? 'application/json' : 'text/markdown;charset=utf-8');
      // Le repère est la date de préparation : une réponse ultérieure sera dans l'export suivant.
      if (movesLastExport(prepared.data.filtre)) { prepared.source.getProfile().lastPedagogicalExportAt = prepared.data.date_export; prepared.source.save(); }
    }));
  }

  return {
    html(defaultId) { reset(defaultId); return `<section class="export-panel" data-export-panel>${body()}</section>`; },
    bind() { const el = document.querySelector('[data-export-panel]'); if (el) bindInside(el); }
  };
}
