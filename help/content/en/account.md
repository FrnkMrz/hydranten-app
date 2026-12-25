---
title: Account, rank <em>and history.</em>
nav: Account & rank
eyebrow: Settings
icon: i-rank
summary: Ranks, history, signing out and resetting.
description: The settings of Hydranten Jäger – OSM account, map style, fire brigade ranks, the history of your changes and resetting the app.
lead: The settings show who you are in OpenStreetMap, how many hydrants count towards your account and what you changed recently.
order: 7
---

## The settings {#einstellungen}

Open them with the button showing your name (or *OSM Login*) at the bottom of the home screen.

:::figure settings spots=style,account,history,back
The settings: (1) map style, (2) OSM account, (3) history, (4) back to the map.
:::

1. **Map style:** OpenFireMap, Standard, Satellit (satellite) or Topo. See [The map](../map/#kartenstil).
2. **OSM account:** your OpenStreetMap name. This is where you sign in or out.
3. **History:** your latest changes.
4. **Back** to the home screen.

Further down follow your **rank**, a link to these docs and *Reset App*.

## Ranks {#dienstgrade}

With every hydrant you climb the ranks – those of the volunteer fire brigade in Bavaria, Germany. A little motivation, nothing more. The rank names stay in German.

:::pair
:::figure settings-rank
Your current rank with its badge and your progress to the next one.
:::
:::figure ranks
Tap your rank to see all levels. The ones you have reached are bright.
:::
;;;

| Rank | from hydrants |
| --- | --- |
| Feuerwehranwärter (recruit) | 0 |
| Feuerwehrmann | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1,000 |
| Oberbrandmeister | 2,500 |
| Hauptbrandmeister | 5,000 |
| Kommandant (chief) | 10,000 |
| Kreisbrandmeister | 25,000 |
| Kreisbrandinspektor | 50,000 |
| Kreisbrandrat (district fire chief) | 100,000 |

### What counts {#was-zaehlt}

All **hydrants, cisterns and suction points** in OpenStreetMap whose current version comes from your account count. That includes entries you made with other programs, and hydrants you only corrected. Defibrillators don’t count.

If someone else later edits one of your hydrants, it counts for them from then on. So your number can go down, too.

The number comes from a public Overpass server and is cached on your phone for an hour. If the servers are busy, the app shows *“Rank not available right now”*. Tap the rank again later.

## History {#verlauf}

:::figure history
The history: your last ten changesets with date, description and program.
:::

**History** lists your last ten closed changesets on OpenStreetMap. Tap the number of an entry to view it on openstreetmap.org. There you can also see exactly which tags were saved.

## Sign out {#abmelden}

**Disconnect** also clears your brigade, local photo credentials and photo settings. Queued photos stay on this device. Set up the same brigade again to see them. Automatic OSM session expiry keeps your photo setup.

**Disconnect** separates the app from your OSM account. The access token is deleted from your phone. Your entries in OpenStreetMap stay, of course.

To also revoke the app’s access on OpenStreetMap’s side, open your account settings on openstreetmap.org, section *OAuth 2 applications*, and revoke Hydranten Jäger there.

## Reset the app {#zuruecksetzen}

At the very bottom of the settings is **Reset App (Emergency)**. It deletes everything the app has stored on your phone: sign-in, language, map style, last position and the caches. Afterwards the app starts as if for the first time.

You only need this if the app hangs or shows something odd. Your data in OpenStreetMap is not affected.
