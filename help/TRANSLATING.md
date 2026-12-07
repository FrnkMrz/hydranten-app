# Weitere Sprachen für die Doku

Die Doku (`/help/`) gibt es auf Deutsch, Englisch, Arabisch, Tschechisch, Spanisch, Französisch, Kroatisch, Italienisch, Japanisch, Koreanisch, Niederländisch, Polnisch, Portugiesisch, Türkisch und Chinesisch. Der Sprachkatalog `help/languages.json` enthält alle 15 Sprachen der App mit ihren nativen Namen. Eine Sprache erscheint auf der Website, sobald `help/text/<code>.json` existiert. Ab dann muss sie vollständig sein, sonst bricht der Build ab.

## Neue Sprache ergänzen

Für den Sprachcode `<code>` (z. B. `fr`):

1. **Kurztexte:** `help/text/en.json` nach `help/text/<code>.json` kopieren und übersetzen. Alle Schlüssel behalten. HTML in den Werten (`<em>`, `<strong>`, `<a>`) bleibt erhalten. Für `meta.og_locale` das passende Locale setzen (z. B. `fr_FR`).
2. **Seiten:** Jede Datei aus `help/content/en/` nach `help/content/<code>/` kopieren und übersetzen. Eine Seite mit `languages: de, en` im Frontmatter ist absichtlich nur auf Deutsch und Englisch verfügbar und muss nicht kopiert werden.
   - Dateinamen, `order`, `icon`, `topnav` sowie die Abschnitts-IDs `{#…}` **nicht** ändern. Sie sind in allen Sprachen gleich, damit Sprachwechsel und Ankerlinks passen.
   - Neue Seiten ohne `languages` gelten weiter für alle Dokumentationssprachen. Seiten mit einer Sprachliste müssen mindestens Deutsch und für jede weitere genannte Sprache eine Datei enthalten. Nicht verfügbare Seiten im Sprachwechsel führen zur Startseite der gewählten Sprache.
   - Bild-, Diagramm- und Schritt-Blöcke (`:::figure`, `:::diagram`, `:::steps`, `:::pair … ;;;`) in Reihenfolge und Namen beibehalten, nur die Bildunterschriften übersetzen.
   - Begriffe aus der App wörtlich so übernehmen, wie sie in `src/locales/<code>.js` stehen (Knöpfe, Meldungen).
3. **Diagramme:** `help/diagrams/en/*.svg` nach `help/diagrams/<code>/` kopieren und die Texte darin übersetzen. Keine `style`-Attribute, Farben nur über die `d-…`-Klassen.
4. **App-Link:** `DOCS_LANGUAGES` in `src/components/help-link.js` wird automatisch aus den Dateien in `help/text/` ermittelt. Mit der neuen JSON-Datei verlinkt die App in dieser Sprache auf `/help/<code>/` statt auf Englisch.
5. **Screenshots:** Dev-Server starten (`npm run dev`) und `npm run help:shots -- <code>` ausführen. Das Skript fotografiert die App in der neuen Sprache und misst die Nummern neu. Ohne eigene Bilder zeigt die Doku die englischen.
6. **Prüfen:** `npm test` baut alle Seiten streng. Fehlen Texte, Abschnitte, Bilder oder Nummern, nennt der Test die Stelle.

Für rechts-nach-links-Sprachen (Arabisch) steht `"dir": "rtl"` schon im Katalog. Das Layout dreht sich dann von selbst.

Die alte einseitige Hilfe war bereits in allen 15 Sprachen übersetzt (`help/locales/*.js`, bis Commit `3dcb17b` im Repository). Viele Texte der Startseite (`hero.*`, `steps.*`, `offset.*`, `note.*`) lassen sich von dort übernehmen.

## Screenshots

`help/screenshots.mjs` spielt die App im Handy-Format (390 × 844, zweifache Auflösung) gegen den laufenden Dev-Server durch: Startbildschirm, Kamera, Formular, Upload, Bearbeiten, Defibrillator, Einstellungen, Verlauf, Dienstgrade. GPS, Kompass, Kamera und OSM-Anmeldung sind simuliert. Alles, was in OpenStreetMap schreiben würde, beantwortet das Skript selbst. Kartenkacheln und Hydranten sind echte Daten (Nürnberg).

- Eigenes Kamerabild: ein Foto eines Hydranten (Hochformat, etwa 3:4) als `help/shots/camera.jpg` ablegen. Sonst zeichnet das Skript einen Platzhalter.
- Die Lage der Nummern steht in `help/shots.json`. Sie wird bei jedem Lauf neu gemessen, nicht von Hand ändern.
- Andere Adresse des Dev-Servers: `HELP_SHOTS_URL=http://localhost:5190/ npm run help:shots`.
