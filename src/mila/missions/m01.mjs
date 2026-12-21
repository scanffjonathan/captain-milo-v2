// Déclaration de la mission 01 de Wonder Mila pour l'espace Mila.
import { M01_ID, M01_CONTENT_VERSION, M01_CHALLENGES, M01_TEXT, M01_ITEMS_PER_CHALLENGE } from './m01-data.mjs';
import { m01PuzzleImage } from './m01-art.mjs';
import { M01_VIEW } from './m01-view.mjs';

export const MILA_M01 = {
  id: M01_ID, number: 1, contentVersion: M01_CONTENT_VERSION,
  title: 'La chambre sens dessus dessous',
  summary: 'Un petit vent farceur a tout mélangé : aide Wonder Mila à ranger sa chambre.',
  challenges: M01_CHALLENGES, itemsPerChallenge: M01_ITEMS_PER_CHALLENGE, text: M01_TEXT,
  get puzzleImage() { return m01PuzzleImage(); },
  puzzleAlt: 'La chambre de Wonder Mila toute rangée',
  gadget: 'tiara',
  view: M01_VIEW
};
