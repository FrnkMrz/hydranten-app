---
title: De <em>kaart.</em>
nav: Kaart
eyebrow: Startscherm
icon: i-map
summary: Symbolen, gegevensstatus, kaartstijlen en knoppen.
description: Uitleg over brandkranen, waterpunten, AED's, locatie, gegevensstatus en kaartstijlen op het startscherm.
lead: Het startscherm toont wat er al in de buurt is vastgelegd. Je ziet meteen waar nog gegevens ontbreken.
order: 2
---

## In één oogopslag {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Startscherm: de kaart staat bovenaan, met vier stappen en de startknop eronder.
:::

1. **Brandkraan:** rode stip. Tik om gegevens te bekijken of te bewerken.
2. **AED:** groen symbool met hart.
3. **Jouw locatie:** blauwe pin toont je GPS-positie.
4. **Kaart vergroten:** opent de kaart op volledig scherm.
5. **Mijn locatie:** haalt een nieuwe positie op en centreert de kaart.
6. **Start:** opent de camera om een brandkraan toe te voegen.
7. **Taal:** kies uit 15 talen; de keuze wordt bewaard.
8. **Account:** opent instellingen en toont OSM Login of je naam.
9. **Info:** versie, documentatie, colofon en privacyverklaring.

## Symbolen {#symbole}

| Symbool | Betekenis | OSM-tag |
| --- | --- | --- |
| Rode stip | Boven-, ondergrondse, muur- of droge brandkraan | `emergency=fire_hydrant` |
| Blauwe stip | Watertank of zuigpunt | `emergency=water_tank`, `emergency=suction_point` |
| Groen vierkant met hart | AED | `emergency=defibrillator` |
| Blauwe pin | Jouw locatie | – |

Toegevoegde en verwijderde punten verschijnen meteen op de kaart. Zie [Techniek](../technology/#sofort-sichtbar).

## Kaartgebied {#ausschnitt}

De kaart begint rond je locatie. Je kunt ongeveer **200 m** in elke richting bewegen en met twee vingers in- of uitzoomen. Zo leg je alleen vast wat je ter plaatse kunt controleren. Voor andere gebieden kun je [OpenFireMap](https://openfiremap.org/) bekijken.

:::figure map-full spots=close,locate
Kaart op volledig scherm: (1) terug naar de normale weergave, (2) locatie opnieuw ophalen.
:::

## Gegevensstatus {#datenstand}

Berichten bovenaan vertellen wat er gebeurt: de app laadt gegevens, probeert een trage server opnieuw, toont de nieuwste gegevens of waarschuwt dat alleen de laatst geladen gegevens beschikbaar zijn. Bij een netwerkprobleem controleer je de verbinding en tik je op de locatieknop.

In Duitsland, Oostenrijk, Zwitserland, Liechtenstein en Luxemburg gebruikt de app eerst regionale OpenFireMap-gegevens en controleert daarna op recente OSM-wijzigingen. Elders wordt Overpass rechtstreeks bevraagd.

## Kaartstijl {#kartenstil}

In de instellingen kies je OpenFireMap, Standaard, Satelliet of Topo. OpenFireMap is ontworpen voor brandweerwerk en toont onder meer brandkranen, adressen, eenrichtingsverkeer, bruggen en belangrijke gebouwen. De stijl is beschikbaar in DE, AT en CH; elders wordt de standaard OSM-kaart gebruikt. Satellietbeelden zijn handig om een punt nauwkeurig te plaatsen; OpenTopoMap toont reliëf.

## Info en juridische informatie {#info}

:::figure info
Infovenster: appversie, handleiding, meldingen, colofon, privacyverklaring en licentie.
:::

Via **ⓘ** rechtsonder open je documentatie, colofon en privacyverklaring. **Hydranten Jäger is geen hulpmiddel voor noodgevallen.** Gegevens kunnen onvolledig of verouderd zijn.
