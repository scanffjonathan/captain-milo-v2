# Wonder Mila — Mission 04 : L'atelier des fées
Version 1.0 — 21 décembre 2026 — fiche pédagogique complète pour Codex / Claude.

## 0. Références et périmètre
Wonder Mila uniquement. Référentiel v1.0, cahier des charges v1.1, règles permanentes v1.6 et retours du créateur sur M02/M03 : trois propositions en reconnaissance de quantité, distracteurs multicritères Q1/Q2/Q3, consignes spatiales E1 à E4, gadget équipé manuellement dans le repaire. Les deux copies v1.6 consultées sont complémentaires : la version sauvegardée détaille Q/E et la copie des sources précise l'équipement manuel. Appliquer les deux décisions, sans modifier les règles ni les missions antérieures lors de cette implémentation.
Livrer M04 complète en une seule demande ; inspecter les composants et assets existants, réutiliser les mécanismes compatibles avec les règles, signaler les éléments manquants. Pas de modification de Captain Milo, de l'historique, des récompenses antérieures, ni de migration rétroactive. Les noms de composants et IDs de notions ci-dessous sont les conventions pédagogiques ; mapper sans dupliquer les IDs déjà présents.

## 1. Scénario
Introduction (parent, image distincte du puzzle) :
« Au royaume des fées, la grande baguette magique a perdu ses pouvoirs ! Les pierres précieuses sont mélangées, les guirlandes enchantées sont abîmées et les petits animaux ne savent plus où ranger les ingrédients magiques. Aide Wonder Mila à remettre de l'ordre dans l'atelier des fées pour que la magie revienne dans le royaume ! »
Transitions facultatives, hors consigne : D1 retrouver les pierres ; D2 réparer les guirlandes ; D3 ranger les ingrédients ; D4 préparer les potions ; D5 installer les animaux ; D6 ranger les baguettes.
Fin : « Bravo ! Tout est à sa place. La grande baguette brille de nouveau et la magie revient au royaume ! Les fées remercient Wonder Mila. »
Gabarit sobre existant de M01–M03 ; objets isolés sur cartes, petits supports spatiaux lisibles, pas de décor interactif complexe avant M05. 6 défis × 3 items = 18, démonstrations non notées si besoin, durée indicative 5–10 minutes, aucune obligation de finir. Six pièces : une par défi entièrement résolu, même après correction ; pas de doublon. Gadget proposé, à valider selon inventaire : bracelet de fée étoilé, sans effet pédagogique et non équipé automatiquement ; l'enfant l'équipe au repaire. Ne pas présumer que des assets ou un gadget existent.

## 2. Objectifs et suivi
| Défi | Mécanique | Notion primaire | Cibles |
|---|---|---|---|
| D1 | select_one | for.recognize ; tri.two_criteria (niveau combiné uniquement) | rond, carré, triangle ; forme + couleur |
| D2 | select_one (compléter suite) | mot.continue | AB puis AAB/ABB, couleur ou forme |
| D3 | select_one | log.intruder | catégorie explicite ou attribut fonctionnel explicite |
| D4 | select_one | num.count, modalité recognition | 1–3, Q1/Q2/Q3, 4/5 conditionnels ; pas de preuve de comptage réel |
| D5 | place, extension double | esp.on/under/next_to/front/behind ; lan.instruction.two | E1 puis E2/E3/E4 selon preuves |
| D6 | select_one | gra.size.recognize ; gra.size.order | petit/grand, moyen, ordonner trois |

D1-D3 : dominantes logique et discrimination ; D4-D6 : révisions et transfert. Chronologie et constitution/distribution M03 restent disponibles dans les missions précédentes, ne pas les ajouter ici pour remplir un quota. Éveil à l'écrit facultatif reporté, aucun prérequis lecture. Aucun score de maîtrise globale fabriqué.

