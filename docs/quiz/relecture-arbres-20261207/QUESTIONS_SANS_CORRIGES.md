# Arbres binaires — relecture indépendante sans corrigés

Vérifier uniquement l'exactitude des réponses et l'absence d'ambiguïté. Répondre par identifiant, puis justifier chaque choix.

### ARB-18-000-01 — Arbre, racine, parent, enfant et feuille

Quel nœud n'a pas de parent dans un arbre non vide ? (Une seule réponse correcte.)

- **A.** Toute feuille
- **B.** Tout nœud interne
- **C.** Le nœud le plus profond
- **D.** La racine

---

### ARB-18-000-02 — Arbre, racine, parent, enfant et feuille

Quels nombres d'enfants sont autorisés pour un nœud d'un arbre binaire ? (Plusieurs réponses correctes.)

- **A.** Deux
- **B.** Trois
- **C.** Zéro
- **D.** Un

---

### ARB-18-001-01 — Représenter un nœud en C — left, right et parent

Que signifie root == NULL dans une représentation classique ? (Une seule réponse correcte.)

- **A.** L'arbre possède une feuille
- **B.** La racine a deux enfants
- **C.** L'arbre est vide
- **D.** La racine contient 0

---

### ARB-18-001-02 — Représenter un nœud en C — left, right et parent

Après malloc(sizeof *p) réussi pour un nœud, quelles actions sont nécessaires avant de lire les champs ? (Plusieurs réponses correctes.)

- **A.** Allouer un nœud pour chaque pointeur NULL
- **B.** Initialiser la valeur
- **C.** Initialiser les liens enfants
- **D.** Appeler free(p) avant de le rattacher

---

### ARB-18-002-01 — Profondeur, hauteur, niveau et degré

Avec la hauteur comptée en arêtes, quelle est la hauteur d'une feuille ? (Une seule réponse correcte.)

- **A.** Sa profondeur
- **B.** 0
- **C.** 1
- **D.** -1

---

### ARB-18-002-02 — Profondeur, hauteur, niveau et degré

Une racine 8 a un enfant 3, qui a un enfant 1. Avec la profondeur en arêtes, quelle est celle de 1 ? (Une seule réponse correcte.)

- **A.** 1
- **B.** 2
- **C.** 3
- **D.** 0

---

### ARB-18-003-01 — Taille, feuilles, nœuds internes et arêtes

Un arbre binaire non vide possède 12 nœuds. Combien d'arêtes possède-t-il ? (Une seule réponse correcte.)

- **A.** 12
- **B.** 13
- **C.** 11
- **D.** 24

---

### ARB-18-003-02 — Taille, feuilles, nœuds internes et arêtes

Quelle expression compte les nœuds d'un arbre non vide à partir des tailles g et d de ses deux sous-arbres ? (Une seule réponse correcte.)

- **A.** 1 + g + d
- **B.** 1 + max(g,d)
- **C.** g * d
- **D.** g + d

---

### ARB-18-004-01 — Arbre strict (full), complet (complete) et parfait (perfect)

Quel critère définit un arbre binaire strict (full) ? (Une seule réponse correcte.)

- **A.** Toutes les feuilles ont même profondeur
- **B.** Toutes les clés sont triées
- **C.** Chaque nœud interne a un seul enfant
- **D.** Tous les nœuds ont zéro ou deux enfants

---

### ARB-18-004-02 — Arbre strict (full), complet (complete) et parfait (perfect)

Quelles propriétés possède nécessairement un arbre binaire parfait non vide, selon les définitions du cours ? (Plusieurs réponses correctes.)

- **A.** Ses feuilles sont à la même profondeur
- **B.** Ses valeurs sont forcément ordonnées comme un BST
- **C.** Il est strict
- **D.** Il est complet

---

### ARB-18-005-01 — Arbre équilibré, dégénéré et complexité

Quelle est la complexité temporelle asymptotique serrée (Theta) du pire cas de recherche dans un BST de n nœuds, non nécessairement équilibré ? (Une seule réponse correcte.)

- **A.** Θ(n)
- **B.** Θ(n²)
- **C.** Θ(1)
- **D.** Θ(log n)

---

### ARB-18-005-02 — Arbre équilibré, dégénéré et complexité

Quelles affirmations concernent un parcours complet de tous les nœuds ? (Plusieurs réponses correctes.)

