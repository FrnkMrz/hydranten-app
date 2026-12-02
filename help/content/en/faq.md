---
title: Questions <em>and help.</em>
nav: FAQ & help
eyebrow: FAQ
icon: i-question
topnav: yes
summary: Common questions and help when something goes wrong.
description: Answers to common questions about Hydranten Jäger and help with problems with GPS, compass, camera, sign-in and upload.
lead: The most common questions, and what helps when something gets stuck. Your question isn’t here? Write to us.
order: 8
---

## General {#allgemein}

### Is this an official fire brigade app? {#offiziell}

No. Hydranten Jäger is a free community project built around OpenStreetMap. The mapped data is open to everyone, but it does not replace official hydrant plans from water suppliers.

### Does it cost anything? {#kosten}

No. The app is free, with no ads and no tracking. The source code is open ([GitHub](https://github.com/FrnkMrz/hydranten-app)).

### Do I need to install anything? {#installation}

No. The app runs in your browser. For quick access, add it to your home screen, see [Getting started](../getting-started/#installieren).

### Do I need an OSM account? {#konto}

Not to look at the map. To upload, edit and delete you do, because every change in OpenStreetMap belongs to an account. The account is free.

### Does the app work everywhere? {#weltweit}

Yes, worldwide. In almost all of Europe and in Japan, Taiwan, Malaysia, Singapore and Brunei the map loads particularly fast because there is a dedicated dataset for each country. Elsewhere the data comes straight from OpenStreetMap. That takes a little longer.

### When will others see my hydrant? {#sichtbar}

You see it in the app straight away. It is saved in OpenStreetMap right after the upload. Maps and services that use OSM data usually pick it up within minutes to a few hours.

### What are the ranks about? {#dienstgrade}

The more hydrants count towards your account, the higher you climb through the ranks of the Bavarian fire brigade, from Feuerwehranwärter (recruit) to Kreisbrandrat (district fire chief). See [Account & rank](../account/#dienstgrade).

### May I map hydrants on private land? {#privat}

If you can see them from public space, yes. Don’t enter any property without permission.

## Privacy {#datenschutz}

### Is my photo stored anywhere? {#foto}

No. The photo is only processed temporarily in your browser. It is neither uploaded nor analysed. Only if you explicitly save or share it does a copy with the GPS position end up on your device.

### What does OpenStreetMap show about me? {#oeffentlich}

Your OSM user name, the time of the change and what you changed. That is how OpenStreetMap works: every change is publicly traceable. Nobody sees where you were standing when you took the photo, only the hydrant’s position.

### What does the app store on my phone? {#lokal}

Sign-in, language, map style, your last position and hydrants you just added or deleted. That stays in your phone’s browser storage. *Reset App* in the settings deletes all of it. The exact list is in the [privacy policy](/datenschutz/#en).

## When something gets stuck {#probleme}

### “GPS unavailable” or “No sufficiently accurate location” {#gps}

- Is location access allowed for the browser? See [Getting started](../getting-started/#freigaben).
- Is **precise location** turned on? The app needs an accuracy of at least 40 meters.
- Go outside, away from tall buildings.
- Briefly open a maps app to wake up the GPS, then come back.

### The marker is off {#marker}

Usually metal nearby is disturbing the compass: cars, lamp posts, fences. Take a few steps to the side and move your phone once in a figure eight. Before uploading you can always drag the marker by hand.

### The compass shows 0° or doesn’t move {#kompass}

On the iPhone the app needs the **Motion & Orientation** permission. It is requested when you tap START. If you declined, close the app completely and open it again. Computers usually have no compass; there the app places the marker on your position.

### “Camera Unavailable” {#kamera}

Allow camera access for the browser and close apps that are currently using the camera (e.g. video calls).

### The map shows no hydrants {#keine-hydranten}

- Does it say *“Map data is currently unavailable”* at the top? Then either your network is down or the data servers are overloaded. Wait a moment and tap the location button.
- Maybe nothing has been mapped in your area yet. Then you are exactly right here.

### Signing in doesn’t work {#anmeldung}

- Does your browser allow pop-ups and redirects to openstreetmap.org?
- If you don’t get back to the app after signing in, open hydrantenjaeger.de again and try once more.
- For *“401”* or *“No OSM credentials found”*: disconnect in the settings and connect again.

### Upload failed {#upload}

Check your internet connection and tap upload again. Your form is kept. If the app reports a **conflict**, someone else just changed the hydrant. It shows what changed; choose *Reload current version* and re-enter your change.

### The app hangs or shows old data {#haengt}

1. Close the app completely and open it again.
2. If a notice about a new version appears, tap **Update now**.
3. If that doesn’t help: Settings › **Reset App (Emergency)**. You will need to sign in again afterwards.

## Contact {#kontakt}

Found a bug or have an idea? Write to [info@openfiremap.org](mailto:info@openfiremap.org) or open an [issue on GitHub](https://github.com/FrnkMrz/hydranten-app/issues). Your phone model, browser and a screenshot are helpful.