## 3. Contrat commun d'implémentation
- Chaque ligne de banque ci-dessous définit un item exact, ID stable préfixé M04-, cible, niveau, réponse et options. A/B/C et index dans la documentation désignent des choix, pas des positions fixes ; ne jamais afficher ces lettres à l'enfant. Mélanger les options à chaque présentation sans interdire répétition de position. Aucun nouvel item évalué inventé par le code. Les variantes autorisées sont celles énumérées ; miroirs de scènes E1/E4 autorisés si référent géométrique recalculé et relation conservée.
- Trois items tirés par défi parmi les niveaux accessibles, sans remise dans une partie ; privilégier inédits, fragilité, révisions et prérequis. Les niveaux de chaque défi sont des difficultés, pas des états de maîtrise. Commencer au niveau accessible le plus bas si données insuffisantes ; ne pas supposer que les missions précédentes sont maîtrisées. Répartition 50/30/20 indicative et non forcée. Chaque montée modifie un facteur principal ; après deux premiers essais autonomes réussis consécutifs sur la cible pertinente, proposer niveau suivant s'il existe et si prérequis fonctionnels. Pour changement de notion (forme seule → forme + couleur ; petit/grand → moyen → ordre ; simple → double), exiger les prérequis pertinents et une démonstration distincte ; pas de crédit transféré. Pour motifs, vérifier la structure AB dans le même support avant AAB/ABB ; ne pas créditer un motif différent. Si pas de niveau supérieur documenté pour une cible, rester au même niveau ou réviser une autre cible avec son propre historique.
- Première erreur : conserver l'essai, réaction Mila v1.4, explication concrète après réponse, nouvel essai du même item ; ne pas compter la correction guidée comme succès autonome. Deux erreurs autonomes consécutives pertinentes : prochain item de même compétence au repli documenté ou niveau précédent accessible ; ne pas dégrader un acquis après une erreur isolée. Ne jamais ignorer une difficulté pour attribuer la pièce ; si fatigue, sortie sans sanction et pièces déjà obtenues conservées ; une mission quittée recommence au début. Pas de pause, de bouton répéter ou non évaluable visible. Le moteur peut conserver absence de preuve interprétable sans noter erreur.
- Historique isolé Mila par notion/cible/modalité/niveau, complexité, premier essai, a été guidé, correction, résultat final, date, validation, abandon. Seuil référentiel : au moins 5 items distincts pertinents sur 2 sessions et 80 % des premiers essais autonomes récents (10 max, 5 min) ; consolidation deux nouvelles réussites à partir de J+7. Progression de niveau ≠ acquisition. Noms et couleurs en contexte ne valent pas preuve automatique.
- Encadré « Pour l'adulte » : uniquement la phrase à dire ; parent lit, répète si nécessaire. Démonstrations hors score, aucune synthèse vocale nécessaire. Clic/placement validés automatiquement ; consigne double validée sur confirmation neutre. Pas de marquage interactif de chaque objet dans la reconnaissance de quantité. Feedback court, position de Mila habituelle : succès saute bras levé, erreur regard bas bras tombants. Pas de chronomètre ni sanction. Zones tactiles grandes, drag et sélection puis destination.
- Si banque disponible épuisée : réutiliser un item autorisé dans une nouvelle session (ne pas compter comme item distinct), ou repli explicite ; pas d'item arbitraire. Dans la même partie, un nouvel essai de correction n'est pas un nouveau seul item. Les trois slots d'un défi peuvent être complétés avec d'autres cibles accessibles selon banque. Les démonstrations ne donnent pas de pièces.
- Les illustrations sont sans texte/chiffre ; tous objets manipulables isolés, tailles et couleurs réglées dans le jeu. Ne pas laisser un halo, une taille de carte, un emplacement spécifique ou une silhouette révéler la réponse.

## 4. D1 — Les pierres magiques
Consigne forme seule « Montre-moi le [rond/carré/triangle]. » puis double critère « Montre-moi le [rond/carré/triangle] [rouge/bleu/jaune/vert]. » Les pierres sont des formes plates aux bords nets (pas de perspective ou de facettes qui modifient la silhouette). Trois choix, même taille apparente/couleur au niveau F1 ; F2 forme et couleur avec un distracteur de chaque critère. F1T variation d'orientation (triangle tourné, carré réellement carré, sans piège de losange verbal), trois couleurs identiques. La reconnaissance de forme seule et la sélection multicritère sont suivies séparément. F2 nécessite une preuve de forme et de couleur accessible, plus démonstration sur autre exemple. R = F1 avec formes de contraste net ; revenir à R après difficulté sur la forme ou à F1 après difficulté multicritère.
Notation : rond=O ; carré=C ; triangle=T. r=rouge, b=bleu, j=jaune, v=vert. Chaque entrée est une pierre unique.
| ID | Niveau | Choix | Bon choix |
|---|---|---|---|
| D1-01 | F1 | Or, Cr, Tr | Or |
| D1-02 | F1 | Ob, Cb, Tb | Cb |
| D1-03 | F1 | Oj, Cj, Tj | Tj |
| D1-04 | F1 | Ov, Cv, Tv | Ov |
| D1-05 | F1 | Oj, Cj, Tj | Cj |
| D1-06 | F1 | Or, Cr, Tr | Tr |
| D1-07 | F1T | Ob, Cb, Tb tourné de 90° | Tb tourné |
| D1-08 | F1T | Ov, Cv tourné de 25°, Tv | Cv tourné |
| D1-09 | F2 | Or, Ob, Cr | Or |
| D1-10 | F2 | Cb, Cj, Tb | Cb |
| D1-11 | F2 | Tv, Tr, Ov | Tv |
| D1-12 | F2 | Oj, Ov, Tj | Oj |
| D1-13 | F2 | Cr, Cv, Or | Cr |
| D1-14 | F2 | Tb, Tj, Cb | Tb |
| D1-15 | R | Ob, Cb | Ob |
| D1-16 | R | Cj, Tj | Cj |
| D1-17 | R | Tr, Or | Tr |
Démonstration F2 : rond vert, carré vert, rond jaune ; parent montre le rond vert et explique les deux mots ; hors score. Correction : nommer la forme et, si demandé, sa couleur ; en F2 enregistrer le choix sans attribuer automatiquement un échec à une des deux compétences.

