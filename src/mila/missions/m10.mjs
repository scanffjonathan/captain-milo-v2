// Déclaration de la mission 10 de Wonder Mila pour l'espace Mila.
// Pas de gadget pour Mila : la mission fait gagner la selle étoilée de la licorne.
import { M10_ID, M10_CONTENT_VERSION, M10_CHALLENGES, M10_TEXT, M10_ITEMS_PER_CHALLENGE } from './m10-data.mjs';
import { M10_ASSET_FILES } from './m10-art.mjs';
import { M10_VIEW } from './m10-view.mjs';

export const MILA_M10 = {
  id: M10_ID, number: 10, contentVersion: M10_CONTENT_VERSION,
  title: 'La maison de poupées',
  summary: 'Le chat a sauté sur la maison de poupées : aide Wonder Mila à remettre chaque chose à sa place.',
  challenges: M10_CHALLENGES, itemsPerChallenge: M10_ITEMS_PER_CHALLENGE, text: M10_TEXT,
  puzzleImage: M10_ASSET_FILES.puzzle,
  puzzleAlt: 'La maison de poupées est rangée : les poupées fêtent Wonder Mila et sa licorne',
  companionGadget: 'starSaddle',
  asksAlone: true,
  view: M10_VIEW
};
