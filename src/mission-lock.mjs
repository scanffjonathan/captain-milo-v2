/* Missions ouvertes l'une après l'autre, chez Milo et chez Mila (décision du
   créateur, 25 décembre 2026) : une mission reste fermée tant que la précédente
   n'a pas été jouée jusqu'au bout, même avec des erreurs ou des pièces manquantes.
   Rien n'est enregistré : tout se lit dans le profil, donc les anciens profils et
   les sauvegardes restaurées suivent la même règle. Une mission déjà commencée
   reste toujours ouverte. Une nouvelle mission est prise en compte dès qu'elle
   figure dans la liste de son héros (MILO_EXPORT_MISSIONS ou MILA_MISSIONS). */
const LOCK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"/><rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="currentColor"/></svg>';

/* Milo range ses pièces par clé courte (m01) et ses parties dans `sessions` ;
   Mila range ses pièces par identifiant et ses parties dans `history.sessions`. */
const piecesOf = (profile, mission) => {
  const missions = profile?.rewards?.missions || {};
  return (missions[mission.key] || missions[mission.id])?.pieces || [];
};
const sessionsOf = (profile, mission) => (profile?.sessions || profile?.history?.sessions || [])
  .filter(s => s.missionId === mission.id || (mission.key && s.mission === mission.key));

export const isMissionFinished = (profile, mission) => piecesOf(profile, mission).length >= mission.challenges.length || sessionsOf(profile, mission).some(s => s.finishedAt);
export const isMissionStarted = (profile, mission) => piecesOf(profile, mission).length > 0 || sessionsOf(profile, mission).length > 0;

export function isMissionOpen(profile, missions, number) {
  const previous = missions[number - 2], mission = missions[number - 1];
  // Mission absente de la liste : ne jamais bloquer l'enfant à cause d'un oubli.
  return !previous || isMissionFinished(profile, previous) || (!!mission && isMissionStarted(profile, mission));
}

/* Appelé après chaque rendu : ferme les cartes de l'accueil affiché, quel que
   soit le code qui les a ajoutées. */
export function lockMissionTiles(root, profile, missions) {
  root.querySelectorAll('.mission-tile[data-mission]').forEach(tile => {
    const number = Number(tile.dataset.mission);
    if (isMissionOpen(profile, missions, number)) return;
    const play = tile.querySelector('.mission-tile-play');
    tile.classList.add('mission-tile-locked');
    play.disabled = true;
    play.setAttribute('aria-label', `Mission ${number} fermée : termine d’abord la mission ${number - 1}`);
    play.insertAdjacentHTML('beforeend', `<span class="mission-tile-lock">${LOCK_ICON}</span>`);
    tile.querySelector('.mission-tile-foot > span').textContent = `Après la mission ${number - 1}`;
  });
}
