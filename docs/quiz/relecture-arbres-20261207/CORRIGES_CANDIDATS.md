# Arbres binaires — corrigés candidats

Ne pas fournir ce document lors d'une relecture aveugle. Les corrections sont proposées, pas certifiées par une autre IA.

### ARB-18-000-01 — Arbre, racine, parent, enfant et feuille

Quel nœud n'a pas de parent dans un arbre non vide ? (Une seule réponse correcte.)

- **A ❌** Toute feuille — Une feuille peut avoir un parent.
- **B ❌** Tout nœud interne — Un nœud interne peut avoir un parent.
- **C ❌** Le nœud le plus profond — La profondeur maximale ne caractérise pas la racine.
- **D ✅** La racine — La racine n’a aucun parent.

La racine n’a aucun parent.

---

### ARB-18-000-02 — Arbre, racine, parent, enfant et feuille

Quels nombres d'enfants sont autorisés pour un nœud d'un arbre binaire ? (Plusieurs réponses correctes.)

- **A ✅** Deux — Les liens gauche et droit peuvent être occupés.
- **B ❌** Trois — Un nœud binaire a au plus deux enfants.
- **C ✅** Zéro — Une feuille possède zéro enfant.
- **D ✅** Un — Un seul enfant est permis.

Les liens gauche et droit peuvent être occupés. Une feuille possède zéro enfant. Un seul enfant est permis.

---

### ARB-18-001-01 — Représenter un nœud en C — left, right et parent

Que signifie root == NULL dans une représentation classique ? (Une seule réponse correcte.)

- **A ❌** L'arbre possède une feuille — Une feuille existante a une adresse non nulle.
- **B ❌** La racine a deux enfants — Un pointeur NULL ne désigne aucun nœud.
- **C ✅** L'arbre est vide — Aucune racine n'est accessible.
- **D ❌** La racine contient 0 — Une clé 0 n'implique pas un pointeur NULL.

Aucune racine n'est accessible.

---

### ARB-18-001-02 — Représenter un nœud en C — left, right et parent

Après malloc(sizeof *p) réussi pour un nœud, quelles actions sont nécessaires avant de lire les champs ? (Plusieurs réponses correctes.)

- **A ❌** Allouer un nœud pour chaque pointeur NULL — NULL représente un enfant absent sans allocation.
- **B ✅** Initialiser la valeur — malloc ne fixe pas la valeur.
- **C ✅** Initialiser les liens enfants — Les liens ne sont pas initialisés par malloc.
- **D ❌** Appeler free(p) avant de le rattacher — Cela termine la durée de vie du bloc.

malloc ne fixe pas la valeur. Les liens ne sont pas initialisés par malloc.

---

### ARB-18-002-01 — Profondeur, hauteur, niveau et degré

Avec la hauteur comptée en arêtes, quelle est la hauteur d'une feuille ? (Une seule réponse correcte.)

- **A ❌** Sa profondeur — La profondeur mesure le chemin depuis la racine.
- **B ✅** 0 — Le chemin descendant ne contient aucune arête.
- **C ❌** 1 — Ce serait une convention en nombre de nœuds.
- **D ❌** -1 — Dans cette convention, -1 est la hauteur de l'arbre vide.

Le chemin descendant ne contient aucune arête.

---

### ARB-18-002-02 — Profondeur, hauteur, niveau et degré

Une racine 8 a un enfant 3, qui a un enfant 1. Avec la profondeur en arêtes, quelle est celle de 1 ? (Une seule réponse correcte.)

- **A ❌** 1 — Il y a deux liens depuis la racine.
- **B ✅** 2 — Les arêtes sont 8→3 puis 3→1.
- **C ❌** 3 — Trois est le nombre de nœuds du chemin.
- **D ❌** 0 — Seule la racine a profondeur zéro.

Les arêtes sont 8→3 puis 3→1.

---

### ARB-18-003-01 — Taille, feuilles, nœuds internes et arêtes

