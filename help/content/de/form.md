---
title: Daten <em>eintragen.</em>
nav: Daten eintragen
eyebrow: Schritt 3 und 4
icon: i-pencil
topnav: yes
summary: Typ, Lage, Durchmesser, Hinweisschild – und hochladen.
description: Position prüfen, Typ und Lage wählen, Durchmesser, Nummer, Wasserquelle und Hinweisschild eintragen und zu OpenStreetMap hochladen.
lead: Nach dem Foto prüfst du die Position und sagst, was für ein Hydrant es ist. Pflicht ist fast nichts. Was du nicht sicher weißt, lässt du weg.
order: 4
---

## Das Formular {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Oben die Karte mit dem Marker und deinem Foto, darunter die Angaben, ganz unten der Knopf zum Hochladen.
:::

1. **Zurück:** verwirft das Foto und öffnet wieder die Kamera.
2. **Marker:** hier wird der Hydrant eingetragen. Du kannst ihn verschieben.
3. **Karte vergrößern:** Vollbild-Karte zum genauen Platzieren.
4. **Foto:** antippen zum Vergrößern und Speichern.
5. **Typ:** Was steht da? Siehe unten.
6. **HOCHLADEN ZU OSM:** speichert den Hydranten in OpenStreetMap.

## Position prüfen {#position}

Oben rechts auf der Karte steht, wie genau dein GPS war, z. B. *„GPS-Genauigkeit ±4 m. Position vor dem Speichern prüfen.“* Ist die Genauigkeit gering, schau besonders genau hin.

Sitzt der Marker genau auf dem Hydranten? Wenn nicht:

- **Ziehen:** Marker mit dem Finger an die richtige Stelle schieben.
- **Tippen:** auf die Karte tippen. Der Marker springt dorthin.
- **Genauer:** mit dem Knopf links unten die Karte vergrößern. Im Kartenstil *Satellit* siehst du Gehwegkanten und Grünstreifen besonders gut.

Die Karte lässt sich rund 200 Meter um deinen Standort verschieben. Weiter weg wird nichts eingetragen.

## Welcher Typ? {#typ}

Wähle, was du siehst. Bist du unsicher, wähl den Typ, den du sicher erkennst, und lass die Details weg.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Überflur</h3><p>Steht als Säule über dem Boden, meist rot oder gelb, mit seitlichen Abgängen.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Unterflur</h3><p>Deckel im Boden, oft mit einem rot-weißen Hinweisschild an Wand oder Pfosten in der Nähe.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Wandhydrant</h3><p>Anschluss in oder an einer Gebäudewand, häufig hinter einer Klappe.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Trockenhydrant</h3><p>Fest verlegtes Rohr ohne Wasserdruck. Die Feuerwehr pumpt darüber Wasser an.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Zisterne</h3><p>Unterirdischer Löschwasserbehälter, meist mit Schild und Sauganschluss.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Saugstelle</h3><p>Ausgebaute Stelle an Teich, See oder Fluss, an der die Feuerwehr direkt ansaugt.</p></div>
  </article>
</div>

Ganz unten steht außerdem **Defibrillator**. Damit erfasst du einen AED statt eines Hydranten. Das Formular wechselt dann auf eigene Felder, siehe [Defibrillatoren](../aed/).

:::figure form-type spots=main,more,aed,sign
Die Typ-Auswahl: (1) die beiden häufigsten Typen, (2) weitere Löschwasserstellen, (3) Defibrillator, (4) Hinweisschild, nur bei Unterflur.
:::

### Hinweisschild bei Unterflur {#schild}

Ein Unterflurhydrant ist unter Schnee, Laub oder einem parkenden Auto schwer zu finden. Deshalb gibt es das Hinweisschild: ein rot umrandetes Schild mit großem **H**, Durchmesser und zwei Abstandszahlen. Wähle

- **Ja**, wenn es ein Schild gibt,
- **Nein**, wenn es sicher keins gibt,
- **Unbekannt**, wenn du es nicht siehst oder dir nicht sicher bist.

Steht auf dem Schild z. B. *H 100*, ist **100** der Durchmesser der Leitung in Millimetern. Trag ihn unten bei *Durchmesser* ein.

## Lage und Details {#details}

:::figure form-details spots=position,diameter,ref,source
Die Angaben unter dem Typ: (1) Lage, (2) Durchmesser, (3) Nummer, (4) Wasserquelle.
:::

Alle Angaben hier sind freiwillig. Leere Felder werden nicht gespeichert.

| Feld | Was eintragen | Wird zu |
| --- | --- | --- |
| **Lage** | Wo steht der Hydrant? *Gehweg*, *Straße*, *Parkplatz*, *Grünfläche* oder *Keine Angabe*. | `fire_hydrant:position` |
| **Durchmesser / Größe** | Leitungsdurchmesser in Millimetern, z. B. `80`, `100`, `150`. Steht auf dem Hinweisschild. Nur bei Hydranten. | `fire_hydrant:diameter` |
| **Volumen** | Fassungsvermögen in m³, z. B. `100`. Nur bei Zisternen. | `water_tank:volume` |
| **Nummer / Ref** | Nummer am Hydranten oder auf dem Schild, wenn vorhanden. | `ref` |
| **Wasserquelle** | Woher das Wasser kommt. Bei neuen Hydranten ist *Leitungsnetz* vorgewählt, bei Saugstellen z. B. *Teich* oder *Fluss*. | `water_source` |
| **Notiz** | Hinweis für andere Mapper, z. B. „Deckel oft zugeparkt“. Wird öffentlich gespeichert. | `note` |

:::warn Nur, was du sicher weißt
Ein falscher Durchmesser ist schlimmer als keiner. Die Feuerwehr plant mit diesen Daten. Schätz nicht, sondern lies ab, was auf dem Schild oder am Hydranten steht.
:::

## Hochladen {#hochladen}

Passt alles? Tippe auf **HOCHLADEN ZU OSM**. Die App zeigt dir, was sie tut:

:::steps
1. **Ortsname ermitteln:** Die App fragt bei Nominatim nach Straße und Ort. Der Name kommt in die Beschreibung deiner Änderung.
2. **Changeset öffnen:** Bei OpenStreetMap wird ein Änderungssatz angelegt, z. B. *„Adding Hydrant in Nürnberg via Hydranten Jäger“*.
3. **Hydrant speichern:** Der Punkt mit seinen Tags wird angelegt.
4. **Changeset schließen:** Fertig. Du siehst die neue Node-ID und die Changeset-Nummer.
:::

:::figure upload
Erfolgreich hochgeladen: Die App zeigt das Protokoll, die Node-ID des neuen Hydranten und die Changeset-Nummer.
:::

Tippe auf **Fertig**. Du bist wieder auf dem Startbildschirm, und der neue Hydrant ist schon auf der Karte.

:::note Wann sehen ihn andere?
In OpenStreetMap ist er sofort gespeichert. Karten wie [OpenFireMap](https://openfiremap.org/) übernehmen ihn meist innerhalb von Minuten bis wenigen Stunden.
:::

### Wenn etwas schiefgeht {#fehler}

- **„Keine OSM-Zugangsdaten gefunden“:** Du bist nicht mit OpenStreetMap verbunden. Melde dich in den Einstellungen an, siehe [Erste Schritte](../getting-started/#anmelden).
- **„Upload Fehlgeschlagen“:** Meist ist das Netz weg. Prüf deine Verbindung und tippe noch einmal auf Hochladen. Dein Formular bleibt erhalten.
- Mehr Hilfe gibt es in den [FAQ](../faq/#probleme).
