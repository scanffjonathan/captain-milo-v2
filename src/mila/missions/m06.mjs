// Déclaration de la mission 06 de Wonder Mila pour l'espace Mila.
// Pas de gadget : la mission fait gagner la licorne (src/companions/companion.mjs).
import { M06_ID, M06_CONTENT_VERSION, M06_CHALLENGES, M06_TEXT, M06_ITEMS_PER_CHALLENGE } from './m06-data.mjs';
import { M06_ASSET_FILES } from './m06-art.mjs';
import { M06_VIEW } from './m06-view.mjs';

export const MILA_M06 = {
  id: M06_ID, number: 6, contentVersion: M06_CONTENT_VERSION,
  title: 'La licorne timide',
  summary: 'Une petite licorne très timide aimerait avoir une amie : aide Wonder Mila à l’apprivoiser, tout doucement.',
  challenges: M06_CHALLENGES, itemsPerChallenge: M06_ITEMS_PER_CHALLENGE, text: M06_TEXT,
  puzzleImage: M06_ASSET_FILES.puzzle,
  puzzleAlt: 'Wonder Mila galope sur le dos de la licorne, au-dessus de la forêt, sur un grand arc-en-ciel',
  companion: 'wonder-mila',
  view: M06_VIEW
};
