---
title: How it works <em>technically.</em>
nav: Technology
eyebrow: Under the hood
icon: i-code
topnav: yes
summary: Data sources, the 3-meter calculation, OAuth, upload, security.
description: How Hydranten Jäger is built – a web app without its own server, hydrant data from OpenFireMap and Overpass, the 3-meter offset, OAuth 2.0 with PKCE, uploading to OpenStreetMap, security and privacy.
lead: For everyone who wants to know what happens when you tap. In short, everything runs in your browser. Data is saved straight to OpenStreetMap; there is no server of our own holding your data.
order: 9
---

## At a glance {#ueberblick}

:::diagram architecture
The app runs entirely in the browser. It talks directly to OpenStreetMap, the data sources for the map and the map tile servers. There is no Hydranten Jäger server holding user data.
:::

- **No backend of its own.** hydrantenjaeger.de only serves static files (GitHub Pages). Everything else happens in your browser.
- **The data belongs to OpenStreetMap.** What you enter goes straight into the free world map, under the [Open Database License](https://www.openstreetmap.org/copyright).
- **Open.** The complete code is on [GitHub](https://github.com/FrnkMrz/hydranten-app) (MIT licence).

## The web app {#web-app}

| Building block | What for |
| --- | --- |
| **Vanilla JavaScript** (ES modules) | The whole app, without a framework. Small and quick to load. |
| **Vite** | Development server and production build. |
| **Tailwind CSS** | Styling. |
| **Leaflet** | The maps on the home screen and in the form. |
| **vite-plugin-pwa / Workbox** | Service worker: app files available offline, update notice. |
| **geolib** | Geodesic calculation of the 3-meter offset. |
| **piexifjs** | Writing the GPS position into the image data (EXIF) of the saved photo. |
| **pmtiles** and vector tiles | Reading the country hydrant datasets and the OpenFireMap map. |
| **MapLibre GL** | Drawing the OpenFireMap basemap as a vector map (WebGL). |

The app is a **progressive web app**. The service worker stores the app itself (HTML, JavaScript, CSS, icons) so it starts quickly. Map tiles and hydrant data need a connection. Once an hour the app looks for a new version and then asks before reloading, so an entry you have started is never lost.

## Where the hydrants come from {#daten-laden}

:::diagram loading
First the fast dataset of the country, then the live update from Overpass. Outside the covered countries the app asks Overpass directly.
:::

The app loads all points tagged `emergency=fire_hydrant`, `water_tank`, `suction_point` and `defibrillator` in the visible map area, from zoom level 14.

:::steps
1. **Country dataset:** the [OpenFireMap pipeline](https://openfiremap.org/) (`pipeline.openfiremap.org`) generates PMTiles files from OpenStreetMap: one for Germany, Austria, Switzerland, Liechtenstein and Luxembourg (every night) and one each for the other countries of Europe and for Japan, Taiwan and Malaysia with Singapore and Brunei (mostly once a week). Russia, Ukraine, Belarus and Turkey are not included. A list (`eu/regions.json`) says which country files exist. The app only takes the file of the country the area lies in. At a border it reads both countries and merges the points. If one of the countries is missing, step 3 applies. The app uses HTTP range requests to load only the tiles it needs, so the map fills within a few hundred milliseconds.
2. **Live update:** the app then asks Overpass only for points **newer** than the dataset (`newer:`). With two countries the older date counts. These points replace the old ones. If the update fails, the dataset stays visible. If a country dataset is older than ten days, the app loads the whole area from Overpass instead.
3. **Overpass direct:** outside the covered countries, or if a dataset can’t be reached, all points come from Overpass.
:::

**Resilience with Overpass.** The public Overpass servers are often busy. The app therefore cycles through four instances: `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` and `overpass.kumi.systems`. On network errors, timeouts (12 s per request), overload (429, 5xx) or other HTTP errors, the next one takes over. A server that has just throttled pauses for 30 to 90 seconds. Only on HTTP 400 does the app stop at once, because a malformed query fails on every server.

**Cache.** The app keeps areas it has already loaded (up to twelve) in memory for three minutes, so small map movements don’t trigger a new request.

## The OpenFireMap basemap {#grundkarte}

The default map style *OpenFireMap* is a vector map. For it the app loads a PMTiles file from `pipeline.openfiremap.org`, again only for the parts currently in view, and draws it with MapLibre on top of the normal OpenStreetMap map. The style is designed for emergency work: calm areas without red, house numbers readable early, one-way arrows, bridges, tunnels, level crossings and buildings that matter in an emergency.

The map is available for Germany, Austria and Switzerland. Outside that area, or if the file, a range request or WebGL fails, the OpenStreetMap map underneath simply stays visible. The hydrants are independent of this; they always sit on top of the map as their own points.

## Visible at once {#sofort-sichtbar}

After an upload it takes a while until Overpass and the country dataset know about the change. So that you still see your hydrant straight away, the app remembers new, changed and deleted points in browser storage (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). When drawing the map it lays this list over the loaded data. This technique is called an **optimistic UI**.

## The 3-meter offset {#versatz}

:::diagram offset
The starting point is the GPS position. The app goes 3 meters in the facing direction and places the marker there.
:::

1. **Position:** when you press the shutter, the app gets a fresh high-accuracy position (`enableHighAccuracy`). It only accepts it if it is at most 20 seconds old and accurate to 40 meters.
2. **Direction:** if GPS provides a direction of travel, the app uses it. Otherwise it uses the compass: `deviceorientationabsolute` on Android, `webkitCompassHeading` on the iPhone. A low-pass filter (factor 0.15) smooths out jittery readings.
3. **Calculation:** using `computeDestinationPoint` from geolib, the app calculates the point 3 meters away in that direction, on the Earth’s ellipsoid rather than a flat map.
4. **No direction:** the marker stays on the GPS position.

Afterwards the marker can only be moved about 200 meters (±0.002°) from the position, so no entries from afar end up in OpenStreetMap.

## Signing in with OAuth 2.0 and PKCE {#anmeldung}

The app signs you in using the **OAuth 2.0 authorization code flow with PKCE** standard, the recommended method for apps without their own server:

:::steps
1. The app creates a random **code verifier** and derives the **code challenge** from it with SHA-256, plus a random **state** against forged responses.
2. It sends you to `openstreetmap.org/oauth2/authorize`, asking for the rights `read_prefs` (read your name) and `write_api` (change map data).
3. You sign in **on OpenStreetMap**. The app never sees your password.
4. OpenStreetMap sends you back with a one-time code. The app checks the state and exchanges the code, together with the verifier, for an access token.
5. The token lives in your phone’s browser storage (`osm-auth`) and is renewed automatically before it expires.
:::

The app’s client ID is public. With PKCE that is intended and not a secret.

## Uploading to OpenStreetMap {#hochladen}

:::diagram upload
Every upload is its own small changeset: open it, write one point, close it.
:::

Every change goes through the OSM API 0.6 in three steps:

1. **Open a changeset** (`PUT /changeset/create`) with the tags `created_by=Hydranten Jäger v<version>`, `comment` (e.g. *“Adding Hydrant in Nürnberg via Hydranten Jäger”*) and `locale`. The place name in the comment comes from a reverse lookup at **Nominatim** beforehand.
2. **Write the point:** `PUT /node/create` for new hydrants. When editing, `PUT /node/<id>` with the version number the app read when opening it. When deleting, `DELETE /node/<id>`.
3. **Close the changeset** (`PUT /changeset/<id>/close`).

When editing, the app writes only the tags you changed. If someone has changed the point in the meantime (version mismatch, **409 Conflict**), the app overwrites nothing. It loads the current version, shows what has changed since loading and you decide: keep your draft or reload. Moving a point is only possible if the OSM API confirms it belongs to no way. If that is unclear, the position stays locked. All values are escaped for XML before sending. The app validates node and changeset IDs before putting them into an address.

## Which tags are written {#tags}

| Type in the app | Tags |
| --- | --- |
| Pillar | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Underground | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| Wall hydrant | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| Dry hydrant | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Cistern / tank | `emergency=water_tank` |
| Suction point | `emergency=suction_point` |
| Defibrillator | `emergency=defibrillator` |

Depending on type and input, these are added:

| Detail | Tag | Values |
| --- | --- | --- |
| Location | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Diameter | `fire_hydrant:diameter` | millimeters, e.g. `100` |
| Volume (cistern) | `water_tank:volume` | e.g. `100 m3` |
| Number | `ref` | free text |
| Water source | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Sign (underground) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Note | `note` | free text |
| AED details | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | see [Defibrillators](../aed/#angaben) |

When editing, the app saves only the tags you changed. All other tags on the point stay unchanged. If a type change drops tags, the app shows them first. For defibrillators the app never deletes tags. The tags the app uses are also listed in machine-readable form in the [taginfo file](/taginfo.json).

## Photo and EXIF {#foto}

The photo is taken from the camera image in a `<canvas>` and stays in memory as a blob. It is never transmitted. If you save a copy, `piexifjs` writes the hydrant’s position into the JPEG as GPS EXIF. On a phone the app hands it to the share menu (Web Share API); on a computer a download starts.

## Rank {#rang}

For your rank the app asks Overpass how many points tagged `emergency=fire_hydrant`, `suction_point` or `water_tank` were last edited by your OSM name (`node(user:"…")` with `out count`). This is a worldwide query without a map area. The app uses the same four servers for it and waits up to 50 seconds. It keeps the result for one hour.

## Security {#sicherheit}

- **Content Security Policy:** the app may only load scripts from its own address and only talk to services listed explicitly (OpenStreetMap, Overpass, Nominatim, the OpenFireMap pipeline, map tiles). Inline scripts, plugins and frames are blocked.
- **No third-party scripts**, no tracking, no ads, no cookies.
- **Data from OpenStreetMap is untrusted text.** Names and tags only get into the page escaped or as `textContent`, never as HTML.
- **Referrer policy** `strict-origin`: other services learn at most that a request comes from hydrantenjaeger.de, not from which page.
- **Dependencies:** CI checks for known vulnerabilities with `npm audit` on every build.

Found a security issue? Please don’t report it publicly; write to [info@openfiremap.org](mailto:info@openfiremap.org).

## Privacy, technically {#datenschutz}

| Where to | What | When |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | IP address (host’s server log) | When opening the app and the docs |
| Map tiles: OpenStreetMap, Esri, OpenTopoMap | IP address, map area | When showing the map, depending on map style |
| OpenFireMap pipeline | IP address, map area | When loading hydrants in almost all of Europe, Japan, Taiwan, Malaysia, Singapore and Brunei and the OpenFireMap map in DE, AT, CH |
| Overpass servers | IP address, map area, your OSM name for the rank | When loading hydrants, for the rank |
| Nominatim | IP address, hydrant position | When uploading (place name for the comment) |
| OpenStreetMap | Token, hydrant data, position | When signing in, uploading, editing, deleting |

On your phone the app stores in `localStorage`: the token (`osm-auth`), your OSM name and profile picture, language, map style, your last position, the lists for instant display and the cached rank count. The photo and your camera images are never stored or transmitted. The legally binding text is the [privacy policy](/datenschutz/#en).

These docs themselves load nothing from other servers: no fonts, no scripts, no analytics.

## Quality and delivery {#qualitaet}

Every change to the code goes through a GitHub Actions pipeline:

1. **Lint** with ESLint and a **security check** of the dependencies.
2. **Translations:** all 15 languages must have every text. German and English are mandatory.
3. **Unit and integration tests** with Vitest: tag logic, sign-in, Overpass failover, security rules, privacy pages.
4. **Production build**, including these docs.
5. **Mobile end-to-end tests** with Playwright on a simulated Pixel 5 and iPhone 12: adding and editing a hydrant, sign-in, map, legal pages.

Only when everything is green does the new version go live on GitHub Pages.

## These docs {#doku}

The docs are generated from Markdown files in the project’s `help/` folder. A Playwright script takes the screenshots automatically from the real app, in phone format, with simulated GPS, compass, camera and sign-in. It also measures where the buttons are, so the numbers in the pictures stay right after the interface changes. Nothing is uploaded in the process.

## Links {#links}

- [Source code on GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): the map for the data
- [OSM wiki: fire hydrants](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM wiki: defibrillators](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 on OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