Un arbre binaire non vide possède 12 nœuds. Combien d'arêtes possède-t-il ? (Une seule réponse correcte.)

- **A ❌** 12 — La racine n'a pas d'arête entrante.
- **B ❌** 13 — Il n'y a qu'une arête entrante par nœud non racine.
- **C ✅** 11 — Chaque nœud sauf la racine possède un parent, donc 12−1.
- **D ❌** 24 — Deux liens possibles par nœud ne signifient pas deux arêtes réelles.

Chaque nœud sauf la racine possède un parent, donc 12−1.

---

### ARB-18-003-02 — Taille, feuilles, nœuds internes et arêtes

Quelle expression compte les nœuds d'un arbre non vide à partir des tailles g et d de ses deux sous-arbres ? (Une seule réponse correcte.)

- **A ✅** 1 + g + d — Le nœud courant s'ajoute aux deux sous-arbres disjoints.
- **B ❌** 1 + max(g,d) — Cette formule ne compte pas les deux sous-arbres.
- **C ❌** g * d — Un sous-arbre vide ferait perdre les autres nœuds.
- **D ❌** g + d — La racine serait oubliée.

Le nœud courant s'ajoute aux deux sous-arbres disjoints.

---

### ARB-18-004-01 — Arbre strict (full), complet (complete) et parfait (perfect)

Quel critère définit un arbre binaire strict (full) ? (Une seule réponse correcte.)

- **A ❌** Toutes les feuilles ont même profondeur — Ce seul critère ne suffit pas à définir full.
- **B ❌** Toutes les clés sont triées — Le type strict décrit la forme, pas les clés.
- **C ❌** Chaque nœud interne a un seul enfant — Cela définit une chaîne dégénérée.
- **D ✅** Tous les nœuds ont zéro ou deux enfants — Aucun nœud n'a exactement un enfant.

Aucun nœud n'a exactement un enfant.

---

### ARB-18-004-02 — Arbre strict (full), complet (complete) et parfait (perfect)

Quelles propriétés possède nécessairement un arbre binaire parfait non vide, selon les définitions du cours ? (Plusieurs réponses correctes.)

- **A ✅** Ses feuilles sont à la même profondeur — C'est une propriété de la perfection.
- **B ❌** Ses valeurs sont forcément ordonnées comme un BST — La forme parfaite n'impose pas l'ordre des clés.
- **C ✅** Il est strict — Chaque nœud interne a deux enfants.
- **D ✅** Il est complet — Chaque niveau est entièrement rempli.

C'est une propriété de la perfection. Chaque nœud interne a deux enfants. Chaque niveau est entièrement rempli.

---

### ARB-18-005-01 — Arbre équilibré, dégénéré et complexité

Quelle est la complexité temporelle asymptotique serrée (Theta) du pire cas de recherche dans un BST de n nœuds, non nécessairement équilibré ? (Une seule réponse correcte.)

- **A ✅** Θ(n) — Une chaîne de n nœuds peut imposer n comparaisons.
- **B ❌** Θ(n²) — La borne serrée est linéaire : une recherche suit un seul chemin sans revisiter les nœuds.
- **C ❌** Θ(1) — Le chemin peut traverser tous les nœuds.
- **D ❌** Θ(log n) — Cela suppose une hauteur logarithmique.

Une chaîne de n nœuds peut imposer n comparaisons.

---

### ARB-18-005-02 — Arbre équilibré, dégénéré et complexité

Quelles affirmations concernent un parcours complet de tous les nœuds ? (Plusieurs réponses correctes.)

- **A ❌** Il ne visite que les feuilles — Le parcours complet traite aussi les nœuds internes.
- **B ✅** Il prend O(n) temps — Chaque nœud est visité une fois.
- **C ✅** La pile récursive peut atteindre O(n) dans une chaîne — La hauteur peut être n−1.
- **D ❌** Il prend toujours O(log n) temps — Même équilibré, il doit visiter tous les nœuds.

Chaque nœud est visité une fois. La hauteur peut être n−1.

---

### ARB-18-006-01 — Parcours préfixe — preorder (N G D)

