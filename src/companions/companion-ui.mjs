// Choix du nom de l'animal (écran enfant) et son changement (espace parent).
import { COMPANIONS, COMPANION_NAME_MAX, getCompanion, cleanCompanionName, setCompanionName, treatCount } from './companion.mjs';
import './companions.css';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const REFUSED = `Utilisez seulement des lettres, espaces, tirets ou apostrophes, ${COMPANION_NAME_MAX} caractères au plus.`;

/* Un écran par univers : `getProfile`, `save` et `done` (quitter l'écran). */
export function createCompanionPanel({ hero, getProfile, save, done, theme = '' }) {
  const kind = COMPANIONS[hero];
  let chosen = null, typed = '', error = '';

  function namingBody() {
    const picture = `<img class="companion-picture" src="${kind.image}" alt="${esc(kind.the)}"/>`;
    if (chosen) return `${picture}<div class="companion-choice"><h1 class="companion-chosen">${esc(chosen)}</h1><div class="companion-actions"><button type="button" class="primary" data-companion-confirm>C’est son nom !</button><button type="button" class="quiet-btn" data-companion-change>Changer</button></div></div>`;
    return `${picture}<div class="companion-choice"><h1>Comment s’appelle ${kind.id === 'dog' ? 'ton' : 'ta'} ${kind.label}\u00a0?</h1><div class="companion-names ${kind.childReads ? 'companion-read' : ''}">${kind.names.map(name => `<button type="button" data-companion-name="${esc(name)}">${esc(name)}</button>`).join('')}</div><form class="companion-other"><label for="companion-other">Pour l’adulte : ${kind.childReads ? 'écrivez un autre nom' : 'lisez les noms ou écrivez-en un autre'}</label><div><input id="companion-other" maxlength="${COMPANION_NAME_MAX}" autocomplete="off" value="${esc(typed)}"/><button type="submit">Choisir</button></div><p role="alert">${esc(error)}</p></form></div>`;
  }
  const screen = () => document.querySelector('[data-companion-naming]');
  function refresh() { screen().innerHTML = namingBody(); bindNaming(); }
  function bindNaming() {
    const el = screen(); if (!el) return;
    el.querySelectorAll('[data-companion-name]').forEach(b => b.addEventListener('click', () => { chosen = b.dataset.companionName; typed = error = ''; refresh(); }));
    el.querySelector('.companion-other')?.addEventListener('submit', event => {
      event.preventDefault();
      typed = el.querySelector('input').value; chosen = cleanCompanionName(typed); error = chosen ? '' : REFUSED; refresh();
    });
    el.querySelector('[data-companion-change]')?.addEventListener('click', () => { chosen = null; refresh(); });
    el.querySelector('[data-companion-confirm]')?.addEventListener('click', () => { setCompanionName(getProfile(), hero, chosen); save(); chosen = null; typed = error = ''; done(); });
  }

  return {
    namingHtml: () => `<main class="companion-naming ${theme}" data-companion-naming>${namingBody()}</main>`,
    bindNaming,
    /* Vide tant que l'animal n'est pas gagné. */
    parentHtml() {
      const c = getCompanion(getProfile(), hero); if (!c) return '';
      return `<section class="companion-parent" data-companion-parent><h2>${kind.id === 'dog' ? 'Le chien de Milo' : 'La licorne de Mila'}</h2><form><label for="companion-parent-name">Son nom</label><div><input id="companion-parent-name" maxlength="${COMPANION_NAME_MAX}" autocomplete="off" value="${esc(c.name || '')}"/><button class="primary" type="submit">Enregistrer</button></div><p class="small" role="status"></p></form><p class="small">En réserve : ${treatCount(hero, c.treats.available)}. Déjà ${kind.treat.one === 'os' ? 'donnés' : 'données'} : ${c.treats.given}.</p><p class="small">Pensez à faire une sauvegarde pour ne pas perdre ${kind.the}.</p></section>`;
    },
    bindParent() {
      const el = document.querySelector('[data-companion-parent]'); if (!el) return;
      el.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        const name = setCompanionName(getProfile(), hero, el.querySelector('input').value);
        if (name) { save(); el.querySelector('input').value = name; }
        el.querySelector('[role=status]').textContent = name ? `Nom enregistré : ${name}.` : `Nom non enregistré. ${REFUSED}`;
      });
    },
    /* Ajout au message de réinitialisation. */
    resetWarning() { const c = getCompanion(getProfile(), hero); return c ? ` ${c.name || (kind.the[0].toUpperCase() + kind.the.slice(1))} et ses ${kind.treat.many} seront aussi effacés.` : ''; }
  };
}
