---
title: <em>Mapa.</em>
nav: Mapa
eyebrow: Ekran początkowy
icon: i-map
summary: Symbole, stan danych, style mapy i przyciski.
description: Omówienie hydrantów, punktów poboru wody, AED, lokalizacji, stanu danych i stylów mapy.
lead: Ekran początkowy pokazuje już zapisane obiekty w pobliżu. Od razu widać też miejsca bez hydrantów.
order: 2
---

## Przegląd {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Ekran początkowy: mapa okolicy u góry, cztery kroki i przycisk Start poniżej.
:::

1. **Hydrant:** czerwony punkt. Stuknij, aby sprawdzić lub edytować dane.
2. **AED:** zielony symbol z sercem.
3. **Twoja lokalizacja:** niebieska pinezka pokazuje pozycję GPS.
4. **Powiększ mapę:** otwiera widok pełnoekranowy.
5. **Moja lokalizacja:** pobiera nową pozycję GPS i centruje mapę.
6. **Start:** otwiera aparat, aby dodać hydrant.
7. **Język:** wybierz jeden z 15 języków; wybór zostanie zapamiętany.
8. **Konto:** otwiera ustawienia i pokazuje OSM Login lub Twoją nazwę.
9. **Informacje:** wersja, dokumentacja, dane wydawcy i polityka prywatności.

## Symbole {#symbole}

| Symbol | Znaczenie | Tag OSM |
| --- | --- | --- |
| Czerwony punkt | Hydrant nadziemny, podziemny, ścienny lub suchy | `emergency=fire_hydrant` |
| Niebieski punkt | Zbiornik wody lub punkt ssawny | `emergency=water_tank`, `emergency=suction_point` |
| Zielony kwadrat z sercem | AED | `emergency=defibrillator` |
| Niebieska pinezka | Twoja lokalizacja | – |

Dodane lub usunięte punkty pojawiają się na mapie od razu. Więcej informacji: [Technologia](../technology/#sofort-sichtbar).

## Obszar mapy {#ausschnitt}

Mapa zaczyna się w pobliżu Twojej lokalizacji. Możesz przesunąć ją o około **200 m** w każdym kierunku i powiększać dwoma palcami. Dzięki temu zapisujesz tylko obiekty możliwe do sprawdzenia na miejscu. Inne regiony można przeglądać w [OpenFireMap](https://openfiremap.org/).

:::figure map-full spots=close,locate
Mapa pełnoekranowa: (1) powrót do zwykłego widoku, (2) ponowne pobranie lokalizacji.
:::

## Stan danych {#datenstand}

Komunikaty u góry informują, czy dane są pobierane, serwer odpowiada wolno, aktualizacja się powiodła czy dostępne są tylko ostatnio pobrane dane. Przy problemie sprawdź połączenie i stuknij przycisk lokalizacji.

W Niemczech, Austrii, Szwajcarii, Liechtensteinie i Luksemburgu aplikacja najpierw używa regionalnych danych OpenFireMap, a potem sprawdza aktualne zmiany OSM. W pozostałych miejscach odpytuje bezpośrednio Overpass.

## Styl mapy {#kartenstil}

W ustawieniach wybierzesz OpenFireMap, Standardowy, Satelitarny lub Topograficzny. OpenFireMap jest przeznaczony dla straży pożarnej i pokazuje hydranty, adresy, drogi jednokierunkowe, mosty i ważne budynki. Jest dostępny w DE, AT i CH; poza tym obszarem używana jest standardowa mapa OSM. Zdjęcia satelitarne pomagają dokładnie ustalić pozycję, a OpenTopoMap pokazuje ukształtowanie terenu.

## Informacje i kwestie prawne {#info}

:::figure info
Okno informacji: wersja aplikacji, przewodnik, komunikaty, wydawca, prywatność i licencja.
:::

Przycisk **ⓘ** w prawym dolnym rogu otwiera dokumentację, dane wydawcy i politykę prywatności. **Hydranten Jäger nie jest narzędziem ratunkowym.** Dane mogą być niepełne lub nieaktualne.