- **A.** Il ne visite que les feuilles
- **B.** Il prend O(n) temps
- **C.** La pile récursive peut atteindre O(n) dans une chaîne
- **D.** Il prend toujours O(log n) temps

---

### ARB-18-006-01 — Parcours préfixe — preorder (N G D)

Quel ordre local définit le parcours préfixe ? (Une seule réponse correcte.)

- **A.** Droite, gauche, nœud
- **B.** Gauche, nœud, droite
- **C.** Nœud, gauche, droite
- **D.** Gauche, droite, nœud

---

### ARB-18-006-02 — Parcours préfixe — preorder (N G D)

Dans une fonction récursive préfixe, où placer l'affichage du nœud courant après le test NULL ? (Une seule réponse correcte.)

- **A.** Après les deux appels
- **B.** Entre les deux appels
- **C.** Avant les deux appels
- **D.** Avant le test NULL

---

### ARB-18-007-01 — Parcours infixe — inorder (G N D)

Dans quel cas l'infixe donne-t-il nécessairement des clés strictement croissantes ? (Une seule réponse correcte.)

- **A.** Arbre binaire quelconque
- **B.** BST valide sans doublons
- **C.** Arbre complet quelconque
- **D.** Arbre strict quelconque

---

### ARB-18-007-02 — Parcours infixe — inorder (G N D)

Quel ordre local caractérise l'infixe ? (Une seule réponse correcte.)

- **A.** Gauche, droite, nœud
- **B.** Gauche, nœud, droite
- **C.** Nœud, droite, gauche
- **D.** Nœud, gauche, droite

---

### ARB-18-008-01 — Parcours postfixe — postorder (G D N)

Quel nœud est visité en dernier par un parcours postfixe d'un arbre non vide ? (Une seule réponse correcte.)

- **A.** La racine
- **B.** Le minimum
- **C.** La feuille la plus profonde
- **D.** La feuille gauche

---

### ARB-18-008-02 — Parcours postfixe — postorder (G D N)

Pourquoi le postfixe convient-il pour détruire un arbre alloué dynamiquement ? (Une seule réponse correcte.)

- **A.** Il évite tout appel à free
- **B.** Il rend automatiquement NULL tous les alias
- **C.** Les enfants sont libérés avant leur parent
- **D.** Il trie les adresses avant free

---

### ARB-18-009-01 — Parcours en largeur — level order et file FIFO

Quelle structure auxiliaire correspond au parcours en largeur classique ? (Une seule réponse correcte.)

- **A.** Un compteur seul
- **B.** Un pointeur vers le dernier nœud seulement
- **C.** Une pile LIFO
- **D.** Une file FIFO

---

### ARB-18-009-02 — Parcours en largeur — level order et file FIFO

Dans le BFS, après avoir retiré un nœud de la file, quelles opérations sont appropriées ? (Plusieurs réponses correctes.)

- **A.** Remettre le parent en tête à chaque visite
- **B.** Visiter le nœud retiré
- **C.** Ajouter son enfant gauche présent à la fin
- **D.** Ajouter son enfant droit présent à la fin

---

### ARB-18-010-01 — Arbre binaire de recherche — BST et invariant global

Un BST sans doublons a racine 8, enfant gauche 3 et enfant droit de 3 égal à 9. Est-il valide ? (Une seule réponse correcte.)

- **A.** Non, car 3 ne peut pas avoir un seul enfant
- **B.** Oui, car 9 > 3
- **C.** Oui, car chaque nœud a au plus deux enfants
- **D.** Non, 9 est dans le sous-arbre gauche de 8

---

### ARB-18-010-02 — Arbre binaire de recherche — BST et invariant global

Quelles conditions caractérisent l'invariant d'un BST sans doublons ? (Plusieurs réponses correctes.)

- **A.** Toutes les clés du sous-arbre gauche sont plus petites
- **B.** Toutes les clés du sous-arbre droit sont plus grandes
- **C.** Chaque sous-arbre respecte aussi la règle BST
- **D.** Les feuilles ont toutes la même profondeur

---

### ARB-18-011-01 — Recherche, minimum et maximum dans un BST

Dans un BST, si la clé recherchée est inférieure à la clé du nœud courant, où poursuivre ? (Une seule réponse correcte.)

