---
title: Getting <em>started.</em>
nav: Getting started
eyebrow: Start
icon: i-user
topnav: yes
summary: Create an account, install the app, grant permissions, sign in.
description: Create an OSM account, add Hydranten Jäger to your home screen, allow location, compass and camera, and connect to OpenStreetMap.
lead: Ready in five minutes. All you need is your phone and a free OpenStreetMap account. There is nothing to install.
order: 1
---

## What you need {#voraussetzungen}

- **A smartphone** with GPS, compass and camera. Any current iPhone or Android phone will do.
- **An up-to-date browser:** Safari on the iPhone; Chrome, Firefox, Edge or Samsung Internet on Android.
- **An OpenStreetMap account.** It is free, and your entries will later appear under this name.
- **Mobile data or Wi-Fi.** Without a connection the map loads no hydrants and the upload fails.

The app also runs on a computer, but it is made for the street: you stand in front of the hydrant, take a photo and upload it.

## Create an OSM account {#osm-konto}

Already have an OpenStreetMap account? Then skip this section.

:::steps
1. Open [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Choose a **user name**. It is public and will be shown with every change you make.
3. Confirm the email OpenStreetMap sends you.
4. Done. There is nothing else to set up on OpenStreetMap.
:::

:::tip Which name?
Pick a name you are happy with. Every change in OpenStreetMap is public, including for the fire brigade in your town.
:::

## Add the app to your home screen {#installieren}

Hydranten Jäger is a web app (PWA). Just open [hydrantenjaeger.de](/) in your browser. Once it is on your home screen, it starts like a normal app: full screen, without the address bar and faster.

### iPhone and iPad (Safari) {#ios}

:::steps
1. Open **hydrantenjaeger.de** in Safari.
2. Tap **Share** at the bottom (the square with the arrow pointing up).
3. Choose **Add to Home Screen** and confirm with **Add**.
:::

### Android (Chrome) {#android}

:::steps
1. Open **hydrantenjaeger.de** in Chrome.
2. Tap the **⋮** menu at the top right.
3. Choose **Install app** or **Add to Home screen**.
:::

:::note Updates come by themselves
When there is a new version, the app shows *“A new app version is available.”* Tap **Update now**. The app asks first, so an entry you have started is never lost.
:::

## Allow location, compass and camera {#freigaben}

The first time you tap **START**, your phone asks for three permissions. The app does not work without them:

| Permission | What for | If it is missing |
| --- | --- | --- |
| **Location** | Where you are standing. The app works out the hydrant’s position from it. | The app reports *“GPS unavailable”*. |
| **Motion & orientation** (iPhone only) | Compass: which way you are facing. | The marker lands on your own position instead of 3&nbsp;m ahead. |
| **Camera** | A photo of the hydrant for checking. | The app shows *“Camera Unavailable”*. |

Declined a permission by mistake? Allow it again in your phone’s settings:

- **iPhone:** Settings › Apps › Safari › Settings for Websites › Camera or Location. Also check under Privacy & Security › Location Services that *Safari Websites* may use your location. The app asks for the compass again the next time you tap START.
- **Android:** In Chrome, tap the icon to the left of the address › Permissions › allow Location and Camera.

:::tip Precise location?
Turn on **precise location** in your system settings (iPhone: “Precise Location”, Android: “Improve Location Accuracy”). The app only accepts positions that are accurate to at least 40&nbsp;meters.
:::

## Connect to OpenStreetMap {#anmelden}

You can look at the map without signing in. To upload you need to connect your OSM account.

:::steps
1. On the home screen, tap **OSM Login** at the bottom. The settings open.
2. Tap **Connect with OSM**.
3. You land on the OpenStreetMap website. Sign in there and allow Hydranten Jäger access.
4. The app opens again and shows your OSM name. Done.
:::

:::figure settings spots=account,history,style
The settings after signing in: (1) your OSM account, (2) the history of your changes, (3) the map style. Your rank follows below.
:::

You only ever enter your password on OpenStreetMap itself, never in the app. The app receives an access token with exactly two rights: reading your name and changing map data. It stays on your phone and is renewed automatically. The technical details are on the [Technology](../technology/#anmeldung) page.

## Ready {#bereit}

That’s it. Carry on with the [map](../map/) or go straight to your [first hydrant](../capture/).
