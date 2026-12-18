# Captain Milo — première version jouable

Application web locale pour les premières missions de lecture de Captain Milo. La première mission, **La ville dans le noir**, est intégrée avec un parcours adapté à la déclaration initiale du parent : une seule correspondance A ou M est introduite dans une session lorsque nécessaire ; la fusion MA n'est proposée que si A et M sont déclarés connus.

## Lancer l'application

Pré-requis : Node.js 20 ou plus récent.

```powershell
npm install
npm run dev
```

Ouvrir l'adresse affichée (habituellement `http://localhost:5173`). Pour vérifier la production :

```powershell
npm run build
```

Les données de jeu sont enregistrées dans le `localStorage` du navigateur : fermer ou actualiser la page ne les efface pas. Le bouton de réinitialisation de l'espace parent permet de repartir d'un profil de test vierge.

## Ce qui est livré

- Mission 01 et ses étapes narratives : reconnaissance visuelle, diagnostic parent, chasse au son, lettre initiale, syllabes orales occasionnelles, générateur et code.
- Modes automatique, découverte non évaluée et validation parentale.
- Correction visible après la première réponse ; l'historique conserve ce premier résultat.
- États distincts de notion, déclarations parentales, historique détaillé, sessions et prochaine révision, avec règles de maîtrise paramétrables dans `src/store.js`. Une réponse faite juste après modèle (`nearModel`) reste un entraînement et ne crédite pas une maîtrise autonome.
- Tableau de bord parent séparé, états des graphèmes A/M, suivi des compétences du périmètre de la mission et dernières réponses.
- Récompenses graphiques non pédagogiques : lumières et éclairs de puzzle.

## Architecture

| Fichier | Rôle |
|---|---|
| `src/data.js` | Contenu validé de la mission, banque B1 réduite aux items réellement utilisés, objectifs et statuts. |
| `src/store.js` | Profil persistant, historique brut et calcul de maîtrise. |
| `src/main.js` | Orchestration adaptative, écrans et mini-jeux réutilisables. |
| `src/style.css` | Interface tactile, responsive et univers graphique. |

## Moteur pédagogique

- La reconnaissance visuelle dispose de cinq paliers : une lettre parmi trois, plusieurs occurrences, casse mélangée, distracteurs visuellement proches, puis recherche dans des mots. Le palier monte seulement après des réussites observées ; il redescend naturellement à un palier simple lorsque les observations sont insuffisantes.
- Les sons des lettres restent validés par le parent et sont stockés séparément de la reconnaissance visuelle et du nom des lettres.
- Les chasses au son alternent A et M dès qu'ils sont connus. Elles deviennent multi-réponses après des observations suffisantes, avec plusieurs exemples dans une même question.
- Le comptage syllabique est présenté au début puis devient une révision espacée : après maîtrise, une session sur cinq au maximum le propose ; les autres sessions utilisent une révision plus utile de son initial.
- `syllableCatalog` contient les combinaisons cumulatives possibles. Une combinaison n'est proposée que si tous ses graphèmes ont déjà été déclarés/enseignés. La Mission 01 n'utilise donc que **MA** : I, L et O sont prévus pour les prochaines fiches, jamais injectés dans la première mission.

La répartition 50 % acquis / 30 % en acquisition / 20 % nouveaux est une cible du planificateur multi-missions. Elle ne peut pas être appliquée strictement à la Mission 01, qui ne contient volontairement que A et M ; le moteur privilégie alors la notion la moins sûre et alterne les deux dès que possible.

Les ressources source sont conservées dans `public/`. Les pictogrammes utilisés pour les objets de la banque B1 sont des remplaçants clairement temporaires : les illustrations isolées prévues par la fiche ne figuraient pas parmi les ressources transmises.

## Ajouter une mission

1. Ajouter les graphèmes introduits, les items validés, leurs prérequis et leurs objectifs stables dans `src/data.js` (ou, pour la suite, dans un nouveau module `src/missions/mission-XX.js`). Ajouter uniquement les nouvelles syllabes permises au `syllableCatalog`.
2. Décrire le défi par son `mechanic_id`, son mode de validation et ses objectifs principaux/secondaires. Ne créditer que l'objectif réellement mesuré.
3. Ajouter le composant de mécanique réutilisable dans `src/main.js`, puis l'orchestration dans le plan de session. Une découverte appelle `setDiscovery`; un item évalué appelle `record` via `logItem`.
4. Ajouter les illustrations isolées dans `public/` et référencer leur `asset_id`, plutôt que d'inventer des mots ou des réponses.
5. Vérifier les prérequis, la correction post-réponse, la persistance et la variante sans prérequis.

## Limites à traiter avant une expérimentation longue

- Les illustrations B1 à intégrer sont manquantes ; les emoji sont adaptés au prototype, pas à la version finale enfant.
- La validation « A et M prêts pour fusion » doit, à terme, exiger la confirmation observée définie dans la fiche, et non seulement la déclaration au démarrage. Le modèle de données permet déjà cette évolution via l'historique.
- Le calcul de consolidation à J+7, l'équilibrage fin 50/30/20 et le planificateur multi-missions restent des paramètres de travail : les seuils dans `src/store.js` sont modifiables sans perdre l'historique et ne doivent pas être présentés comme validés scientifiquement.