- **A.** À droite
- **B.** À gauche
- **C.** Dans les deux branches
- **D.** Au parent systématiquement

---

### ARB-18-011-02 — Recherche, minimum et maximum dans un BST

Comment obtenir le minimum d'un BST non vide ? (Une seule réponse correcte.)

- **A.** Suivre right jusqu'au bout
- **B.** Prendre la racine dans tous les cas
- **C.** Prendre n'importe quelle feuille
- **D.** Suivre left jusqu'à un nœud sans enfant gauche

---

### ARB-18-012-01 — Insertion dans un BST — pointeurs et allocation

Dans l'insertion BST du cours, que faire si malloc échoue ? (Une seule réponse correcte.)

- **A.** Écraser le lien avec NULL sans signaler
- **B.** Déréférencer le pointeur renvoyé
- **C.** Libérer le parent
- **D.** Laisser l'arbre inchangé et signaler l'échec

---

### ARB-18-012-02 — Insertion dans un BST — pointeurs et allocation

Quelles affirmations sont exactes pour l'insertion à un lien NULL dans le BST du cours ? (Plusieurs réponses correctes.)

- **A.** Le doublon crée obligatoirement un deuxième nœud
- **B.** L'arbre devient automatiquement équilibré
- **C.** La clé détermine le chemin depuis la racine
- **D.** Le nouveau nœud commence avec left et right à NULL

---

### ARB-18-013-01 — Suppression dans un BST — zéro, un ou deux enfants

Pour supprimer un nœud BST ayant exactement un enfant, que doit devenir son lien entrant ? (Une seule réponse correcte.)

- **A.** L'adresse de la victime libérée
- **B.** L'adresse de la racine
- **C.** NULL dans tous les cas
- **D.** L'adresse de l'enfant survivant

---

### ARB-18-013-02 — Suppression dans un BST — zéro, un ou deux enfants

Quels choix garantissent de conserver l'ordre d'un BST sans doublons lors du remplacement de la clé d'un nœud à deux enfants puis de la suppression du remplaçant à sa position initiale ? (Plusieurs réponses correctes.)

- **A.** Une clé quelconque du sous-arbre droit
- **B.** Minimum du sous-arbre droit
- **C.** Maximum du sous-arbre gauche
- **D.** Une clé quelconque du sous-arbre gauche

---

### ARB-18-014-01 — Libérer un arbre dynamique — postfixe et ownership

Après destroy(root) qui libère tous les nœuds dynamiques, que faut-il faire avec la variable propriétaire root pour représenter l'arbre vide ? (Une seule réponse correcte.)

- **A.** Supposer que tous les alias sont devenus NULL
- **B.** La remettre à NULL
- **C.** Lire root->left pour vérifier
- **D.** Appeler à nouveau free(root) avant de la modifier

---

### ARB-18-014-02 — Libérer un arbre dynamique — postfixe et ownership

Quelles précautions s'appliquent à une destruction récursive postfixe ? (Plusieurs réponses correctes.)

- **A.** Traiter NULL comme cas de base
- **B.** Libérer chaque nœud alloué une seule fois
- **C.** Libérer les nœuds locaux avec free
- **D.** Remonter par parent après avoir libéré le nœud

---

### ARB-18-006-03 — Parcours préfixe — preorder (N G D)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A.** 1 → 3 → 6 → 8 → 10
- **B.** 1 → 6 → 3 → 10 → 8
- **C.** 8 → 3 → 10 → 1 → 6
- **D.** 8 → 3 → 1 → 6 → 10

---

### ARB-18-007-03 — Parcours infixe — inorder (G N D)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A.** 1 → 6 → 3 → 10 → 8
- **B.** 8 → 3 → 10 → 1 → 6
- **C.** 8 → 3 → 1 → 6 → 10
- **D.** 1 → 3 → 6 → 8 → 10

---

### ARB-18-008-03 — Parcours postfixe — postorder (G D N)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A.** 8 → 3 → 10 → 1 → 6
- **B.** 8 → 3 → 1 → 6 → 10
- **C.** 1 → 3 → 6 → 8 → 10
- **D.** 1 → 6 → 3 → 10 → 8

---

### ARB-18-009-03 — Parcours en largeur — level order et file FIFO

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A.** 8 → 3 → 1 → 6 → 10
- **B.** 1 → 3 → 6 → 8 → 10
- **C.** 1 → 6 → 3 → 10 → 8
- **D.** 8 → 3 → 10 → 1 → 6

