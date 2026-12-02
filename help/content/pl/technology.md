---
title: Jak to działa <em>technicznie.</em>
nav: Technologia
eyebrow: Pod maską
icon: i-code
topnav: yes
summary: Źródła danych, obliczenie 3 m, OAuth, wysyłanie i bezpieczeństwo.
description: Jak działa aplikacja internetowa, skąd pochodzą dane hydrantów oraz jak realizowane są logowanie, wysyłanie i prywatność.
lead: Dla osób ciekawych, co dzieje się po stuknięciu. Wszystko działa w przeglądarce, a dane trafiają bezpośrednio do OpenStreetMap.
order: 9
---

## W skrócie {#ueberblick}

:::diagram architecture
Aplikacja działa w przeglądarce i łączy się bezpośrednio z OpenStreetMap, źródłami danych i serwerami map. Nie ma własnego serwera przechowującego dane użytkowników.
:::

Brak własnego backendu: hydrantenjaeger.de udostępnia statyczne pliki przez GitHub Pages. Kod jest otwarty na licencji MIT.

## Aplikacja internetowa {#web-app}

JavaScript i Vite tworzą aplikację, Leaflet wyświetla mapy, Workbox zapisuje pliki do pracy offline, geolib oblicza przesunięcie 3 m, a MapLibre rysuje mapę wektorową. Kafelki i dane hydrantów wymagają połączenia z internetem.

## Skąd pochodzą hydranty? {#daten-laden}

:::diagram loading
Najpierw szybki zbiór regionalny, następnie aktualizacja z Overpass. Poza regionem aplikacja pyta bezpośrednio Overpass.
:::

Od poziomu powiększenia 14 aplikacja pobiera punkty z tagami `emergency=fire_hydrant`, `water_tank`, `suction_point` i `defibrillator`. W DE, AT, CH, LI i LU korzysta z regionalnych plików PMTiles [OpenFireMap](https://openfiremap.org/), po czym pyta Overpass o nowsze punkty. Poza regionem używa Overpass bezpośrednio. W razie przeciążenia przełącza się między czterema serwerami. Obszary mapy są buforowane przez trzy minuty.

## Mapa OpenFireMap {#grundkarte}

Domyślna mapa wektorowa używa PMTiles i MapLibre. Pokazuje adresy, kierunki jednokierunkowe, mosty i ważne budynki. Jest dostępna w DE, AT i CH; poza nimi widoczna pozostaje mapa OSM.

## Widoczne od razu {#sofort-sichtbar}

Nowe, zmienione i usunięte punkty są tymczasowo zapisywane w pamięci przeglądarki i od razu rysowane na mapie, zanim odświeżą się źródła danych.

## Przesunięcie o 3 metry {#versatz}

:::diagram offset
Od pozycji GPS aplikacja przesuwa znacznik o 3 m w kierunku, w którym patrzysz.
:::

Po naciśnięciu spustu aplikacja pobiera świeżą pozycję GPS (do 20 sekund, dokładność do 40 m). Korzysta z kierunku GPS lub kompasu. Geolib oblicza punkt na elipsoidzie Ziemi. Bez kierunku znacznik pozostaje na pozycji GPS; można go przesunąć o około 200 m.

## Logowanie przez OAuth 2.0 i PKCE {#anmeldung}

:::steps
1. Aplikacja tworzy losowy weryfikator kodu, wyzwanie SHA-256 i parametr state.
2. Prosi OpenStreetMap o uprawnienia `read_prefs` i `write_api`.
3. Logujesz się **na OpenStreetMap**; aplikacja nie widzi hasła.
4. Aplikacja sprawdza state i wymienia jednorazowy kod na token.
5. Token jest lokalnie zapisany i odświeżany przed wygaśnięciem.
:::

## Wysyłanie do OpenStreetMap {#hochladen}

:::diagram upload
Każde wysłanie otwiera zestaw zmian, zapisuje jeden punkt i zamyka zestaw.
:::

Za pomocą OSM API 0.6 aplikacja otwiera zestaw zmian, tworzy, edytuje lub usuwa punkt i zamyka zestaw. Przy konflikcie niczego nie nadpisuje. Zapisuje tylko zmienione tagi; punktu będącego częścią linii nie można swobodnie przesunąć.

## Zapisywane tagi {#tags}

Hydranty używają `emergency=fire_hydrant` i tagu typu; zbiorniki `emergency=water_tank`, punkty ssawne `emergency=suction_point`, a AED `emergency=defibrillator`. Dodatkowe dane, takie jak położenie, średnica, źródło, numer i notatka, zapisują się tylko po podaniu. Tagi AED nie są usuwane. Zobacz [taginfo](/taginfo.json).

## Zdjęcie i EXIF {#foto}

Zdjęcie pozostaje w pamięci jako blob i nigdy nie jest przesyłane. Zapisana kopia może zawierać pozycję GPS w EXIF JPEG, dodaną przez `piexifjs`.

## Ranga {#rang}

Overpass zlicza hydranty, punkty ssawne i zbiorniki, których ostatnim edytorem jest Twoja nazwa OSM. Wynik jest przechowywany przez godzinę.

## Bezpieczeństwo {#sicherheit}

Content Security Policy ogranicza skrypty i połączenia do zaufanych usług. Nie ma zewnętrznych skryptów, śledzenia, reklam ani plików cookie. Tekst z OSM jest wyświetlany bezpiecznie jako tekst. Zależności sprawdza `npm audit`. Problemy zgłaszaj prywatnie na [info@openfiremap.org](mailto:info@openfiremap.org).

## Prywatność w praktyce {#datenschutz}

Dostawcy map i danych widzą adres IP i obszar mapy; Nominatim otrzymuje pozycję hydrantu podczas wysyłania, a OpenStreetMap token i edycje. Telefon przechowuje token, nazwę, język, styl mapy, lokalizację i pamięć podręczną. Zdjęcia nie są zapisywane ani przesyłane. Zobacz [politykę prywatności](/datenschutz/#pl).

## Jakość i wdrożenie {#qualitaet}

GitHub Actions sprawdza lint, bezpieczeństwo, tłumaczenia, testy jednostkowe i integracyjne, buduje aplikację oraz wykonuje mobilne testy E2E. Po ich pomyślnym przejściu nowa wersja trafia na GitHub Pages.

## Ta dokumentacja {#doku}

Strony powstają z plików Markdown w `help/`. Playwright automatycznie wykonuje zrzuty ekranu aplikacji w rozmiarze telefonu, symulując GPS, kompas, aparat i logowanie. Nic nie jest wysyłane.

## Linki {#links}

- [Kod źródłowy na GitHubie](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/)
- [Wiki OSM: hydranty](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM: AED](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 w OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
