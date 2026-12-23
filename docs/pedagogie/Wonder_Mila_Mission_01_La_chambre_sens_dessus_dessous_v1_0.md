# Wonder Mila — Mission 01 « La chambre sens dessus dessous »
Fiche de mission — version 1.0 — 21 décembre 2026

> **Statut : version de référence, intégrée et publiée.** Rédigée par Claude (v0.1–v0.2), choix du §9 validés par le créateur le 20 décembre 2026, puis corrigée le 21 décembre 2026 selon les retours du créateur et de la relecture pédagogique. **Priorité : les règles permanentes Wonder Mila (v1.5 au 21 décembre 2026) priment sur cette fiche, le référentiel et le cahier des charges en cas de contradiction.** Les décisions marquées **[VALIDÉ CRÉATEUR]** sont récapitulées en §9.

---

## 0. Mise en œuvre (état au 21 décembre 2026)

- Code : `src/mila/missions/m01-data.mjs` (banques exactes de cette fiche), `m01-art.mjs` (dessins des objets et scènes), `src/mila/mila-mission-session.mjs` (déroulé adaptatif), `src/mila/mila-mission-ui.mjs` (écrans), mécanique `place` dans `src/mila/mila-engine.mjs`. Identifiant `mila-m01`.
- Illustrations définitives d'introduction et de puzzle : `public/mila/m01/introduction.webp` et `public/mila/m01/puzzle.webp` (fournies par le créateur, 16:9). Poses de Mila : `wonder-mila-standing.webp`, `wonder-mila-success.webp`, `wonder-mila-try.webp`.
- Écran de jeu au même gabarit que Captain Milo (défi 1/6, compteur de pièces, course, Mila à gauche qui réagit). Pas de pause ni de reprise, pas de boutons « répéter la consigne » ni « non évaluable » (règles v1.3).

---

## 1. Scénario court

**Introduction lue par l'adulte :**
« Cette nuit, un petit vent farceur est entré par la fenêtre de la chambre de Wonder Mila. Pfff ! Il a tout mélangé : les nounours, les ballons, les voitures et même les chaussettes ! Wonder Mila a besoin de toi pour remettre la chambre en ordre. Tu es prête ? »

**Fin de mission lue par l'adulte :**
« Bravo ! Grâce à toi, la chambre est toute rangée. Le petit vent farceur est reparti jouer dehors. Wonder Mila te dit merci ! »

