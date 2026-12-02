---
title: Vérifier et <em>corriger.</em>
nav: Vérifier et modifier
eyebrow: Bornes existantes
icon: i-check-circle
summary: Corrigez les bornes existantes et ne supprimez que celles qui ont disparu.
description: Vérifiez sur place les bornes déjà dans OpenStreetMap, corrigez le type, l’emplacement et la position, et ne supprimez que celles qui ont réellement disparu.
lead: De nombreuses bornes sont déjà cartographiées, mais pas toujours correctement. Les vérifier et les corriger sur place aide souvent davantage les pompiers qu’une nouvelle contribution.
order: 5
---

## Ouvrir une borne {#oeffnen}

:::steps
1. Rendez-vous près d’une borne représentée sur la carte par un point rouge ou bleu.
2. **Touchez le point.** L’application charge directement les données actuelles depuis OpenStreetMap.
3. Le formulaire **« Modifier l’objet »** s’ouvre avec toutes les données enregistrées.
:::

Vous devez être connecté pour modifier une borne. Aucune photo n’est nécessaire.

## Ce que vous pouvez modifier {#aendern}

:::figure edit spots=marker,way,change
Une borne en mode édition : (1) position enregistrée, (2) possibilité de modifier la position, (3) modifier la position.
:::

En mode édition, l’application ouvre une grande carte. Le repère indique la position enregistrée dans OpenStreetMap. Vous ne pouvez **pas** le faire glisser directement, afin qu’un balayage de l’écran ne déplace jamais une borne par erreur.

### Modifier la position {#position}

:::steps
1. Touchez **Modifier la position**. La carte passe en plein écran et un **réticule** apparaît au centre.
2. Déplacez la carte jusqu’à placer le réticule exactement sur la borne.
3. Touchez **Utiliser cette position**. **Rétablir la position d’origine** revient à l’ancien point ; **Annuler** ne change rien.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Modification de la position : (1) réticule, (2) retour à la position enregistrée, (3) annuler, (4) appliquer la nouvelle position.
:::

En bas à gauche de la carte, vous voyez si la position peut être modifiée :

- *« Position modifiable »* : la borne est un point indépendant.
- *« Position verrouillée : ce nœud appartient à une voie »* : la borne fait partie d’une ligne OpenStreetMap, par exemple un mur ou une clôture. La déplacer déformerait la ligne. Pour la corriger, utilisez un éditeur OSM comme [iD](https://www.openstreetmap.org/edit).
- *« Appartenance à une voie incertaine »* : l’application n’a pas pu vérifier, généralement à cause du réseau. Par prudence, la position reste verrouillée. **Vérifier à nouveau l’appartenance à une voie** relance la vérification.

### Type et détails {#details}

:::figure edit-form spots=type,position,update
Plus bas : (1) type, (2) position et autres détails, (3) enregistrer.
:::

1. **Type :** p. ex. de *Pilier* à *Souterrain* si la borne est mal cartographiée. Si les détails incompatibles avec le nouveau type doivent être supprimés, l’application vous les montre et demande confirmation.
2. **Position et détails :** position, diamètre, numéro, source d’eau, panneau et note.
3. **Enregistrer :** dès que vous modifiez quelque chose, le bouton du bas affiche **Mettre à jour OSM**. Sans modification, il affiche **Retour**.

Avant l’enregistrement, l’application indique **ce qui va changer** et demande *« Enregistrer ces changements sur l’objet OSM chargé ? »*. Seuls les détails modifiés sont enregistrés. Tout le reste demeure inchangé, y compris les balises inconnues du formulaire (p. ex. `operator` ou `survey:date`). Les valeurs que l’application ne sait pas afficher apparaissent comme *« Valeur existante inconnue »* et restent inchangées.

Si vous quittez l’édition après une modification, l’application vous demande si vous souhaitez l’abandonner.

### Si quelqu’un est passé avant vous {#konflikt}

Si quelqu’un a modifié la même borne pendant que le formulaire était ouvert, l’application n’écrase rien. Elle signale un **conflit OSM** et montre ce qui a *changé depuis le chargement*. À vous de choisir :

- **Garder le brouillon :** vos informations restent disponibles pour vérification.
- **Recharger la version actuelle :** l’application recharge la borne. Saisissez ensuite à nouveau votre modification.

## Supprimer {#loeschen}

:::figure edit-delete spots=delete
Tout en bas du formulaire, l’option Supprimer. L’application demande confirmation avant d’agir.
:::

Tout en bas du formulaire se trouve **Supprimer**. L’application demande *« Voulez-vous vraiment supprimer ? »*. Le point n’est retiré d’OpenStreetMap qu’après votre confirmation.

:::warn Supprimez-la uniquement si elle a disparu
Ne supprimez une borne que si vous êtes certain **sur place** qu’elle n’existe plus. Une borne souterraine sous une voiture ou des feuilles n’a pas disparu. En cas de doute, conservez-la et ajoutez une **note**, p. ex. « Introuvable le 12 octobre, peut-être recouverte de bitume ».
:::

Si la borne est simplement mal placée, déplacez-la plutôt que de la supprimer puis de l’ajouter à nouveau. Elle conservera ainsi son historique dans OpenStreetMap.

## À quoi ressemble une bonne contribution ? {#qualitaet}

Une borne est bien cartographiée lorsque :

- le point est **exactement** sur la borne (sur la plaque pour une borne souterraine),
- le **type** est correct,
- le **panneau** est indiqué pour les bornes souterraines,
- le **diamètre** est lu sur le panneau, pas deviné.

Si une de ces informations manque, un petit détour peut être utile.
