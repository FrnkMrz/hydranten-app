# Feuerwehrfotos – Arbeitsstand und nächste Schritte

Der [Schnellstart](../help/content/de/photos.md) beschreibt die Bedienung. Der
[technische Überblick](../docs/fotos-einreichen.md) erläutert den Datenfluss.
„Im Prüfzweig“ bedeutet, dass die Änderung erst nach Freigabe und Veröffentlichung in der App verfügbar ist.

## 1. Einrichtung ohne Tokenfeld

**Live ab [#128](https://github.com/FrnkMrz/hydranten-app/pull/128)**

- QR-Code, QR-Bild oder Einrichtungslink bestätigen. Keine Feuerwehrliste und keine Vorauswahl nach bewusstem Abmelden.
- Für Rollhofen übernimmt die GitHub App die Anmeldung. Die App prüft den Schreibzugriff und unterscheidet Verbindungsfehler von fehlenden Rechten. Ein abgelaufener Zugang verliert den grünen Haken.
- Bei getrennten iPhone-Fenstern die ursprüngliche App wieder öffnen. Dort liegt der lokale Schlüssel zur Übergabe.

**Im Prüfzweig**

- „Verbindung prüfen“ fragt GitHub und das registrierte Fotoverzeichnis getrennt ab. Keine Standortfreigabe, Aufnahme oder Probeeinreichung nötig.
- Das Ziel ist bereits beim Bearbeiten sichtbar. Nach dem Speichern bleibt der Beleg bis „Fertig“ stehen.
- Bei abgelaufenem Rollhofener Zugang bleibt das Bild lokal. Über den Beleg erneut anmelden und anschließend in der Sammlung bewusst senden.

**Nächste Entscheidung zur Anmeldedauer**

Der Pilot bleibt bei höchstens acht Stunden. Der Worker verwirft den Refresh-Token.
Für längere Sitzungen einen getrennten Versuch mit Testkonto planen. Vorab festlegen, wie die
ursprüngliche Installation erkannt wird, wie die Sitzung abläuft und wie „Abmelden“ auch serverseitig widerruft.
Keine langlebigen GitHub-Schlüssel in QR-Codes, URLs oder dem Browser ablegen. Rotation, zwei parallele Tabs,
Geräteverlust und getrennte Safari-/Home-Bildschirm-Sitzungen prüfen. Erst nach dieser Prüfung über die Aktivierung entscheiden.

## 2. Versand und Wiederaufnahme

**Im Prüfzweig mit künstlichen Bildern und simulierten Diensten geprüft**

- Aufnahme eines bestehenden Objekts, Rechteprüfung, Ziel, Einreichung und Beleg mit PR-Nummer.
- Nach erfolgreichem simuliertem OSM-Upload dasselbe Bild ohne zweite Aufnahme bis zur Foto-PR-Nummer verfolgen. Der zweite Versand erfordert eine separate Bestätigung.
- Offline speichern, ohne Versand. Nach einer unterbrochenen Übertragung denselben Auftrag aus der Sammlung wieder aufnehmen.
- Wenn die Antwort nach dem Erstellen verloren geht, gibt es im Test nach dem Neustart weiterhin nur einen PR.
- Bei teilweise bestätigten Dateien bleibt der Rest in der Sammlung. Bei einem geschlossenen, nicht gemergten PR bleibt das Bild bis zur bewussten Neueinreichung erhalten.
- Ein verspäteter Beleg darf eine inzwischen geänderte Datei nicht löschen. Beleg und Warteschlange werden zusammen übernommen oder gemeinsam zurückgerollt.

**Noch zu prüfen**

- Zwei gleichzeitig sendende Tabs mit überlappenden Fotoauswahlen, knappem Gerätespeicher und Browserabbruch während der JPEG-Erstellung testen.
- Mit einer bisher unbeteiligten Person beobachten, ob Ziel, lokale Speicherung und Eingang zur Prüfung ohne Erklärung verständlich sind.

## 3. Eigenständiges Open Object Photos

[Eigener Prüfzweig](https://github.com/FrnkMrz/open-object-photos/pull/76) mit Browser-Schnittstelle,
[Integrationsanleitung](https://github.com/FrnkMrz/open-object-photos/blob/26c53357a779162449f4c7efafff0566cf97d6b2/docs/integration.md)
und lokaler AED-Übung. Die Übung verarbeitet ein Bild ohne Konto oder Veröffentlichung. Die lokale Bestätigung
gibt keine Rechte für öffentliche Einreichungen. Im GitHub-Modul werden die tatsächlich enthaltenen Dateien
nach einer Wiederaufnahme abgeglichen.

Als Nächstes die Browser-Schnittstelle in einer separaten App-Änderung übernehmen. Dabei die lokalisierten
Prüfhinweise, unterstützten Objektarten, die Metadatenprüfung und die bestehenden Kameraabläufe erhalten.
Vor einer Paketveröffentlichung die öffentlichen Exporte und die Versionskompatibilität festlegen.

## 4. Praxistest – aufgeschoben

Erst bei Gelegenheit durchführen. Keine künstlichen Kartenobjekte anlegen.

1. In Safari und der installierten App Anmeldung, Rückkehr und Ziel prüfen.
2. Vor Ort ein geeignetes Foto eines vorhandenen Objekts aufnehmen. GPS, Blickrichtung, Zoom und Schwärzung prüfen.
3. Einmal bewusst senden. Nummer und bereinigtes Bild im privaten Eingang vergleichen. Freigabe durch eine zweite Person abwarten.
4. Nach tatsächlicher Veröffentlichung die Zuordnung auf OpenFireMap prüfen. Später mehrere Bilder bei schlechtem Empfang sammeln und nach einem Neustart kontrollieren.

## 5. Weitere Ziele – ausschließlich Planung

| Etappe | Vorab klären | Abnahmekriterium für eine spätere Umsetzung |
| --- | --- | --- |
| Zweite Feuerwehr | Wer verwaltet das Ziel und genehmigt Zugänge? Welche Lizenz gilt? | Eigenes Ziel per QR-Code ohne globale Liste. Einrichtungslink enthält keine Zugangsdaten. |
| Trennung | Wie werden Konto, Rechte, Warteschlange und Ziel gebunden? | Bilder der Feuerwehr A lassen sich weder versehentlich an B senden noch mit deren Zugang bearbeiten. |
| Private Ablage | Welche Daten dürfen privat bleiben? Wer kann löschen? | Privates Ziel ohne öffentlichen Registry-Eintrag, keine Veröffentlichung ohne gesonderte Entscheidung. |
| Weitere Anbieter | Zuerst privaten GitHub-Eingang und lokalen Export vergleichen, danach Nextcloud/WebDAV nach Freigabe, Konflikten, Offline-Verhalten und Widerruf beurteilen. | Ein Anbieterwechsel erhält wartende Bilder und erfordert die Bestätigung des neuen Ziels. |

Kein weiteres Konto, kein neues Feuerwehr-Repo und kein zusätzlicher Speicheranbieter werden dafür eingerichtet.

## 6. Release – ausschließlich Planung

- Nach der Abnahme der beiden Prüfzweige die eingebundene OOP-Version und den ausgelieferten Service Worker vergleichen.
- Geräteprotokoll für Safari und Home-Bildschirm auswerten. Kein offener Fehler mit Fotoverlust, doppelter Übermittlung oder falschem Ziel darf verbleiben.
- Datenschutz, Hilfen, Übersetzungen und Bedienbarkeit prüfen. Für den Rückweg zur vorherigen Version den Erhalt wartender Fotos nachweisen.
- Erst nach Freigabe Versionssprung gemäß SemVer wählen. In einem eigenen Release-PR die Versionsdateien und den README-Status gemeinsam aktualisieren.
- Erst nach Merge und erfolgreicher CI den annotierten Release-Tag anlegen. Keinen bestehenden Tag verschieben.
