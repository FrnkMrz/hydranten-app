---
title: Join <em>in.</em>
nav: Contribute
eyebrow: Community
icon: i-people
summary: Check, report, translate, code, use the data.
description: How you can help with Hydranten Jäger beyond mapping – checking hydrants, reporting bugs, translating, coding and using the data.
lead: Every hydrant you add helps. If you want to do more, here are some ways – from a walk with your phone to a pull request.
order: 10
---

## Out and about {#unterwegs}

- **Fill the gaps:** look at the map for streets without red dots and include them on your next walk.
- **Check what’s there:** are type, location and diameter right? A correction is worth as much as a new entry. See [Check & edit](../edit/).
- **Read the signs:** for underground hydrants the diameter is often written on the sign. That makes an entry really useful.
- **Add defibrillators:** is there an AED in the town hall, supermarket or sports club? Add it, with its access hours. See [Defibrillators](../aed/).

## For fire brigades {#feuerwehren}

A fire brigade usually knows its hydrants best. An evening together with Hydranten Jäger is good practice for local knowledge and brings the data in OpenStreetMap up to date. Everyone who works with free maps benefits, including neighbouring brigades.

On the [OpenFireMap](https://openfiremap.org/) map you can then see all hydrants in your area and print hydrant plans as PDF. How to go about it as a fire brigade is described in the [OpenFireMap help for fire brigades](https://openfiremap.org/help/fire-brigades/) (German only, for Germany).

:::warn Official data
You may only copy plans from the water supplier or the municipality into OpenStreetMap with their explicit permission. What you see on site yourself you can always add.
:::

## Bugs and ideas {#feedback}

Something doesn’t work or you have an idea? Open an [issue on GitHub](https://github.com/FrnkMrz/hydranten-app/issues) or write to [info@openfiremap.org](mailto:info@openfiremap.org). Helpful:

- phone model and browser (e.g. *iPhone 15, Safari*),
- what you did and what happened,
- a screenshot.

## Translate {#uebersetzen}

The app is available in 15 languages, these docs currently in German and English. More languages will follow. Do you speak one of them and feel like checking texts? Get in touch. The guide for new docs languages is in `help/TRANSLATING.md` in the project.

## Code {#code}

Hydranten Jäger is open source under the MIT licence. To run it locally:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Before a pull request, please run `npm test` and `npm run lint`. New texts in the app belong in all language files under `src/locales/`. The docs pages live in `help/content/`. Run `npm run help:shots` to retake the screenshots.

## Use the data {#daten}

Everything mapped with Hydranten Jäger is in OpenStreetMap and therefore under the [Open Database License](https://www.openstreetmap.org/copyright). You may use the data freely, including for your own maps and operational plans, as long as you credit *“© OpenStreetMap contributors”* and share changes under the same licence.

The data is easy to query with [Overpass Turbo](https://overpass-turbo.eu/), for example all hydrants in your municipality. Ready-made maps and exports are available on [OpenFireMap](https://openfiremap.org/).
