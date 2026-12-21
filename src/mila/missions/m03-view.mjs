// Rendu des items de la mission 03 « L'anniversaire enchanté ».
// Aucun indice avant la réponse : pas de chiffre, pas de case révélant la
// quantité, pas de marquage au toucher ; l'appariement (D4), le contour (D5)
// et l'ordre avant → après (D6) ne sont montrés qu'en correction.
import { M03_ASSET_FILES, groupSvg, groupSize, pairingSvg, imgTag } from './m03-art.mjs';
import { OBJECTS, quantity, numberWord } from './m03-data.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const lastAnswer = cur => cur.answers[cur.answers.length - 1]?.answer;
const sum = counts => Object.values(counts || {}).reduce((a, b) => a + b, 0);

/* Phrase de correction de la répartition, d'après ce qui a été validé. */
export function distributeCorrection(item, answer = {}) {
  const o = OBJECTS[item.object];
  if (item.distribute_mode === 'collection') {
    const placed = answer.panier || 0, target = item.expected.panier;
    const need = `Il en faut ${numberWord(target, o.f)}.`;
    if (!placed) return `Le panier est encore vide. ${need}`;
    return `Tu as mis ${quantity(item.object, placed)}. ${need}`;
  }
  const guest = item.destinations[0].kind === 'lapin' ? 'lapin' : 'licorne';
  const counts = item.destinations.map(d => answer[d.id] || 0);
  const none = counts.filter(c => c === 0).length;
  const many = counts.filter(c => c > 1);
  const parts = [];
  if (none) parts.push(none === 1 ? (guest === 'lapin' ? 'Un lapin n’a rien' : 'Une licorne n’a rien') : `${numberWord(none, guest !== 'lapin')} ${guest}s n’ont rien`);
  for (const c of many) parts.push(`${parts.length ? (guest === 'lapin' ? 'un autre' : 'une autre') : (guest === 'lapin' ? 'un lapin' : 'une licorne')} en a ${numberWord(c, o.f)}`);
  const said = parts.length ? `${parts.join(', ')}. ` : '';
  return `${said.charAt(0).toUpperCase()}${said.slice(1)}Chaque ${guest} doit en avoir ${o.f ? 'une' : 'un'}.`;
}

/* Objets placés dans une destination ; en correction, la bonne quantité est
   montrée en ajoutant (halo) ou en retirant (estompé) par rapport à la réponse. */
function placedObjects(item, dest, { counts, interactive, correction, answer }) {
  const obj = item.object;
  if (correction) {
    const given = answer[dest.id] || 0, want = item.expected[dest.id];
    const keep = Math.min(given, want), add = Math.max(want - given, 0), remove = Math.max(given - want, 0);
    return [...Array(keep).fill(''), ...Array(add).fill('m03-added'), ...Array(remove).fill('m03-removed')].map(c => `<span class="m03-obj ${c}">${imgTag(obj)}</span>`);
  }
  return Array.from({ length: counts[dest.id] || 0 }, () => interactive
    ? `<button class="m03-obj" data-m03-obj="${dest.id}" aria-label="Retirer">${imgTag(obj)}</button>`
    : `<span class="m03-obj">${imgTag(obj)}</span>`);
}