Quel ordre local définit le parcours préfixe ? (Une seule réponse correcte.)

- **A ❌** Droite, gauche, nœud — Ce n'est pas le préfixe défini ici.
- **B ❌** Gauche, nœud, droite — C'est l'infixe.
- **C ✅** Nœud, gauche, droite — Le traitement du nœud précède les appels.
- **D ❌** Gauche, droite, nœud — C'est le postfixe.

Le traitement du nœud précède les appels.

---

### ARB-18-006-02 — Parcours préfixe — preorder (N G D)

Dans une fonction récursive préfixe, où placer l'affichage du nœud courant après le test NULL ? (Une seule réponse correcte.)

- **A ❌** Après les deux appels — Cela donnerait le postfixe.
- **B ❌** Entre les deux appels — Cela donnerait l'infixe.
- **C ✅** Avant les deux appels — La racine doit être visitée avant ses descendants.
- **D ❌** Avant le test NULL — Un appel sur NULL risquerait un déréférencement invalide.

La racine doit être visitée avant ses descendants.

---

### ARB-18-007-01 — Parcours infixe — inorder (G N D)

Dans quel cas l'infixe donne-t-il nécessairement des clés strictement croissantes ? (Une seule réponse correcte.)

- **A ❌** Arbre binaire quelconque — La structure binaire seule n'impose pas d'ordre.
- **B ✅** BST valide sans doublons — Toutes les clés gauches sont plus petites et les droites plus grandes.
- **C ❌** Arbre complet quelconque — La complétude concerne seulement la forme.
- **D ❌** Arbre strict quelconque — Le nombre d'enfants ne contraint pas les valeurs.

Toutes les clés gauches sont plus petites et les droites plus grandes.

---

### ARB-18-007-02 — Parcours infixe — inorder (G N D)

Quel ordre local caractérise l'infixe ? (Une seule réponse correcte.)

- **A ❌** Gauche, droite, nœud — C'est le postfixe.
- **B ✅** Gauche, nœud, droite — On visite le nœud entre les deux sous-arbres.
- **C ❌** Nœud, droite, gauche — Le nœud serait traité trop tôt.
- **D ❌** Nœud, gauche, droite — C'est le préfixe.

On visite le nœud entre les deux sous-arbres.

---

### ARB-18-008-01 — Parcours postfixe — postorder (G D N)

Quel nœud est visité en dernier par un parcours postfixe d'un arbre non vide ? (Une seule réponse correcte.)

- **A ✅** La racine — Le traitement de la racine suit celui de ses deux sous-arbres.
- **B ❌** Le minimum — Le postfixe ne garantit pas un ordre de valeurs.
- **C ❌** La feuille la plus profonde — Sa profondeur ne fixe pas la dernière visite.
- **D ❌** La feuille gauche — Elle est visitée avant ses ancêtres.

Le traitement de la racine suit celui de ses deux sous-arbres.

---

### ARB-18-008-02 — Parcours postfixe — postorder (G D N)

Pourquoi le postfixe convient-il pour détruire un arbre alloué dynamiquement ? (Une seule réponse correcte.)

- **A ❌** Il évite tout appel à free — Chaque bloc propriétaire doit être libéré.
- **B ❌** Il rend automatiquement NULL tous les alias — free ne modifie pas les variables alias.
- **C ✅** Les enfants sont libérés avant leur parent — Les liens du parent restent accessibles durant les appels descendants.
- **D ❌** Il trie les adresses avant free — Aucun tri d'adresses n'est nécessaire.

Les liens du parent restent accessibles durant les appels descendants.

---

### ARB-18-009-01 — Parcours en largeur — level order et file FIFO

Quelle structure auxiliaire correspond au parcours en largeur classique ? (Une seule réponse correcte.)

- **A ❌** Un compteur seul — Un compteur ne conserve pas les nœuds en attente.
- **B ❌** Un pointeur vers le dernier nœud seulement — Il ne mémorise pas tous les nœuds à visiter.
- **C ❌** Une pile LIFO — Une pile conduit naturellement à un parcours en profondeur.
- **D ✅** Une file FIFO — Elle traite d'abord les nœuds arrivés au niveau courant.

