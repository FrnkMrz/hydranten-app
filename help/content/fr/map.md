---
title: La <em>carte.</em>
nav: La carte
eyebrow: Écran d’accueil
icon: i-map
summary: Symboles, état des données, style de carte et fonction des boutons.
description: Ce que vous voyez sur l’écran d’accueil : bornes, points d’eau et défibrillateurs, votre position, l’état des données et le style de carte.
lead: L’écran d’accueil montre ce qui a déjà été cartographié autour de vous. Vous voyez d’un coup d’œil où une borne manque encore.
order: 2
---

## Vue d’ensemble {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
L’écran d’accueil : la carte de vos environs en haut, les quatre étapes et le bouton Commencer en dessous.
:::

1. **Borne incendie :** un point rouge. Touchez-le pour consulter et vérifier ses données.
2. **Défibrillateur :** un symbole vert avec un cœur.
3. **Vous :** le repère bleu indique votre position GPS actuelle.
4. **Agrandir la carte :** affiche la carte en plein écran.
5. **Localisation :** obtient une nouvelle position GPS et centre la carte sur vous.
6. **COMMENCER :** ouvre l’appareil photo pour ajouter une borne.
7. **Langue :** 15 langues sont disponibles et votre choix est mémorisé.
8. **Compte :** affiche *Connexion OSM* ou votre nom OSM et ouvre les paramètres.
9. **Info :** version, lien vers cette documentation, mentions légales et politique de confidentialité.

## Signification des symboles {#symbole}

| Symbole | Signification | Balise OSM |
| --- | --- | --- |
| Point rouge | Borne incendie : pilier, souterraine, murale ou colonne sèche | `emergency=fire_hydrant` |
| Point bleu | Citerne ou point d’aspiration | `emergency=water_tank`, `emergency=suction_point` |
| Carré vert avec un cœur | Défibrillateur (AED) | `emergency=defibrillator` |
| Repère bleu | Votre position | – |

Après l’envoi ou la suppression d’un élément, la carte l’affiche immédiatement, même avant que les sources de données aient enregistré le changement. En savoir plus dans [Technologie](../technology/#sofort-sichtbar).

## Votre secteur {#ausschnitt}

La carte s’ouvre près de votre position afin que chaque borne soit visible séparément. Vous pouvez la déplacer d’environ **200 mètres** dans chaque direction. Pincez avec deux doigts pour zoomer.

Cette limite est volontaire : cartographiez uniquement ce que vous pouvez vérifier sur place, pas les bornes de l’autre côté de la ville. Pour consulter une autre zone, utilisez [OpenFireMap](https://openfiremap.org/), qui affiche les mêmes données dans le monde entier.

:::figure map-full spots=close,locate
Carte en plein écran : (1) revenir à la vue normale, (2) retrouver votre position.
:::

## État des données {#datenstand}

Pendant le chargement, un petit message en haut vous indique ce qui se passe :

- *« Chargement des données des hydrants … »* : l’application demande les bornes de votre secteur.
- *« La récupération des données prend plus de temps »* : les serveurs sont lents. L’application continue d’essayer et change de serveur si nécessaire.
- *« Les données des hydrants sont à jour »* : tout est chargé. Le message disparaît après un instant.
- *« Données existantes – échec de la mise à jour »* : les derniers points chargés restent visibles. Des modifications récentes peuvent manquer.
- *« Les données des hydrants sont indisponibles »* : aucune source de données n’est joignable. Vérifiez votre connexion et touchez le bouton de localisation.

En Allemagne, en Autriche, en Suisse, au Liechtenstein et au Luxembourg, les bornes proviennent d’un jeu de données régional rapide d’OpenFireMap. L’application vérifie ensuite en direct les modifications d’OpenStreetMap. Ailleurs, elle interroge directement OpenStreetMap (Overpass). Les détails figurent dans [Technologie](../technology/#daten-laden).

## Style de carte {#kartenstil}

Dans les paramètres, vous pouvez choisir parmi quatre fonds de carte :

- **OpenFireMap** (par défaut) : notre style conçu pour les sapeurs-pompiers, basé sur OpenStreetMap. Les zones calmes ne sont pas rouges, ce qui fait ressortir les bornes et les casernes. Les numéros de maison restent lisibles à faible zoom ; le style indique aussi les sens uniques, ponts et tunnels, passages à niveau ainsi que les bâtiments importants en cas d’urgence (hôpitaux, écoles, crèches et maisons de retraite). Disponible en Allemagne, Autriche et Suisse. Ailleurs, l’application affiche automatiquement la carte OpenStreetMap classique.
- **Standard :** la carte OpenStreetMap classique, partout dans le monde.
- **Satellite :** imagerie d’Esri, utile pour placer une borne précisément au bord d’un trottoir ou sur une pelouse.
- **Topo :** OpenTopoMap avec courbes de niveau, pratique pour les points d’aspiration et les citernes en campagne.

Le style s’applique à la carte d’accueil et à celle du formulaire. Le changement est immédiat, même si une carte est déjà ouverte.

## Infos et mentions légales {#info}

:::figure info
Fenêtre d’information : version de l’application, lien vers le guide, avertissement d’utilisation, mentions légales, politique de confidentialité et licences.
:::

Le bouton **ⓘ** en bas à droite mène toujours à cette documentation, aux mentions légales et à la politique de confidentialité. Il rappelle aussi l’avertissement le plus important : **Hydranten Jäger n’est pas un outil d’urgence.** Les données peuvent être incomplètes ou obsolètes.