export const M03_VIEW = {
  goal: { emoji: '🎂', label: 'La fête de la princesse' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M03_ASSET_FILES.introduction)}" alt="Wonder Mila arrive au château pour sauver la fête d’anniversaire"/>`,
  introProvisional: () => false,
  correctionText: (item, cur) => (item.mechanic_id === 'distribute' ? distributeCorrection(item, lastAnswer(cur)) : item.correction),

  selectOne(item, cur, { challengeId, esc, phaseClass, locked, star }) {
    let options = cur.optionOrder.map(id => item.options.find(o => o.id === id));
    const last = lastAnswer(cur);
    let top = '';
    let between = '';
    if (challengeId === 'D1' || challengeId === 'D4') {
      const size = groupSize(Math.max(...item.options.map(o => o.count), item.model || 0));
      const card = o => groupSvg(item.object, o.count, { layout: o.spacing || item.layout || 'line', size });
      if (item.model) top += `<div class="m03-model" aria-label="Le modèle">${groupSvg(item.object, item.model, { size })}</div>`;
      // D4 : l'appariement un à un est montré dans la démonstration (avant la
      // réponse, c'est la démonstration elle-même) et en correction.
      if (challengeId === 'D4' && (correcting(cur) || item.mode === 'discovery')) {
        const right = item.options.find(o => item.accepted_answers.includes(o.id)).count;
        const [a, b] = item.model ? [item.model, right] : [options[0].count, options[1].count];
        top = `<div class="m03-pairing">${pairingSvg(item.object, a, b)}</div>`;
      }
      return `${top}<div class="m01-options m03-options m03-groups count-${options.length}">${options.map(o => `<button class="m01-option m03-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="Groupe" ${locked(cur) ? 'aria-disabled="true"' : ''}><span class="m03-card-art">${card(o)}</span>${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</button>`).join('')}</div>`;
    }
    if (challengeId === 'D5') {
      const gem = cur.phase === 'success' ? `<span class="m03-gem m03-gem-${esc(last)}">${imgTag(last)}</span>` : '';
      top = `<div class="m03-crown">${imgTag('couronne')}${gem}</div>`;
      const shape = o => `<span class="m03-shape ${item.grey ? 'grey' : ''}" style="${o.rotate ? `transform:rotate(${o.rotate}deg)` : ''}">${imgTag(o.shape)}</span>`;
      return `${top}<div class="m01-options m03-options m03-shapes count-${options.length}">${options.map(o => `<button class="m01-option m03-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="Pierre" ${locked(cur) ? 'aria-disabled="true"' : ''}>${shape(o)}${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</button>`).join('')}</div>`;
    }
    // D6 : en correction, les deux images sont remises dans l'ordre avant → après.
    if (correcting(cur)) { options = ['avant', 'apres'].map(id => item.options.find(o => o.id === id)); between = '<span class="m03-then" aria-hidden="true">➜</span>'; }
    return `<div class="m01-options m03-options m03-states count-2">${options.map(o => `<button class="m01-option m03-option ${phaseClass(cur, o.id, item)}" data-m01-option="${esc(o.id)}" aria-label="Image" ${locked(cur) ? 'aria-disabled="true"' : ''}>${imgTag(`${item.object}-${o.state}`)}${phaseClass(cur, o.id, item) === 'is-success' ? star : ''}</button>`).join(between)}</div>`;
  },

  /* distribute : réserve sur la nappe, destinations dessous, coche neutre. */
  distribute(item, cur, { work, star }) {
    const interactive = ['first', 'retry'].includes(cur.phase);
    const correction = correcting(cur);
    const answer = lastAnswer(cur) || {};
    const counts = interactive ? work.counts : answer;
    const used = correction ? sum(item.expected) : sum(counts);
    const left = item.reserve - used;
    const selected = interactive && work.selected === 'reserve';
    const reserve = Array.from({ length: left }, (_, i) => interactive
      ? `<button class="m03-obj ${selected && i === left - 1 ? 'selected' : ''}" data-m03-obj="reserve" aria-label="Prendre">${imgTag(item.object)}</button>`
      : `<span class="m03-obj">${imgTag(item.object)}</span>`).join('');
    const dests = item.destinations.map(d => {
      const objs = placedObjects(item, d, { counts, interactive, correction, answer });
      const guest = d.kind === 'panier' ? '' : `<span class="m03-guest">${imgTag(d.kind)}</span>`;
      const box = d.kind === 'panier' ? 'panier' : 'assiette';
      return `<div class="m03-dest m03-dest-${box}" data-m03-dest="${d.id}">${guest}<div class="m03-holder">${imgTag(box, 'm03-holder-img')}<div class="m03-placed n-${objs.length}">${objs.join('')}</div></div></div>`;
    }).join('');
    const check = interactive ? '<button class="m03-check" data-m03-check aria-label="J’ai fini">✔</button>' : '';
    return `<div class="m03-dist ${item.distribute_mode} dests-${item.destinations.length} ${cur.phase === 'success' ? 'is-done' : ''}"><div class="m03-reserve" data-m03-reserve aria-label="La réserve">${reserve}</div><div class="m03-dests">${dests}${check}</div>${cur.phase === 'success' ? star : ''}</div>`;
  }
};
