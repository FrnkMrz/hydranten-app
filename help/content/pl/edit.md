---
title: Sprawdź i <em>popraw.</em>
nav: Sprawdź i edytuj
eyebrow: Istniejące hydranty
icon: i-check-circle
summary: Sprawdzaj hydranty i usuwaj tylko te, które naprawdę zniknęły.
description: Sprawdź hydrant na miejscu i popraw jego typ, położenie lub pozycję.
lead: Wiele hydrantów jest już zapisanych, ale nie zawsze poprawnie. Weryfikacja w terenie jest równie cenna jak nowy wpis.
order: 5
---

## Otwórz hydrant {#oeffnen}

:::steps
1. Podejdź do hydrantu oznaczonego czerwonym lub niebieskim punktem.
2. **Stuknij punkt.** Aplikacja pobierze aktualne dane z OpenStreetMap.
3. Otworzy się formularz **Edytuj obiekt**.
:::

Do edycji trzeba się zalogować. Zdjęcie nie jest potrzebne.

## Co możesz zmienić {#aendern}

:::figure edit spots=marker,way,change
Tryb edycji: (1) zapisana pozycja, (2) możliwość zmiany, (3) zmień pozycję.
:::

### Zmień pozycję {#position}

Stuknij **Zmień pozycję**. Przesuń mapę, aż celownik znajdzie się nad hydrantem, a następnie wybierz **Zastosuj pozycję**. **Przywróć pierwotną pozycję** cofa zmianę, a **Anuluj** zamyka ekran.

:::figure edit-position spots=cross,restore,cancel,apply
Zmiana pozycji: (1) celownik, (2) pozycja zapisana, (3) anuluj, (4) zastosuj nową pozycję.
:::

Jeśli hydrant jest częścią linii OSM, np. ściany budynku lub ogrodzenia, jego przesunięcie zniekształciłoby linię. Użyj edytora OSM, takiego jak [iD](https://www.openstreetmap.org/edit). Przy niepewnym wyniku pozycja pozostaje zablokowana.

### Typ i szczegóły {#details}

:::figure edit-form spots=type,position,update
Niżej w formularzu: (1) typ, (2) położenie i szczegóły, (3) zapisz.
:::

Możesz zmienić typ, położenie, średnicę, numer, źródło wody, tabliczkę i notatkę. Przed zapisem aplikacja pokazuje zmiany. Zapisuje tylko zmienione pola; pozostałe tagi zachowuje.

### Ktoś był szybszy {#konflikt}

Jeśli ktoś zmienił hydrant podczas edycji, aplikacja niczego nie nadpisze. Możesz zachować wersję roboczą albo pobrać aktualny stan i ponownie wprowadzić zmianę.

## Usuń {#loeschen}

:::figure edit-delete spots=delete
Przycisk usuwania na dole formularza. Aplikacja poprosi o potwierdzenie.
:::

Usuń hydrant tylko wtedy, gdy **na miejscu** masz pewność, że już nie istnieje. Hydrant podziemny pod samochodem lub liśćmi nie zniknął. W razie wątpliwości pozostaw go i dodaj notatkę.

## Dobre dane {#qualitaet}

Pozycja jest dokładna (dla podziemnego na pokrywie), typ się zgadza, tabliczka jest opisana, a średnica została odczytana, nie oszacowana.