## 5. D2 — Les guirlandes enchantées
Support : une rangée horizontale de perles ou de formes, motif entièrement visible au moins deux fois, une seule case neutre à la fin ; trois choix placés séparément. Consigne exacte commune « Qu'est-ce qu'on met après pour continuer la guirlande ? » Démonstration : parent montre deux répétitions de perle rouge/bleue et ajoute rouge sans évaluation. Pas de modèles numérotés ni lecture. Motif AB avec deux caractéristiques contrastées ; AAB/ABB après AB fonctionnel dans le même support et démonstration hors score du nouveau motif. L'enfant choisit une pièce ; pas de choix pré-surligné. R : AB avec deux choix seulement, même cible structurelle. En cas d'erreur, montrer les unités verbalement après tentative.
Couleurs r,b,j,v ; formes O,C,T. Les perles couleur sont toutes rondes et de même taille ; les formes sont toutes de même couleur jaune. Options non utilisées dans le motif servent de distracteur neutre.
| ID | Niveau/support | Suite visible | Choix | Réponse |
|---|---|---|---|---|
| D2-01 | AB/couleur | r b r b _ | r,b,j | r |
| D2-02 | AB/couleur | j v j v j _ | j,v,b | v |
| D2-03 | AB/couleur | b r b r b _ | b,r,v | r |
| D2-04 | AB/couleur | v j v j _ | v,j,r | v |
| D2-05 | AB/forme | O C O C _ | O,C,T | O |
| D2-06 | AB/forme | T O T O T _ | T,O,C | O |
| D2-07 | AB/forme | C T C T _ | C,T,O | C |
| D2-08 | AB/forme | O T O T O _ | O,T,C | T |
| D2-09 | AAB/couleur | r r b r r b _ | r,b,j | r |
| D2-10 | AAB/couleur | j j v j j v j j _ | j,v,r | v |
| D2-11 | ABB/couleur | b r r b r r _ | b,r,j | b |
| D2-12 | ABB/couleur | v j j v j j v j _ | v,j,b | j |
| D2-13 | AAB/forme | O O T O O T O O _ | O,T,C | T |
| D2-14 | AAB/forme | C C O C C O _ | C,O,T | C |
| D2-15 | ABB/forme | T O O T O O T O _ | T,O,C | O |
| D2-16 | ABB/forme | O C C O C C _ | O,C,T | O |
| D2-17 | R/couleur | r j r j _ | r,j | r |
| D2-18 | R/couleur | v b v b v _ | v,b | b |
| D2-19 | R/forme | C O C O _ | C,O | C |
| D2-20 | R/forme | T C T C T _ | T,C | C |
Démonstrations AAB/ABB distinctes : AAB bleu bleu vert répété deux fois, continuation bleue ; ABB jaune rouge rouge répété deux fois, continuation jaune. Pour les formes, même principe avec formes distinctes des premières preuves. AAB et ABB sont suivis séparément ; réussite AAB n'attribue pas acquisition ABB. En repli après AAB/ABB, revenir à AB du même support. Ne pas faire une guirlande décorative qui cache des perles.

