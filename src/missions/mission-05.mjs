import { M05_CHALLENGES } from './mission-05-plan.mjs';

// Répertoire préparatoire : ne pas exposer avant l'intégration des défis.
export const MISSION_05 = Object.freeze({
  id: 'mission.05.stadium',
  title: 'Le stade en folie',
  introductionImage: './mission-05-introduction.png',
  puzzleImage: './mission-05-puzzle.png',
  story: [
    'Le Docteur Panne rêve de devenir le meilleur footballeur du monde.',
    'Il a inventé une machine qui marque des buts toute seule.',
    "Mais elle s'est emballée et a envoyé des ballons partout dans le stade !",
    'Les joueurs ne retrouvent plus leurs affaires et le grand match ne peut pas commencer.',
  ],
  invitation: 'Aide Captain Milo à remettre le stade en ordre et à lancer le grand match !',
  challenges: M05_CHALLENGES,
});
