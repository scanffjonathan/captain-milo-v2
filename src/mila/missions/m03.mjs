// Déclaration de la mission 03 de Wonder Mila pour l'espace Mila.
import { M03_ID, M03_CONTENT_VERSION, M03_CHALLENGES, M03_TEXT, M03_ITEMS_PER_CHALLENGE } from './m03-data.mjs';
import { M03_ASSET_FILES } from './m03-art.mjs';
import { M03_VIEW } from './m03-view.mjs';

export const MILA_M03 = {
  id: M03_ID, number: 3, contentVersion: M03_CONTENT_VERSION,
  title: 'L’anniversaire enchanté',
  summary: 'Un tourbillon magique a dispersé la fête de la princesse : aide Wonder Mila à tout préparer avant l’arrivée des invités.',
  challenges: M03_CHALLENGES, itemsPerChallenge: M03_ITEMS_PER_CHALLENGE, text: M03_TEXT,
  puzzleImage: M03_ASSET_FILES.puzzle,
  puzzleAlt: 'Wonder Mila, la princesse et les licornes fêtent l’anniversaire au château',
  gadget: 'starCape',
  view: M03_VIEW
};