Elle traite d'abord les nœuds arrivés au niveau courant.

---

### ARB-18-009-02 — Parcours en largeur — level order et file FIFO

Dans le BFS, après avoir retiré un nœud de la file, quelles opérations sont appropriées ? (Plusieurs réponses correctes.)

- **A ❌** Remettre le parent en tête à chaque visite — Cela pourrait répéter indéfiniment les mêmes nœuds.
- **B ✅** Visiter le nœud retiré — Le nœud doit être traité.
- **C ✅** Ajouter son enfant gauche présent à la fin — L'enfant est en attente du niveau suivant.
- **D ✅** Ajouter son enfant droit présent à la fin — Il suit le gauche dans la file.

Le nœud doit être traité. L'enfant est en attente du niveau suivant. Il suit le gauche dans la file.

---

### ARB-18-010-01 — Arbre binaire de recherche — BST et invariant global

Un BST sans doublons a racine 8, enfant gauche 3 et enfant droit de 3 égal à 9. Est-il valide ? (Une seule réponse correcte.)

- **A ❌** Non, car 3 ne peut pas avoir un seul enfant — Un BST permet un seul enfant.
- **B ❌** Oui, car 9 > 3 — La comparaison locale ne suffit pas.
- **C ❌** Oui, car chaque nœud a au plus deux enfants — Cela ne vérifie que la forme binaire.
- **D ✅** Non, 9 est dans le sous-arbre gauche de 8 — Toute clé de cette branche doit être inférieure à 8.

Toute clé de cette branche doit être inférieure à 8.

---

### ARB-18-010-02 — Arbre binaire de recherche — BST et invariant global

Quelles conditions caractérisent l'invariant d'un BST sans doublons ? (Plusieurs réponses correctes.)

- **A ✅** Toutes les clés du sous-arbre gauche sont plus petites — L'invariant porte sur tous les descendants gauches.
- **B ✅** Toutes les clés du sous-arbre droit sont plus grandes — L'invariant porte sur tous les descendants droits.
- **C ✅** Chaque sous-arbre respecte aussi la règle BST — L'ordre doit être valable à chaque nœud.
- **D ❌** Les feuilles ont toutes la même profondeur — L'ordre ne nécessite pas une forme parfaite.

L'invariant porte sur tous les descendants gauches. L'invariant porte sur tous les descendants droits. L'ordre doit être valable à chaque nœud.

---

### ARB-18-011-01 — Recherche, minimum et maximum dans un BST

Dans un BST, si la clé recherchée est inférieure à la clé du nœud courant, où poursuivre ? (Une seule réponse correcte.)

- **A ❌** À droite — Les clés droites sont supérieures.
- **B ✅** À gauche — Seule cette branche peut contenir la clé cherchée.
- **C ❌** Dans les deux branches — L'invariant permet d'écarter la droite.
- **D ❌** Au parent systématiquement — Le parent n'est pas nécessaire pour cette recherche depuis la racine.

Seule cette branche peut contenir la clé cherchée.

---

### ARB-18-011-02 — Recherche, minimum et maximum dans un BST

Comment obtenir le minimum d'un BST non vide ? (Une seule réponse correcte.)

- **A ❌** Suivre right jusqu'au bout — Cela donne le maximum.
- **B ❌** Prendre la racine dans tous les cas — Un sous-arbre gauche peut contenir une clé inférieure.
- **C ❌** Prendre n'importe quelle feuille — Les feuilles ne sont pas toutes minimales.
- **D ✅** Suivre left jusqu'à un nœud sans enfant gauche — Aucune clé plus petite ne reste à gauche.

Aucune clé plus petite ne reste à gauche.

---

### ARB-18-012-01 — Insertion dans un BST — pointeurs et allocation

Dans l'insertion BST du cours, que faire si malloc échoue ? (Une seule réponse correcte.)

