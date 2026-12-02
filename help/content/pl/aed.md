---
title: Zapisz <em>defibrylator.</em>
nav: Defibrylatory
eyebrow: AED
icon: i-heart
summary: Dodaj publiczne AED wraz z lokalizacją, dostępem i godzinami.
description: Zapisz w OpenStreetMap lokalizację, dostęp, godziny, piętro i operatora publicznego AED.
lead: Nie dostarcza wody, ale jest równie ważny. Defibrylator ratuje życie, jeśli ktoś znajdzie go na czas.
order: 6
---

## Dodaj nowe AED {#neu}

:::steps
1. Zrób zdjęcie urządzenia lub zielonego znaku AED.
2. Na dole formularza wybierz **Defibrylator**.
3. Pola hydrantu znikną i pojawią się dane AED.
4. Wpisz to, co możesz sprawdzić, i stuknij **WYŚLIJ DO OSM**.
:::

Jeśli AED znajduje się w budynku, umieść znacznik wewnątrz budynku, przy urządzeniu.

## Dane {#angaben}

:::figure aed spots=where,access,hours
Dane AED: (1) dokładne miejsce, (2) osoby z dostępem, (3) godziny.
:::

Wszystkie pola są opcjonalne. *Brak informacji* nie jest zapisywany.

| Pole | Przykład | Tag OSM |
| --- | --- | --- |
| **Opis lokalizacji** | W holu, po lewej od windy. | `defibrillator:location` |
| **Dostęp** | Publiczny, dla klientów, prywatny. | `access` |
| **Godziny** | Całodobowo lub pn-pt 08:00-18:00. | `opening_hours` |
| **Wewnątrz / na zewnątrz** | W budynku lub na ścianie zewnętrznej. | `indoor` |
| **Piętro** | `0` parter, `-1` piwnica, `1` pierwsze piętro. | `level` |
| **Operator** | Gmina lub firma. | `operator` |
| **Telefon** | Tylko numer widoczny na urządzeniu lub znaku. | `phone` |
| **Notatka** | Dodatkowe informacje. | `description` |
| **Numer referencyjny** | Numer na urządzeniu. | `ref` |

## Uzupełnij istniejące AED {#ergaenzen}

Stuknij zielony symbol, aby sprawdzić lub uzupełnić AED zapisane w OpenStreetMap.

:::note Aplikacja niczego nie usuwa
Dla AED aplikacja tylko dodaje lub poprawia dane. Puste pole nie usuwa istniejących informacji OSM. Pola, których nie da się edytować, pozostają bez zmian.
:::

## Czego nie wpisywać {#nicht}

Nie podawaj kodów dostępu do skrzynek, prywatnych numerów telefonu ani nazwisk. Nie dodawaj urządzenia w prywatnym pomieszczeniu niedostępnym z zewnątrz.

## Kto korzysta z danych? {#nutzung}

AED z OpenStreetMap pojawiają się w [OpenFireMap](https://openfiremap.org/) i aplikacjach ratowniczych. Dokładna lokalizacja i godziny pomagają szybko znaleźć urządzenie.
