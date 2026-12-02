---
title: Hoe het <em>technisch werkt.</em>
nav: Techniek
eyebrow: Achter de schermen
icon: i-code
topnav: yes
summary: Gegevensbronnen, 3-meterberekening, OAuth, upload en beveiliging.
description: Hoe de browserapp werkt, waar brandkraangegevens vandaan komen en hoe aanmelden, uploaden en privacy zijn geregeld.
lead: Voor wie wil weten wat er gebeurt wanneer je tikt. Alles werkt in je browser; gegevens gaan rechtstreeks naar OpenStreetMap.
order: 9
---

## In het kort {#ueberblick}

:::diagram architecture
De app werkt in de browser en verbindt rechtstreeks met OpenStreetMap, gegevensbronnen en kaartservers. Er is geen eigen server die gebruikersgegevens bewaart.
:::

Geen eigen backend: hydrantenjaeger.de levert statische bestanden via GitHub Pages. De broncode is open source onder de MIT-licentie.

## De webapp {#web-app}

JavaScript en Vite vormen de app; Leaflet verzorgt de kaart, Workbox slaat appbestanden op, geolib berekent de 3-meterafstand, en MapLibre tekent de vectorbasemap. Kaarttegels en brandkraangegevens vereisen een verbinding.

## Waar komen de gegevens vandaan? {#daten-laden}

:::diagram loading
Eerst de snelle regionale dataset, daarna live updates van Overpass. Buiten het gebied vraagt de app Overpass rechtstreeks.
:::

Bij zoomniveau 14 en hoger laadt de app punten met `emergency=fire_hydrant`, `water_tank`, `suction_point` en `defibrillator`. In DE, AT, CH, LI en LU gebruikt ze PMTiles van de [OpenFireMap-pipeline](https://openfiremap.org/), daarna vraagt ze Overpass alleen om nieuwere punten. Elders wordt Overpass rechtstreeks gebruikt. Bij overbelasting probeert de app vier servers na elkaar. Gebieden worden maximaal drie minuten gecachet.

## De OpenFireMap-basemap {#grundkarte}

De standaard vectorkaart gebruikt PMTiles en MapLibre. Ze toont onder meer huisnummers, eenrichtingsverkeer, bruggen en belangrijke gebouwen. Beschikbaar in DE, AT en CH; anders blijft de standaard OpenStreetMap-kaart zichtbaar.

## Meteen zichtbaar {#sofort-sichtbar}

De app bewaart nieuwe, gewijzigde en verwijderde punten tijdelijk in browseropslag en tekent ze direct op de kaart. Zo zie je je wijziging voordat de databronnen zijn bijgewerkt.

## De 3-meterafstand {#versatz}

:::diagram offset
Vanaf de GPS-positie gaat de app 3 meter in de kijkrichting en zet daar de markering.
:::

Bij de sluiter gebruikt de app een verse GPS-positie (hoogstens 20 seconden oud, nauwkeurigheid 40 m). Ze gebruikt de GPS-richting of anders het kompas. Met geolib wordt de positie op de aardellipsoïde berekend. Zonder richting blijft de markering op de GPS-positie. Verplaatsen kan daarna slechts ongeveer 200 meter.

## Aanmelden met OAuth 2.0 en PKCE {#anmeldung}

:::steps
1. De app maakt een willekeurige codeverificator, SHA-256-uitdaging en state.
2. Ze vraagt op OpenStreetMap de rechten `read_prefs` en `write_api` aan.
3. Je logt **op OpenStreetMap** in; de app ziet je wachtwoord niet.
4. De app controleert de teruggestuurde state en wisselt de eenmalige code in voor een token.
5. Het token wordt lokaal bewaard en automatisch vernieuwd.
:::

## Uploaden naar OpenStreetMap {#hochladen}

:::diagram upload
Elke upload opent een changeset, schrijft één punt en sluit de changeset.
:::

Via OSM API 0.6 opent de app een changeset, maakt of wijzigt of verwijdert een punt en sluit de changeset. Bij een conflict overschrijft ze niets. Alleen gewijzigde tags worden bewaard; posities op een OSM-lijn kunnen niet zomaar worden verplaatst.

## Welke tags worden geschreven {#tags}

Brandkranen gebruiken `emergency=fire_hydrant` met het passende type; tanks `emergency=water_tank`, zuigpunten `emergency=suction_point` en AED's `emergency=defibrillator`. Details zoals ligging, diameter, bron, nummer en notitie worden alleen toegevoegd als je ze invult. AED-tags worden nooit verwijderd. Zie ook [taginfo](/taginfo.json).

## Foto en EXIF {#foto}

De foto blijft als blob in het geheugen en wordt nooit verzonden. Een opgeslagen kopie kan met `piexifjs` de GPS-positie in EXIF krijgen.

## Rang {#rang}

Overpass telt brandkranen, zuigpunten en tanks die het laatst door jouw OSM-gebruikersnaam zijn bewerkt. Het resultaat wordt een uur bewaard.

## Beveiliging {#sicherheit}

De Content Security Policy beperkt scripts en verbindingen tot toegestane diensten. Er zijn geen externe scripts, tracking, advertenties of cookies. OSM-tekst wordt veilig als tekst weergegeven. Kwetsbaarheden in afhankelijkheden worden gecontroleerd met `npm audit`. Meld beveiligingsproblemen privé via [info@openfiremap.org](mailto:info@openfiremap.org).

## Privacy, technisch {#datenschutz}

Kaart- en gegevensdiensten zien je IP-adres en kaartgebied; Nominatim krijgt bij upload de brandkraanpositie; OpenStreetMap ontvangt het token en de bewerkingen. Op je telefoon bewaart de app token, naam, taal, kaartstijl, positie en caches. Foto's worden niet bewaard of verzonden. Zie het [privacybeleid](/datenschutz/#nl).

## Kwaliteit en publicatie {#qualitaet}

GitHub Actions voert lint-, beveiligings-, vertaal-, unit-, integratie- en mobiele E2E-controles uit en bouwt de app. Alleen na succesvolle controles wordt de versie op GitHub Pages gepubliceerd.

## Deze documentatie {#doku}

De pagina's worden uit Markdown in `help/` opgebouwd. Playwright maakt automatisch schermafbeeldingen op telefoonformaat met gesimuleerde GPS, kompas, camera en login. Er wordt niets geüpload.

## Links {#links}

- [Broncode op GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)
- [OSM-wiki: brandkranen](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM-wiki: AED's](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 bij OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