## 6. D3 — L'ingrédient intrus
Choix de 3 puis 4 objets, tous isolés, même fond et taille comparable. Une règle de catégorisation clairement dite par le parent, non devinée à partir d'une association culturelle. N1 : 2 objets de la catégorie et 1 intrus évident ; N2 : 3 dans catégorie et 1 intrus. N2F : catégorie exprimée par fonction explicite, seulement après compréhension du vocabulaire correspondant, démonstration. Un clic sur l'intrus valide. Objectif log.intruder, pas preuve automatique de tri manipulé. Si difficulté, revenir N1 ; R pour vocabulaire inconnu : montrer/nommer les objets hors score, puis choisir un N1 inédit. Aucune couleur ne doit identifier systématiquement l'intrus. Pas d'objets à la limite de la catégorie.
| ID | Niveau | Phrase exacte pour l'adulte | Options | Intrus |
|---|---|---|---|---|
| D3-01 | N1 | Montre-moi celui qui n'est pas un animal. | chat, chien, pomme | pomme |
| D3-02 | N1 | Montre-moi celui qui n'est pas un fruit. | pomme, banane, chaussure | chaussure |
| D3-03 | N1 | Montre-moi celui qui n'est pas un vêtement. | robe, bonnet, lapin | lapin |
| D3-04 | N1 | Montre-moi celui qui n'est pas un animal. | poussin, lapin, robe | robe |
| D3-05 | N1 | Montre-moi celui qui n'est pas un fruit. | poire, fraise, chat | chat |
| D3-06 | N1 | Montre-moi celui qui n'est pas un vêtement. | pantalon, robe, banane | banane |
| D3-07 | N2 | Montre-moi celui qui n'est pas un animal. | lapin, chat, poussin, tasse | tasse |
| D3-08 | N2 | Montre-moi celui qui n'est pas un fruit. | pomme, poire, fraise, bonnet | bonnet |
| D3-09 | N2 | Montre-moi celui qui n'est pas un vêtement. | robe, pantalon, bonnet, pomme | pomme |
| D3-10 | N2 | Montre-moi celui qui n'est pas un animal. | chien, lapin, poussin, poire | poire |
| D3-11 | N2F | Montre-moi ce qui ne sert pas à boire. | tasse, verre, gourde, chaussure | chaussure |
| D3-12 | N2F | Montre-moi ce qui ne se mange pas. | pomme, banane, fraise, tasse | tasse |
| D3-13 | N2F | Montre-moi ce qui ne se met pas sur soi pour s'habiller. | robe, pantalon, bonnet, banane | banane |
Démonstration N1 (hors score) : chien, chat, fraise ; expliquer deux animaux et une fraise. N2F : tasse, verre, gourde et bonnet, expliquer ce qui sert à boire. Correction : nommer l'intrus et la règle ; ne pas exiger une justification orale pour valider. N2F n'est pas nécessaire pour terminer.