---

### ARB-18-006-04 — Parcours préfixe — preorder (N G D)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A.** 5 → 2 → 9 → 12 → 7
- **B.** 7 → 2 → 12 → 5 → 9
- **C.** 7 → 2 → 5 → 12 → 9
- **D.** 2 → 5 → 7 → 9 → 12

---

### ARB-18-007-04 — Parcours infixe — inorder (G N D)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A.** 7 → 2 → 12 → 5 → 9
- **B.** 7 → 2 → 5 → 12 → 9
- **C.** 2 → 5 → 7 → 9 → 12
- **D.** 5 → 2 → 9 → 12 → 7

---

### ARB-18-008-04 — Parcours postfixe — postorder (G D N)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A.** 7 → 2 → 5 → 12 → 9
- **B.** 2 → 5 → 7 → 9 → 12
- **C.** 5 → 2 → 9 → 12 → 7
- **D.** 7 → 2 → 12 → 5 → 9

---

### ARB-18-009-04 — Parcours en largeur — level order et file FIFO

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A.** 2 → 5 → 7 → 9 → 12
- **B.** 5 → 2 → 9 → 12 → 7
- **C.** 7 → 2 → 12 → 5 → 9
- **D.** 7 → 2 → 5 → 12 → 9

---

### ARB-18-006-05 — Parcours préfixe — preorder (N G D)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A.** 9 → 4 → 11 → 2 → 6
- **B.** 9 → 4 → 2 → 6 → 11
- **C.** 2 → 4 → 6 → 9 → 11
- **D.** 2 → 6 → 4 → 11 → 9

---

### ARB-18-007-05 — Parcours infixe — inorder (G N D)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A.** 9 → 4 → 2 → 6 → 11
- **B.** 2 → 4 → 6 → 9 → 11
- **C.** 2 → 6 → 4 → 11 → 9
- **D.** 9 → 4 → 11 → 2 → 6

---

### ARB-18-008-05 — Parcours postfixe — postorder (G D N)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A.** 2 → 4 → 6 → 9 → 11
- **B.** 2 → 6 → 4 → 11 → 9
- **C.** 9 → 4 → 11 → 2 → 6
- **D.** 9 → 4 → 2 → 6 → 11

---

### ARB-18-009-05 — Parcours en largeur — level order et file FIFO

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A.** 2 → 6 → 4 → 11 → 9
- **B.** 9 → 4 → 11 → 2 → 6
- **C.** 9 → 4 → 2 → 6 → 11
- **D.** 2 → 4 → 6 → 9 → 11

---

# Complément — Big O et pensée computationnelle

### CMP-12-013-01 — Big O, Omega et Theta — notations asymptotiques

Si T(n) = 3n + 7, quelles bornes sont valides asymptotiquement ? (Plusieurs réponses correctes.)

- **A.** O(n²)
- **B.** Θ(1)
- **C.** O(n)
- **D.** Θ(n)

---

### CMP-12-013-02 — Big O, Omega et Theta — notations asymptotiques

Que signifie Big O dans l'analyse asymptotique d'un coût non négatif ? (Une seule réponse correcte.)

- **A.** Toujours le meilleur cas
- **B.** Une borne supérieure à partir d'un seuil
- **C.** Une durée exacte en secondes
- **D.** Une borne inférieure uniquement

---

### CMP-12-014-01 — Classes de complexité — constante, logarithmique et linéaire

Combien de divisions entières par deux faut-il pour passer de 64 à 1 ? (Une seule réponse correcte.)

- **A.** 64
- **B.** 5
- **C.** 6
- **D.** 32

---

### CMP-12-014-02 — Classes de complexité — constante, logarithmique et linéaire

Quelle est la complexité temporelle serrée d'un accès direct à une case valide d'un tableau, dans le modèle usuel ? (Une seule réponse correcte.)

- **A.** Θ(1)
- **B.** Θ(n)
- **C.** Θ(log n)
- **D.** Θ(n²)

---

### CMP-12-015-01 — Boucles imbriquées et classes n log n, quadratique, exponentielle

Deux boucles successives exécutent chacune n traitements constants. Quel est le coût serré ? (Une seule réponse correcte.)

- **A.** Θ(n²)
- **B.** Θ(n)
- **C.** Θ(log n)
- **D.** Θ(1)