- **A ❌** Écraser le lien avec NULL sans signaler — Il faut signaler l'échec.
- **B ❌** Déréférencer le pointeur renvoyé — Un retour NULL ne désigne aucun objet.
- **C ❌** Libérer le parent — Le parent appartient toujours à l'arbre.
- **D ✅** Laisser l'arbre inchangé et signaler l'échec — Aucun lien n'a été modifié avant le succès.

Aucun lien n'a été modifié avant le succès.

---

### ARB-18-012-02 — Insertion dans un BST — pointeurs et allocation

Quelles affirmations sont exactes pour l'insertion à un lien NULL dans le BST du cours ? (Plusieurs réponses correctes.)

- **A ❌** Le doublon crée obligatoirement un deuxième nœud — La convention choisie refuse les doublons.
- **B ❌** L'arbre devient automatiquement équilibré — Un BST ordinaire n'effectue pas de rotation automatique.
- **C ✅** La clé détermine le chemin depuis la racine — Les comparaisons choisissent gauche ou droite.
- **D ✅** Le nouveau nœud commence avec left et right à NULL — Une insertion ordinaire crée une feuille.

Les comparaisons choisissent gauche ou droite. Une insertion ordinaire crée une feuille.

---

### ARB-18-013-01 — Suppression dans un BST — zéro, un ou deux enfants

Pour supprimer un nœud BST ayant exactement un enfant, que doit devenir son lien entrant ? (Une seule réponse correcte.)

- **A ❌** L'adresse de la victime libérée — Le lien deviendrait pendant.
- **B ❌** L'adresse de la racine — Cela risquerait un cycle et violerait l'ordre.
- **C ❌** NULL dans tous les cas — Cela perdrait le sous-arbre survivant.
- **D ✅** L'adresse de l'enfant survivant — On reconnecte l'enfant avant de perdre l'accès à la victime.

On reconnecte l'enfant avant de perdre l'accès à la victime.

---

### ARB-18-013-02 — Suppression dans un BST — zéro, un ou deux enfants

Quels choix garantissent de conserver l'ordre d'un BST sans doublons lors du remplacement de la clé d'un nœud à deux enfants puis de la suppression du remplaçant à sa position initiale ? (Plusieurs réponses correctes.)

- **A ❌** Une clé quelconque du sous-arbre droit — Une clé non minimale peut violer la borne du côté droit.
- **B ✅** Minimum du sous-arbre droit — C'est le successeur infixe.
- **C ✅** Maximum du sous-arbre gauche — C'est le prédécesseur infixe.
- **D ❌** Une clé quelconque du sous-arbre gauche — Une clé non maximale peut violer la borne du côté gauche.

C'est le successeur infixe. C'est le prédécesseur infixe.

---

### ARB-18-014-01 — Libérer un arbre dynamique — postfixe et ownership

Après destroy(root) qui libère tous les nœuds dynamiques, que faut-il faire avec la variable propriétaire root pour représenter l'arbre vide ? (Une seule réponse correcte.)

- **A ❌** Supposer que tous les alias sont devenus NULL — Les autres pointeurs ne sont pas modifiés automatiquement.
- **B ✅** La remettre à NULL — Elle ne doit plus désigner la mémoire libérée.
- **C ❌** Lire root->left pour vérifier — Ce serait un accès après libération.
- **D ❌** Appeler à nouveau free(root) avant de la modifier — Cela libérerait deux fois le même bloc.

Elle ne doit plus désigner la mémoire libérée.

---

### ARB-18-014-02 — Libérer un arbre dynamique — postfixe et ownership

Quelles précautions s'appliquent à une destruction récursive postfixe ? (Plusieurs réponses correctes.)

- **A ✅** Traiter NULL comme cas de base — Un sous-arbre absent ne doit pas être déréférencé.
- **B ✅** Libérer chaque nœud alloué une seule fois — Évite fuite et double libération.
- **C ❌** Libérer les nœuds locaux avec free — free ne s'applique pas aux objets automatiques.
- **D ❌** Remonter par parent après avoir libéré le nœud — Lire un membre après free est invalide.

