---
title: The <em>map.</em>
nav: The map
eyebrow: Home screen
icon: i-map
summary: Symbols, data status, map style and what the buttons do.
description: What you see on the home screen – hydrants, water points and defibrillators, your location, the data status and the map style.
lead: The home screen shows what has already been mapped around you. You can see at a glance where a hydrant is still missing.
order: 2
---

## Overview {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
The home screen: the map of your surroundings at the top, the four steps and the start button below.
:::

1. **Hydrant:** a red dot. Tap it to open its data for checking and editing.
2. **Defibrillator:** a green symbol with a heart.
3. **You:** the blue pin is your current GPS position.
4. **Enlarge map:** switches the map to full screen.
5. **Location:** gets a fresh GPS position and centres the map on you.
6. **START:** opens the camera to add a new hydrant.
7. **Language:** 15 languages. Your choice is remembered.
8. **Account:** shows *OSM Login* or your OSM name and leads to the settings.
9. **Info:** version, a link to these docs, legal notice and privacy policy.

## What the symbols mean {#symbole}

| Symbol | Meaning | OSM tag |
| --- | --- | --- |
| Red dot | Hydrant: pillar, underground, wall or dry hydrant | `emergency=fire_hydrant` |
| Blue dot | Cistern or suction point | `emergency=water_tank`, `emergency=suction_point` |
| Green square with heart | Defibrillator (AED) | `emergency=defibrillator` |
| Blue pin | Your location | – |

If you have just uploaded or deleted something, the map shows it straight away, even before the data sources know about the change. More on this under [Technology](../technology/#sofort-sichtbar).

## Your area {#ausschnitt}

The map starts close to your location so you can see every hydrant individually. You can move it about **200 meters** in each direction. Pinch with two fingers to zoom in and out.

The limit is on purpose. You should only map what you can see on site, not hydrants on the other side of town. To look elsewhere, use [OpenFireMap](https://openfiremap.org/), which shows the same data worldwide.

:::figure map-full spots=close,locate
Full-screen map: (1) back to the normal view, (2) get your location again.
:::

## Data status {#datenstand}

While loading, a small notice at the top tells you what is going on:

- *“Loading map data …”*: the app is requesting the hydrants in your area.
- *“The data request is taking longer”*: the servers are slow. The app keeps trying and switches servers if needed.
- *“Map data is up to date”*: everything is there. The notice disappears after a moment.
- *“Existing data – update failed”*: you see the points loaded last. Recent changes may be missing.
- *“Map data is currently unavailable”*: no connection to any data source. Check your network and tap the location button.

In almost all of Europe and in Japan, Taiwan, Malaysia, Singapore and Brunei the hydrants come from fast datasets by OpenFireMap, one per country. The app then checks OpenStreetMap live for anything changed since. Everywhere else it asks OpenStreetMap (Overpass) directly. Not included are, for example, Russia, Ukraine, Belarus, Turkey, the Americas and Africa. The details are on the [Technology](../technology/#daten-laden) page.

## Map style {#kartenstil}

In the settings you choose between four backgrounds:

- **OpenFireMap** (default): our own map style for the fire brigade, built from OpenStreetMap data. Calm areas without red, so hydrants and fire stations stand out. Plus house numbers that are readable early, one-way arrows, bridges and tunnels, level crossings and buildings that matter in an emergency, such as hospitals, schools, nurseries and care homes. It is available in Germany, Austria and Switzerland. Elsewhere the app automatically shows the normal OpenStreetMap map.
- **Standard:** the normal OpenStreetMap map, anywhere in the world.
- **Satellit:** satellite imagery from Esri. Good for placing a hydrant exactly on the edge of a pavement or on a lawn.
- **Topo:** OpenTopoMap with contour lines. Good for suction points and cisterns out in the countryside.

The style applies to the map on the home screen and in the form. A change takes effect at once, even on a map that is already open.

## Info and legal {#info}

:::figure info
The info dialog: app version, link to the guide, usage notice, legal notice, privacy policy and licences.
:::

The **ⓘ** at the bottom right always takes you to these docs, the legal notice and the privacy policy. It also carries the most important notice: **Hydranten Jäger is not an emergency tool.** The data can be incomplete or out of date.