---

### CMP-12-015-02 — Boucles imbriquées et classes n log n, quadratique, exponentielle

Une boucle externe effectue n tours ; à chaque tour une boucle interne divise n par deux jusqu'à 1. Quelle est la complexité serrée pour n >= 2 ? (Une seule réponse correcte.)

- **A.** Θ(n²)
- **B.** Θ(n)
- **C.** Θ(log n)
- **D.** Θ(n log n)

---

### CMP-12-016-01 — Meilleur cas, pire cas et cas moyen

Dans une recherche linéaire s'arrêtant à la première occurrence, quels coûts serrés sont possibles pour le nombre de comparaisons ? (Plusieurs réponses correctes.)

- **A.** Pire cas Θ(n)
- **B.** Meilleur cas Θ(n²)
- **C.** Pire cas Θ(log n)
- **D.** Meilleur cas Θ(1)

---

### CMP-12-016-02 — Meilleur cas, pire cas et cas moyen

Pour une clé garantie présente à une position uniforme parmi n cases, quelle est la moyenne des comparaisons d'une recherche linéaire ? (Une seule réponse correcte.)

- **A.** 1
- **B.** log₂ n
- **C.** (n+1)/2
- **D.** n

---

### CMP-12-017-01 — Complexité spatiale — mémoire totale et auxiliaire

Un parcours itératif d'un tableau de n entiers utilise uniquement un indice et un compteur. Quel est son espace auxiliaire serré, hors entrée et sortie ? (Une seule réponse correcte.)

- **A.** Θ(log n)
- **B.** Θ(n²)
- **C.** Θ(n)
- **D.** Θ(1)

---

### CMP-12-017-02 — Complexité spatiale — mémoire totale et auxiliaire

Quelles ressources comptent normalement dans l'espace auxiliaire ? (Plusieurs réponses correctes.)

- **A.** Le nombre total de comparaisons en tant que tel
- **B.** Les cadres d'appels récursifs actifs
- **C.** Un tableau temporaire créé par l'algorithme
- **D.** Le tableau d'entrée déjà fourni, si l'on exclut explicitement l'entrée

---

### CMP-18-015-01 — Big O des arbres — recherche, insertion et suppression

Dans un BST de n nœuds en chaîne, quel est le pire coût serré de recherche d'une clé ? (Une seule réponse correcte.)

- **A.** Θ(log n)
- **B.** Θ(n)
- **C.** Θ(1)
- **D.** Θ(n²)

---

### CMP-18-015-02 — Big O des arbres — recherche, insertion et suppression

Dans un arbre binaire non ordonné, même parfaitement équilibré, quel est le pire coût serré d'une recherche de valeur sans index supplémentaire ? (Une seule réponse correcte.)

- **A.** Θ(n)
- **B.** Θ(1)
- **C.** Θ(n²)
- **D.** Θ(log n)

---

### CMP-18-015-03 — Big O des arbres — recherche, insertion et suppression

Pour un BST non vide de hauteur h en arêtes, combien de nœuds au maximum une recherche ordinaire peut-elle visiter ? (Une seule réponse correcte.)

- **A.** 2h+1
- **B.** 2^h
- **C.** h
- **D.** h+1

---

### CMP-18-016-01 — Big O des arbres — parcours, hauteur et mémoire

Quel est le temps serré d'un parcours infixe complet de n nœuds avec une visite de coût constant ? (Une seule réponse correcte.)

- **A.** Θ(n)
- **B.** Θ(1)
- **C.** Θ(n²)
- **D.** Θ(log n)

---

### CMP-18-016-02 — Big O des arbres — parcours, hauteur et mémoire

Quelles affirmations décrivent la mémoire auxiliaire des parcours classiques, hors entrée et sortie ? (Plusieurs réponses correctes.)

- **A.** DFS récursif toujours O(1)
- **B.** BFS toujours O(log n)
- **C.** DFS récursif : O(h+1)
- **D.** BFS avec une vraie file : O(w)

---

### CMP-18-017-01 — Facteur d'équilibre et vérification efficace

Hauteur gauche 0 et hauteur droite 2 : quel est le facteur d'équilibre gauche moins droite ? (Une seule réponse correcte.)

- **A.** 0
- **B.** 1
- **C.** 2
- **D.** -2

---

