// Écrans de la révision « L'os enterré » : bouton de l'accueil, introduction, os qui sort
// de terre, fin avec le chien. Les exercices gardent l'écran de leur mission (5 ou 6),
// ouvert ici avec `review`, sans pièce, sans puzzle et sans changer sa partie en cours.
import { COMPANIONS, getCompanion, canEarnTreat, earnTreat, giveTreat, isReviewOpen } from '../companions/companion.mjs';
import { BONE, playTreat } from '../companions/companion-scene.mjs';
import { HEROES, confetti } from '../victory.mjs';
import { createStadiumGame, STADIUM_DELIVERY_IMAGES } from './stadium-game.mjs';
import { createParkGame } from './park-game.mjs';
import { SYLLABLE_MISSIONS } from './syllable-missions.mjs';
import { createSyllableGame } from './syllable-game.mjs';
import { REVIEW_TITLE, startMiloReview, openReviewStep, advanceMiloReview } from './milo-review.mjs';
import { esc } from './park-help.mjs';

const HERO = 'captain-milo', DOG = COMPANIONS[HERO];

export function boneButton(profile) {
  if (!isReviewOpen(profile, HERO)) return '';
  const today = canEarnTreat(profile, HERO);
  return `<button class="review-open bone-open ${today ? 'is-ready' : ''}" data-bone-open aria-label="${REVIEW_TITLE} : mission de révision${today ? ', un os à gagner aujourd’hui' : ', os du jour déjà gagné'}">${BONE}</button>`;
}

