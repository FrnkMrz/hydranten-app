---
title: Bien <em>démarrer.</em>
nav: Bien démarrer
eyebrow: Début
icon: i-user
topnav: yes
summary: Créer un compte, installer l’application, autoriser les accès et se connecter.
description: Créez un compte OSM, ajoutez Hydranten Jäger à l’écran d’accueil, autorisez la localisation, la boussole et l’appareil photo, puis connectez-vous à OpenStreetMap.
lead: Tout est prêt en cinq minutes. Il vous faut seulement un téléphone et un compte OpenStreetMap gratuit. Rien à installer.
order: 1
---

## Ce qu’il vous faut {#voraussetzungen}

- **Un smartphone** avec GPS, boussole et appareil photo. Tout iPhone ou téléphone Android récent convient.
- **Un navigateur à jour :** Safari sur iPhone ; Chrome, Firefox, Edge ou Samsung Internet sur Android.
- **Un compte OpenStreetMap.** Il est gratuit et vos contributions apparaîtront sous ce nom.
- **Une connexion mobile ou Wi-Fi.** Sans connexion, la carte ne charge pas les bornes et l’envoi échoue.

L’application fonctionne aussi sur ordinateur, mais elle est conçue pour être utilisée sur le terrain : placez-vous devant la borne, prenez une photo et envoyez les données.

## Créer un compte OSM {#osm-konto}

Vous avez déjà un compte OpenStreetMap ? Passez directement à la suite.

:::steps
1. Ouvrez [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Choisissez un **nom d’utilisateur**. Il est public et accompagne chacune de vos modifications.
3. Confirmez le courriel envoyé par OpenStreetMap.
4. C’est terminé. Aucun autre réglage n’est nécessaire sur OpenStreetMap.
:::

:::tip Quel nom choisir ?
Choisissez un nom qui vous convient. Chaque modification sur OpenStreetMap est publique, y compris pour les sapeurs-pompiers de votre commune.
:::

## Ajouter l’application à l’écran d’accueil {#installieren}

Hydranten Jäger est une application web (PWA). Ouvrez [hydrantenjaeger.de](/) dans votre navigateur. Une fois ajoutée à l’écran d’accueil, elle s’ouvre comme une application classique : en plein écran, sans barre d’adresse et plus rapidement.

### iPhone et iPad (Safari) {#ios}

:::steps
1. Ouvrez **hydrantenjaeger.de** dans Safari.
2. Touchez **Partager** en bas (le carré avec la flèche vers le haut).
3. Choisissez **Sur l’écran d’accueil**, puis confirmez avec **Ajouter**.
:::

### Android (Chrome) {#android}

:::steps
1. Ouvrez **hydrantenjaeger.de** dans Chrome.
2. Touchez le menu **⋮** en haut à droite.
3. Choisissez **Installer l’application** ou **Ajouter à l’écran d’accueil**.
:::

:::note Les mises à jour arrivent automatiquement
Lorsqu’une nouvelle version est disponible, l’application affiche *« Une nouvelle version de l’application est disponible. »* Touchez **Mettre à jour**. L’application vous demande d’abord votre accord : une contribution en cours n’est donc jamais perdue.
:::

## Autoriser la localisation, la boussole et l’appareil photo {#freigaben}

La première fois que vous touchez **COMMENCER**, votre téléphone demande trois autorisations. L’application en a besoin pour fonctionner :

| Autorisation | Utilité | Si elle manque |
| --- | --- | --- |
| **Localisation** | Savoir où vous vous trouvez. L’application calcule la position de la borne à partir de celle-ci. | L’application indique *« GPS indisponible »*. |
| **Mouvement et orientation** (iPhone uniquement) | Boussole : savoir dans quelle direction vous regardez. | Le repère se place sur vous au lieu d’être 3&nbsp;m devant vous. |
| **Appareil photo** | Photographier la borne pour la vérifier. | L’application affiche *« Caméra indisponible »*. |

Vous avez refusé une autorisation par erreur ? Réactivez-la dans les réglages du téléphone :

- **iPhone :** Réglages › Apps › Safari › Réglages des sites web › Appareil photo ou Localisation. Vérifiez aussi dans Confidentialité et sécurité › Service de localisation que *Sites web Safari* peut accéder à votre position. L’application redemandera l’accès à la boussole au prochain appui sur COMMENCER.
- **Android :** dans Chrome, touchez l’icône à gauche de l’adresse › Autorisations › autorisez la Localisation et l’Appareil photo.

:::tip Localisation précise ?
Activez la **localisation précise** dans les réglages du système (iPhone : « Position précise », Android : « Améliorer la précision de la localisation »). L’application accepte uniquement les positions précises à 40&nbsp;mètres ou moins.
:::

## Se connecter à OpenStreetMap {#anmelden}

Vous pouvez consulter la carte sans vous connecter. Pour envoyer des données, connectez votre compte OSM.

:::steps
1. Sur l’écran d’accueil, touchez **Connexion OSM** en bas. Les paramètres s’ouvrent.
2. Touchez **Se connecter avec OSM**.
3. Le site OpenStreetMap s’ouvre. Connectez-vous et autorisez Hydranten Jäger.
4. L’application s’ouvre à nouveau et affiche votre nom OSM. C’est fait.
:::

:::figure settings spots=account,history,style
Paramètres après la connexion : (1) votre compte OSM, (2) l’historique de vos modifications, (3) le style de carte. Votre grade apparaît en dessous.
:::

Vous saisissez votre mot de passe uniquement sur OpenStreetMap, jamais dans l’application. Celle-ci reçoit un jeton d’accès doté de deux droits seulement : lire votre nom et modifier les données cartographiques. Il reste sur votre téléphone et se renouvelle automatiquement. Les détails techniques figurent sur la page [Technologie](../technology/#anmeldung).

## Prêt {#bereit}

C’est tout. Découvrez [la carte](../map/) ou ajoutez directement votre [première borne](../capture/).
