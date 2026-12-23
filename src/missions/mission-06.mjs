// Métadonnées et identifiants stables de la mission du parc. `key` range les
// pièces dans `rewards.missions.m06` et désigne la mission qui donne le chien.
export const M06_CHALLENGES = Object.freeze([
  { id: 'M06.D01', title: 'Traverser le trou' },
  { id: 'M06.D02', title: 'Dérégler la machine' },
  { id: 'M06.D03', title: 'Les caisses à indices' },
  { id: 'M06.D04', title: 'Le sac de secours' },
  { id: 'M06.D05', title: 'Les lampes du tunnel' },
  { id: 'M06.D06', title: 'Que s’est-il passé ?' },
]);

export const MISSION_06 = Object.freeze({
  id: 'mission.06.park',
  key: 'm06',
  title: 'Le toutou perdu',
  introductionImage: './mission-06-introduction.webp',
  puzzleImage: './mission-06-puzzle.webp',
  story: [
    'Le Docteur Panne rêve de trouver le plus gros os de dinosaure du monde.',
    'Il a inventé une machine qui creuse toute seule.',
    "Mais elle s'est emballée et a fait des trous partout dans le parc !",
    "Un petit chien sans maison a suivi l'odeur de l'os. Il est coincé au fond d'un tunnel.",
  ],
  invitation: 'Aide Captain Milo à retrouver le toutou !',
  ending: 'Le petit chien saute dans les bras de Milo ! Milo lui donne un collier avec un éclair. Le Docteur Panne a enfin son os géant… mais il est en plastique !',
  challenges: M06_CHALLENGES,
});
