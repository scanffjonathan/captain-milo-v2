// Section « Sauvegarde » des deux espaces parents : un seul fichier contient
// les deux profils. Rien n'est envoyé sans que le parent choisisse où.
import { BACKUP_PROFILES, LAST_BACKUP_KEY, buildBackup, backupFileName, parseBackup, summarizeProfile, deviceIsNewer, restoreProfiles, writeRaw } from './backup.mjs';
import { downloadFile } from '../feedback/export-ui.mjs';
import { COMPANIONS, treatCount } from '../companions/companion.mjs';
import './backup.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const when = date => new Date(date).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' });
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
const describePet = (id, c) => c ? `, ${COMPANIONS[id].label} ${c.name ? `« ${esc(c.name)} »` : 'sans nom'} (${treatCount(id, c.treats.available)} en réserve)` : '';
const describe = (id, s) => `${plural(s.pieces, 'pièce')}, ${plural(s.answers, 'réponse')}${describePet(id, s.companion)}, ${s.lastActivity === null ? 'aucune partie jouée' : `dernière partie le ${when(s.lastActivity)}`}`;

/* `getProfiles()` renvoie les profils en mémoire ; `reload()` les relit depuis
   l'appareil et réaffiche l'écran. */
export function createBackupPanel({ getProfiles, reload, storage = globalThis.localStorage }) {
  let pending = null, undo = null, notice = null;
  const say = (text, error = false) => { notice = text ? { text, error } : null; };
  const lastBackup = () => { try { return storage.getItem(LAST_BACKUP_KEY); } catch { return null; } };
  const canShare = () => { try { return !!navigator.canShare?.({ files: [new File(['x'], 'sauvegarde.txt', { type: 'text/plain' })] }); } catch { return false; } };

  function pendingView() {
    const current = getProfiles();
    const rows = Object.entries(pending.profils).map(([id, profile]) => {
      const saved = summarizeProfile(id, profile), device = summarizeProfile(id, current[id]), newer = deviceIsNewer(device, saved);
      return `<label class="backup-choice"><input type="checkbox" name="backup-profile" value="${id}" ${newer ? '' : 'checked'}/><span><b>${BACKUP_PROFILES[id].label}</b><span>Dans le fichier : ${describe(id, saved)}.</span><span>Sur cet appareil : ${describe(id, device)}.</span>${newer ? '<strong class="backup-warning">Attention : l’appareil est plus récent que le fichier. Restaurer ferait perdre ces parties.</strong>' : ''}</span></label>`;
    }).join('');
    return `<div class="export-result"><p><b>Sauvegarde du ${esc(when(pending.date))}</b></p><p class="small">Chaque profil coché remplacera entièrement celui de cet appareil.</p>${rows}<div class="export-downloads"><button type="button" class="primary" data-backup-restore>Restaurer les profils cochés</button><button type="button" class="backup-secondary" data-backup-cancel>Annuler</button></div></div>`;
  }

  function body() {
    const last = lastBackup(), share = canShare();
    return `<h2>Sauvegarde</h2><p class="small">Un seul fichier garde toute la progression de Captain Milo et de Wonder Mila. Conservez-le ailleurs que sur cette tablette (e-mail, Drive, ordinateur) : c’est ce qui permet de tout retrouver si elle est perdue ou si le navigateur est nettoyé.</p><p class="small">Dernière sauvegarde : ${last && !Number.isNaN(Date.parse(last)) ? esc(when(last)) : 'aucune sur cet appareil'}.</p><div class="export-downloads">${share ? '<button type="button" class="primary" data-backup-share>Envoyer la sauvegarde…</button>' : ''}<button type="button" class="${share ? 'backup-secondary' : 'primary'}" data-backup-download>${share ? 'Enregistrer sur cet appareil' : 'Télécharger la sauvegarde'}</button><button type="button" class="backup-secondary" data-backup-pick>Restaurer une sauvegarde…</button><input type="file" data-backup-file hidden/></div>${notice ? `<p class="backup-notice ${notice.error ? 'error' : ''}" role="${notice.error ? 'alert' : 'status'}">${esc(notice.text)}</p>` : ''}${undo && !pending ? '<button type="button" class="backup-secondary" data-backup-undo>Annuler la restauration</button>' : ''}${pending ? pendingView() : ''}<p class="small">Le fichier contient le prénom saisi pour Mila, le nom des animaux et vos commentaires : ne le partagez qu’avec vous-même.</p>`;
  }

  const panel = () => document.querySelector('[data-backup-panel]');
  function refresh() { const el = panel(); if (el) { el.innerHTML = body(); bindInside(el); } }
  const reloadAndShow = () => { reload(); panel()?.scrollIntoView({ block: 'center' }); };
  const markSaved = date => { try { storage.setItem(LAST_BACKUP_KEY, date); } catch { /* Le fichier est créé ; seule la date affichée manque. */ } };
  const create = () => { const backup = buildBackup(getProfiles()); return { date: backup.date, name: backupFileName(backup.date), text: JSON.stringify(backup) }; };

  async function share() {
    const file = create();
    try {
      await navigator.share({ files: [new File([file.text], file.name, { type: 'text/plain' })], title: 'Sauvegarde Captain Milo' });
      markSaved(file.date); say(`Sauvegarde transmise : ${file.name}. Vérifiez qu’elle est bien arrivée.`);
    } catch (error) {
      if (error?.name === 'AbortError') say('Envoi annulé : aucune sauvegarde n’a été faite.');
      else say('L’envoi n’a pas fonctionné. Utilisez « Enregistrer sur cet appareil », puis copiez le fichier ailleurs.', true);
    }
    refresh();
  }
  function download() {
    const file = create();
    downloadFile(file.name, file.text, 'text/plain;charset=utf-8');
    markSaved(file.date); say(`Fichier créé : ${file.name}. Il est dans les téléchargements de cet appareil : copiez-le ailleurs pour être protégé en cas de perte.`);
    refresh();
  }
  async function read(file) {
    if (!file) return;
    pending = null; say('');
    try {
      const result = parseBackup(await file.text());
      if (result.error) say(result.error, true); else pending = result.backup;
    } catch { say('Le fichier n’a pas pu être lu.', true); }
    refresh();
  }
  function restore(ids) {
    if (!ids.length) { say('Cochez au moins un profil à restaurer.', true); refresh(); return; }
    const chosen = Object.fromEntries(ids.map(id => [id, pending.profils[id]])), kept = pending, before = undo;
    try {
      say(`Progression restaurée : ${ids.map(id => BACKUP_PROFILES[id].label).join(' et ')}.`); pending = null;
      undo = restoreProfiles(chosen, storage, reload);
    } catch {
      pending = kept; undo = before; say('La restauration a échoué. Les données de cet appareil ont été remises comme avant.', true);
    }
    reloadAndShow();
  }
  function cancelRestore() {
    if (!confirm('Revenir aux données présentes avant la restauration ? Ce qui a été joué depuis sera perdu.')) return;
    try { writeRaw(undo, storage); undo = null; say('Restauration annulée : les données d’avant sont revenues.'); }
    catch { say('L’annulation a échoué : la mémoire de l’appareil est peut-être pleine.', true); }
    reloadAndShow();
  }

  function bindInside(el) {
    const on = (selector, fn) => el.querySelector(selector)?.addEventListener('click', fn);
    const input = el.querySelector('[data-backup-file]');
    on('[data-backup-share]', share);
    on('[data-backup-download]', download);
    on('[data-backup-pick]', () => input.click());
    input.addEventListener('change', () => read(input.files[0]));
    on('[data-backup-restore]', () => restore([...el.querySelectorAll('[name=backup-profile]:checked')].map(box => box.value)));
    on('[data-backup-cancel]', () => { pending = null; say(''); refresh(); });
    on('[data-backup-undo]', cancelRestore);
  }

  return {
    html: () => `<section class="export-panel backup-panel" data-backup-panel>${body()}</section>`,
    bind() { const el = panel(); if (el) bindInside(el); },
    /* Hors des espaces parents : oublier le fichier choisi et l'ancien message. */
    leave() { pending = null; say(''); }
  };
}
