# Sauvegarde et restauration des profils

Section « Sauvegarde » présente dans les deux espaces parents. Un seul fichier contient les profils complets de Captain Milo et de Wonder Mila : pièces, puzzles, gadgets, réponses, déclarations, observations, partie en cours, ainsi que l'animal gagné (nom, gadgets, friandises).

À ne pas confondre avec l'export pédagogique (`docs/RETOUR_PEDAGOGIQUE.md`), qui sert à l'analyse et ne peut pas être restauré.

## Fonctionnement

- **Envoyer** : ouvre le partage de la tablette (e-mail, Drive…) si le navigateur le permet. **Enregistrer sur cet appareil** : téléchargement ordinaire. L'application n'envoie rien d'elle-même et ne sauvegarde pas automatiquement.
- **Restaurer** : le fichier est contrôlé avant toute écriture. Le parent voit, pour chaque profil, le contenu du fichier et celui de l'appareil, puis coche ce qu'il veut remplacer. Un profil plus récent sur l'appareil est signalé et décoché par défaut.
- Un profil restauré remplace entièrement celui de l'appareil ; il n'y a pas de fusion. « Annuler la restauration » reste possible tant que la page n'est pas rechargée.
- En cas d'échec d'écriture ou de relecture, l'état précédent est remis.

## Code et format

`src/backup/backup.mjs` (format, contrôle, restauration), `backup-ui.mjs` (section), `backup.css`. Tests : `tests/backup.test.mjs`.

Format `captain-milo.sauvegarde`, version 1 : `{ format, version, date, profils: { "captain-milo": …, "wonder-mila": … } }`. Les profils sont la copie exacte des clés `captain-milo-profile-v1` et `wonder-mila-profile-v1`. Le fichier porte l'extension `.txt`, car Chrome sur Android peut refuser le partage d'un `.json`. La date de dernière sauvegarde est dans une clé séparée, `captain-milo-last-backup-v1`, hors des profils.

## Si le code évolue

- Nouvelle donnée dans un profil existant : rien à faire, elle est copiée automatiquement. Les données ajoutées hors des deux clés ne seraient pas sauvegardées.
- Changement de structure d'un profil : la migration doit se faire à la lecture (`load`, `normalizeMilaProfile`) pour que les anciennes sauvegardes restent utilisables. Si sa `version` augmente, mettre à jour `BACKUP_PROFILES`, sinon les nouvelles sauvegardes seraient refusées.
- Nouveau héros : l'ajouter à `BACKUP_PROFILES` et à `createBackupPanel` dans `src/main.js`.

- Animal (`rewards.companion`) : absent des anciennes sauvegardes, qui restent valables ; présent mais abîmé, ou appartenant à l'autre héros, le fichier est refusé (`companionOk`). Le nommer ou lui donner une friandise compte comme un changement plus récent (`updatedAt`) dans la comparaison avec l'appareil.

## Limites

- Une sauvegarde ne contient que ce qui était joué à sa date.
- Le fichier n'est pas chiffré ; il contient le prénom saisi pour Mila, le nom des animaux et les commentaires du parent.
