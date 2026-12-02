---
title: Erste <em>Schritte.</em>
nav: Erste Schritte
eyebrow: Start
icon: i-user
topnav: yes
summary: Konto anlegen, App installieren, Freigaben erteilen, anmelden.
description: OSM-Konto anlegen, Hydranten Jäger auf den Home-Bildschirm legen, Standort, Kompass und Kamera freigeben und mit OpenStreetMap verbinden.
lead: In fünf Minuten startklar. Du brauchst nur dein Handy und ein kostenloses OpenStreetMap-Konto. Installieren musst du nichts.
order: 1
---

## Was du brauchst {#voraussetzungen}

- **Ein Smartphone** mit GPS, Kompass und Kamera. Jedes aktuelle iPhone oder Android-Handy reicht.
- **Einen aktuellen Browser:** Safari auf dem iPhone, Chrome, Firefox, Edge oder Samsung Internet auf Android.
- **Ein OpenStreetMap-Konto.** Es ist kostenlos, und deine Einträge erscheinen später unter diesem Namen.
- **Mobile Daten oder WLAN.** Ohne Verbindung lädt die Karte keine Hydranten und der Upload klappt nicht.

Am Computer läuft die App auch. Gedacht ist sie aber für unterwegs: Du stehst vor dem Hydranten, machst ein Foto und lädst hoch.

## OSM-Konto anlegen {#osm-konto}

Hast du schon ein Konto bei OpenStreetMap? Dann überspring diesen Abschnitt.

:::steps
1. Öffne [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Wähle einen **Benutzernamen**. Er ist öffentlich und steht später an jeder deiner Änderungen.
3. Bestätige die E-Mail, die OpenStreetMap dir schickt.
4. Fertig. Mehr musst du bei OpenStreetMap nicht einstellen.
:::

:::tip Welcher Name?
Nimm einen Namen, mit dem du leben kannst. Alle Änderungen in OpenStreetMap sind öffentlich einsehbar, auch für die Feuerwehr in deinem Ort.
:::

## App auf den Home-Bildschirm legen {#installieren}

Hydranten Jäger ist eine Web-App (PWA). Du öffnest einfach [hydrantenjaeger.de](/) im Browser. Auf dem Home-Bildschirm startet sie danach wie eine normale App: im Vollbild, ohne Adressleiste und schneller.

### iPhone und iPad (Safari) {#ios}

:::steps
1. Öffne **hydrantenjaeger.de** in Safari.
2. Tippe unten auf **Teilen** (das Quadrat mit dem Pfeil nach oben).
3. Wähle **Zum Home-Bildschirm** und bestätige mit **Hinzufügen**.
:::

### Android (Chrome) {#android}

:::steps
1. Öffne **hydrantenjaeger.de** in Chrome.
2. Tippe oben rechts auf das Menü **⋮**.
3. Wähle **App installieren** oder **Zum Startbildschirm hinzufügen**.
:::

:::note Updates kommen von selbst
Gibt es eine neue Version, zeigt die App den Hinweis *„Eine neue App-Version ist verfügbar.“* Tippe auf **Jetzt aktualisieren**. Die App fragt vorher, damit kein angefangener Eintrag verloren geht.
:::

## Standort, Kompass und Kamera erlauben {#freigaben}

Beim ersten Tippen auf **STARTEN** fragt dein Handy nach drei Freigaben. Ohne sie geht es nicht:

| Freigabe | Wofür | Wenn sie fehlt |
| --- | --- | --- |
| **Standort** | Wo du stehst. Daraus berechnet die App die Position des Hydranten. | Die App meldet *„GPS nicht verfügbar“*. |
| **Bewegung & Ausrichtung** (nur iPhone) | Kompass: in welche Richtung du schaust. | Der Marker landet auf deinem Standort statt 3&nbsp;m davor. |
| **Kamera** | Kontrollfoto des Hydranten. | Die App zeigt *„Kamera nicht verfügbar“*. |

Hast du eine Freigabe aus Versehen abgelehnt, erlaubst du sie in den Einstellungen deines Handys neu:

- **iPhone:** Einstellungen › Apps › Safari › Einstellungen für Websites › Kamera bzw. Standort. Prüfe außerdem unter Datenschutz & Sicherheit › Ortungsdienste, dass *Safari-Websites* den Standort nutzen dürfen. Den Kompass fragt die App beim nächsten Tippen auf STARTEN neu an.
- **Android:** In Chrome auf das Symbol links neben der Adresse tippen › Berechtigungen › Standort und Kamera erlauben.

:::tip Standort genau?
Schalte in den Systemeinstellungen die **genaue Position** ein (iPhone: „Genauer Standort“, Android: „Standortgenauigkeit verbessern“). Die App nimmt nur Positionen an, die auf mindestens 40&nbsp;Meter genau sind.
:::

## Mit OpenStreetMap verbinden {#anmelden}

Ohne Anmeldung kannst du dir die Karte ansehen. Zum Hochladen brauchst du die Verbindung zu deinem OSM-Konto.

:::steps
1. Tippe auf dem Startbildschirm unten auf **OSM Login**. Die Einstellungen öffnen sich.
2. Tippe auf **Verbinden mit OSM**.
3. Du landest auf der Seite von OpenStreetMap. Melde dich dort an und erlaube Hydranten Jäger den Zugriff.
4. Die App öffnet sich wieder und zeigt deinen OSM-Namen. Fertig.
:::

:::figure settings spots=account,history,style
Die Einstellungen nach der Anmeldung: (1) dein OSM-Konto, (2) der Verlauf deiner Änderungen, (3) der Kartenstil. Darunter folgt dein Dienstgrad.
:::

Dein Passwort gibst du nur bei OpenStreetMap selbst ein, nie in der App. Die App erhält ein Zugriffs-Token mit genau zwei Rechten: deinen Namen lesen und Kartendaten ändern. Es bleibt auf deinem Handy und wird automatisch erneuert. Wie das technisch abläuft, steht auf der Seite [Technik](../technology/#anmeldung).

## Bereit {#bereit}

Das war's. Weiter geht es mit der [Karte](../map/) oder direkt mit dem [ersten Hydranten](../capture/).
