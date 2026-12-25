// Déclaration de la mission 08 de Wonder Mila pour l'espace Mila.
import { M08_ID, M08_CONTENT_VERSION, M08_CHALLENGES, M08_TEXT, M08_ITEMS_PER_CHALLENGE } from './m08-data.mjs';
import { M08_ASSET_FILES } from './m08-art.mjs';
import { M08_VIEW } from './m08-view.mjs';

export const MILA_M08 = {
  id: M08_ID, number: 8, contentVersion: M08_CONTENT_VERSION,
  title: 'Le spectacle des étoiles',
  summary: 'Le vent a tout mélangé dans les coulisses : aide Wonder Mila à préparer le spectacle des licornes.',
  challenges: M08_CHALLENGES, itemsPerChallenge: M08_ITEMS_PER_CHALLENGE, text: M08_TEXT,
  puzzleImage: M08_ASSET_FILES.puzzle,
  puzzleAlt: 'Wonder Mila et les licornes saluent sur la scène, sous les étoiles',
  gadget: 'magicWhistle',
  view: M08_VIEW
};
