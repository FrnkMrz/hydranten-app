---
title: Mach <em>mit.</em>
nav: Mitmachen
eyebrow: Community
icon: i-people
summary: Prüfen, melden, übersetzen, programmieren, Daten nutzen.
description: Wie du über das Erfassen hinaus bei Hydranten Jäger mithelfen kannst – Hydranten prüfen, Fehler melden, übersetzen, programmieren und die Daten nutzen.
lead: Jeder erfasste Hydrant hilft. Wer mehr tun will, findet hier Wege – vom Spaziergang mit dem Handy bis zum Pull Request.
order: 10
---

## Unterwegs {#unterwegs}

- **Lücken füllen:** Schau auf der Karte, wo noch keine roten Punkte sind, und nimm beim nächsten Spaziergang die Straße mit.
- **Vorhandenes prüfen:** Stimmen Typ, Lage und Durchmesser? Eine Korrektur ist genauso wertvoll wie ein neuer Eintrag. Siehe [Prüfen & bearbeiten](../edit/).
- **Hinweisschilder lesen:** Bei Unterflurhydranten steht der Durchmesser oft auf dem Schild. Damit wird ein Eintrag richtig nützlich.
- **Defibrillatoren ergänzen:** Hängt im Rathaus, Supermarkt oder Sportverein ein AED? Trag ihn ein, mit Zugangszeiten. Siehe [Defibrillatoren](../aed/).

## Für Feuerwehren {#feuerwehren}

Eine Feuerwehr kennt ihre Hydranten meist am besten. Ein gemeinsamer Abend mit Hydranten Jäger ist eine gute Übung für die Ortskunde und bringt die Daten in OpenStreetMap auf Stand. Davon profitieren alle, die mit freien Karten arbeiten, auch die Nachbarwehren.

Auf der Karte [OpenFireMap](https://openfiremap.org/) seht ihr anschließend alle Hydranten eures Gebiets und könnt Hydrantenpläne als PDF ausdrucken. Wie ihr als Feuerwehr vorgeht, beschreibt die [OpenFireMap-Hilfe für Feuerwehren](https://openfiremap.org/help/fire-brigades/).

:::warn Amtliche Daten
Pläne des Wasserversorgers oder der Gemeinde dürft ihr nur mit deren ausdrücklicher Erlaubnis in OpenStreetMap übernehmen. Was ihr selbst vor Ort seht, könnt ihr jederzeit eintragen.
:::

## Fehler melden und Ideen {#feedback}

Etwas funktioniert nicht oder du hast eine Idee? Eröffne ein [Issue auf GitHub](https://github.com/FrnkMrz/hydranten-app/issues) oder schreib an [info@openfiremap.org](mailto:info@openfiremap.org). Hilfreich sind:

- Handy-Modell und Browser (z. B. *iPhone 15, Safari*),
- was du gemacht hast und was passiert ist,
- ein Screenshot.

## Übersetzen {#uebersetzen}

Die App gibt es in 15 Sprachen, diese Doku zurzeit auf Deutsch und Englisch. Weitere Sprachen folgen. Du sprichst eine davon und hast Lust, Texte zu prüfen? Melde dich. Die Anleitung für neue Doku-Sprachen steht in `help/TRANSLATING.md` im Projekt.

## Programmieren {#code}

Hydranten Jäger ist Open Source unter der MIT-Lizenz. So startest du lokal:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Vor einem Pull Request bitte `npm test` und `npm run lint` laufen lassen. Neue Texte in der App gehören in alle Sprachdateien unter `src/locales/`. Die Doku-Seiten liegen unter `help/content/`. Mit `npm run help:shots` nimmst du die Screenshots neu auf.

## Die Daten nutzen {#daten}

Alles, was mit Hydranten Jäger erfasst wird, steht in OpenStreetMap und damit unter der [Open Database License](https://www.openstreetmap.org/copyright). Du darfst die Daten frei nutzen, auch für eigene Karten und Einsatzpläne, solange du *„© OpenStreetMap-Mitwirkende“* angibst und Änderungen unter derselben Lizenz teilst.

Bequem abfragen lassen sich die Daten mit [Overpass Turbo](https://overpass-turbo.eu/), z. B. alle Hydranten in deiner Gemeinde. Fertige Karten und Exporte gibt es auf [OpenFireMap](https://openfiremap.org/).