## 7. D4 — Les potions magiques
Trois cartes par défaut selon nouvelles règles : Q1 même catégorie, quantité seule ; Q2 quantité ET catégorie ; Q3 catégorie au sein d'un ensemble mélangé. La quantité cible ne croît pas lors du passage Q1→Q2→Q3. Pré-requis catégorie familière ; en Q3 nombre total égal par carte, objets séparés, même échelle, disposition non systématiquement alignée sur la réponse. Toucher une carte uniquement valide ; pas de marquage d'objets. Les catégories sont des ingrédients illustrés hors flacon opaque (sur cartes neutres).
Notation : étoile=E, fleur=F, cœur=C, fraise=S. « 2E+1F » signifie 2 étoiles et 1 fleur, pas un symbole à afficher. Consigne exacte par ligne : « Montre-moi le groupe où il y a [expression de la colonne cible]. » En Q3, parent précise si utile à tous les items de ce niveau « Il peut y avoir d'autres objets. » Démonstrations séparées, pas de crédit.
| ID | Niveau | Cible (mots exacts) | Choix | Réponse |
|---|---|---|---|---|
| D4-01 | Q1 | une étoile | 1E / 2E / 3E | 1E |
| D4-02 | Q1 | deux fleurs | 1F / 2F / 3F | 2F |
| D4-03 | Q1 | trois cœurs | 1C / 2C / 3C | 3C |
| D4-04 | Q1 | une fraise | 1S / 2S / 3S | 1S |
| D4-05 | Q1 | deux étoiles | 1E / 2E / 3E | 2E |
| D4-06 | Q1 | trois fleurs | 1F / 2F / 3F | 3F |
| D4-07 | Q2 | une étoile | 2E / 1F / 1E | 1E |
| D4-08 | Q2 | deux fleurs | 3F / 2C / 2F | 2F |
| D4-09 | Q2 | trois cœurs | 3C / 2C / 3E | 3C |
| D4-10 | Q2 | une fraise | 1C / 1S / 3S | 1S |
| D4-11 | Q2 | deux étoiles | 1E / 2F / 2E | 2E |
| D4-12 | Q2 | trois fleurs | 3S / 1F / 3F | 3F |
| D4-13 | Q3 | une étoile | 1E+2F / 2E+1F / 3E | 1E+2F |
| D4-14 | Q3 | deux fleurs | 1F+2C / 2F+1C / 3F | 2F+1C |
| D4-15 | Q3 | trois cœurs | 2C+2E / 3C+1E / 1C+3E | 3C+1E |
| D4-16 | Q3 | une fraise | 3S / 1S+2C / 2S+1C | 1S+2C |
| D4-17 | Q3 | deux étoiles | 3E / 1E+2F / 2E+1F | 2E+1F |
| D4-18 | Q3 | trois fleurs | 3F+1S / 1F+3S / 2F+2S | 3F+1S |
| D4-19 | R | une fleur | 1F / 2F | 1F |
| D4-20 | R | deux cœurs | 1C / 2C | 2C |
| D4-21 | R | trois étoiles | 2E / 3E | 3E |
| D4-22 | X4-Q1 | quatre fraises | 2S / 3S / 4S | 4S |
| D4-23 | X4-Q1 | quatre étoiles | 2E / 3E / 4E | 4E |
| D4-24 | X5-Q1 | cinq fleurs | 3F / 4F / 5F | 5F |
| D4-25 | X5-Q1 | cinq cœurs | 3C / 4C / 5C | 5C |
Q1→Q2 et Q2→Q3 après deux succès autonomes pertinents par quantité et niveau, plus catégorie comprise. Au niveau Q3, pour trois objets de la catégorie cible il y a quatre objets visibles au total ; n'exposer ce niveau que si quatre objets visibles ne surchargent pas l'enfant, même si la cible reste 3. Repli Q3→Q2→Q1→R pour même cible si disponible ; R peut utiliser d'autres catégories familières. X4 si preuves fonctionnelles récentes sur 1–3 en reconnaissance ; X5 après preuve fonctionnelle de 4. Au plus un item X par partie du défi, facultatif. En cas d'erreur retour aux quantités fonctionnelles ; ne pas combiner X4/X5 avec Q2/Q3 dans cette mission. Ne jamais attribuer un succès n=3 à n=4. Correction : montrer la carte cible et nommer les objets demandés ; noter si le distracteur choisi avait bonne catégorie, bonne quantité (Q2), ou nombre ciblé incorrect (Q3), sans déduire stratégie ni déficit. Primaire num.count/recognition, cible n, complexité Q courante ; la réussite ne prouve pas comptage un par un.
Démonstrations : Q1 1/2/3 cœurs cible 2 ; Q2 1 cœur, 2 fleurs, 2 cœurs cible 2 cœurs ; Q3 2 fraises+1 étoile, 1 fraise+2 étoiles, 3 fraises cible 2 fraises ; parent explique le choix, hors score.

