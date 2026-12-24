// Écrans propres à la révision « La carotte enchantée » : bouton de l'accueil,
// introduction, carotte qui pousse en haut des exercices, récolte à la fin.
// Les exercices eux-mêmes gardent le rendu de leur mission (mila-mission-ui.mjs).
import { COMPANIONS, getCompanion, canEarnTreat } from '../companions/companion.mjs';
import { companionPicture } from '../companions/companion-gadgets.mjs';
import { CARROT } from '../companions/companion-scene.mjs';
import { HEROES, confetti } from '../victory.mjs';
import { REVIEW_TITLE } from './mila-review.mjs';

const HERO = 'wonder-mila', UNICORN = COMPANIONS[HERO];

export function reviewButton(profile) {
  const today = canEarnTreat(profile, HERO);
  return `<button class="review-open ${today ? 'is-ready' : ''}" data-mila-review aria-label="${REVIEW_TITLE} : mission de révision${today ? ', une carotte à gagner aujourd’hui' : ', carotte du jour déjà gagnée'}">${CARROT}</button>`;
}

/* La carotte dans la terre, couchée le long du chemin : `grown` de 0 (graine) à 1 (mûre). */
export function growingCarrot(grown) {
  const tip = 58 + 372 * grown, thick = 7 + 13 * grown, leaf = .35 + .65 * grown;
  const rings = [.18, .34, .5, .66].map(k => 46 + (tip - 46) * k).filter(() => grown > .2).map((x, i) => `<path d="M${x} ${44 - thick * (.62 - i * .1)}q4 ${thick * .4} 0 ${thick * .75}" stroke="#d95f0a" stroke-width="3" fill="none"/>`).join('');
  const body = grown ? `<g transform="translate(44 44) scale(${leaf})" stroke="#15151b" stroke-width="4"><ellipse cx="-20" rx="21" ry="8" fill="#19c9c4" transform="rotate(38)"/><ellipse cx="-20" rx="21" ry="8" fill="#19c9c4" transform="rotate(-38)"/><ellipse cx="-22" rx="22" ry="8" fill="#5ce6c4"/></g><path d="M44 ${44 - thick}Q34 44 44 ${44 + thick} ${(44 + tip) / 2} ${44 + thick * .9} ${tip} 45 ${(44 + tip) / 2} ${44 - thick * .9} 44 ${44 - thick}Z" fill="#ff8a1f" stroke="#15151b" stroke-width="4" stroke-linejoin="round"/>${rings}` : '<ellipse cx="46" cy="44" rx="11" ry="8" fill="#f7d79a" stroke="#15151b" stroke-width="4"/>';
  return `<svg class="review-carrot" viewBox="0 0 450 74" aria-hidden="true"><rect x="2" y="16" width="446" height="56" rx="20" fill="#7a4a26" stroke="#4d2c14" stroke-width="4"/><path d="M8 24q12-14 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 20 0" fill="none" stroke="#6ccf4f" stroke-width="7" stroke-linecap="round"/><g fill="#5c3518"><circle cx="120" cy="62" r="3"/><circle cx="214" cy="60" r="4"/><circle cx="322" cy="63" r="3"/><circle cx="402" cy="58" r="4"/></g>${body}</svg>`;
}

export function reviewHeader(state, profile) {
  const total = state.plan.length, answered = ['success', 'final'].includes(state.current?.phase), done = state.index + (answered ? 1 : 0);
  return `<header class="game-top"><button class="icon-btn" id="leave" data-m01-leave aria-label="Quitter">⌂</button><span class="exercise-count">${state.index + 1}/${total}</span><div class="chase review-garden ${answered ? 'just-grown' : ''}" role="img" aria-label="La carotte a poussé : ${done} sur ${total}">${growingCarrot(done / total)}${companionPicture(profile, HERO, 'review-waiting')}</div><button class="icon-btn" id="parent" data-m01-parent aria-label="Espace parent">👨‍👩‍👧</button></header>`;
}

export function reviewIntro({ profile, esc, milaFigure }) {
  const name = esc(getCompanion(profile, HERO)?.name || UNICORN.the), today = canEarnTreat(profile, HERO);
  const text = today ? `${name} a très envie d’une carotte enchantée ! Aide Mila à la faire pousser : à chaque jeu, la carotte grandit.` : `La carotte d’aujourd’hui est déjà gagnée. On peut quand même jouer pour le plaisir. Demain, Mila plantera une nouvelle graine.`;
  return `<main class="mila-play mila-intro mila-theme review-intro"><button class="quiet-btn" data-mila-home>← Missions</button><div class="mila-intro-grid"><figure class="review-scene">${milaFigure('review-mila')}${companionPicture(profile, HERO, 'review-pet')}${growingCarrot(0)}</figure><section><p class="eyebrow">Révision</p><h1>${REVIEW_TITLE}</h1><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${text}</p><div class="mila-intro-actions"><button class="primary huge" data-m01-begin>C’est parti !</button></div></section></div></main>`;
}

/* Récolte. La scène de la licorne remplace la danse de Mila : pas de `data-celebrate`. */
export function reviewEnd({ profile, review, esc, milaFigure }) {
  const companion = getCompanion(profile, HERO), name = esc(companion?.name || UNICORN.the), left = companion?.treats.available || 0;
  const title = review.given ? 'Miam !' : review.earned ? 'La carotte est mûre !' : 'Bien joué !';
  const text = review.given ? `${name} a adoré sa carotte enchantée !` : review.earned ? `Bravo ! Tu as récolté la carotte enchantée de ${name}.` : 'La carotte d’aujourd’hui était déjà gagnée. Demain, une nouvelle graine !';
  const give = left && !review.given ? `<button class="primary huge" data-review-give>Donner la carotte à ${name}</button>` : '';
  return `<main class="complete victory victory-mila review-end ${review.earned ? 'victory-mission' : 'victory-end'}">${review.earned ? confetti(16, HEROES.mila.confetti) : ''}<div class="victory-hero">${milaFigure('', 'success')}</div><section class="victory-panel"><h1>${title}</h1><div class="victory-text"><p class="mila-adult-text"><b>À lire à l’enfant :</b> ${text}</p></div>${review.earned && !review.given ? `<div class="review-harvest">${CARROT}</div>` : ''}<div class="victory-actions">${give}<button class="quiet-btn" data-mila-home>${give ? 'La garder pour plus tard' : 'Retour aux missions'}</button>${give ? '' : '<button class="quiet-btn" data-m01-replay>Rejouer</button>'}</div></section></main>`;
}
