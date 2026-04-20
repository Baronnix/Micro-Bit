# Construction d’une Manette 6 Boutons pour compléter le Kit de construction Wonder EF08239

Ce document explique comment fabriquer une manette simple à 6 boutons poussoirs, compatible avec le kit Wonder EF08239 et Micro-bit en general.
Il détaille le matériel, les outils, les principes électroniques nécessaires, ainsi qu’un schéma explicatif des résistances de pull‑up et pull‑down.

## 📺 Vidéo

Lien Youtube: [https://www.youtube.com/@Baronnix/playlists](https://www.youtube.com/@Baronnix/playlists)

## 🧰 1. Matériel nécessaire

Composants électroniques:

 - 6 boutons poussoirs (momentanés, NO – normalement ouverts)
 - 1 résistance de 10 kΩ (pour pull‑up ou pull‑down)
 - Câbles jumpers femelle (pour relier à la carte du kit)
 - Fil électrique souple (pour les connexions internes)
 - Carte de prototypage (type protoboard ou stripboard)
 - Breadboard (optionnelle, pour tester avant soudure)

![components](images/components.jpg)

## 🛠️ 2. Outils nécessaires

 - Multimètre (test de continuité et vérification des connexions)
 - Pince coupante
 - Pince à dénuder
 - Fer à souder
 - Étain pour soudure
 - Pistolet à colle chaude (pour fixer les boutons et sécuriser les câbles)

![outils](images/outils.jpg)

## 🧩 3. Principe général de la manette

Chaque bouton poussoir fonctionne comme un interrupteur qui relie une entrée du microcontrôleur soit à la masse (GND), soit au 3.3V/5V selon la configuration choisie (pull‑up ou pull‑down).

Le rôle de la résistance est d’assurer un état stable lorsque le bouton n’est pas pressé.

## 🔧 4. Schéma explicatif : résistances Pull‑Up et Pull‑Down

![Pull-Up-Down](images/Pull-Up-Down.png)

### 🟦 A. Configuration Pull‑Up

La résistance relie l’entrée au +VCC.
 - Quand le bouton n’est pas pressé → entrée = 1  
 - Quand le bouton est pressé → entrée reliée à GND → 0

Très utilisée dans les microcontrôleurs
Moins sensible au bruit électrique

### 🟩 B. Configuration Pull‑Down

La résistance relie l’entrée au GND.
 - Quand le bouton n’est pas pressé → entrée = 0  
 - Quand le bouton est pressé → entrée reliée à +VCC → 1

Lecture intuitive (appui = 1)
Plus sensible au bruit si les câbles sont longs

## 🛠️ 5. Étapes de construction (résumé)

 1. Tester les boutons sur breadboard avec multimètre et micro:bit
 2. Choisir la configuration (suivant les attentes du Micro:Bit)
 3. Placer les boutons sur la carte de prototypage
 4. Souder les connexions 
     - un côté du bouton vers l’entrée correspondante
     - l’autre côté vers GND (pull‑up) ou VCC (pull‑down)
     - Ajouter la résistance de 10 kΩ entre l’entrée et VCC (pull‑up) ou GND (pull‑down)
 5. Renforcer les câbles avec colle chaude
 6. Tester chaque bouton en écrivant un programme sur Makecode et le téléchargeant sur le Micro:Bit
 7. Connecter à la carte du kit Wonder EF08239

## 📦 6. Conseils pratiques

 - Utiliser des couleurs de fils différentes pour éviter les erreurs.
 - Tester chaque bouton individuellement avant soudure définitive.
 - Fixer les boutons et fils avec de la colle chaude pour éviter les arrachements.
 - Si vous utilisez une breadboard, reproduisez ensuite le montage sur la carte de prototypage.