## 8. D5 — Les assistants des fées
Réutiliser place existant et extension consigne double de v1.6 si disponible. Supports minimaux : table à plateau lisible avec zones au-dessus en contact, sous et à gauche/droite à même hauteur de sol ; tapis au sol large ; lapin de profil orientable servant de repère fixe. Ne pas confondre sur/au-dessus ni derrière/gauche. Déplacement drag OU sélection de l'animal puis destination, retour à réserve. E1 validation habituelle au premier placement interprétable ; E2+ les deux objets déplaçables sont visibles simultanément, les deux relations sont lues en une seule consigne, repositionnables sans indice de justesse, validation globale par bouton neutre « J'ai terminé » / coche. Autoriser confirmation incomplète ; aucune validation intermédiaire, ni surlignage du bon emplacement. Une fois confirmé, évaluer état final de chaque relation, feedback habituel et correction guidée. Zones génériques neutres, toutes plausibles, pas de slots silhouettes ni de couleurs associées. Aucune obligation d'ordre de geste si état final correct.
### Géométrie
- Table : "sur" = pattes en contact avec plateau, "sous" = sol entre pieds et sous plateau, "à côté" = sol à gauche OU droite de la table, proche mais non en dessous. Garder rognage/couches corrects et tailles utilisables. Pour chaque objet, autoriser toutes ces positions même incorrectes ; rejeter hors scène comme geste annulé, pas échec.
- Lapin fixe et E4 repère mobile : animal clairement de profil (tête/museau et queue visibles), sur un sol commun. "devant" dans la direction du museau, "derrière" côté queue, par rapport à l'animal orienté ; miroir autorisé et recalcul des relations. Prévoir des emplacements latéraux devant/derrière et des positions non alignées qui ne satisfont pas la relation ; la relation ne peut pas être un code gauche/droite fixe. Pas de double sens lié à la caméra. Pour E4, le tapis délimite la zone dans laquelle placer le repère mobile (pattes sur tapis). Prévoir suffisamment de place de chaque côté, sur et hors tapis, pour le deuxième animal ; ne pas attacher sa position au repère quand celui-ci bouge. Evaluer les coordonnées finales réelles et l'orientation du repère, pas sa position initiale. Un repère non placé en scène rend la relation dépendante non satisfaite/non interprétable ; ne pas marquer l'autre notion fausse par défaut. Ne pas présenter E4 si le composant ne garantit pas cette géométrie.
| ID | Niveau | Support, objets | Phrase exacte pour l'adulte | État attendu |
|---|---|---|---|---|
| D5-01 | E1 | table ; chat | Mets le chat sur la table. | chat sur |
| D5-02 | E1 | table ; poussin | Mets le poussin sous la table. | poussin sous |
| D5-03 | E1 | table ; chien | Mets le chien à côté de la table. | chien côté G ou D |
| D5-04 | E1 | table ; lapin | Mets le lapin sur la table. | lapin sur |
| D5-05 | E1 | table ; chat | Mets le chat sous la table. | chat sous |
| D5-06 | E1 | table ; poussin | Mets le poussin à côté de la table. | poussin côté G ou D |
| D5-07 | E1 | lapin fixe profil droite ; poussin | Mets le poussin devant le lapin. | poussin côté museau |
| D5-08 | E1 | lapin fixe profil gauche ; chat | Mets le chat derrière le lapin. | chat côté queue |
| D5-09 | E1 | lapin fixe profil gauche ; chien | Mets le chien devant le lapin. | chien côté museau |
| D5-10 | E1 | lapin fixe profil droite ; poussin | Mets le poussin derrière le lapin. | poussin côté queue |
| D5-11 | E1 | tapis ; chat | Mets le chat sur le tapis. | chat sur tapis |
| D5-12 | E1 | tapis ; lapin mobile | Mets le lapin sur le tapis. | lapin sur tapis |
| D5-13 | E2 | table ; poussin, chat | Mets le poussin sur la table et le chat dessous. | poussin sur ; chat sous |
| D5-14 | E2 | table ; lapin, poussin | Mets le lapin sous la table et le poussin dessus. | lapin sous ; poussin sur |
| D5-15 | E2 | table ; chat, chien | Mets le chat sur la table et le chien dessous. | chat sur ; chien sous |
| D5-16 | E2 | table ; chien, lapin | Mets le chien sous la table et le lapin dessus. | chien sous ; lapin sur |
| D5-17 | E3 | table ; poussin, chat | Mets le poussin sur la table et le chat à côté de la table. | poussin sur ; chat côté G ou D |
| D5-18 | E3 | table ; chien, lapin | Mets le chien à côté de la table et le lapin dessous. | chien côté ; lapin sous |
| D5-19 | E3 | table ; chat, poussin | Mets le chat sous la table et le poussin à côté de la table. | chat sous ; poussin côté |
| D5-20 | E3 | table ; lapin, chien | Mets le lapin sur la table et le chien à côté de la table. | lapin sur ; chien côté |
| D5-21 | E4 | tapis ; chat profil droite, chien | Mets le chat sur le tapis et le chien derrière le chat. | chat sur tapis ; chien côté queue chat |
| D5-22 | E4 | tapis ; lapin profil gauche, poussin | Mets le lapin sur le tapis et le poussin devant le lapin. | lapin sur tapis ; poussin côté museau lapin |
| D5-23 | E4 | tapis ; chat profil gauche, poussin | Mets le chat sur le tapis et le poussin derrière le chat. | chat sur tapis ; poussin côté queue chat |
| D5-24 | E4 | tapis ; lapin profil droite, chien | Mets le lapin sur le tapis et le chien devant le lapin. | lapin sur tapis ; chien côté museau lapin |
Prérequis : E1 sur/sous indépendants avant E2 ; E2 et E1 côté accessibles avant E3 ; E3 et E1 sur tapis + devant/derrière selon relation avant E4 (preuves de transfert au nouveau repère par démonstration). E1 pour devant/derrière sur repère animal fixe ; ne pas déduire derrière de devant. Première rencontre de côté ou sur tapis : montrer une configuration distincte hors score. E2 démontrer avec deux animaux et les oppositions sur/sous ; E3 avec sur/côté ; E4 avec repère orienté mobile (ex. lapin droite sur tapis, chat derrière, parent montre). Deux premières réussites autonomes pertinentes et prérequis observés avant montée ; pas d'obligation de travailler E4. E3/E4 restent facultatifs. Repli E4→E3 ou E1 relation concernée, E3→E2 ou côté E1, E2→E1 sur/sous ; pas de transfert de crédit. E1 suivi relation esp.* / placement, E2+ lan.instruction.two / placement avec tuple des relations et type repère fixe/mobile, niveau ; conserver validité par relation, sans créditer automatiquement deux essais isolés. Après erreur, nommer la relation à corriger, garder trace du premier état complet.

