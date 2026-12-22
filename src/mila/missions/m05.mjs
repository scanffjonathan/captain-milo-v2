// Déclaration de la mission 05 de Wonder Mila pour l'espace Mila.
import { M05_ID, M05_CONTENT_VERSION, M05_CHALLENGES, M05_TEXT, M05_ITEMS_PER_CHALLENGE } from './m05-data.mjs';
import { M05_ASSET_FILES } from './m05-art.mjs';
import { M05_VIEW } from './m05-view.mjs';

export const MILA_M05 = {
  id: M05_ID, number: 5, contentVersion: M05_CONTENT_VERSION,
  title: 'Le collier de la sirène',
  summary: 'Une grosse vague a emporté le collier de la princesse sirène : aide Wonder Mila à retrouver les perles et à le réparer.',
  challenges: M05_CHALLENGES, itemsPerChallenge: M05_ITEMS_PER_CHALLENGE, text: M05_TEXT,
  puzzleImage: M05_ASSET_FILES.puzzle,
  puzzleAlt: 'Le collier est réparé : Wonder Mila et la princesse sirène font la fête dans le palais illuminé',
  gadget: 'pearlNecklace',
  view: M05_VIEW
};
