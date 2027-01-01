// Rendu des items de la mission 05 « Le collier de la sirène ».
// Aucun indice avant la réponse : cartes et zones identiques, aucun chiffre,
// aucun retour avant la coche.
import { M05_ASSET_FILES, imgTag, beadTag, lengthSvg, heightSvg, sizeSvg, zoneStyle, animalStyle, placedSvg, reefSvg, necklaceSvg } from './m05-art.mjs';
import { treasures, relationSaid } from './m05-data.mjs';

const correcting = cur => ['correction', 'final'].includes(cur.phase);
const interactive = cur => ['first', 'retry'].includes(cur.phase);
const last = cur => cur.answers[cur.answers.length - 1];

/* Phrase de correction, d'après ce qui a été validé. */
export function m05Correction(item, answered) {
  if (item.mechanic_id === 'place_two') {
    const wrong = (answered?.relations || []).filter(r => r.correct !== true);
    return `Regarde, ${(wrong.length ? wrong : item.relations).map(r => relationSaid(item, r)).join(' et ')}.`;
  }
  if (item.mechanic_id === 'distribute' && !item.initial) {
    const n = answered?.answer?.coffre || 0;
    return `${n ? `Tu as mis ${treasures(item.object, n)}` : 'Le coffre est encore vide'}. ${item.correction}`;
  }
  if (item.reversed && !item.fixed && [...item.expected].reverse().every((id, i) => answered?.answer?.[i] === id)) return item.reversed;
  return item.correction;
}