## 9. D6 — Les baguettes magiques
Trois tailles de même objet (rapport 0,40 / 0,65 / 1,00, décision du créateur du 22 décembre 2026 : avec 0,60 / 0,80 / 1,00, moyen et grand se distinguaient mal), même couleur dans un item, alignées sur base commune. Ne pas confondre taille globale avec hauteur/longueur mesurée : échelle uniforme du même dessin, pas de déformation. En G1 montrer 2 tailles nettement distinctes (pas de troisième taille imposée à une comparaison binaire), puis G2 trois tailles et moyen. G3 rangement des trois par choix d'une rangée, trois cartes ; aucune nouvelle manipulation nécessaire. G3O ordre standard croissant ; l'ordre décroissant est une extension après preuve du croissant et démonstration distincte. Notions gra.size.recognize (cible petit/grand/moyen) et gra.size.order (sens croissant/décroissant, choice). G2 moyen introduit hors score d'abord. G3 nécessite reconnaissance fonctionnelle des trois tailles, plus démonstration. Repère de lecture d'une rangée : flèche neutre vers droite expliquée par parent, toutes cartes identiques ; ne demander aucune lecture.
Notation P petit, M moyen, G grand. G1/G2 options sont des objets isolés ; G3 chaque option = rangée de trois objets.
| ID | Niveau | Objet | Phrase adulte | Propositions | Réponse |
|---|---|---|---|---|---|
| D6-01 | G1 | baguette étoilée | Montre-moi la petite baguette. | P,G | P |
| D6-02 | G1 | flacon | Montre-moi le grand flacon. | P,G | G |
| D6-03 | G1 | fleur | Montre-moi la petite fleur. | P,G | P |
| D6-04 | G1 | baguette étoilée | Montre-moi la grande baguette. | P,G | G |
| D6-05 | G1 | flacon | Montre-moi le petit flacon. | P,G | P |
| D6-06 | G1 | fleur | Montre-moi la grande fleur. | P,G | G |
| D6-07 | G2 | baguette étoilée | Montre-moi la petite baguette. | P,M,G | P |
| D6-08 | G2 | flacon | Montre-moi le grand flacon. | P,M,G | G |
| D6-09 | G2 | fleur | Montre-moi la fleur de taille moyenne. | P,M,G | M |
| D6-10 | G2 | baguette étoilée | Montre-moi la baguette de taille moyenne. | P,M,G | M |
| D6-11 | G2 | fleur | Montre-moi la grande fleur. | P,M,G | G |
| D6-12 | G2 | flacon | Montre-moi le petit flacon. | P,M,G | P |
| D6-13 | G2 | flacon | Montre-moi le flacon de taille moyenne. | P,M,G | M |
| D6-14 | G3O | baguette étoilée | Montre-moi les baguettes rangées de la plus petite à la plus grande. | P-M-G / P-G-M / G-M-P | P-M-G |
| D6-15 | G3O | flacon | Montre-moi les flacons rangés du plus petit au plus grand. | M-P-G / G-M-P / P-M-G | P-M-G |
| D6-16 | G3O | fleur | Montre-moi les fleurs rangées de la plus petite à la plus grande. | G-P-M / P-M-G / G-M-P | P-M-G |
| D6-17 | G3D | baguette étoilée | Montre-moi les baguettes rangées de la plus grande à la plus petite. | G-M-P / G-P-M / P-M-G | G-M-P |
| D6-18 | G3D | flacon | Montre-moi les flacons rangés du plus grand au plus petit. | M-G-P / P-M-G / G-M-P | G-M-P |
Démonstration : trois cœurs identiques de tailles différentes, parent nomme petit/moyen/grand ; pour ordre, les range visuellement du petit au grand, puis séparément du grand au petit si extension. Repli G3→G2, G2→G1 (si moyen échoue, nouvelle démonstration séparée, ne pas prétendre avoir testé moyen avec seulement P/G). Correction : montrer les tailles et dire l'ordre ; G3D facultatif. Pas de vrai exercice de rangement moteur : on mesure la reconnaissance d'un ordre, non la capacité à le produire en glissant.

