# Projektnotizen

## Offene Aufgaben

### Objektfotos an die eigene Feuerwehr einreichen (geplant, noch nicht begonnen)

**Stand 07.12.2026:** Übergabeplan für Luna mit mobilem Ablauf, Abnahmekriterien und Doku-Aufträgen.
Plan: [planung/hydrantenjaeger-fotos-einreichen.md](planung/hydrantenjaeger-fotos-einreichen.md)
(Kopie; das Original liegt in OpenFireMap.org unter `planning/`).

Fotos aus der App schwärzen, prüfen und als Pull Request ins Quell-Repo der Wehr einreichen
(Pilot: `ff-rollhofen/fotos-quelle`), über die Module von `open-object-photos`. Reihenfolge laut Abschnitt 13:

- [ ] 0. open-object-photos: `via`-Option für den PR-Text und Art `water_tank`; danach fotos-quelle und OpenFireMap
- [ ] 1. Vendor-Ordner + Notschalter `PHOTO_SUBMIT_ENABLED`, `captureLocation`, Blickrichtung vom Kompass, Platzhalter-Flag (noch keine UI)
- [ ] 2. Einstellungen + Token, CSP, Datenschutz-Entwurf
- [ ] 3. Schwärzen, Checkliste, Sammlung (IndexedDB), zuerst Nebenweg „Foto für vorhandenes Objekt“
- [ ] 4. Einreichen (`submitPhotos`), Wiederaufnahme, Fehlerfälle, Liste „Eingereicht“, E2E mit Mock (braucht `via` aus Schritt 0)
- [ ] 5. Hauptweg nach dem OSM-Speichern, Einstellung „Bevorzugte Aktion“
- [ ] 6. Hilfe, Bildschirmfotos, Übersetzungen und Betreiber- und Entwicklerdoku
- [ ] 7. Echter Test am iPhone gegen `ff-rollhofen/fotos-quelle`

## Hosting der App: GitHub Pages oder Cloudflare

**Entscheidung (17.10.2026):** Die produktive App bleibt vorerst auf GitHub Pages. Einen Cloudflare-Proxy vor GitHub Pages schalten wir zunächst nicht vor.

### Warum

- GitHub Pages bietet bereits HTTPS für die eigene Domain.
- Für die statische PWA ist aktuell kein konkreter Leistungs- oder Funktionsgewinn durch einen zusätzlichen Proxy belegt.
- Ein Proxy bringt eine weitere Ebene für DNS, TLS-Zertifikate und Cache-Verhalten mit sich.
- Bei einer PWA müssen neue App-Versionen zuverlässig sichtbar werden. Aggressive Cache-Regeln könnten Updates verzögern.
- Cloudflare wird bereits für R2 und die regionalen PMTiles-Kartendaten genutzt. Das allein erfordert keinen Wechsel des App-Hostings.

### Falls Cloudflare-Hosting später getestet wird

- Cloudflare Pages zunächst parallel über eine Vorschau-Adresse testen, ohne die Produktiv-Domain umzuschalten.
- GitHub als Quell-Repository anbinden und prüfen, ob automatische Deployments sowie Pull-Request-Vorschauen unseren Workflow verbessern.
- Vor einem Wechsel die Build-Einstellungen, eigene Domain, Weiterleitungen und PWA-/Service-Worker-Updates prüfen.
- Cache-Regeln gezielt festlegen. Cloudflare cached statische Dateitypen standardmäßig; HTML wird laut Cloudflare standardmäßig nicht gecached.

### Quellen

- [GitHub Pages: HTTPS absichern](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [Cloudflare Pages: Git-Integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare: Standard-Cache-Verhalten](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/)
- [Cloudflare Pages: Debugging bei eigenen Domains und Proxy](https://developers.cloudflare.com/pages/configuration/debugging-pages/)