### CMP-18-017-02 — Facteur d'équilibre et vérification efficace

Quelles conditions caractérisent l'équilibre en hauteur selon le cours ? (Plusieurs réponses correctes.)

- **A.** Toutes les feuilles ont nécessairement la même profondeur
- **B.** Chaque nœud a un facteur compris entre -1 et 1
- **C.** Les deux sous-arbres de chaque nœud satisfont aussi le critère
- **D.** La racine seule satisfait le critère

---

### CMP-14-020-01 — Pensée computationnelle — les quatre piliers

Quels sont les quatre piliers du modèle pédagogique de pensée computationnelle présenté ? (Plusieurs réponses correctes.)

- **A.** Reconnaissance de motifs
- **B.** Abstraction
- **C.** Conception d'algorithmes
- **D.** Compilation obligatoire
- **E.** Décomposition

---

### CMP-14-020-02 — Pensée computationnelle — les quatre piliers

Faut-il nécessairement écrire du code pour exercer la pensée computationnelle ? (Une seule réponse correcte.)

- **A.** Oui, sinon aucun problème n'est décomposé
- **B.** Oui, les motifs n'existent que dans le code
- **C.** Non, un raisonnement ou un pseudocode peut suffire
- **D.** Oui, un compilateur est obligatoire

---

### CMP-14-021-01 — Décomposition — découper un problème

Séparer un calculateur de notes en saisie, validation, calcul et affichage illustre principalement quel pilier ? (Une seule réponse correcte.)

- **A.** Reconnaissance de motifs
- **B.** Conception d'algorithmes
- **C.** Décomposition
- **D.** Abstraction

---

### CMP-14-021-02 — Décomposition — découper un problème

Quels objectifs sont propres à une décomposition utile ? (Plusieurs réponses correctes.)

- **A.** Supprimer toutes les contraintes d'entrée
- **B.** Définir des sous-problèmes cohérents
- **C.** Clarifier les responsabilités et dépendances
- **D.** Créer une fonction pour chaque ligne sans exception

---

### CMP-14-022-01 — Reconnaissance de motifs — pattern recognition

Observer que chaque note doit être multipliée par son coefficient illustre principalement quel pilier ? (Une seule réponse correcte.)

- **A.** Compilation
- **B.** Reconnaissance de motifs
- **C.** Décomposition
- **D.** Abstraction

---

### CMP-14-022-02 — Reconnaissance de motifs — pattern recognition

Avant de réutiliser une méthode trouvée grâce à un motif, que faut-il vérifier ? (Une seule réponse correcte.)

- **A.** Que ses hypothèses s'appliquent au nouveau cas
- **B.** Que toutes les valeurs numériques sont identiques
- **C.** Que l'ancien code est le plus long
- **D.** Que les cas limites sont ignorés

---

### CMP-14-023-01 — Abstraction — retenir l'essentiel

Pour calculer seulement une moyenne pondérée de notes, quelles données sont nécessaires parmi les suivantes ? (Plusieurs réponses correctes.)

- **A.** Les notes
- **B.** Les coefficients
- **C.** La couleur du cahier
- **D.** Le nom de l'élève

---

### CMP-14-023-02 — Abstraction — retenir l'essentiel

Quel risque présente une abstraction qui omet la contrainte de dénominateur non nul ? (Une seule réponse correcte.)

- **A.** Elle garantit un algorithme correct
- **B.** Elle transforme automatiquement le calcul en tri
- **C.** Elle rend les coefficients inutiles
- **D.** Le modèle peut conduire à une division invalide

---

### CMP-14-024-01 — Conception d'algorithmes — algorithm design

Quel pilier consiste principalement à préciser une suite d'étapes, des conditions et un arrêt ? (Une seule réponse correcte.)

- **A.** Reconnaissance de motifs
- **B.** Abstraction
- **C.** Décomposition
- **D.** Conception d'algorithmes

---

### CMP-14-024-02 — Conception d'algorithmes — algorithm design

Pour une moyenne pondérée avec coefficients non négatifs et entrées déjà validées, quelles étapes sont nécessaires au calcul général ? (Plusieurs réponses correctes.)

- **A.** Vérifier que la somme des coefficients est positive avant division
- **B.** Trier obligatoirement les notes
- **C.** Accumuler les produits note × coefficient
- **D.** Accumuler les coefficients

---