Un sous-arbre absent ne doit pas être déréférencé. Évite fuite et double libération.

---

### ARB-18-006-03 — Parcours préfixe — preorder (N G D)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A ❌** 1 → 3 → 6 → 8 → 10 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **B ❌** 1 → 6 → 3 → 10 → 8 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **C ❌** 8 → 3 → 10 → 1 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **D ✅** 8 → 3 → 1 → 6 → 10 — Cet ordre correspond au parcours préfixe de cet arbre : 8, 3, 1, 6, 10.

Cet ordre correspond au parcours préfixe de cet arbre : 8, 3, 1, 6, 10.

---

### ARB-18-007-03 — Parcours infixe — inorder (G N D)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A ❌** 1 → 6 → 3 → 10 → 8 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **B ❌** 8 → 3 → 10 → 1 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **C ❌** 8 → 3 → 1 → 6 → 10 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **D ✅** 1 → 3 → 6 → 8 → 10 — Cet ordre correspond au parcours infixe de cet arbre : 1, 3, 6, 8, 10.

Cet ordre correspond au parcours infixe de cet arbre : 1, 3, 6, 8, 10.

---

### ARB-18-008-03 — Parcours postfixe — postorder (G D N)

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A ❌** 8 → 3 → 10 → 1 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **B ❌** 8 → 3 → 1 → 6 → 10 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **C ❌** 1 → 3 → 6 → 8 → 10 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **D ✅** 1 → 6 → 3 → 10 → 8 — Cet ordre correspond au parcours postfixe de cet arbre : 1, 6, 3, 10, 8.

Cet ordre correspond au parcours postfixe de cet arbre : 1, 6, 3, 10, 8.

---

### ARB-18-009-03 — Parcours en largeur — level order et file FIFO

Arbre de racine 8 : 8 a pour enfant gauche 3 ; 8 a pour enfant droit 10 ; 3 a pour enfant gauche 1 ; 3 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A ❌** 8 → 3 → 1 → 6 → 10 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **B ❌** 1 → 3 → 6 → 8 → 10 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **C ❌** 1 → 6 → 3 → 10 → 8 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **D ✅** 8 → 3 → 10 → 1 → 6 — Cet ordre correspond au parcours en largeur de cet arbre : 8, 3, 10, 1, 6.

Cet ordre correspond au parcours en largeur de cet arbre : 8, 3, 10, 1, 6.

---

### ARB-18-006-04 — Parcours préfixe — preorder (N G D)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A ❌** 5 → 2 → 9 → 12 → 7 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **B ❌** 7 → 2 → 12 → 5 → 9 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **C ✅** 7 → 2 → 5 → 12 → 9 — Cet ordre correspond au parcours préfixe de cet arbre : 7, 2, 5, 12, 9.
- **D ❌** 2 → 5 → 7 → 9 → 12 — Cet ordre correspond au parcours infixe, et non au parcours demandé.

Cet ordre correspond au parcours préfixe de cet arbre : 7, 2, 5, 12, 9.

---

### ARB-18-007-04 — Parcours infixe — inorder (G N D)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A ❌** 7 → 2 → 12 → 5 → 9 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **B ❌** 7 → 2 → 5 → 12 → 9 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **C ✅** 2 → 5 → 7 → 9 → 12 — Cet ordre correspond au parcours infixe de cet arbre : 2, 5, 7, 9, 12.
- **D ❌** 5 → 2 → 9 → 12 → 7 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.

Cet ordre correspond au parcours infixe de cet arbre : 2, 5, 7, 9, 12.

---

### ARB-18-008-04 — Parcours postfixe — postorder (G D N)

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A ❌** 7 → 2 → 5 → 12 → 9 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **B ❌** 2 → 5 → 7 → 9 → 12 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **C ✅** 5 → 2 → 9 → 12 → 7 — Cet ordre correspond au parcours postfixe de cet arbre : 5, 2, 9, 12, 7.
- **D ❌** 7 → 2 → 12 → 5 → 9 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.

