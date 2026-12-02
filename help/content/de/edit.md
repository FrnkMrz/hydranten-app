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

:::figure edit spots=marker,way,change
Ein Hydrant im Bearbeiten-Modus: (1) gespeicherte Position, (2) ob die Position geändert werden darf, (3) Position ändern.
:::

Beim Bearbeiten öffnet die App eine große Karte. Der Marker zeigt die Position, die in OpenStreetMap gespeichert ist. Er lässt sich hier absichtlich **nicht** einfach verschieben, damit ein Wisch auf dem Handy nicht aus Versehen einen Hydranten versetzt.

### Position ändern {#position}

:::steps
1. Tippe auf **Position ändern**. Die Karte füllt den ganzen Bildschirm, in der Mitte erscheint ein **Fadenkreuz**.
2. Verschiebe die Karte, bis das Fadenkreuz genau auf dem Hydranten liegt.
3. Tippe auf **Position übernehmen**. Mit **Ursprüngliche Position** springst du zurück zum alten Punkt, mit **Abbrechen** bleibt alles, wie es war.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Position ändern: (1) Fadenkreuz, (2) zurück zur gespeicherten Position, (3) abbrechen, (4) neue Position übernehmen.
:::

Unten links auf der Karte steht, ob du die Position ändern darfst:

- *„Positionsänderung möglich“*: Der Hydrant ist ein einzelner Punkt.
- *„Positionsänderung gesperrt: Objekt liegt in einem Weg“*: Der Hydrant ist Teil einer Linie in OpenStreetMap, z. B. einer Gebäudewand oder eines Zauns. Würde die App ihn verschieben, würde die Linie verbogen. Die Position korrigierst du in so einem Fall mit einem OSM-Editor wie [iD](https://www.openstreetmap.org/edit).
- *„Wegzugehörigkeit unklar“*: Die App konnte das nicht prüfen, meist wegen des Netzes. Zur Sicherheit bleibt die Position gesperrt. Mit **Weg erneut prüfen** versuchst du es noch einmal.

### Typ und Details {#details}

:::figure edit-form spots=type,position,update
Weiter unten: (1) Typ, (2) Lage und die übrigen Angaben, (3) speichern.
:::

1. **Typ:** z. B. von *Überflur* auf *Unterflur*, wenn er falsch erfasst ist. Fallen dabei Angaben weg, die zum neuen Typ nicht passen, zeigt die App sie vorher und fragt nach.
2. **Lage und Details:** Lage, Durchmesser, Nummer, Wasserquelle, Hinweisschild und Notiz.
3. **Speichern:** Sobald du etwas änderst, heißt der Knopf unten **OSM Aktualisieren**. Ohne Änderung steht dort **Zurück**.

Vor dem Speichern listet die App noch einmal auf, **was sich ändert**, und fragt *„Diese Änderungen am geladenen OSM-Objekt speichern?“*. Gespeichert werden nur die Angaben, die du wirklich geändert hast. Alles andere am Hydranten bleibt, wie es ist, auch Tags, die das Formular gar nicht kennt (z. B. `operator` oder `survey:date`). Werte, die die App nicht darstellen kann, zeigt sie als *„Unbekannter vorhandener Wert“* und lässt sie unverändert.

Willst du die Bearbeitung abbrechen, nachdem du schon etwas geändert hast, fragt die App, ob du die Änderungen verwerfen willst.

### Wenn jemand schneller war {#konflikt}

Hat jemand denselben Hydranten bearbeitet, während du das Formular offen hattest, überschreibt die App nichts. Sie meldet einen **OSM-Konflikt** und zeigt, was sich *seit dem Laden geändert* hat. Du entscheidest:

- **Entwurf behalten:** Deine Eingaben bleiben stehen, du kannst sie prüfen.
- **Aktuellen Stand neu laden:** Die App lädt den Hydranten neu. Trage deine Änderung danach noch einmal ein.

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