Fil narratif entre les défis (une phrase de transition par défi, facultative, lue par l'adulte) :
1. « Les nounours se sont mélangés : il y en a des grands et des petits ! »
2. « Le chat se cache partout dans la chambre… »
3. « Le vent a mis des balles dans toutes les boîtes ! »
4. « Il faut remettre chaque jouet à sa place. »
5. « Les jouets doivent retourner dans leur coffre. »
6. « Les chaussettes ont perdu leur jumelle ! »

---

## 2. Objectifs pédagogiques

| Rôle | Notion (ID référentiel) | Cible stockée | Déclaration initiale | Modalité | Défi(s) |
|---|---|---|---|---|---|
| Principal | `gra.size.recognize` | `size=big`, `size=small` | Partiel | reconnaissance | D1 |
| Principal | `esp.on` | `esp.on/recognize`, `esp.on/placement` | Partiel | reconnaissance, manipulation | D2, D4 |
| Principal | `esp.under` | `esp.under/recognize`, `esp.under/placement` | Partiel | reconnaissance, manipulation | D2, D4 |
| Principal | `num.count` **[VALIDÉ CRÉATEUR, plutôt que `num.instant`]** | `n=1`, `n=2`, `n=3` | Partiel (3 objets) | reconnaissance | D3 |
| Révision | `tri.color` (alias `col.sort`, un seul ID primaire) | `colors=rouge,bleu(,jaune)` | Connu | manipulation | D5 |
| Révision / découverte | `log.match_identical` | `attribute=motif`, `attribute=motif+couleur` | Indéterminé | reconnaissance | D6 |

Notions présentes **uniquement comme contexte** (jamais créditées dans M01) : `col.recognize` (les couleurs servent de contexte en D5), `lan.object` (noms des objets), `lan.instruction.one` (consigne simple), `esp.next_to` (« à côté » utilisé seulement comme distracteur en niveau 2).

Hors périmètre M01, volontairement :
- **Pas de consigne combinée** (ex. « le petit nounours sous la grande table ») : petit/grand et dessus/dessous sont déclarés partiels ; règles §3 : une consigne à deux critères s'appuie sur des notions déjà accessibles. À prévoir en M02 ou plus tard selon observations.
- **Pas de constitution de collection** (`num.make`) ni de distribution : dominante de M03, et mécanique `distribute` non encore disponible.
- **Pas de chiffre écrit** : le parent dit le nombre oralement (référentiel §3).
- **Pas d'item d'éveil à l'écrit** **[VALIDÉ CRÉATEUR]** : facultatif selon le référentiel §5 ; voir l'extension optionnelle en §6.
- **Pas de « au-dessus sans contact »** : seul « sur » avec contact est travaillé (règles §4).

Vocabulaire des consignes : les notions s'appellent dessus/dessous, mais les consignes utilisent les mots naturels **« sur »** et **« sous »** **[VALIDÉ CRÉATEUR]**.

---

## 3. Mécaniques utilisées

| Mécanique | État | Défis |
|---|---|---|
| `select_one` | implémentée | D1, D2, D3, D6 |
| `place` | **à implémenter (2e mécanique de M01)** | D4, D5 |

**Pourquoi `place` plutôt que `sort` ou `distribute` [VALIDÉ CRÉATEUR] :** `place` est indispensable pour le niveau « placer un objet » de dessus/dessous (dominante de M01, référentiel §2 Espace). Le tri de D5 se fait objet par objet vers un coffre : c'est un placement dans une zone parmi plusieurs, sans nécessiter un moteur `sort` distinct. `distribute` n'est utile qu'à partir de M03. Une seule nouvelle mécanique couvre ainsi deux défis.

Spécification fonctionnelle de `place` pour M01 :
- Un seul objet mobile par item, présenté dans une « réserve » visible à côté de la scène.
- Deux façons équivalentes d'agir : **toucher l'objet puis toucher la zone**, ou **glisser-déposer**. L'objet est présélectionné quand il est seul.
- Zones cibles larges, espacées, sans chevauchement, invisibles comme réponse (pas de surbrillance de la bonne zone avant la réponse). Un contour neutre identique pour toutes les zones est autorisé à la découverte.
- La validation est automatique dès que l'objet est posé dans une zone (une seule manipulation = réponse). Un dépôt hors de toute zone n'est pas une réponse : l'objet revient dans la réserve, sans erreur enregistrée.
- Modalité enregistrée : `manipulation`.

---

## 4. Déroulé de la mission

Ordre fixe des défis (alternance des notions pour préserver l'attention) : **D1 → D2 → D3 → D4 → D5 → D6**.

Par défi : **3 items évalués**, précédés d'un item de démonstration la première fois qu'une mécanique est rencontrée par le profil (D1 pour `select_one`, D4 pour `place`). Durée estimée : 6 à 9 minutes. L'arrêt est possible à tout moment, sans pause ni reprise : une mission quittée se recommence depuis le début, les pièces déjà gagnées restant acquises (règles v1.3).

### 4.1 Règles d'adaptation communes à tous les défis

Toutes les décisions de difficulté sont prises **par notion, cible et modalité** (règles v1.5 §5). Exemple : deux réussites sur « sur » font monter « sur », jamais « sous » ; deux erreurs sur « sous » déclenchent le repli de « sous » seulement.

- **Niveau de départ** de chaque cible selon son état observé (référentiel §4), à défaut selon la déclaration :
  - non évaluée + déclaration « partiel » ou « indéterminé » → **N1** ;
  - non évaluée + déclaration « connu » → **N2** (vérification accessible) ;
  - « découverte » ou « en acquisition » → **N1** ;
  - « acquise » ou « consolidée » → **N2**.
- **Montée** : après **2 réussites autonomes au premier essai consécutives sur la même notion/cible/modalité**, les items suivants de cette cible passent au niveau supérieur (un seul facteur change, voir chaque défi). Un item d'une autre cible intercalé ne casse pas la série et n'y compte pas.
- **Erreur isolée au premier essai** : correction visuelle et phrase de correction, puis nouvel essai sur le même item, enregistré comme **guidé**. **Aucune baisse automatique de niveau** ; l'item suivant reste au même niveau, avec un contenu différent.
- **Deux erreurs au premier essai consécutives sur la même notion/cible/modalité** → l'item suivant de cette notion passe au **repli R** du défi (D5 compris). En repli comme ailleurs, l'encadré adulte n'affiche que la phrase à dire (décision du créateur du 21 décembre 2026) ; les indications de démonstration des banques R ne sont pas affichées. Une réussite en repli est enregistrée comme guidée et ne crédite pas le niveau initial (référentiel §4) ; une réussite autonome au premier essai en repli ramène la cible au N1.
- **Niveau et maîtrise sont distincts** : le niveau de jeu sert seulement à choisir les items. Chaque tentative enregistre son niveau (N1, N2, R ou démonstration), mais les états de maîtrise du tableau parent (découverte, en acquisition, acquise, consolidée) suivent les seuils du référentiel par notion/cible/modalité, à partir des seules réussites autonomes.
- **Choix des items** : tirage sans remise dans la banque du niveau de chaque cible, en évitant de proposer dans la même session un item déjà joué ; varier l'objet d'un item à l'autre. Si la banque d'un niveau est épuisée, reprendre l'item le moins récemment joué.
- **Position de la bonne réponse** : mélange aléatoire uniforme à chaque item. La bonne réponse **peut** rester à la même position que l'item précédent ; aucune règle d'alternance (avec deux choix, une alternance forcée deviendrait prévisible gauche/droite). Règle du moteur, valable pour toutes les missions Mila. En `place`, la position des zones est fixée par la scène ; la cible demandée varie.
- **Équilibre des cibles** : dans un défi à deux cibles (grand/petit, sur/sous), les 3 items évalués contiennent les deux cibles. En D3, chaque item vise de préférence une quantité différente (voir §4.4).
- **Démonstration** (mode `discovery`, jamais une preuve) : à la première rencontre d'une mécanique par le profil, l'adulte montre et dit la réponse, l'enfant agit après lui.

### 4.2 Défi D1 — « Le grand et le petit » (`select_one`, `gra.size.recognize`)

**But :** reconnaître le grand ou le petit parmi des objets identiques ne différant que par la taille globale.

**Règles de présentation :**
- Même image d'objet, **mise à l'échelle uniforme** (aucune déformation), posée sur une même ligne de sol, sans perspective.
- N1 : 2 objets, rapport de taille 1 : 0,5. N2 : 3 objets, rapport 1 : 0,55 ; soit 1 grand + 2 petits identiques (demander « le grand »), soit 1 petit + 2 grands identiques (demander « le petit »). Un seul facteur change de N1 à N2 : le nombre de propositions.
- Repli R : 2 objets, rapport 1 : 0,4, consigne précédée d'une démonstration sur un autre objet.

**Consigne parent (modèle) :** « Montre-moi le **grand** nounours. » / « Montre-moi le **petit** ballon. »

**Démonstration (première fois, `discovery`) :** deux nounours. « Regarde, celui-ci est grand, et celui-là est petit. Je touche le grand nounours. À toi : touche le grand nounours. »

**Banque D1**

| item_id | Niveau | Objet | Configuration | Consigne | Réponse |
|---|---|---|---|---|---|
| M01-D1-N1-01 | N1 | nounours | grand + petit | Montre-moi le grand nounours. | grand |
| M01-D1-N1-02 | N1 | ballon | grand + petit | Montre-moi le petit ballon. | petit |
| M01-D1-N1-03 | N1 | voiture | grand + petit | Montre-moi la grande voiture. | grand |
| M01-D1-N1-04 | N1 | canard | grand + petit | Montre-moi le petit canard. | petit |
| M01-D1-N1-05 | N1 | tambour | grand + petit | Montre-moi le grand tambour. | grand |
| M01-D1-N1-06 | N1 | livre | grand + petit | Montre-moi le petit livre. | petit |
| M01-D1-N2-01 | N2 | ballon | 1 grand + 2 petits | Montre-moi le grand ballon. | grand |
| M01-D1-N2-02 | N2 | nounours | 1 petit + 2 grands | Montre-moi le petit nounours. | petit |
| M01-D1-N2-03 | N2 | voiture | 1 petit + 2 grands | Montre-moi la petite voiture. | petit |
| M01-D1-N2-04 | N2 | canard | 1 grand + 2 petits | Montre-moi le grand canard. | grand |
| M01-D1-R-01 | R | tambour | grand + petit (1 : 0,4) | Montre-moi le grand tambour. | grand |
| M01-D1-R-02 | R | livre | grand + petit (1 : 0,4) | Montre-moi le petit livre. | petit |

**Correction après erreur :** la bonne réponse est entourée d'un halo et fait un petit saut ; le grand objet « se redresse », le petit « rapetisse puis revient ». Phrase parent : « Regarde, **celui-ci** est le grand nounours : il est plus grand que l'autre. » (adapter grand/petit et l'objet).

**Réussite :** l'objet choisi rebondit et une étoile s'en échappe.

### 4.3 Défi D2 — « Où est le chat ? » (`select_one`, `esp.on` / `esp.under`)

**But :** reconnaître, parmi des images qui ne diffèrent que par la relation, celle où l'objet est **sur** ou **sous** le meuble.

**Règles de présentation :**
- Chaque proposition est une carte montrant le **même meuble** et le **même objet**, seule la position change. Scènes composées par Codex à partir de la planche d'objets, sur des points d'ancrage fixés une fois par meuble (voir §7.3) : `dessus` = objet posé en contact sur la surface supérieure ; `dessous` = objet posé au sol, entièrement visible sous le meuble ; `à côté` = objet au sol, à côté du meuble, à distance nette.
- N1 : 2 cartes (dessus, dessous). N2 : 3 cartes (dessus, dessous, à côté). Un seul facteur change : un distracteur supplémentaire.
- Repli R : 2 cartes, meuble « table » uniquement (dessous le plus lisible), précédé d'une démonstration avec l'autre relation.
- Pas de carte « au-dessus sans contact ».

**Consigne parent (modèle) :** « Montre-moi l'image où le chat est **sur** le lit. » / « … où le ballon est **sous** la table. »

**Banque D2** (notion primaire selon la réponse : `esp.on` pour « sur », `esp.under` pour « sous »)

| item_id | Niveau | Meuble | Objet | Cartes | Consigne | Réponse |
|---|---|---|---|---|---|---|
| M01-D2-N1-01 | N1 | lit | chat | dessus, dessous | Montre-moi l'image où le chat est sous le lit. | dessous |
| M01-D2-N1-02 | N1 | table | ballon | dessus, dessous | Montre-moi l'image où le ballon est sur la table. | dessus |
| M01-D2-N1-03 | N1 | chaise | nounours | dessus, dessous | Montre-moi l'image où le nounours est sous la chaise. | dessous |
| M01-D2-N1-04 | N1 | lit | canard | dessus, dessous | Montre-moi l'image où le canard est sur le lit. | dessus |
| M01-D2-N1-05 | N1 | table | chat | dessus, dessous | Montre-moi l'image où le chat est sous la table. | dessous |
| M01-D2-N1-06 | N1 | chaise | ballon | dessus, dessous | Montre-moi l'image où le ballon est sur la chaise. | dessus |
| M01-D2-N2-01 | N2 | table | nounours | dessus, dessous, à côté | Montre-moi l'image où le nounours est sur la table. | dessus |
| M01-D2-N2-02 | N2 | lit | ballon | dessus, dessous, à côté | Montre-moi l'image où le ballon est sous le lit. | dessous |
| M01-D2-N2-03 | N2 | chaise | chat | dessus, dessous, à côté | Montre-moi l'image où le chat est sous la chaise. | dessous |
| M01-D2-N2-04 | N2 | lit | nounours | dessus, dessous, à côté | Montre-moi l'image où le nounours est sur le lit. | dessus |
| M01-D2-R-01 | R | table | canard | dessus, dessous | Montre-moi l'image où le canard est sous la table. | dessous |
| M01-D2-R-02 | R | table | nounours | dessus, dessous | Montre-moi l'image où le nounours est sur la table. | dessus |

**Correction après erreur :** sur la bonne carte, une flèche douce pointe l'objet et le meuble clignote légèrement. Phrase parent : « Regarde : ici, le chat est **sous** le lit. Le lit est au-dessus de lui. » / « Ici, le ballon est **sur** la table : il est posé dessus. »

### 4.4 Défi D3 — « Les boîtes à balles » (`select_one`, `num.count`)

**But :** trouver la collection qui contient la quantité dite par le parent (1, 2 ou 3), sans chiffre affiché.

**Règles de présentation :**
- Chaque proposition est une boîte ouverte identique (même taille, même couleur) contenant des balles identiques (même taille, même couleur dans un item).
- N1 : 2 boîtes, quantités très contrastées ({1 ; 3}), balles alignées et régulièrement espacées.
- N2 : 3 boîtes ({1 ; 2 ; 3}), balles alignées. Un seul facteur change : le nombre de propositions et l'écart réduit.
- Les dispositions variées (triangle, éparpillé sans chevauchement) ne sont **pas** utilisées en M01 ; elles seront le facteur suivant (M02/M03).
- Éviter que la surface occupée trahisse la quantité : balles de même taille, espacement constant ; ne pas agrandir les balles quand elles sont moins nombreuses.
- **Les quantités 1, 2 et 3 sont travaillées régulièrement** : dans un même défi, chaque item vise de préférence une quantité différente (les 3 items couvrent 1, 2 et 3 quand la banque le permet), au niveau propre à chaque quantité. Ne pas privilégier l'opposition 1/3 ; jamais « toujours la plus pleine ».
- Repli R : 2 boîtes {1 ; 3}, le parent compte d'abord un **autre** exemple à voix haute en touchant chaque balle (démonstration non créditée), puis pose la question.
- Seul le toucher d'une boîte est une réponse. **Pas de marquage des balles au toucher** (règles v1.4) ; l'enfant peut compter à voix haute ou montrer du doigt.
- **Ce que mesure le défi** : choisir la bonne collection prouve la **reconnaissance d'une quantité** (modalité reconnaissance), sans prouver que l'enfant a compté les objets un par un (règles v1.5 §4). L'identifiant historique `num.count` est conservé ; le tableau parent l'affiche « Reconnaître une quantité ». Les futures tâches de constitution ou de comptage observé seront suivies à part.

**Consigne parent (modèle) :** « Montre-moi la boîte où il y a **trois** balles. »

**Banque D3** (cible stockée `n=k`)

| item_id | Niveau | Objet | Quantités proposées | Consigne | Réponse |
|---|---|---|---|---|---|
| M01-D3-N1-01 | N1 | balles rouges | 1, 3 | … où il y a trois balles. | 3 |
| M01-D3-N1-02 | N1 | balles bleues | 3, 1 | … où il y a une balle. | 1 |
| M01-D3-N1-03 | N1 | balles jaunes | 1, 3 | … où il y a trois balles. | 3 |
| M01-D3-N1-04 | N1 | balles vertes | 3, 1 | … où il y a une balle. | 1 |
| M01-D3-N1-05 | N1 | balles rouges | 2, 3 **[VALIDÉ CRÉATEUR : écart réduit admis dès N1]** | … où il y a deux balles. | 2 |
| M01-D3-N2-01 | N2 | balles bleues | 1, 2, 3 | … où il y a deux balles. | 2 |
| M01-D3-N2-02 | N2 | balles jaunes | 1, 2, 3 | … où il y a trois balles. | 3 |
| M01-D3-N2-03 | N2 | balles vertes | 1, 2, 3 | … où il y a une balle. | 1 |
| M01-D3-N2-04 | N2 | balles rouges | 1, 2, 3 | … où il y a deux balles. | 2 |
| M01-D3-R-01 | R | balles bleues | 1, 3 | … où il y a trois balles. | 3 |
| M01-D3-R-02 | R | balles jaunes | 3, 1 | … où il y a une balle. | 1 |

(Consigne complète : « Montre-moi la boîte où il y a … ». La position des boîtes est mélangée.)

**Correction après erreur :** la bonne boîte est mise en évidence et la phrase de correction est affichée ; le parent compte à voix haute (aucun chiffre écrit). Phrase parent : « Comptons ensemble : une, deux, trois. Ici, il y a **trois** balles. »

### 4.5 Défi D4 — « Chaque jouet à sa place » (`place`, `esp.on` / `esp.under`)

**But :** placer soi-même un objet **sur** ou **sous** un meuble.

**Règles de présentation :**
- Une scène : un grand meuble centré ; un objet dans la réserve, à gauche ou à droite de la scène.
- Zones : `dessus` = bande au-dessus de la surface du meuble (l'objet s'y pose en contact) ; `dessous` = zone de sol sous le meuble ; en N2 seulement, `à côté` = zone de sol à côté du meuble, du côté opposé à la réserve.
- N1 : 2 zones (dessus, dessous). N2 : 3 zones (dessus, dessous, à côté). Repli R : 2 zones, meuble table, démonstration préalable avec l'autre relation et un autre objet.
- Après dépôt dans une zone, l'objet s'ajuste automatiquement au point d'ancrage (aucune précision requise).

**Démonstration (première fois que `place` est rencontrée, `discovery`) :** table + nounours. « Regarde, je prends le nounours et je le mets **sur** la table. » Puis : « À toi, mets le ballon **sous** la table. » (cette seconde partie est aussi en `discovery`, non créditée).

**Consigne parent (modèle) :** « Mets le nounours **sous** la chaise. »

**Banque D4**

| item_id | Niveau | Meuble | Objet | Zones | Consigne | Réponse |
|---|---|---|---|---|---|---|
| M01-D4-N1-01 | N1 | table | nounours | dessus, dessous | Mets le nounours sous la table. | dessous |
| M01-D4-N1-02 | N1 | lit | ballon | dessus, dessous | Mets le ballon sur le lit. | dessus |
| M01-D4-N1-03 | N1 | chaise | chat | dessus, dessous | Mets le chat sous la chaise. | dessous |
| M01-D4-N1-04 | N1 | table | canard | dessus, dessous | Mets le canard sur la table. | dessus |
| M01-D4-N1-05 | N1 | lit | nounours | dessus, dessous | Mets le nounours sous le lit. | dessous |
| M01-D4-N1-06 | N1 | chaise | voiture | dessus, dessous | Mets la voiture sur la chaise. | dessus |
| M01-D4-N2-01 | N2 | lit | chat | dessus, dessous, à côté | Mets le chat sur le lit. | dessus |
| M01-D4-N2-02 | N2 | table | voiture | dessus, dessous, à côté | Mets la voiture sous la table. | dessous |
| M01-D4-N2-03 | N2 | chaise | canard | dessus, dessous, à côté | Mets le canard sur la chaise. | dessus |
| M01-D4-N2-04 | N2 | lit | ballon | dessus, dessous, à côté | Mets le ballon sous le lit. | dessous |
| M01-D4-R-01 | R | table | chat | dessus, dessous | Mets le chat sous la table. | dessous |
| M01-D4-R-02 | R | table | ballon | dessus, dessous | Mets le ballon sur la table. | dessus |

**Correction après erreur :** l'objet glisse doucement de la zone choisie vers la bonne zone. Phrase parent : « Regarde, **sous** la table, c'est ici, en bas, sous le plateau. On réessaie ? » L'objet revient dans la réserve pour le second essai (guidé).

### 4.6 Défi D5 — « Les coffres à jouets » (`place`, `tri.color`, révision)

**But :** ranger un jouet dans le coffre de sa couleur (révision d'une notion déclarée connue).

**Règles de présentation :**
- 2 ou 3 coffres de **même forme et même taille**, ne différant que par la couleur ; chaque coffre porte en plus un **motif de sa couleur** sur la face avant (par exemple une pastille ronde du même ton) **[VALIDÉ CRÉATEUR : utile pour l'accessibilité couleur, sans changer la compétence]**.
- Jouets **unicolores** (couleur franche, pas de partie d'une autre couleur dominante).
- N2 (départ, notion connue) : 3 coffres rouge, bleu, jaune. N1 : 2 coffres rouge, bleu. Repli R : 2 coffres, démonstration avec un premier jouet.
- La couleur d'interface (contours, halos) ne doit jamais reprendre la couleur d'un coffre.
- Un item = un jouet. Les 3 items évalués utilisent 3 jouets différents et au moins 2 couleurs différentes.

**Consigne parent (modèle) :** « Range la voiture dans le coffre de **sa couleur**. »

**Banque D5**

| item_id | Niveau | Jouet | Coffres | Réponse |
|---|---|---|---|---|
| M01-D5-N2-01 | N2 | voiture jaune | rouge, bleu, jaune | jaune |
| M01-D5-N2-02 | N2 | ballon bleu | rouge, bleu, jaune | bleu |
| M01-D5-N2-03 | N2 | cube rouge | rouge, bleu, jaune | rouge |
| M01-D5-N2-04 | N2 | canard jaune | rouge, bleu, jaune | jaune |
| M01-D5-N2-05 | N2 | voiture rouge | rouge, bleu, jaune | rouge |
| M01-D5-N2-06 | N2 | cube bleu | rouge, bleu, jaune | bleu |
| M01-D5-N1-01 | N1 | ballon rouge | rouge, bleu | rouge |
| M01-D5-N1-02 | N1 | voiture bleue | rouge, bleu | bleu |
| M01-D5-N1-03 | N1 | cube bleu | rouge, bleu | bleu |
| M01-D5-N1-04 | N1 | seau rouge (remplace le canard rouge, peu familier) | rouge, bleu | rouge |
| M01-D5-R-01 | R | ballon bleu | rouge, bleu | bleu |

(N2 étant le niveau de départ, une erreur isolée ne change pas le niveau ; deux erreurs consécutives font passer au repli, puis une réussite autonome en repli ramène au N1, selon §4.1. Une montée au-delà de N2 n'existe pas en M01.)

**Correction après erreur :** le jouet glisse vers le bon coffre, qui s'ouvre. Phrase parent : « Regarde, la voiture est **jaune** : elle va dans le coffre **jaune**. »

### 4.7 Défi D6 — « Les chaussettes jumelles » (`select_one`, `log.match_identical`)

**But :** retrouver la chaussette exactement pareille au modèle.

**Règles de présentation :**
- Le modèle est affiché à part, en haut, dans un cadre « fil à linge » ; les propositions en dessous. Le modèle reste visible (reproduction d'un modèle visible, règles §4).
- Chaussettes de même forme et même taille ; elles diffèrent par le **motif** (étoiles, rayures, pois, cœurs) et/ou la **couleur**.
- N1 : 2 propositions, même couleur que le modèle, motifs différents (cible `attribute=motif`).
- N2 : 3 propositions : la bonne ; une de même motif mais d'une autre couleur ; une de même couleur mais d'un autre motif (cible `attribute=motif+couleur`). Un seul facteur nouveau : il faut tenir compte de deux attributs.
- Repli R : 2 propositions très différentes (motif et couleur différents), démonstration préalable.
- Motifs grands et lisibles (au plus 5 à 6 motifs par chaussette), aucune différence minuscule (règles §4).

**Consigne parent :** « Cette chaussette a perdu sa jumelle. Montre-moi la chaussette **pareille**. »

**Banque D6**

| item_id | Niveau | Modèle | Propositions | Réponse |
|---|---|---|---|---|
| M01-D6-N1-01 | N1 | bleue à étoiles | bleue à étoiles ; bleue à rayures | bleue à étoiles |
| M01-D6-N1-02 | N1 | rouge à pois | rouge à cœurs ; rouge à pois | rouge à pois |
| M01-D6-N1-03 | N1 | jaune à rayures | jaune à rayures ; jaune à pois | jaune à rayures |
| M01-D6-N1-04 | N1 | verte à cœurs | verte à étoiles ; verte à cœurs | verte à cœurs |
| M01-D6-N2-01 | N2 | bleue à pois | bleue à pois ; rouge à pois ; bleue à rayures | bleue à pois |
| M01-D6-N2-02 | N2 | rouge à étoiles | jaune à étoiles ; rouge à étoiles ; rouge à cœurs | rouge à étoiles |
| M01-D6-N2-03 | N2 | jaune à cœurs | jaune à pois ; bleue à cœurs ; jaune à cœurs | jaune à cœurs |
| M01-D6-N2-04 | N2 | verte à rayures | verte à rayures ; verte à étoiles ; jaune à rayures | verte à rayures |
| M01-D6-R-01 | R | rouge à étoiles | rouge à étoiles ; bleue à rayures | rouge à étoiles |
| M01-D6-R-02 | R | jaune à pois | verte à cœurs ; jaune à pois | jaune à pois |

**Correction après erreur :** la bonne chaussette vient se placer à côté du modèle sur le fil à linge. Phrase parent : « Regarde, ces deux-là sont pareilles : mêmes étoiles, même couleur. »

---

## 5. Correction, aide et validation (rappel des règles appliquées)

- Validation **automatique** pour tous les items (aucune réponse orale ciblée dans M01). Pas de `parent_oral` évalué.
- Ne pas dévoiler la réponse avant le premier essai : aucune surbrillance, aucun son, aucune animation préalable de la bonne option.
- Feedback de réussite et d'erreur **visuel et animé**, jamais par la seule couleur rouge/verte ; l'erreur n'est jamais présentée comme une sanction (pas de croix rouge géante, pas de son négatif).
- L'encadré « Pour l'adulte » contient seulement la phrase à dire (règles v1.4), y compris en repli. Le parent peut redire la consigne librement ; pas de bouton « Répéter la consigne » ni « Non évaluable » (règles v1.3).
- Wonder Mila, à gauche, réagit : pose de réussite (saut, bras levé) ou d'essai (regard baissé), jamais punitive (règles v1.4).
- Pas de bouton A/a ni de police « Lecture Milo » : aucune lettre à lire dans M01 (règles de Captain Milo non applicables).

---

## 6. Récompenses et extensions

- **Pièces** : une pièce par défi **terminé** (chaque item évalué résolu, éventuellement après correction), sans doublon entre tentatives **[VALIDÉ CRÉATEUR — voir §9, point 2]**.
- **Puzzle** : 6 pièces (une par défi), illustration de résolution (§8.2). Le puzzle terminé reste consultable et rejouable.
- **Gadget** : **diadème étoilé**, débloqué quand les 6 défis ont été terminés, même sur plusieurs tentatives **[VALIDÉ CRÉATEUR]**.
- **Extension facultative d'éveil à l'écrit (hors puzzle, non obligatoire) [VALIDÉ CRÉATEUR : non incluse en M01, conservée pour plus tard]** : si un prénom est configuré, un item `select_one` `ecr.name.match` « Wonder Mila a écrit ton prénom sur ta porte. Montre-moi la porte où il y a ton prénom » (2 portes : le prénom de l'enfant / un autre prénom de longueur et d'initiale différentes, en police lisible, prénom modèle visible). Ne pas en faire une condition de réussite.
- **Manipulations réelles suggérées au parent** (affichées en fin de mission, hors suivi) : ranger ensemble les jouets de la chambre en disant « sur l'étagère / sous le lit » ; trouver le plus grand et le plus petit doudou ; mettre une, deux ou trois chaussettes dans un panier.

---

## 7. Assets

### 7.1 Assets existants à réutiliser
- `public/wonder-mila-standing.webp`, `wonder-mila-success.webp`, `wonder-mila-try.webp` : héroïne et ses deux poses validées. Ne pas inventer d'autre apparence.
- `public/mila/m01/introduction.webp` et `public/mila/m01/puzzle.webp` : illustrations définitives fournies par le créateur le 21 décembre 2026 (prompts §8.1 et §8.2).
- Diadème étoilé (SVG du repaire Mila).

### 7.2 Planche d'objets (facultative : les objets et meubles sont actuellement dessinés en SVG dans `m01-art.mjs`)
| Groupe | Objets |
|---|---|
| Meubles (vue de face, sans perspective) | lit d'enfant à pieds hauts, table, chaise |
| Jouets « neutres » (D1, D2, D4) | nounours, ballon, voiture, canard en plastique, tambour, livre, chat (peluche ou chat dessiné, au choix du créateur) |
| Jouets colorés (D5) | voiture rouge / bleue / jaune ; ballon rouge / bleu ; cube rouge / bleu ; canard jaune ; seau rouge |
| Contenants (D3, D5) | boîte ouverte vue de face ; coffre à jouets fermé et ouvert (une version par couleur : rouge, bleu, jaune) |
| Balles (D3) | balle ronde unie, en rouge, bleu, jaune, vert (même taille) |
| Chaussettes (D6) | chaussette identique en forme, en 4 couleurs (bleu, rouge, jaune, vert) × 4 motifs (étoiles, rayures, pois, cœurs) — ou une chaussette blanche + 4 motifs superposables recolorables par Codex |
| Décor | fil à linge avec pince (cadre du modèle D6) ; fond de chambre très sobre (mur clair, sol), optionnel |

Les couleurs de D5, D3 et D6 peuvent être obtenues par recoloration vectorielle si Codex dessine ces objets en SVG simple ; dans ce cas la planche n'a besoin que des formes.

### 7.3 Ancrages des scènes composées (D2, D4)
Pour chaque meuble, Codex définit une fois pour toutes trois points d'ancrage : `dessus` (objet posé en contact sur la surface supérieure, centré), `dessous` (objet au sol, entièrement visible sous le meuble, sans toucher les pieds), `à côté` (objet au sol, à côté du meuble, à au moins une demi-largeur d'objet). Chaque combinaison meuble × objet × ancrage utilisée dans les banques est vérifiée visuellement (capture) avant mise en production : aucune scène ne doit pouvoir être lue autrement que la relation prévue.

---

## 8. Prompts d'illustration

Les illustrations §8.1 et §8.2 ont été produites et intégrées ; les prompts sont conservés pour mémoire.

### 8.1 Introduction (problème avant résolution)
> Illustration pour enfants de 3–4 ans, style dessin animé doux, contours nets, couleurs vives mais harmonieuses, format paysage 16:9. Reprendre **exactement** le personnage de l'image de référence jointe (Wonder Mila, `wonder-mila-standing.png`) : même visage, même coiffure, même tenue, mêmes couleurs, sans rien ajouter. Scène : une chambre d'enfant chaleureuse et lumineuse, entièrement en désordre après le passage d'un petit vent farceur (représenté par de légers tourbillons d'air stylisés près d'une fenêtre ouverte, sans visage effrayant). Des nounours de tailles différentes sont renversés, des ballons et des petites voitures sont éparpillés au sol, des chaussettes dépareillées traînent sur le lit et pendent d'une chaise, un coffre à jouets est ouvert et vide, un chat en peluche dépasse de sous le lit. Wonder Mila se tient au premier plan, surprise mais souriante et prête à aider, mains sur les hanches. Ambiance rassurante et amusante, jamais inquiétante. Aucun texte, aucune lettre, aucun chiffre dans l'image. Pas de quadrillage.

### 8.2 Puzzle (résolution)
> Même style et même personnage que l'illustration d'introduction (joindre `wonder-mila-standing.png` et l'illustration d'introduction comme références). Format paysage 4:3, composition riche en zones distinctes et colorées pour faciliter un puzzle de 6 pièces. Scène : la même chambre, maintenant parfaitement rangée et ensoleillée. Les nounours sont alignés du plus grand au plus petit sur une étagère, les ballons et voitures sont dans des coffres rouge, bleu et jaune, les chaussettes sont étendues par paires sur un fil à linge, le chat en peluche est assis sur le lit. Wonder Mila, au centre, fait un grand sourire et lève les bras de joie ; de petites étoiles scintillent autour d'elle. Le vent farceur, petit tourbillon souriant, repart par la fenêtre. Aucun texte, aucune lettre, aucun chiffre. **Aucun quadrillage ni découpe de puzzle dessinés.**

### 8.3 Planche d'objets — meubles et jouets
> Planche d'objets isolés pour un jeu éducatif d'enfants de 3–4 ans, style dessin animé simple et lisible, contours foncés nets, couleurs franches, **fond blanc uni**, chaque objet bien séparé des autres par un large espace, **vue de face sans perspective**, éclairage plat, sans ombre portée au sol. Objets : un lit d'enfant à pieds hauts (assez d'espace dessous pour y glisser un ballon entièrement visible), une table à quatre pieds, une chaise d'enfant, un nounours brun assis, un ballon à deux couleurs, une petite voiture, un canard en plastique, un tambour, un livre fermé, un chat en peluche gris assis. Aucun texte, aucune lettre, aucun chiffre.

### 8.4 Planche d'objets — jouets colorés et contenants
> Même style que la planche précédente, fond blanc uni, objets séparés, vue de face. Objets **unicolores** (une seule couleur franche par objet, seuls les contours et petits reflets d'une autre teinte) : voiture rouge, voiture bleue, voiture jaune ; ballon rouge, ballon bleu ; cube rouge, cube bleu ; canard jaune ; seau rouge. Trois coffres à jouets de forme identique, un rouge, un bleu, un jaune, chacun dessiné fermé puis ouvert. Une boîte en carton ouverte vue de face, vide, couleur neutre. Une balle ronde unie de même taille en rouge, bleu, jaune et vert. Aucun texte, aucune lettre, aucun chiffre.

### 8.5 Planche d'objets — chaussettes
> Même style, fond blanc uni. Seize chaussettes d'enfant **de forme et de taille strictement identiques**, toutes orientées de la même façon, disposées en grille aérée : 4 couleurs (bleu, rouge, jaune, vert) × 4 motifs (grandes étoiles, larges rayures horizontales, gros pois, cœurs), motifs blancs, grands et peu nombreux (5 à 6 par chaussette). Ajouter un fil à linge horizontal avec une pince en bois, seul. Aucun texte, aucune lettre, aucun chiffre.

---

## 9. Choix validés par le créateur (20 décembre 2026)

Le créateur a accepté les 12 choix proposés ci-dessous. Le GPT pédagogie peut signaler une objection argumentée, mais ne doit pas les modifier sans accord du créateur.

| # | Choix proposé | Alternative | Pourquoi ce choix |
|---|---|---|---|
| 1 | 2e mécanique = **`place`** (D4, D5) | `sort` pour le tri, ou `distribute` | Seule mécanique qui permet le niveau « placer » de dessus/dessous ; couvre aussi le tri objet par objet. |
| 2 | **Pièce par défi terminé**, même avec erreurs corrigées | Pièce seulement si défi réussi sans erreur (règle Milo) | Règles et cahier Mila : progrès ludique indépendant de la maîtrise, aucune sanction. La règle Milo « une erreur ne fait pas avancer » serait punitive à 3 ans et demi. Accepté par le créateur. |
| 3 | Gadget M01 = **diadème étoilé** | baguette, cape | Premier gadget prêt ; choix ludique du créateur. |
| 4 | Notion D3 = **`num.count`** (cible n), identifiant conservé | `num.instant` | Aligné sur la déclaration « dénombrer 3 objets ». Précision v1.0 : la preuve recueillie est une reconnaissance de quantité, pas un comptage un par un. |
| 5 | D3-N1-05 propose {2 ; 3} en N1 | Garder N1 strictement {1 ; 3} | Permet d'avoir un item « deux » en N1 ; sinon « deux » n'apparaît qu'en N2. |
| 6 | ~~Marquage d'une balle au toucher en D3~~ **Abandonné** (règles v1.4) : pas de marquage | — | Décision du créateur : seule la collection choisie est une réponse. |
| 7 | Consignes avec « sur / sous » | « dessus / dessous » | Formulation naturelle à cet âge ; la notion reste dessus/dessous. |
| 8 | Distracteur « à côté » en N2 de D2/D4 | Second meuble | Ajoute une difficulté sans introduire une nouvelle notion évaluée. |
| 9 | Pas de consigne combinée, pas d'item écrit en M01 | Bonus prénom (§6) | Notions combinées encore partielles ; l'écrit est facultatif (option B). |
| 10 | Scènes D2/D4 composées par Codex à partir d'objets séparés et d'ancrages validés | Une illustration complète par item | Moins d'illustrations à produire, scènes contrôlées et vérifiées une fois. |
| 11 | Pastille de couleur sur les coffres D5 | Coffres seulement colorés | Accessibilité ; ne change pas la compétence. |
| 12 | 3 items évalués par défi, 6 défis (≈ 18 items, 6–9 min) | 5 défis ou 2 items | Respecte « démonstration puis 2–3 items » pour une première découverte. |

---

## 10. Critères d'acceptation (pour Codex)

- [x] M01 apparaît dans l'espace Mila avec son introduction, son illustration et le bouton de démarrage ; Captain Milo et ses données sont inchangés.
- [x] Les 6 défis se jouent dans l'ordre D1 → D6, avec 3 items évalués chacun et une démonstration non créditée au premier `select_one` (D1) et au premier `place` (D4) du profil.
- [x] Seuls les items des banques de cette fiche sont proposés ; aucun item généré.
- [x] Niveau de départ, montée et repli conformes à §4.1, par notion/cible/modalité ; une erreur isolée ne fait pas baisser ; une réussite en repli ne crédite pas le niveau initial.
- [x] Les 3 items évalués d'un défi à deux cibles contiennent les deux cibles ; D3 couvre 1, 2 et 3 ; la position de la bonne réponse est tirée au hasard, répétitions comprises.
- [x] `place` : toucher-puis-toucher et glisser-déposer équivalents, zones larges et non surlignées, dépôt hors zone sans erreur.
- [x] Objets de D1 redimensionnés sans déformation, sur une même ligne de sol ; balles de D3 de même taille et même espacement ; aucun chiffre écrit affiché.
- [x] Chaque scène D2/D4 utilisée a été vérifiée visuellement : relation sans ambiguïté, objet « dessous » entièrement visible, « dessus » en contact.
- [x] Feedback de réussite et d'erreur visuel, animé, non punitif, non limité à la couleur ; correction puis second essai enregistré comme guidé.
- [x] Tentatives enregistrées avec notion, cible, modalité (`recognition` / `manipulation`), niveau, premier essai, aide, statut autonome/guidé ; tableau parent mis à jour en conséquence.
- [x] Mission quittée = mission recommencée, pièces gagnées conservées ; mission rejouable.
- [x] Pièces, puzzle (6 pièces) et gadget selon les choix validés en §9.
- [x] Écran sans défilement à 1280 × 800 et 1024 × 768, en paysage.
- [x] Tests unitaires : validation des banques M01, mécanique `place`, règles d'adaptation, récompenses ; tests Milo toujours passants.

---

## 11. Historique de la fiche

- v1.0 — 21 décembre 2026 — Corrections ciblées sans recréer la mission : mélange des positions sans alternance forcée (règle du moteur) ; D3 mesure la reconnaissance d'une quantité, 1, 2 et 3 travaillés dans chaque défi, sans marquage des balles ; adaptation par notion/cible/modalité, montée après 2 réussites autonomes pertinentes, repli après 2 erreurs pertinentes (D5 compris), pas de baisse après une erreur isolée ; suppression des indications obsolètes (pause et reprise, « répéter », « non évaluable », marquage) ; illustrations définitives intégrées ; encadré adulte limité à la phrase à dire, y compris en repli. Scénario, six défis, banques, récompenses et puzzle inchangés.
- v0.2 — 20 décembre 2026 — Les 12 choix du §9 acceptés par le créateur (pièce par défi terminé, mécanique `place`, diadème étoilé, etc.). Contenu des défis inchangé.
- v0.1 — 20 décembre 2026 — Proposition initiale rédigée par Claude à partir de la conversation « pédagogie Mila » et des documents Wonder Mila du dépôt ; à relire et valider par le GPT pédagogie avant transmission à Codex.