Cet ordre correspond au parcours postfixe de cet arbre : 5, 2, 9, 12, 7.

---

### ARB-18-009-04 — Parcours en largeur — level order et file FIFO

Arbre de racine 7 : 7 a pour enfant gauche 2 ; 7 a pour enfant droit 12 ; 2 a pour enfant droit 5 ; 12 a pour enfant gauche 9. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A ❌** 2 → 5 → 7 → 9 → 12 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **B ❌** 5 → 2 → 9 → 12 → 7 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **C ✅** 7 → 2 → 12 → 5 → 9 — Cet ordre correspond au parcours en largeur de cet arbre : 7, 2, 12, 5, 9.
- **D ❌** 7 → 2 → 5 → 12 → 9 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.

Cet ordre correspond au parcours en largeur de cet arbre : 7, 2, 12, 5, 9.

---

### ARB-18-006-05 — Parcours préfixe — preorder (N G D)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours préfixe ? (Une seule réponse correcte.)

- **A ❌** 9 → 4 → 11 → 2 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **B ✅** 9 → 4 → 2 → 6 → 11 — Cet ordre correspond au parcours préfixe de cet arbre : 9, 4, 2, 6, 11.
- **C ❌** 2 → 4 → 6 → 9 → 11 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **D ❌** 2 → 6 → 4 → 11 → 9 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.

Cet ordre correspond au parcours préfixe de cet arbre : 9, 4, 2, 6, 11.

---

### ARB-18-007-05 — Parcours infixe — inorder (G N D)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours infixe ? (Une seule réponse correcte.)

- **A ❌** 9 → 4 → 2 → 6 → 11 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **B ✅** 2 → 4 → 6 → 9 → 11 — Cet ordre correspond au parcours infixe de cet arbre : 2, 4, 6, 9, 11.
- **C ❌** 2 → 6 → 4 → 11 → 9 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **D ❌** 9 → 4 → 11 → 2 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.

Cet ordre correspond au parcours infixe de cet arbre : 2, 4, 6, 9, 11.

---

### ARB-18-008-05 — Parcours postfixe — postorder (G D N)

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours postfixe ? (Une seule réponse correcte.)

- **A ❌** 2 → 4 → 6 → 9 → 11 — Cet ordre correspond au parcours infixe, et non au parcours demandé.
- **B ✅** 2 → 6 → 4 → 11 → 9 — Cet ordre correspond au parcours postfixe de cet arbre : 2, 6, 4, 11, 9.
- **C ❌** 9 → 4 → 11 → 2 → 6 — Cet ordre correspond au parcours en largeur, et non au parcours demandé.
- **D ❌** 9 → 4 → 2 → 6 → 11 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.

Cet ordre correspond au parcours postfixe de cet arbre : 2, 6, 4, 11, 9.

---

### ARB-18-009-05 — Parcours en largeur — level order et file FIFO

Arbre de racine 9 : 9 a pour enfant gauche 4 ; 9 a pour enfant droit 11 ; 4 a pour enfant gauche 2 ; 4 a pour enfant droit 6. Tous les autres liens sont NULL. Quel est l'ordre du parcours en largeur ? (Une seule réponse correcte.)

- **A ❌** 2 → 6 → 4 → 11 → 9 — Cet ordre correspond au parcours postfixe, et non au parcours demandé.
- **B ✅** 9 → 4 → 11 → 2 → 6 — Cet ordre correspond au parcours en largeur de cet arbre : 9, 4, 11, 2, 6.
- **C ❌** 9 → 4 → 2 → 6 → 11 — Cet ordre correspond au parcours préfixe, et non au parcours demandé.
- **D ❌** 2 → 4 → 6 → 9 → 11 — Cet ordre correspond au parcours infixe, et non au parcours demandé.

Cet ordre correspond au parcours en largeur de cet arbre : 9, 4, 11, 2, 6.

---
