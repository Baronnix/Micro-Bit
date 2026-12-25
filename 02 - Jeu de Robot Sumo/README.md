# README — Atelier de construction et de combat de robots avec micro:bit

## 1. Présentation du projet

L'objectif de cet atelier est de faire construire aux enfants un petit robot mobile à l'aide de **blocs de construction**, puis de leur apprendre à le piloter avec une manette équipée d'un joystick.

Le robot est construit autour :
- d'une carte **BBC micro:bit V2** ;
- d'un kit d'extension **Wukong** qui permet de commander les moteurs ;
    - ![wukong](images/wukong.jpg)
- de blocs de construction pour réaliser le châssis, fixer les éléments et personnaliser le robot ;
- de deux moteurs et de roues, selon le contenu du kit utilisé.

Nous utiliserons le kit de construction Wonder by Elecfreaks qui ne contient pas la carte **BBC micro:bit V2** et dont la présentation est disponible ici: [https://www.youtube.com/watch?v=WeB9kPoPu-k](https://www.youtube.com/watch?v=WeB9kPoPu-k)

![wonder-building-kit-32-en-1-microbit](images/wonder-building-kit-32-en-1-microbit.jpg)

La manette est composée :
- d'une deuxième carte **BBC micro:bit V2** ;
- d'un kit **Joystick:bit**.

Nous utiliserons le kit Joystick:bit by Elecfreaks qui ne contient pas la carte **BBC micro:bit V2**

![joystickbit](images/joystickbit.jpg)

Les programmes de la manette et du robot sont préparés à l'avance par l'organisateur. Les enfants construisent leur véhicule avec les blocs, installent les éléments électroniques préprogrammés, puis apprennent à le piloter.

L'organisateur peut devoir adapter le programme en fonction des constructions, notamment le sens des moteurs, le début et la fin de course du Servo moteur.

Le défi principal est un **combat de sumo robot** : deux robots entrent dans une arène circulaire et tentent de pousser leur adversaire hors du cercle, tout en restant eux-mêmes dans l'arène.

> Les programmes JavaScript et les fichiers HEX sont fournis pour la manette et la voiture. ce tutoriel explique comment les générer dans MakeCode et comment les transférer sur les cartes.

Le défi peut évoluer en demandant aux participants de modifier ou écrire le code dans des phases ultérieures.

## 2. Objectifs pédagogiques

L'atelier permet aux enfants de :
- construire un véhicule à partir de blocs de construction ;
- découvrir comment fixer une carte électronique, des moteurs et des roues sur un châssis ;
- comprendre le rôle d'une carte micro:bit ;
- découvrir les notions de moteur, de vitesse, de sens de rotation et de servomoteur ;
- comprendre le principe d'une communication radio entre deux micro:bit ;
- piloter un robot et élaborer une stratégie ;
- tester leur construction, repérer les problèmes et l'améliorer.

L'activité peut être réalisée individuellement ou en équipes. 

Pour un tournoi, chaque équipe peut construire et décorer son propre robot et il faut multiplier le matériel par le nombre d'équipes.

Pour une activité individuelle, le vehicule adverse peut être remplacé par une voiture téléguidée classique ou un autre objet qu'il faut déplacer hors du cercle. 

## 3. Règles du jeu

### 3.1 Le sumo robot

1. Tracer au sol un cercle bien visible : c'est l'arène.
2. Placer les deux robots dans le cercle, dans des positions de départ définies par l'animateur.
3. Au signal, les pilotes commandent leur robot depuis leur manette.
4. Le but est de pousser le robot adverse complètement hors du cercle tout en restant dans l'arène.
5. Le robot qui sort de l'arène perd la manche.
6. Si aucun robot ne sort dans le temps imparti, l'animateur peut déclarer une égalité ou organiser une nouvelle manche.

Définir avant le départ ce qui constitue une sortie : par exemple, le robot est considéré comme éliminé lorsque l'ensemble de ses roues a franchi la limite du cercle.

### 3.2 Variantes avec un seul robot

Avec un seul ensemble voiture + manette, il n'est pas possible de faire un duel entre deux robots identiques en même temps. On peut toutefois organiser plusieurs défis :

- **Poussée d'objet :** pousser un objet léger hors d'un cercle ou jusqu'à une zone cible.
- **Parcours :** suivre un circuit matérialisé au sol et franchir une ligne d'arrivée.
- **Précision :** rejoindre une zone précise sans toucher les limites.
- **Défi chronométré :** déplacer plusieurs objets ou réaliser un parcours dans un temps donné.

Les enfants peuvent passer chacun leur tour et comparer leurs résultats.

### 3.3 Sécurité et fair-play

- Utiliser des blocs et des accessoires légers, sans pièce coupante ni élément dangereux.
- Ne pas mettre les doigts près des roues ou des engrenages lorsque le robot est alimenté.
- Éteindre le robot avant toute modification de sa construction.
- Ne pas soulever le robot par ses roues ou ses éléments mobiles.
- Délimiter une zone de jeu dégagée et éloigner les spectateurs de l'arène.
- Ne pas pousser, lancer ou retenir un robot à la main pendant une manche.
- Prévoir un moyen simple de couper rapidement l'alimentation du robot.

**Attention :** le programme fourni ne prévoit pas d'arrêt automatique en cas de perte de liaison radio. Le robot peut donc continuer à appliquer la dernière commande reçue. Avant une activité avec des enfants, il est vivement conseillé d'ajouter un arrêt de sécurité en cas d'absence de réception radio et de tester le comportement. En attendant, l'animateur doit pouvoir couper immédiatement l'alimentation.

## 4. Matériel nécessaire

### 4.1 Pour un ensemble pilotable

| Matériel | Quantité | Utilisation |
|---|---:|---|
| BBC micro:bit V2 | 2 | Une carte dans la manette, une dans le robot |
| Kit Joystick:bit | 1 | Réalisation de la manette |
| Kit Wukong | 1 | Extension de la micro:bit et commande des moteurs |
| Blocs de construction compatibles | 1 assortiment | Construction du châssis et de la carrosserie |
| Moteurs et roues compatibles | Selon le kit | Déplacement du robot |
| Ordinateur avec accès Internet | 1 pour l'atelier | Accès à MakeCode et programmation |
| Câble USB adapté au micro:bit | Selon besoin | Programmation et transfert des programmes |
| Piles ou batterie adaptée au Wukong | Selon le kit | Alimentation du robot |
| Ruban adhésif de marquage | 1 rouleau | Traçage de l'arène |

Vérifier le contenu exact des kits avant l'atelier : moteurs, roues, fixations, câbles et solution d'alimentation peuvent varier selon les versions.

### 4.2 Pour un tournoi à deux robots

Pour faire combattre deux robots simultanément, prévoir deux ensembles complets :

- 4 cartes BBC micro:bit V2 ;
- 2 kits Joystick:bit ;
- 2 kits Wukong ;
- 2 ensembles de moteurs et de roues ;
- suffisamment de blocs de construction pour les deux robots ;
- les batteries et câbles nécessaires.

Un seul ordinateur peut suffire pour préparer les programmes en amont et programmer les cartes à tour de rôle.

**À retenir :** un robot nécessite deux micro:bit : une pour la voiture et une pour sa manette. Un duel entre deux robots nécessite donc quatre micro:bit.

### 4.3 Construction avec les blocs

Les enfants construisent le châssis avec les blocs de construction. La forme est libre, dans la limite des contraintes mécaniques et de sécurité.

Quelques conseils :
- construire une base suffisamment rigide ;
- fixer solidement les moteurs et les roues ;
- placer les roues de façon à ce que le robot soit stable ;
- fixer la carte Wukong et la micro:bit sans gêner les roues ;
- protéger les câbles pour qu'ils ne puissent pas se prendre dans les roues ;
- éviter les éléments trop hauts ou trop lourds ;
- garder l'accès à l'interrupteur et à la batterie ;
- vérifier que le robot peut tourner sans que sa carrosserie frotte sur le sol.

Les blocs servent à personnaliser la forme du robot et à expérimenter différentes stratégies de construction. Ils ne doivent pas masquer les éléments de sécurité ni empêcher l'accès à l'alimentation.

### 4.4 L'arène

L'arène peut être réalisée avec un cercle tracé au ruban adhésif sur un sol plat, ou avec un disque en matériau léger. La limite doit être visible par les pilotes et les spectateurs.

Choisir une surface plane, propre et non glissante. Adapter le diamètre du cercle à la taille et à la puissance des robots.

## 5. Architecture du système

Le système comporte deux appareils indépendants qui communiquent par radio.

### La manette

- Une micro:bit V2 est installée sur le kit Joystick:bit.
- Le joystick et les boutons sont lus par le programme.
- La micro:bit envoie des nombres par radio pour piloter le robot.
- Les boutons A et B de la micro:bit permettent de choisir une icône et l'envoyer à la voiture.
- Le bouton A+B permet d'afficher et de changer le groupe radio de la manette.

### La voiture

- Une micro:bit V2 est installée sur la carte Wukong.
- La carte Wukong pilote les deux moteurs.
- Le programme reçoit les commandes radio et les transforme en actions.
- La voiture peut également commander un servomoteur branché sur la sortie S0.
- La micro:bit affiche l'icône reçue depuis la manette.
- Le bouton A de la micro:bit de la voiture inverse le mode des moteurs ; le bouton B inverse le sens des rotations dans les virages.
- Le bouton A+B permet d'afficher et de changer le groupe radio de la voiture.

La communication utilise un **groupe radio**. Dans les deux programmes, le groupe initial est le groupe **1**. La manette et la voiture doivent toujours être réglées sur le même groupe pour communiquer.

Limitations: le code proposé n'autorise que 2 groupes radio différents donc 2 équipes. Pour plus d'équipes il faudra modifier le code.

## 6. Fonctionnement du programme de la manette

### 6.1 Lecture du joystick

Le programme lit en continu les axes X et Y du joystick. Il compare les valeurs mesurées à des seuils proches des extrêmes.

| Action détectée | Nombre envoyé |
|---|---:|
| Axe X inférieur à 10 | 4 |
| Axe X supérieur à 1010 | 3 |
| Axe Y inférieur à 10 | 2 |
| Axe Y supérieur à 1010 | 1 |
| Bouton P12 | 5 |
| Bouton P13 | 6 |
| Bouton P14 | 7 |
| Bouton P15 | 8 |
| Aucune action détectée | 0 |

Les contrôles sont effectués dans cet ordre. Si plusieurs entrées sont actionnées en même temps, la première condition vraie est prioritaire.

Les commandes sont répétées en continu dans la boucle `basic.forever`. Lorsque le joystick revient au centre et qu'aucun bouton n'est pressé, la manette envoie `0`.

### 6.2 Boutons A et B de la micro:bit de la manette

Sur la **manette**, les boutons A et B permettent de parcourir une liste de 24 icônes :
- bouton A : icône suivante ;
- bouton B : icône précédente.

La sélection est envoyée à la voiture sous la forme d'un message radio nommé `icon`. La voiture affiche alors la même icône sur sa matrice LED.

Ces boutons n'ont pas le même rôle sur la micro:bit de la voiture : A et B servent à régler les moteurs (voir la section 7.2).

### 6.3 Bouton A+B et groupe radio

Le bouton A+B permet d'afficher ou de changer le numéro du groupe radio. Deux groupes sont utilisés : 1 et 2.

Le fonctionnement dépend de l'affichage en cours :
- lorsque l'icône est affichée, un appui sur A+B affiche le numéro du groupe ;
- lorsque le numéro du groupe est affiché, un nouvel appui sur A+B bascule entre les groupes 1 et 2.

Le moteur de vibration du Joystick:bit est activé lors du changement de groupe.

**Important :** pour que la manette commande la voiture, les deux appareils doivent être sur le même groupe. Si le groupe de la manette est changé, il faut également changer celui de la voiture avec les boutons de sa propre micro:bit.

## 7. Fonctionnement du programme de la voiture

### 7.1 Réception des commandes

La voiture écoute les nombres reçus par radio. Lorsqu'un nombre arrive, il est stocké dans la variable `commandReceived`.

La boucle principale examine ensuite cette variable et applique l'action correspondante.

### 7.2 Commande des moteurs

Les deux moteurs du kit Wukong sont commandés avec une vitesse comprise entre -100 et 100.

Les commandes dépendent du joystick : l'axe Y envoie `1` ou `2` (marche avant/arrière) et l'axe X envoie `3` ou `4` (rotation). Le bouton A de la **micro:bit de la voiture** bascule le mode des moteurs ; au démarrage, ce mode est désactivé.

| Commande | Mode A désactivé (au démarrage) | Mode A activé |
|---:|---|---|
| 1 | Rotation sur place | Moteurs M1 et M2 à -100 |
| 2 | Rotation sur place, sens opposé | Moteurs M1 et M2 à 100 |
| 3 | Moteurs M1 et M2 à 100 | Rotation sur place |
| 4 | Moteurs M1 et M2 à -100 | Rotation sur place, sens opposé |

Le bouton B de la voiture inverse le sens des moteurs pour les commandes 3 et 4. Une fois le mode A réglé pour obtenir une marche avant et arrière en ligne droite, B permet donc d'inverser le sens des rotations. Les boutons A et B fonctionnent par bascule : chaque appui change l'état.

Le sens réel dépend du montage et du branchement. Faites les réglages lors des premiers essais : si les commandes avant/arrière font tourner le robot sur place, appuyez sur A sur la voiture et retestez. Si la commande arrière fait avancer le robot, éteignez-le puis permutez les branchements des moteurs M1 et M2 sur le Wukong. Une fois la marche avant/arrière correcte, testez les rotations ; si elles sont dans le mauvais sens, appuyez sur B sur la voiture.

### 7.3 Servomoteur

Les commandes 7 et 8 modifient l'angle du servomoteur branché sur la sortie S0 :
- commande 7 : augmente l'angle de 3 degrés ;
- commande 8 : diminue l'angle de 3 degrés ;
- angle minimum : 0 degré ;
- angle maximum : 90 degrés.

Cette fonction peut servir à actionner un accessoire, par exemple une petite pelle ou un élément mobile. Le servomoteur n'est pas indispensable au fonctionnement de base du sumo robot.

Le programme utilise le type `wuKong.ServoTypeList._360`. Vérifier que ce type correspond au servomoteur utilisé et au comportement attendu. Un servomoteur à rotation continue ne se commande pas comme un servomoteur standard de position.

### 7.4 Affichage des icônes

La voiture reçoit également les messages radio nommés `icon`. Elle met à jour sa sélection et affiche l'icône correspondante sur la matrice LED.

### 7.5 Points de vigilance dans le code fourni

- Les commandes 5 et 6 arrêtent les moteurs, comme la commande 0. Elles ne déclenchent pas d'autre action dans le programme de la voiture.
- Les commandes 7 et 8 ne modifient que le servomoteur. Elles ne mettent pas explicitement les moteurs à l'arrêt : ceux-ci peuvent donc conserver leur dernière vitesse pendant le réglage du servo.
- Il n'y a pas de temporisation de sécurité en cas de perte radio. Il est recommandé d'ajouter un arrêt automatique si aucune commande n'est reçue pendant un court délai.
- Le programme de la voiture permet de changer son groupe radio avec ses propres boutons A+B. Il faut faire correspondre ce groupe à celui de la manette.
- Sur la voiture, A et B règlent les moteurs ; la sélection d'icône se fait avec les boutons A et B de la manette.

## 8. Programmer avec MakeCode à partir du JavaScript

Deux projets MakeCode distincts sont à créer : un pour la manette et un pour la voiture.

### 8.1 Ouvrir MakeCode

1. Ouvrir un navigateur Internet sur l'ordinateur.
2. Accéder à [Microsoft MakeCode pour micro:bit](https://makecode.microbit.org/).
3. Créer un nouveau projet nommé par exemple `Manette_Sumo`.
4. Ouvrir l'éditeur JavaScript.
5. Remplacer le code existant par le code JavaScript de la manette fourni dans ce README ou dans les fichiers de l'atelier.
6. Créer un deuxième projet nommé `Voiture_Sumo`.
7. Ouvrir son éditeur JavaScript et y coller le code de la voiture.

### 8.2 Ajouter les extensions

Les programmes utilisent deux extensions :

- **Wukong** (`wuKong`) : utilisée par le programme de la voiture pour commander les moteurs et le servomoteur.
- **Joystick:bit** (`joystickbit`) : utilisée par le programme de la manette pour lire le joystick et les boutons et commander la vibration.

Dans MakeCode, pour chaque projet :
1. Ouvrir le menu **Extensions**.
2. Rechercher l'extension correspondante.
3. Ajouter **Joystick:bit** au projet de la manette.
4. Ajouter **Wukong** au projet de la voiture.
5. Vérifier que les fonctions appelées dans le code sont reconnues par MakeCode.

Il n'est pas nécessaire d'ajouter les deux extensions aux deux projets si le code ne les utilise pas. Le projet de la manette utilise Joystick:bit ; le projet de la voiture utilise Wukong.

### 8.3 Compiler et télécharger le programme

1. Connecter la micro:bit correspondante à l'ordinateur avec un câble USB de données.
2. Dans MakeCode, vérifier qu'il n'y a pas d'erreur.
3. Cliquer sur **Télécharger**.
4. Si nécessaire, sélectionner la carte micro:bit connectée.
5. Enregistrer le fichier `.hex` ou le transférer directement sur le lecteur `MICROBIT` qui apparaît sur l'ordinateur.
6. Attendre la fin du transfert avant de débrancher la carte.

Répéter l'opération avec le projet et la carte de l'autre appareil :
- projet `Manette_Sumo` vers la micro:bit de la manette ;
- projet `Voiture_Sumo` vers la micro:bit du robot.

## 9. Programmer à partir d'un fichier HEX

Cette méthode est la plus simple lorsque l'organisateur a déjà préparé les programmes et fourni les deux fichiers HEX.

### 9.1 Préparer les fichiers

Il faut disposer de deux fichiers :
- `Manette_Sumo.hex` ;
- `Voiture_Sumo.hex`.

Les noms peuvent être différents, mais il faut bien identifier le fichier destiné à chaque carte.

### 9.2 Copier le programme sur la micro:bit

Pour chaque carte :

1. Connecter la micro:bit à l'ordinateur avec un câble USB de données.
2. Attendre que le lecteur `MICROBIT` apparaisse dans l'explorateur de fichiers.
3. Copier le fichier HEX correspondant sur ce lecteur, ou utiliser le bouton de téléchargement de MakeCode.
4. Attendre que le transfert soit terminé. La micro:bit redémarre normalement après le transfert.
5. Débrancher la carte lorsque le transfert est terminé.

Effectuer le transfert :
- du fichier `Manette_Sumo.hex` sur la micro:bit de la manette ;
- du fichier `Voiture_Sumo.hex` sur la micro:bit installée sur le Wukong.

> Ne pas simplement renommer un fichier HEX pour le transformer en programme de l'autre appareil : chaque fichier doit avoir été compilé à partir du bon code.

## 10. Mise en route et tests

Avant de lancer un combat, réaliser les vérifications suivantes :

1. Vérifier que les piles ou batteries sont chargées.
2. Vérifier que la micro:bit de la manette est bien installée sur le Joystick:bit.
3. Vérifier que la micro:bit du robot est correctement connectée au Wukong.
4. Vérifier que les deux appareils utilisent le même groupe radio.
5. Allumer la manette et le robot.
6. Placer le robot sur un support stable, roues libres, puis tester la marche avant et arrière avec l'axe Y de la manette.
7. Si le robot tourne sur place au lieu d'avancer ou de reculer en ligne droite, appuyer une fois sur A sur la micro:bit de la voiture et refaire le test.
8. Si la commande arrière fait avancer le robot, éteindre le robot, permuter les branchements des moteurs M1 et M2 sur le Wukong, puis rallumer et retester avant/arrière.
9. Une fois la marche avant et arrière réglée, tester les rotations avec l'axe X. Si les rotations sont dans le mauvais sens, appuyer une fois sur B sur la voiture et refaire le test.
10. Relâcher le joystick et vérifier que les moteurs s'arrêtent.
11. Tester les boutons P12 à P15 et le servomoteur si celui-ci est installé.
12. Tester la sélection d'icône sur la manette et vérifier qu'elle apparaît aussi sur la voiture.
13. Tester le comportement en cas de perte de liaison radio avant toute utilisation avec les enfants.

## 11. Déroulement possible de l'atelier

1. **Présentation du défi :** expliquer le principe du sumo robot et montrer l'arène.
2. **Construction :** chaque équipe construit son robot avec les blocs, installe les roues, les moteurs et les éléments électroniques.
3. **Installation du programme :** l'organisateur ou les enfants transfèrent le programme préparé sur les micro:bit.
4. **Prise en main :** chaque équipe découvre les commandes de la manette dans une zone de test.
5. **Amélioration :** les enfants peuvent modifier la forme de leur robot, renforcer sa stabilité ou revoir la position de ses éléments.
6. **Tournoi :** organiser des manches courtes, avec un arbitre qui vérifie les sorties du cercle.
7. **Bilan :** comparer les constructions et discuter des choix qui ont rendu certains robots plus efficaces.

## 12. Évolutions possibles

Une fois le premier robot fonctionnel, plusieurs améliorations peuvent être proposées :
- créer une carrosserie originale avec les blocs ;
- ajouter une pelle ou un accessoire commandé par le servomoteur ;
- améliorer la stabilité et la répartition du poids ;
- modifier la vitesse des moteurs ;
- ajouter une sécurité d'arrêt en cas de perte de radio ;
- créer un parcours ou des défis de précision ;
- organiser un championnat avec classement et plusieurs manches.

## Annexe A — Code JavaScript de la manette

Dans [MakeCode](https://makecode.microbit.org/):
1. Créer un nouveau projet
2. Ajouter l'extension **Joystick:bit**
3. Coller le code disponible dans [src/Voiture simple 2 moteurs 1 Servo et Telecommande/manette.js](src/Voiture%20simple%202%20moteurs%201%20Servo%20et%20Telecommande/manette.js).

## Annexe B — Code JavaScript de la voiture

Dans [MakeCode](https://makecode.microbit.org/):
1. Créer un nouveau projet
2. Ajouter l'extension **Wukong**
3. Coller le code disponible dans
[src/Voiture simple 2 moteurs 1 Servo et Telecommande/voiture.js](src/Voiture%20simple%202%20moteurs%201%20Servo%20et%20Telecommande/voiture.js).
