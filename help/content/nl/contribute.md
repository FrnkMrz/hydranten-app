---
title: Doe <em>mee.</em>
nav: Bijdragen
eyebrow: Gemeenschap
icon: i-people
summary: Controleren, melden, vertalen, programmeren en gegevens gebruiken.
description: Help Hydranten Jäger door brandkranen te controleren, fouten te melden, te vertalen, te programmeren of gegevens te gebruiken.
lead: Elke vastgelegde brandkraan helpt. Je kunt al wandelend bijdragen of een pull request maken.
order: 10
---

## Onderweg {#unterwegs}

- **Vul gaten op:** zoek straten zonder rode punten en controleer ze tijdens je volgende wandeling.
- **Controleer bestaande gegevens:** kloppen type, ligging en diameter? Zie [Controleren en bewerken](../edit/).
- **Lees de borden:** bij ondergrondse brandkranen staat de diameter vaak op het bord.
- **Voeg AED's toe:** leg locatie en toegangstijden vast. Zie [AED's](../aed/).

## Voor brandweerkorpsen {#feuerwehren}

Een gezamenlijke inventarisatie met Hydranten Jäger helpt bij de terreinkennis en houdt OpenStreetMap actueel. Op [OpenFireMap](https://openfiremap.org/) kun je brandkranen bekijken en PDF-plannen afdrukken. Zie de [OpenFireMap-hulp voor brandweerkorpsen](https://openfiremap.org/help/fire-brigades/).

:::warn Officiële gegevens
Plannen van waterbedrijven of gemeenten mag je alleen met uitdrukkelijke toestemming overnemen. Wat je zelf ter plaatse ziet, kun je registreren.
:::

## Bugs en ideeën {#feedback}

Meld problemen via een [GitHub-issue](https://github.com/FrnkMrz/hydranten-app/issues) of [info@openfiremap.org](mailto:info@openfiremap.org). Vermeld telefoonmodel, browser, stappen en eventueel een schermafbeelding.

## Vertalen {#uebersetzen}

De app is beschikbaar in 15 talen. De documentatie is er nu in het Duits, Engels, Arabisch, Tsjechisch, Spaans, Frans, Kroatisch, Italiaans, Japans, Koreaans, Nederlands, Pools en Portugees en Turks. Meer talen volgen. De handleiding staat in `help/TRANSLATING.md`.

## Programmeren {#code}

Hydranten Jäger is open source onder de MIT-licentie.

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Voer voor een pull request `npm test` en `npm run lint` uit. Appteksten staan in `src/locales/`, documentatie in `help/content/`. Met `npm run help:shots` maak je schermafbeeldingen opnieuw.

## De gegevens gebruiken {#daten}

Alle gegevens staan in OpenStreetMap onder de [Open Database License](https://www.openstreetmap.org/copyright). Je mag ze vrij gebruiken met bronvermelding *© OpenStreetMap-bijdragers* en dezelfde licentie voor wijzigingen.

Met [Overpass Turbo](https://overpass-turbo.eu/) kun je bijvoorbeeld alle brandkranen in je gemeente opvragen. Kaarten en exports zijn beschikbaar op [OpenFireMap](https://openfiremap.org/).
