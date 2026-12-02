---
title: AED's <em>vastleggen.</em>
nav: AED's
eyebrow: AED
icon: i-heart
summary: Leg openbare AED's vast met locatie, toegang en openingstijden.
description: Voeg locatie, toegang, openingstijden, verdieping en beheerder van openbare AED's toe aan OpenStreetMap.
lead: Geen water, maar net zo belangrijk. Een AED redt levens als iemand hem op tijd vindt.
order: 6
---

## Een nieuwe AED toevoegen {#neu}

:::steps
1. Maak een foto van het apparaat of het groene AED-bord.
2. Kies onderaan het formulier **AED**.
3. De brandkraanvelden maken plaats voor AED-gegevens.
4. Vul in wat je kunt zien en tik op **UPLOADEN NAAR OSM**.
:::

Staat de AED in een gebouw, zet de markering dan op de plek binnen het gebouw.

## De gegevens {#angaben}

:::figure aed spots=where,access,hours
AED-gegevens: (1) exacte locatie, (2) wie naar binnen mag, (3) wanneer.
:::

Alles is optioneel. Wat op *Geen informatie* staat, wordt niet opgeslagen.

| Gegeven | Voorbeeld | OSM-tag |
| --- | --- | --- |
| **Locatiebeschrijving** | In de hal links van de lift. | `defibrillator:location` |
| **Toegang** | Openbaar, klanten, privé. | `access` |
| **Openingstijden** | 24/7 of ma-vr 08:00-18:00. | `opening_hours` |
| **Binnen / buiten** | In het gebouw of aan de buitenmuur. | `indoor` |
| **Verdieping** | `0` begane grond, `-1` kelder, `1` eerste verdieping. | `level` |
| **Beheerder** | Gemeente of bedrijf. | `operator` |
| **Telefoon** | Alleen een nummer op het apparaat of bord. | `phone` |
| **Notitie** | Overige informatie. | `description` |
| **Referentie** | Nummer op het apparaat. | `ref` |

## Een bestaande AED aanvullen {#ergaenzen}

Tik op een groen symbool om een AED te controleren en aan te vullen.

:::note De app verwijdert niets
Bij AED's vult de app alleen informatie aan of corrigeert die. Een leeg veld verwijdert geen bestaande OSM-gegevens. Wat niet kan worden bewerkt blijft ongewijzigd.
:::

## Wat je niet moet invoeren {#nicht}

Geen toegangscodes, privételefoonnummers of namen. Voeg geen AED toe in een privéruimte die van buitenaf niet bereikbaar is.

## Wie gebruikt de gegevens? {#nutzung}

AED's uit OpenStreetMap verschijnen op [OpenFireMap](https://openfiremap.org/) en in hulpverleningsapps. Een nauwkeurige locatie en openingstijd maken de AED makkelijker vindbaar.
