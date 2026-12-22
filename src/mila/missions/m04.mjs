// Déclaration de la mission 04 de Wonder Mila pour l'espace Mila.
import { M04_ID, M04_CONTENT_VERSION, M04_CHALLENGES, M04_TEXT, M04_ITEMS_PER_CHALLENGE } from './m04-data.mjs';
import { M04_ASSET_FILES } from './m04-art.mjs';
import { M04_VIEW } from './m04-view.mjs';

export const MILA_M04 = {
  id: M04_ID, number: 4, contentVersion: M04_CONTENT_VERSION,
  title: 'L’atelier des fées',
  summary: 'La grande baguette magique a perdu ses pouvoirs : aide Wonder Mila à remettre de l’ordre dans l’atelier des fées.',
  challenges: M04_CHALLENGES, itemsPerChallenge: M04_ITEMS_PER_CHALLENGE, text: M04_TEXT,
  puzzleImage: M04_ASSET_FILES.puzzle,
  puzzleAlt: 'La grande baguette brille de nouveau : Wonder Mila et les fées fêtent le retour de la magie',
  gadget: 'fairyBracelet',
  view: M04_VIEW
};
