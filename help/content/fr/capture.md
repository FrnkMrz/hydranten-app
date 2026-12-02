---
title: Ajouter une <em>borne.</em>
nav: Ajouter une borne
eyebrow: Étapes 1 et 2
icon: i-camera
topnav: yes
summary: Où se placer, GPS et boussole, puis prendre une photo de contrôle.
description: Placez-vous devant la borne, vérifiez le GPS et la boussole, puis prenez une photo. Découvrez pourquoi le repère est placé 3 mètres devant vous.
lead: Placez-vous devant la borne, pointez votre téléphone vers elle et touchez le déclencheur. L’application calcule sa position.
order: 3
---

## Comment faire {#ablauf}

:::steps
1. Sur l’écran d’accueil, touchez **COMMENCER**. L’appareil photo s’ouvre.
2. Placez-vous à environ **3 mètres devant la borne** et pointez votre téléphone tenu à la verticale vers elle.
3. Attendez que des coordonnées apparaissent en haut à droite à la place de *« GPS : recherche… »*.
4. Touchez le **déclencheur rond**. L’application actualise votre position et ouvre le formulaire.
:::

:::figure camera spots=back,gps,compass,shutter
Vue de l’appareil photo : (1) retour à l’accueil, (2) position GPS, (3) direction de la boussole, (4) déclencheur.
:::

1. **Retour :** annule et revient à l’écran d’accueil.
2. **GPS :** votre position en degrés. Si *« GPS : recherche… »* apparaît, le téléphone ne connaît pas encore sa position.
3. **Boussole :** direction dans laquelle le téléphone pointe, en degrés (0° = nord, 90° = est).
4. **Déclencheur :** prend la photo et récupère la position et la direction.

## Pourquoi 3 mètres ? {#drei-meter}

Quand vous photographiez une borne, vous vous placez devant elle, pas dessus. Si l’application utilisait directement votre position GPS, la borne serait quelques mètres trop loin, souvent au milieu du trottoir ou de la chaussée.

L’application calcule donc **votre position + 3 mètres dans la direction du regard**. Le repère tombe exactement à cet endroit. La direction vient de la boussole, qui détecte vers où pointe l’arrière du téléphone.

:::diagram offset
Depuis votre position GPS, l’application avance de 3 mètres dans la direction de la boussole et y place le repère.
:::

:::tip Pour plus de précision
- Tenez le téléphone **à la verticale**, appareil photo dirigé vers la borne.
- Éloignez-vous des **voitures, lampadaires et clôtures métalliques** : ils perturbent la boussole.
- Si les degrés varient beaucoup, dessinez un **huit couché** avec le téléphone. Cela recalibre la boussole.
- Si vous êtes nettement plus près ou plus loin que 3 mètres, vous pourrez déplacer le repère à la main à l’étape suivante.
:::

Si votre téléphone n’a pas de boussole ou si vous n’avez pas accordé l’autorisation, l’application place le repère sur votre position GPS. Vous pourrez tout de même le déplacer dans le formulaire.

## Un GPS précis {#gps}

L’application accepte uniquement une position **récente** (moins de 20 secondes) et précise à **40 mètres au moins**. Sinon, le message *« Aucune position suffisamment précise et récente n’est disponible »* apparaît.

- **Dehors, c’est mieux.** Les rues encaissées, les arbres et les ponts affaiblissent le signal.
- **Attendre quelques instants aide.** Le GPS met souvent quelques secondes à se localiser après l’ouverture de l’application.
- **GPS bloqué ?** Ouvrez brièvement une application de cartes (Apple Plans ou Google Maps) pour réactiver le GPS, puis revenez dans Hydranten Jäger.

## La photo {#foto}

La photo est une **image de contrôle pour vous**. Elle vous aide à reconnaître le type dans le formulaire et garde une trace de votre découverte.

- Elle **n’est pas envoyée ni analysée**. Elle reste dans la mémoire du navigateur et disparaît lorsque vous terminez la contribution.
- Pour la conserver, touchez sa miniature dans le formulaire, puis **Enregistrer**. Sur un téléphone, le menu de partage s’ouvre ; choisissez, par exemple, *Enregistrer l’image*.
- La copie enregistrée contient la **position GPS de la borne** dans les métadonnées EXIF. C’est utile pour vos archives, mais sachez que la position est incluse lorsque vous partagez l’image.

:::figure photo spots=save,cancel
Touchez la miniature : (1) enregistrer ou partager une copie avec la position GPS, (2) revenir au formulaire.
:::

:::warn À ne pas photographier
Ne photographiez ni personnes, ni plaques d’immatriculation, ni plaques de sonnette. N’entrez pas dans une propriété privée sans autorisation. Pour une borne dans une cour, un regard depuis le trottoir suffit souvent.
:::

## Pas d’appareil photo ? {#keine-kamera}

Si le message *« Caméra indisponible »* apparaît, le navigateur n’y a pas accès. Autorisez l’appareil photo comme indiqué dans [Bien démarrer](../getting-started/#freigaben). Si une autre application l’utilise (appel vidéo, par exemple), fermez-la.

Passez ensuite aux [données de la borne](../form/).
