// Déclaration de la mission 02 de Wonder Mila pour l'espace Mila.
import { M02_ID, M02_CONTENT_VERSION, M02_CHALLENGES, M02_TEXT, M02_ITEMS_PER_CHALLENGE } from './m02-data.mjs';
import { M02_ASSET_FILES } from './m02-art.mjs';
import { M02_VIEW } from './m02-view.mjs';

export const MILA_M02 = {
  id: M02_ID, number: 2, contentVersion: M02_CONTENT_VERSION,
  title: 'Les animaux cachés',
  summary: 'Les animaux du parc jouent à cache-cache : aide Wonder Mila à les retrouver avant le goûter.',
  challenges: M02_CHALLENGES, itemsPerChallenge: M02_ITEMS_PER_CHALLENGE, text: M02_TEXT,
  puzzleImage: M02_ASSET_FILES.puzzle,
  puzzleAlt: 'Wonder Mila et tous les animaux retrouvés dans le parc',
  gadget: 'wand',
  view: M02_VIEW
};