/* L'os couché dans la terre : `dug` de 0 (seul le bout dépasse) à 1 (entièrement sorti). */
export function buriedBone(dug) {
  const x = 48 + 374 * dug, mound = dug < 1 ? `<path d="M${x} 74V30q6-9 14-3t13-4 12 5 12-3V74Z" fill="#8f5a30" stroke="#4d2c14" stroke-width="3" stroke-linejoin="round"/><path d="M${x + 40} 20H448V74H${x + 40}Z" fill="#7a4a26"/><g fill="#5c3518"><circle cx="${x + 24}" cy="50" r="4"/><circle cx="${x + 15}" cy="63" r="3"/></g>` : '';
  const shape = (grow, fill) => `<g fill="${fill}"><rect x="42" y="${36 - grow}" width="366" height="${18 + 2 * grow}"/>${[[40, 36], [40, 54], [410, 36], [410, 54]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="${11 + grow}"/>`).join('')}</g>`;
  return `<svg class="buried-bone" viewBox="0 0 450 76" aria-hidden="true"><defs><clipPath id="bone-ground"><rect x="4" y="18" width="442" height="54" rx="18"/></clipPath></defs><rect x="2" y="16" width="446" height="58" rx="20" fill="#5c3518" stroke="#4d2c14" stroke-width="4"/>${shape(4, '#15151b')}${shape(0, '#fff6df')}<g clip-path="url(#bone-ground)">${mound}</g>${dug < 1 ? `<path d="M${x + 46} 19H436" stroke="#6ccf4f" stroke-width="7" stroke-linecap="round"/>` : ''}</svg>`;
}

function header(session, { caseToggle }) {
  const { index, total } = session.review, answered = !!session.feedback, done = index + (answered ? 1 : 0);
  return `<header class="game-top"><button class="icon-btn" id="leave" data-park-home data-stadium-home data-syl-home aria-label="Quitter">⌂</button><span class="exercise-count">${index + 1}/${total}</span><div class="chase review-garden ${answered ? 'just-grown' : ''}" role="img" aria-label="L’os est sorti de terre : ${done} sur ${total}">${buriedBone(done / total)}<img class="review-waiting" src="${DOG.image}" alt=""/></div><button class="icon-btn" id="parent" data-park-parent data-stadium-parent data-syl-parent aria-label="Espace parent">👨‍👩‍👧</button>${caseToggle(true)}</header>`;
}

/* `figure` : Milo debout avec ses gadgets portés, comme au repaire. */
export function createMiloReview({ figure, ...hooks }) {
  const { getProfile, save, setScreen, rerender } = hooks;
  let state = null, result = null;
  const show = screen => { setScreen(screen); rerender(); };
  const review = {
    header: session => header(session, hooks),
    // Rangé dans le profil pour reconnaître une page fermée pendant un exercice.
    entry: session => ({ review: true, reviewRole: session.review.role }),
    next() {
      if (advanceMiloReview(state, getProfile())) {
        delete getProfile().reviewProgress;
        result = { earned: earnTreat(getProfile(), HERO), given: false }; state = null;
        save(getProfile()); show('bone-end');
      } else open();
    },
    // Une révision quittée se recommence.
    quit(screen) { delete getProfile().reviewProgress; state = null; save(getProfile()); show(screen); },
  };
  const games = { park: createParkGame({ ...hooks, review }), stadium: createStadiumGame({ ...hooks, review }), ...Object.fromEntries(SYLLABLE_MISSIONS.map(mission => [mission.key, createSyllableGame(mission, { ...hooks, review })])) };
  const game = () => games[state.plan[state.index].source];
  function open() {
    const session = openReviewStep(state);
    getProfile().reviewProgress = session;
    game().open(session);
    save(getProfile()); show('bone-game');
  }
  const begin = () => { result = null; state = startMiloReview(getProfile(), () => crypto.randomUUID(), { images: STADIUM_DELIVERY_IMAGES }); open(); };

  const name = () => esc(getCompanion(getProfile(), HERO)?.name || DOG.the);
  function introView() {
    const text = canEarnTreat(getProfile(), HERO) ? `<p>${name()} a senti un os sous la terre.</p><p>Aide Captain Milo à creuser : à chaque jeu, l’os sort un peu plus.</p>` : '<p>L’os d’aujourd’hui est déjà gagné. On peut quand même jouer pour le plaisir.</p><p>Demain, il y aura un nouvel os à déterrer.</p>';
    return `<main class="mission-intro bone-intro"><button class="quiet-btn intro-back" data-bone-home>← Retour</button><section class="intro-card"><div class="intro-copy"><p class="intro-eyebrow">Mission de révision</p><h1>${REVIEW_TITLE}</h1><p class="intro-reader">À lire par l’adulte</p><div class="intro-story">${text}</div><button class="primary intro-start" data-bone-begin>C’est parti !</button></div><div class="bone-scene">${figure()}<img src="${DOG.image}" alt=""/>${buriedBone(0)}</div></section></main>`;
  }
  /* La scène du chien remplace la danse de Milo : pas de `data-celebrate`. */
  function endView() {
    const left = getCompanion(getProfile(), HERO)?.treats.available || 0, { earned, given } = result, give = left && !given;
    const title = given ? 'Miam !' : earned ? 'L’os est déterré !' : 'Bien joué !';
    const text = given ? `${name()} a adoré son os !` : earned ? `Bravo ! Tu as trouvé l’os de ${name()}.` : 'L’os d’aujourd’hui était déjà gagné. Demain, il y en aura un nouveau !';
    return `<main class="complete victory victory-milo review-end bone-end ${earned ? 'victory-mission' : 'victory-end'}">${earned && !given ? confetti(16, HEROES.milo.confetti) : ''}<div class="victory-hero">${figure()}</div><section class="victory-panel"><h1>${title}</h1><div class="victory-text">${text}</div>${earned && !given ? `<div class="review-harvest">${BONE}</div>` : ''}<div class="victory-actions">${give ? `<button class="primary huge" data-bone-give>Donner l’os à ${name()}</button>` : ''}<button class="quiet-btn" data-bone-home>${give ? 'Le garder pour plus tard' : 'Retour aux missions'}</button>${give ? '' : '<button class="quiet-btn" data-bone-begin>Rejouer</button>'}</div></section></main>`;
  }
  /* Fermée avant la fin, la scène laisse l'os en réserve. */
  async function give(button) {
    button.disabled = true;
    if (await playTreat(DOG.id, document.querySelector('.victory-hero .milo-figure')) && giveTreat(getProfile(), HERO)) { result.given = true; save(getProfile()); }
    rerender();
  }
  const handles = screen => screen.startsWith('bone-');
  const view = screen => screen === 'bone-game' && state ? game().view() : screen === 'bone-end' && result ? endView() : introView();
  function bind(screen) {
    if (screen === 'bone-game' && state) { game().bind(); return; }
    const on = (selector, fn) => document.querySelector(`#app ${selector}`)?.addEventListener('click', event => fn(event.currentTarget));
    on('[data-bone-home]', () => show('home'));
    on('[data-bone-begin]', begin);
    on('[data-bone-give]', give);
  }
  return { handles, view, bind, openIntro: () => show('bone-intro') };
}
