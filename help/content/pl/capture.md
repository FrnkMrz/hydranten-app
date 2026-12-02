---
title: Zapisz <em>hydrant.</em>
nav: Zapisz hydrant
eyebrow: Kroki 1 i 2
icon: i-camera
topnav: yes
summary: Odległość, GPS i kompas oraz zdjęcie kontrolne.
description: Stań przed hydrantem, sprawdź GPS i kompas, zrób zdjęcie. Znacznik pojawia się 3 metry przed Tobą.
lead: Stań przed hydrantem, skieruj na niego telefon i zrób zdjęcie. Aplikacja obliczy jego pozycję.
order: 3
---

## Jak to działa {#ablauf}

:::steps
1. Na ekranie początkowym stuknij **START**. Otworzy się aparat.
2. Stań około **3 m przed hydrantem** i trzymaj telefon pionowo.
3. Poczekaj, aż w prawym górnym rogu pojawią się współrzędne zamiast *Szukam GPS…*.
4. Naciśnij **okrągły spust**. Aplikacja pobierze aktualną pozycję i otworzy formularz.
:::

:::figure camera spots=back,gps,compass,shutter
Widok aparatu: (1) powrót, (2) pozycja GPS, (3) kierunek kompasu, (4) spust.
:::

## Dlaczego 3 metry? {#drei-meter}

Podczas robienia zdjęcia stoisz przed hydrantem, a nie na nim. Dlatego aplikacja przesuwa znacznik **o 3 m w kierunku, w którym patrzysz**.

:::diagram offset
Od pozycji GPS aplikacja przesuwa się o 3 m w kierunku kompasu. Tam umieszcza znacznik.
:::

:::tip Jak zwiększyć dokładność
- Trzymaj telefon **pionowo** i skieruj aparat na hydrant.
- Odsuń się od **samochodów, latarni i metalowych ogrodzeń**, które zakłócają kompas.
- Jeśli kierunek skacze, porusz telefonem po leżącej **ósemce**, aby skalibrować kompas.
- Jeśli stoisz znacznie bliżej lub dalej niż 3 m, przesuń znacznik w następnym kroku.
:::

Bez kompasu lub odpowiedniego uprawnienia znacznik zostanie na pozycji GPS. Możesz go później przesunąć.

## Dokładny GPS {#gps}

Aplikacja przyjmuje pozycję **nie starszą niż 20 sekund** i o dokładności **do 40 m**. Wyjdź na zewnątrz i poczekaj chwilę. Jeśli GPS nie działa, otwórz na moment aplikację map.

## Zdjęcie {#foto}

Zdjęcie jest **tylko dla Ciebie** do sprawdzenia wpisu. **Nie jest przesyłane ani analizowane**; pozostaje chwilowo w pamięci przeglądarki. Zapisana kopia zawiera współrzędne GPS w danych EXIF, więc pamiętaj o tym podczas udostępniania.

:::figure photo spots=save,cancel
Stuknij podgląd: (1) zapisz lub udostępnij kopię z pozycją GPS, (2) wróć do formularza.
:::

:::warn Czego nie fotografować
Nie fotografuj ludzi, tablic rejestracyjnych ani tabliczek przy dzwonkach. Nie wchodź na prywatny teren bez zgody.
:::

## Brak aparatu? {#keine-kamera}

Zezwól przeglądarce na dostęp do aparatu i zamknij aplikacje, które go używają, np. połączenie wideo. Zobacz [Pierwsze kroki](../getting-started/#freigaben).

Dalej: [wprowadź dane hydrantu](../form/).