export const M05_VIEW = {
  goal: { emoji: '🧜‍♀️', label: 'La princesse sirène' },
  introArt: esc => `<img class="m01-intro-art" src="${esc(M05_ASSET_FILES.introduction)}" alt="Wonder Mila plonge au fond de l’océan pour aider la princesse sirène, qui a perdu son collier"/>`,
  correctionText: (item, cur) => m05Correction(item, last(cur)),

  selectOne(item, cur, { challengeId, esc, phaseClass, locked, star }) {
    let options = cur.optionOrder.map(id => item.options.find(o => o.id === id)), then = '';
    // D6 : en correction, les deux images sont remises dans l'ordre avant → après.
    if (challengeId === 'D6' && correcting(cur)) { options = item.options; then = '<span class="m03-then" aria-hidden="true">➜</span>'; }
    const inner = o => (challengeId === 'D1' ? (item.vertical ? heightSvg(item.object, o.size) : lengthSvg(item.object, o.size, o.thick)) : challengeId === 'D3' ? sizeSvg(item.object, o.size) : challengeId === 'D6' ? imgTag(o.picture) : beadTag(o));
    const chosen = cur.phase === 'success' ? last(cur).answer : correcting(cur) ? item.accepted_answers[0] : null;
    const necklace = item.sequence ? `<div class="m04-garland m05-necklace" aria-label="Le collier">${necklaceSvg(item.sequence, item.options.find(o => o.id === chosen))}</div>` : '';
    const kind = challengeId === 'D1' ? (item.vertical ? 'heights' : 'lengths') : challengeId.toLowerCase();
    return `${necklace}<div class="m01-options m04-options m05-${kind} count-${options.length}">${options.map(o => { const state = phaseClass(cur, o.id, item); return `<button class="m01-option m04-option ${state}" data-m01-option="${esc(o.id)}" aria-label="Carte" ${locked(cur) ? 'aria-disabled="true"' : ''}><span class="m04-art">${inner(o)}</span>${state === 'is-success' ? star : ''}</button>`; }).join(then)}</div>`;
  },

  /* D2 : réserve et coffre, avec ou sans objets au départ. */
  distribute(item, cur, { work, star }) {
    const live = interactive(cur), fix = correcting(cur), n = live ? work.counts.coffre : last(cur).answer.coffre || 0, want = item.expected.coffre;
    const obj = (from, cls = '') => (live ? `<button class="m03-obj" data-m03-obj="${from}" aria-label="${from === 'reserve' ? 'Prendre' : 'Retirer'}">${imgTag(item.object)}</button>` : `<span class="m03-obj ${cls}">${imgTag(item.object)}</span>`);
    const inside = fix ? [...Array(Math.min(n, want)).fill(''), ...Array(Math.max(want - n, 0)).fill('m03-added'), ...Array(Math.max(n - want, 0)).fill('m03-removed')] : Array(n).fill('');
    const left = item.reserve - (fix ? Math.max(n, want) : n), waiting = item.initial && n === item.initial.coffre;
    return `<div class="m03-dist m05-dist ${cur.phase === 'success' ? 'is-done' : ''}"><div class="m03-reserve" data-m03-reserve aria-label="La réserve">${Array.from({ length: left }, () => obj('reserve')).join('')}</div><div class="m03-dests"><div class="m03-dest m05-dest" data-m03-dest="coffre"><div class="m03-holder">${imgTag('coffre-ouvert', 'm03-holder-img')}<div class="m03-placed">${inside.map(c => obj('coffre', c)).join('')}</div></div></div>${live ? `<button class="m03-check" data-m03-check aria-label="J’ai fini" ${waiting ? 'disabled' : ''}>✔</button>` : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  },

  place(item, cur, { esc, star, reserve, shownZone, last: answered }) {
    const tried = correcting(cur) ? answered?.answer : null, animal = item.object.id;
    return `<div class="m01-place m04-place m05-place">${reserve(imgTag(animal))}<div class="m01-stage m05-stage ${shownZone ? `shown ${cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}` : ''}">${reefSvg(item, shownZone ? placedSvg(item, shownZone, animal) : '')}${item.zones.map(z => `<button class="m01-zone ${tried === z.id ? 'is-tried' : ''}" data-m01-zone="${esc(z.id)}" style="${zoneStyle(item, z.id)}" aria-label="Zone"></button>`).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  },

  placeTwo(item, cur, { work, esc, star }) {
    const live = interactive(cur), answer = live ? work.placements : last(cur).answer;
    const shown = correcting(cur) ? Object.fromEntries(item.relations.map(r => [r.object, r.zones[0]])) : answer;
    const tag = (o, cls, style = '') => (live ? `<button class="m04-animal ${cls} ${work.selected === o ? 'selected' : ''}" data-m04-obj="${esc(o)}" aria-label="Animal à placer"${style}>${imgTag(o)}</button>` : `<span class="m04-animal ${cls} ${shown[o] !== answer[o] ? 'm04-moved' : ''}"${style}>${imgTag(o)}</span>`);
    return `<div class="m01-place m04-place m04-two m05-place"><div class="m04-side"><div class="m04-reserve" data-m04-reserve aria-label="La réserve">${item.objects.map(o => `<div class="m04-slot">${shown[o] ? '' : tag(o, '')}</div>`).join('')}</div>${live ? '<button class="m03-check m04-check" data-m04-check aria-label="J’ai terminé">✔</button>' : ''}</div><div class="m01-stage m05-stage ${live ? '' : cur.phase === 'success' ? 'is-success' : 'is-correct-shown'}">${reefSvg(item)}${item.zones.map(z => `<button class="m01-zone" data-m04-zone="${esc(z.id)}" style="${zoneStyle(item, z.id)}" aria-label="Zone"></button>`).join('')}${item.objects.filter(o => shown[o]).map(o => tag(o, 'on-stage', ` style="${animalStyle(item, shown[o], o)}"`)).join('')}${cur.phase === 'success' ? star : ''}</div></div>`;
  },

  /* `art` et `mine` : images de M10 et réponse de l'enfant, montrée avant la bonne.
     D3 et D6 : objets à ranger, trois places égales, flèche de lecture, coche. */
  order(item, cur, { work, row, slotId, esc, star, art: own }, mine = false) {
    const live = interactive(cur), answer = live ? row : last(cur).answer, shown = correcting(cur) && !mine ? item.expected : answer;
    const art = id => { const c = item.cards.find(x => x.id === id); return own ? own(c) : c.picture ? imgTag(c.picture) : sizeSvg(item.object, c.size); };
    const card = (id, i = -1) => (live && id !== item.fixed ? `<button class="m05-card ${work.selected === id ? 'selected' : ''}" data-m04-obj="${esc(id)}" aria-label="À ranger">${art(id)}</button>` : `<span class="m05-card ${id === item.fixed ? 'fixed' : ''} ${i >= 0 && !live && answer[i] !== id ? 'm04-moved' : ''}">${art(id)}</span>`);
    const reserve = `<div class="m05-shelf ${live ? '' : 'is-empty'}" data-m04-reserve aria-label="La réserve">${live ? cur.cardOrder.map(id => `<div class="m05-seat">${row.includes(id) ? '' : card(id)}</div>`).join('') : ''}</div>`;
    const slots = shown.map((id, i) => `<div class="m05-slot" data-m04-zone="${slotId(i)}">${id ? card(id, i) : ''}</div>`).join('');
    return `<div class="m05-order ${cur.phase === 'success' ? 'is-done' : ''}">${reserve}<div class="m05-row"><div class="m05-track"><div class="m05-slots">${slots}</div><svg class="m05-arrow" viewBox="0 0 400 24" aria-hidden="true" preserveAspectRatio="none"><path d="M8 12 H388 M374 3 L390 12 L374 21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${live ? `<button class="m03-check m04-check" data-m04-check aria-label="J’ai terminé" ${row.includes(null) ? 'disabled' : ''}>✔</button>` : ''}</div>${cur.phase === 'success' ? star : ''}</div>`;
  }
};
