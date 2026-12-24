// Déclaration de la mission 07 de Wonder Mila pour l'espace Mila.
// Pas de gadget pour Mila : la mission fait gagner le collier à grelot de la
// licorne (`companionGadget`, src/companions/companion-gadgets.mjs).
import { M07_ID, M07_CONTENT_VERSION, M07_CHALLENGES, M07_TEXT, M07_ITEMS_PER_CHALLENGE } from './m07-data.mjs';
import { M07_ASSET_FILES } from './m07-art.mjs';
import { M07_VIEW } from './m07-view.mjs';

export const MILA_M07 = {
  id: M07_ID, number: 7, contentVersion: M07_CONTENT_VERSION,
  title: 'Le château endormi',
  summary: 'Une poussière de sommeil est tombée sur le château : aide Wonder Mila et sa licorne à réveiller tout le monde.',
  challenges: M07_CHALLENGES, itemsPerChallenge: M07_ITEMS_PER_CHALLENGE, text: M07_TEXT,
  puzzleImage: M07_ASSET_FILES.puzzle,
  puzzleAlt: 'Le château réveillé fait la fête : Wonder Mila danse avec la licorne, le roi danse avec le dragon',
  companionGadget: 'bell',
  view: M07_VIEW
};
