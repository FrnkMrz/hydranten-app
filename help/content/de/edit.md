---
title: Prüfen und <em>korrigieren.</em>
nav: Prüfen & bearbeiten
eyebrow: Vorhandene Hydranten
icon: i-check-circle
summary: Vorhandene Hydranten korrigieren und richtig löschen.
description: Hydranten, die schon in OpenStreetMap stehen, vor Ort prüfen, Typ, Lage und Position korrigieren und nur wirklich verschwundene Hydranten löschen.
lead: Viele Hydranten sind schon erfasst, aber nicht immer richtig. Wer sie vor Ort prüft und korrigiert, hilft der Feuerwehr oft mehr als mit einem neuen Eintrag.
order: 5
---

## Hydrant öffnen {#oeffnen}

:::steps
1. Geh zu einem Hydranten, der auf der Karte als roter oder blauer Punkt erscheint.
2. **Tippe auf den Punkt.** Die App lädt die aktuellen Daten direkt von OpenStreetMap.
3. Das Formular **„Objekt bearbeiten“** öffnet sich mit allen gespeicherten Angaben.
:::

Zum Bearbeiten musst du angemeldet sein. Ein Foto brauchst du dafür nicht.

## Was du ändern kannst {#aendern}

:::figure edit spots=marker,type,position,update
Ein Hydrant im Bearbeiten-Modus: (1) Position, (2) Typ, (3) Lage, (4) speichern.
:::

1. **Position:** Marker ziehen oder auf die Karte tippen, wenn der Punkt nicht genau stimmt.
2. **Typ:** z. B. von *Überflur* auf *Unterflur*, wenn er falsch erfasst ist.
3. **Lage und Details:** Lage, Durchmesser, Nummer, Wasserquelle, Hinweisschild und Notiz. Das Feld *Lage* steht unter dem Typ, die übrigen weiter unten.
4. **Speichern:** Sobald du etwas änderst, heißt der Knopf unten **OSM Aktualisieren**. Ohne Änderung steht dort **Zurück**.

Felder, die das Formular nicht kennt, bleiben unberührt. Hat jemand in OpenStreetMap z. B. `operator` oder `survey:date` eingetragen, bleibt das erhalten.

:::note Punkt lässt sich nicht verschieben?
Manche Hydranten sind Teil einer Linie in OpenStreetMap, z. B. einer Gebäudewand oder eines Zauns. Ihre Position ist in der App gesperrt, damit die Linie nicht verbogen wird. Typ und Details kannst du trotzdem ändern. Die Position korrigierst du in so einem Fall mit einem OSM-Editor wie [iD](https://www.openstreetmap.org/edit).
:::

### Wenn jemand schneller war {#konflikt}

Hat jemand denselben Hydranten bearbeitet, während du das Formular offen hattest, meldet die App *„Konflikt! Jemand hat den Hydranten gerade bearbeitet.“* Nichts wird überschrieben. Geh zurück zur Karte, öffne den Hydranten neu und trage deine Änderung noch einmal ein.

## Löschen {#loeschen}

:::figure edit-delete spots=delete
Ganz unten im Formular: Löschen. Die App fragt vorher noch einmal nach.
:::

Ganz unten im Formular steht **Löschen**. Die App fragt *„Hydrant wirklich löschen?“*. Erst nach dem Bestätigen wird der Punkt aus OpenStreetMap entfernt.

:::warn Nur löschen, wenn er wirklich weg ist
Lösche einen Hydranten nur, wenn du **vor Ort** sicher bist, dass es ihn nicht mehr gibt. Ein Unterflurhydrant unter einem Auto oder unter Laub ist nicht weg. Im Zweifel: stehen lassen und eine **Notiz** eintragen, z. B. „Am 12.10. nicht gefunden, evtl. zugeteert“.
:::

Steht der Hydrant nur an der falschen Stelle, verschiebst du ihn statt ihn zu löschen und neu anzulegen. So bleibt seine Geschichte in OpenStreetMap erhalten.

## Woran du einen guten Eintrag erkennst {#qualitaet}

Ein Hydrant ist gut erfasst, wenn

- der Punkt **genau** auf dem Hydranten liegt (bei Unterflur: auf dem Deckel),
- der **Typ** stimmt,
- bei Unterflur das **Hinweisschild** angegeben ist,
- der **Durchmesser** vom Schild abgelesen ist, nicht geschätzt.

Fehlt etwas davon, ist das ein guter Grund für einen Abstecher.
