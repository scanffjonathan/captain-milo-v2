// Déclaration de la mission 09 de Wonder Mila pour l'espace Mila.
import { M09_ID, M09_CONTENT_VERSION, M09_CHALLENGES, M09_TEXT, M09_ITEMS_PER_CHALLENGE } from './m09-data.mjs';
import { M09_ASSET_FILES } from './m09-art.mjs';
import { M09_VIEW } from './m09-view.mjs';

export const MILA_M09 = {
  id: M09_ID, number: 9, contentVersion: M09_CONTENT_VERSION,
  title: 'Le courrier des fées',
  summary: 'Le vent a emporté les lettres et mélangé les numéros : aide Wonder Mila à distribuer le courrier.',
  challenges: M09_CHALLENGES, itemsPerChallenge: M09_ITEMS_PER_CHALLENGE, text: M09_TEXT,
  puzzleImage: M09_ASSET_FILES.puzzle,
  puzzleAlt: 'Wonder Mila et sa licorne distribuent le courrier dans le village des fées',
  gadget: 'fairyBoots',
  asksAlone: true,
  view: M09_VIEW
};