## 10. Assets et organisation
Réutiliser les assets des missions précédentes s'ils sont compatibles, sinon générer à partir des 3 prompts séparés. Inventaire minimal : pierres rondes/carrées/triangulaires en rouge, bleu, jaune, vert (formes plates, 12 combinaisons par rendu paramétrique ou sprites distincts) ; perles rondes r/b/j/v et mêmes formes jaunes ; étoile, fleur, cœur, fraise, pomme, banane, poire, robe, bonnet, pantalon, chaussure, tasse, verre, gourde ; chat, lapin, poussin, chien en profil net, possibilité de miroir ; table et tapis sans objets ni zones préimprimées ; baguette étoilée, flacon. Pas de sprite unique contenant une collection prédéfinie : assembler les objets dans le jeu pour varier quantités et positions. Baguette/flacon/fleur mis à l'échelle uniformément en jeu ; pas de variantes d'image de taille. Vignette et intro distinctes du puzzle selon conventions actuelles ; puzzle 6 pièces, pas de lignes dans l'image. Le gadget est une proposition ; utiliser inventaire et valider avec créateur.
Aucun texte imprimé dans l'image ni numéro, ni lettres, ni coche. Fonds détourage transparent ou blanc uniforme pour sprites. Tester lisibilité sur tablette.
Les quatre missions initiales restent sobres ; aucune refonte UI, aucun décor intégré interactif complexe.

## 11. Critères d'acceptation
- M04 disponible dans le parcours Mila, 6 défis × 3 items, puzzle 6 pièces et gadget éligible seulement après tous les défis ; non équipé automatiquement, pas de duplication des pièces au replay, aucun changement aux données de Milo.
- Pour chaque banque : IDs uniques, chaque choix différent, réponse unique, réponse présente ; mélange des choix sans biais/inhibition de répétition. F2 : un distracteur de chaque critère ; D2 : vérifier la période et la continuation pour chaque ligne ; D3 : règle explicitement dans la consigne ; D4 Q1/Q2/Q3 : trois options par défaut, Q2 distracteurs orthogonaux, Q3 exactement une carte avec le nombre cible de la catégorie et même total visible par option. D4 R deux cartes seulement en repli.
- D5 : côté gauche et droit acceptés, sur vs sous distincts ; test d'inversion des animaux fixes comme mobiles ; pas de solution indiquée avant réponse ; avec deux objets, déplacement et retour réserve possibles, pas de validation/feedback intermédiaire, confirmation globale valide aussi état faux ou incomplet, correction possible, état exact journalisé. E4 test orientation miroir, repère déplacé après second objet, évaluateur recalcule relation finale, ne pas activer E4 si ambigu.
- D6 : G1 comparaison binaire autorisée, G2 3 tailles comparables, G3 3 rangées toutes distinctes et une seule dans le sens demandé. Aucun crédit de production d'ordre attribué à sélection.
- Tester repli après deux erreurs pertinentes, progression après deux succès pertinents si prérequis, erreurs isolées sans changement automatique, séparation des cibles et niveaux, guided non crédité, extensions facultatives, historique préservé. Ne jamais déclarer une maîtrise après deux seuls succès.
- Tester sortie/rejeu, récompenses, pose et expression Mila, parent lit phrase seule, taille des interactions, mobile/tablette, 0 erreur console. Si un asset manque, obtenir/produire l'asset compatible avant activation de l'item ; sinon désactiver uniquement l'item avec repli documenté, ne pas masquer la déficience.
- Rapport final Codex : composants réutilisés ou ajoutés, mapping des notions et niveaux, assets utilisés/manquants, tests réussis/échoués, décisions encore à valider. Aucun nouveau contenu évalué improvisé.
