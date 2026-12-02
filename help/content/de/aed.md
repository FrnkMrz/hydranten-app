---
title: Defibrillatoren <em>erfassen.</em>
nav: Defibrillatoren
eyebrow: AED
icon: i-heart
summary: Defibrillatoren mit Standort, Zugang und Zeiten eintragen.
description: Öffentlich zugängliche Defibrillatoren (AED) mit Standortbeschreibung, Zugang, Zugangszeiten, Ebene und Betreiber in OpenStreetMap eintragen oder ergänzen.
lead: Kein Wasser, aber genauso wichtig. Ein Defibrillator rettet Leben, wenn man ihn in den ersten Minuten findet. Mit Hydranten Jäger trägst du ihn genauso schnell ein wie einen Hydranten.
order: 6
---

## Neuen Defibrillator erfassen {#neu}

:::steps
1. Mach wie bei einem Hydranten ein Foto, am besten vom Gerät oder vom grünen AED-Schild.
2. Wähle im Formular ganz unten den Typ **Defibrillator**.
3. Die Hydranten-Felder verschwinden. Stattdessen erscheinen die **Defibrillator-Daten**.
4. Ergänze, was du siehst, und tippe auf **HOCHLADEN ZU OSM**.
:::

Hängt der AED in einem Gebäude, setz den Marker auf die Stelle im Gebäude, wo er hängt, nicht auf die Straße davor.

## Die Angaben {#angaben}

:::figure aed spots=where,access,hours
Die Defibrillator-Daten: (1) wo genau das Gerät hängt, (2) wer heran darf, (3) wann.
:::

**Alles ist freiwillig.** Was auf *Keine Angabe* bleibt, wird nicht gespeichert.

| Angabe | Beispiel | OSM-Tag |
| --- | --- | --- |
| **Standortbeschreibung** | „Im Foyer links neben dem Aufzug“. Die Knöpfe *Eingang*, *Foyer*, *Empfang*, *Treppenhaus* helfen beim Schreiben. | `defibrillator:location` |
| **Zugang** | *Öffentlich zugänglich*, *Für Kunden*, *Privat* | `access` |
| **Zugangszeiten** | *Rund um die Uhr (24/7)* oder *Zu bestimmten Zeiten*, z. B. `Mo-Fr 08:00-18:00` | `opening_hours` |
| **Drinnen / Draußen** | Hängt das Gerät im Gebäude oder außen an der Wand? | `indoor` |
| **Ebene** | Nur bei *Drinnen*: `0` = Erdgeschoss, `-1` = Keller, `1` = erster Stock | `level` |
| **Betreiber** | Wer das Gerät betreibt, z. B. die Gemeinde oder eine Firma | `operator` |
| **Telefon** | Nur eine Nummer, die am Gerät oder auf dem Schild steht. Keine Privatnummern. | `phone` |
| **Notiz für andere Mapper** | Hinweise, die nicht in die anderen Felder passen | `description` |
| **Kennzeichnung / Referenz** | Gerätenummer, wenn eine dransteht | `ref` |

Unter **„Das wird gespeichert“** zeigt dir die App vor dem Hochladen genau, welche Angaben neu dazukommen und welche sich ändern.

## Bestehenden AED ergänzen {#ergaenzen}

Grüne Symbole auf der Karte sind Defibrillatoren, die schon in OpenStreetMap stehen. Tippe darauf, um sie zu prüfen und zu ergänzen.

:::note Die App löscht nichts
Bei Defibrillatoren gilt eine strenge Regel: Die App **ergänzt und korrigiert nur**. Ein leeres Feld löscht nie etwas, das schon in OpenStreetMap steht. Was die App nicht bearbeiten kann, zeigt sie mit dem Hinweis *„Kann hier nicht bearbeitet werden und bleibt unverändert.“* Willst du eine Angabe wirklich entfernen, mach das direkt in OpenStreetMap.
:::

## Was du nicht eintragen solltest {#nicht}

- **Zugangscodes** für Schränke oder Kästen. Die App fragt sie bewusst nicht ab. Sie gehören nicht in eine öffentliche Datenbank.
- **Private Telefonnummern** oder Namen von Personen.
- Geräte in **privaten Räumen**, die niemand von außen erreichen kann. Ausnahme: Du kennst den Zugang und trägst ihn ehrlich als *Privat* ein.

## Wer nutzt die Daten? {#nutzung}

Defibrillatoren aus OpenStreetMap erscheinen in Karten und Apps, z. B. auf [OpenFireMap](https://openfiremap.org/) und in Ersthelfer-Projekten. Je genauer die Standortbeschreibung und die Zeiten, desto schneller findet jemand im Notfall das Gerät.
