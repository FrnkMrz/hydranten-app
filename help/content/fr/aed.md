---
title: Ajouter des <em>défibrillateurs.</em>
nav: Défibrillateurs
eyebrow: AED
icon: i-heart
summary: Ajoutez un défibrillateur avec son emplacement, son accès et ses horaires.
description: Ajoutez à OpenStreetMap les défibrillateurs (AED) accessibles au public, ou complétez leur description, leur accès, leurs horaires, leur niveau et leur exploitant.
lead: Ils ne contiennent pas d’eau, mais sont tout aussi importants. Un défibrillateur peut sauver une vie si quelqu’un le trouve dans les premières minutes. Ajoutez-le avec Hydranten Jäger presque aussi vite qu’une borne.
order: 6
---

## Ajouter un nouvel appareil {#neu}

:::steps
1. Prenez une photo comme pour une borne, idéalement de l’appareil ou du panneau AED vert.
2. Dans le formulaire, choisissez le type **Défibrillateur**, tout en bas.
3. Les champs de la borne disparaissent et les **données du défibrillateur** s’affichent.
4. Indiquez ce que vous pouvez constater et touchez **ENVOYER À OSM**.
:::

Si l’appareil est à l’intérieur d’un bâtiment, placez le repère à l’endroit où il se trouve, pas dans la rue devant le bâtiment.

## Informations {#angaben}

:::figure aed spots=where,access,hours
Données du défibrillateur : (1) emplacement exact, (2) personnes autorisées, (3) périodes de disponibilité.
:::

**Tous les champs sont facultatifs.** Ceux laissés sur *Non renseigné* ne sont pas enregistrés.

| Information | Exemple | Balise OSM |
| --- | --- | --- |
| **Description de l’emplacement** | « Dans le hall, à gauche de l’ascenseur ». Les boutons *Entrée*, *Hall*, *Accueil* et *Cage d’escalier* vous aident à le décrire. | <code>defibrillator:location</code> |
| **Accès** | *Accès public*, *Réservé aux clients* ou *Privé* | <code>access</code> |
| **Horaires d’accès** | *24 h/24 (24/7)* ou *À certaines heures*, p. ex. <code>Mo-Fr 08:00-18:00</code> | <code>opening_hours</code> |
| **À l’intérieur ou à l’extérieur** | L’appareil est-il dans le bâtiment ou sur un mur extérieur ? | <code>indoor</code> |
| **Niveau** | À l’intérieur uniquement : <code>0</code> = rez-de-chaussée, <code>-1</code> = sous-sol, <code>1</code> = premier étage | <code>level</code> |
| **Exploitant** | Personne ou organisme responsable, p. ex. la commune ou une entreprise | <code>operator</code> |
| **Téléphone** | Uniquement un numéro affiché sur l’appareil ou le panneau. Pas de numéro privé. | <code>phone</code> |
| **Note pour les contributeurs** | Informations qui ne correspondent pas aux autres champs | <code>description</code> |
| **Identification / référence** | Numéro de l’appareil, s’il existe | <code>ref</code> |

Sous **« Ce qui sera enregistré »**, l’application affiche les nouvelles informations et les modifications avant l’envoi.

## Compléter un défibrillateur existant {#ergaenzen}

Les appareils déjà présents dans OpenStreetMap apparaissent avec un symbole vert sur la carte. Touchez-en un pour vérifier et compléter ses informations.

:::note L’application ne supprime aucune donnée
Pour les défibrillateurs, une règle stricte s’applique : l’application **ajoute et corrige uniquement les données**. Laisser un champ vide ne supprime rien d’OpenStreetMap. Les éléments impossibles à modifier affichent *« Ne peut pas être modifié ici et reste inchangé »*. Pour supprimer une information, modifiez-la directement dans OpenStreetMap.
:::

## Informations à ne pas saisir {#nicht}

- **Codes des armoires ou boîtiers.** L’application ne les demande pas volontairement ; ils n’ont pas leur place dans une base de données publique.
- **Numéros de téléphone privés** ou noms de personnes.
- Les appareils dans des **pièces privées** inaccessibles depuis l’extérieur. Exception : si vous connaissez le moyen d’entrer, indiquez honnêtement que l’accès est *Privé*.

## Qui utilise ces données ? {#nutzung}

Les défibrillateurs d’OpenStreetMap apparaissent sur des cartes et applications telles qu’[OpenFireMap](https://openfiremap.org/) et dans des projets de premiers secours. Plus l’emplacement et les horaires sont précis, plus il est facile de trouver rapidement l’appareil en cas d’urgence.
