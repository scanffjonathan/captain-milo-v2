// Chorégraphie de fin de mission (Milo et Mila), jouée en plein écran juste avant le bilan.
import { VICTORIES, drawVictory } from './hero-show.mjs';
import { playStage, reducedMotion } from './stage.mjs';

const COLORS = { milo: ['#2a72b8', '#0b2856', '#123a70'], mila: ['#a83c93', '#3d1055', '#5c1a70'] };
/* Gadgets portés : gagnés et sélectionnés au repaire, comme partout ailleurs. */
export const wornGadgets = rewards => Object.fromEntries(Object.keys(rewards?.equipped || {}).filter(id => rewards.equipped[id] && rewards.equipment?.[id]).map(id => [id, true]));

/* À appeler après l'affichage du bilan, seulement en sortant d'un exercice : revenir du
   puzzle ne rejoue pas la scène. Le bilan reste caché pendant la scène, pour que ses
   confettis et son gadget s'animent quand il apparaît. */
export async function celebrateMission({ root, rewards }) {
  const view = root.querySelector('.victory[data-celebrate]'); if (!view) return;
  const hero = view.dataset.celebrate, gadgets = wornGadgets(rewards[hero]), reduced = reducedMotion();
  view.classList.add('victory-waiting');
  try {
    await playStage({
      label: hero === 'mila' ? 'Mila fête la fin de la mission' : 'Milo fête la fin de la mission', closeText: 'Passer ➜', tapToClose: true,
      colors: COLORS[hero], floor: 634, duration: reduced ? 5 : VICTORIES[hero].duration,
      draw: (ctx, t, W) => drawVictory(ctx, hero, t, { W, gadgets, clock: t, reduced }),
    });
  } finally { view.classList.remove('victory-waiting'); }
}
