---
title: Die <em>Karte.</em>
nav: Die Karte
eyebrow: Startbildschirm
icon: i-map
summary: Symbole, Datenstand, Kartenstil und was die Knöpfe tun.
description: Was du auf dem Startbildschirm siehst – Hydranten, Löschwasserstellen und Defibrillatoren, dein Standort, der Datenstand und der Kartenstil.
lead: Der Startbildschirm zeigt dir, was rund um dich schon erfasst ist. So erkennst du auf einen Blick, wo noch ein Hydrant fehlt.
order: 2
---

## Überblick {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Der Startbildschirm: oben die Karte mit deiner Umgebung, unten die vier Schritte und der Knopf zum Starten.
:::

1. **Hydrant:** ein roter Punkt. Antippen öffnet die Daten zum Prüfen und Bearbeiten.
2. **Defibrillator:** ein grünes Symbol mit Herz.
3. **Du:** der blaue Pin ist deine aktuelle GPS-Position.
4. **Karte vergrößern:** schaltet die Karte auf Vollbild.
5. **Standort:** holt eine frische GPS-Position und zentriert die Karte auf dich.
6. **STARTEN:** öffnet die Kamera, um einen neuen Hydranten zu erfassen.
7. **Sprache:** 15 Sprachen. Die Wahl bleibt gespeichert.
8. **Konto:** zeigt *OSM Login* oder deinen OSM-Namen und führt zu den Einstellungen.
9. **Info:** Version, Link zu dieser Doku, Impressum und Datenschutz.

## Was die Symbole bedeuten {#symbole}

| Symbol | Bedeutung | OSM-Tag |
| --- | --- | --- |
| Roter Punkt | Hydrant: Überflur, Unterflur, Wand- oder Trockenhydrant | `emergency=fire_hydrant` |
| Blauer Punkt | Zisterne oder Saugstelle | `emergency=water_tank`, `emergency=suction_point` |
| Grünes Quadrat mit Herz | Defibrillator (AED) | `emergency=defibrillator` |
| Blauer Pin | Dein Standort | – |

Hast du gerade etwas hochgeladen oder gelöscht, zeigt die Karte es sofort. Das gilt auch, wenn die Datenquellen die Änderung noch nicht kennen. Mehr dazu unter [Technik](../technology/#sofort-sichtbar).

## Dein Ausschnitt {#ausschnitt}

Die Karte startet nah an deinem Standort, damit du jeden Hydranten einzeln siehst. Verschieben kannst du sie rund **200 Meter** in jede Richtung. Mit zwei Fingern zoomst du hinein und heraus.

Die Grenze ist Absicht. Erfassen sollst du nur, was du vor Ort siehst, nicht Hydranten am anderen Ende der Stadt. Willst du woanders schauen, nimm [OpenFireMap](https://openfiremap.org/). Sie zeigt dieselben Daten weltweit.

:::figure map-full spots=close,locate
Vollbild-Karte: (1) zurück zur normalen Ansicht, (2) Standort neu holen.
:::

## Datenstand {#datenstand}

Beim Laden zeigt oben ein kleiner Hinweis, was gerade passiert:

- *„Kartendaten werden geladen …“*: Die App fragt die Hydranten in deinem Ausschnitt ab.
- *„Der Datenabruf dauert länger“*: Die Server sind langsam. Die App versucht es weiter und wechselt bei Bedarf den Server.
- *„Kartendaten sind aktuell“*: Alles da. Der Hinweis verschwindet nach kurzer Zeit.
- *„Vorhandene Daten – Aktualisierung fehlgeschlagen“*: Du siehst die zuletzt geladenen Punkte. Neue Änderungen fehlen eventuell.
- *„Kartendaten derzeit nicht verfügbar“*: Keine Verbindung zu einer Datenquelle. Prüfe dein Netz und tippe auf den Standort-Knopf.

In fast ganz Europa sowie in Japan, Taiwan, Malaysia, Singapur und Brunei kommen die Hydranten aus schnellen Datensätzen von OpenFireMap, einem je Land. Was danach in OpenStreetMap geändert wurde, gleicht die App live ab. Überall sonst fragt sie direkt bei OpenStreetMap (Overpass) an. Nicht dabei sind zum Beispiel Russland, die Ukraine, Belarus, die Türkei, Nord- und Südamerika und Afrika. Die Einzelheiten stehen auf der Seite [Technik](../technology/#daten-laden).

## Kartenstil {#kartenstil}

In den Einstellungen wählst du zwischen vier Hintergründen:

- **OpenFireMap** (Voreinstellung): unser eigener Kartenstil für die Feuerwehr, gebaut aus OpenStreetMap-Daten. Ruhige Flächen ohne Rot, damit Hydranten und Wachen herausstechen. Dazu früh lesbare Hausnummern, Einbahnpfeile, Brücken und Tunnel, Bahnübergänge und einsatzwichtige Gebäude wie Kliniken, Schulen, Kitas und Pflegeheime. Er steht in Deutschland, Österreich und der Schweiz zur Verfügung. Anderswo zeigt die App automatisch die normale OpenStreetMap-Karte.
- **Standard:** die normale OpenStreetMap-Karte, überall auf der Welt.
- **Satellit:** Luftbild von Esri. Gut, um einen Hydranten am Gehwegrand oder auf einer Wiese genau zu setzen.
- **Topo:** OpenTopoMap mit Höhenlinien. Gut für Saugstellen und Zisternen draußen in der Landschaft.

Der Stil gilt für die Karte auf dem Startbildschirm und im Formular. Ein Wechsel wirkt sofort, auch auf eine schon geöffnete Karte.

## Info und Rechtliches {#info}

:::figure info
Der Info-Dialog: App-Version, Link zur Anleitung, Hinweis zur Nutzung, Impressum, Datenschutzerklärung und Lizenzen.
:::

Über das **ⓘ** unten rechts erreichst du jederzeit diese Doku, das Impressum und die Datenschutzerklärung. Dort steht auch der wichtigste Hinweis: **Hydranten Jäger ist kein Einsatzmittel.** Die Daten können unvollständig oder veraltet sein.
