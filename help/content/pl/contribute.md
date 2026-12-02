---
title: Dołącz <em>do nas.</em>
nav: Współtwórz
eyebrow: Społeczność
icon: i-people
summary: Sprawdzaj, zgłaszaj, tłumacz, programuj i korzystaj z danych.
description: Jak pomóc w Hydranten Jäger: weryfikować hydranty, zgłaszać błędy, tłumaczyć, programować i korzystać z danych.
lead: Każdy zapisany hydrant pomaga. Możesz sprawdzać je podczas spaceru albo przygotować pull request.
order: 10
---

## W terenie {#unterwegs}

- **Uzupełnij braki:** znajdź ulice bez czerwonych punktów i sprawdź je podczas spaceru.
- **Zweryfikuj istniejące dane:** czy typ, położenie i średnica są poprawne? Zobacz [Sprawdź i popraw](../edit/).
- **Odczytaj tabliczki:** średnica hydrantu podziemnego często jest na tabliczce.
- **Dodaj AED:** zapisz lokalizację i godziny dostępu. Zobacz [Defibrylatory](../aed/).

## Dla straży pożarnych {#feuerwehren}

Wspólne sprawdzanie hydrantów w Hydranten Jäger pomaga poznać okolicę i aktualizuje OpenStreetMap. W [OpenFireMap](https://openfiremap.org/) można zobaczyć hydranty i wydrukować plany PDF. Zobacz [pomoc OpenFireMap dla straży pożarnych](https://openfiremap.org/help/fire-brigades/).

:::warn Oficjalne dane
Plany dostawcy wody lub gminy można przenieść do OpenStreetMap tylko za ich wyraźną zgodą. Dane sprawdzone samodzielnie w terenie można dodawać.
:::

## Błędy i pomysły {#feedback}

Zgłoś problem przez [GitHub Issues](https://github.com/FrnkMrz/hydranten-app/issues) lub napisz na [info@openfiremap.org](mailto:info@openfiremap.org). Podaj model telefonu, przeglądarkę, opis i zrzut ekranu.

## Tłumaczenie {#uebersetzen}

Aplikacja obsługuje 15 języków. Dokumentacja jest dostępna po niemiecku, angielsku, arabsku, czesku, hiszpańsku, francusku, chorwacku, włosku, japońsku, koreańsku, niderlandzku, polsku i portugalsku i turecku. Kolejne języki są w drodze. Instrukcja jest w `help/TRANSLATING.md`.

## Programowanie {#code}

Hydranten Jäger to otwarte oprogramowanie na licencji MIT.

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Przed pull requestem uruchom `npm test` i `npm run lint`. Teksty aplikacji są w `src/locales/`, dokumentacja w `help/content/`. `npm run help:shots` odświeża zrzuty ekranu.

## Wykorzystanie danych {#daten}

Dane z Hydranten Jäger są w OpenStreetMap na licencji [Open Database License](https://www.openstreetmap.org/copyright). Można z nich swobodnie korzystać, podając *© OpenStreetMap contributors* i udostępniając zmiany na tej samej licencji.

[Overpass Turbo](https://overpass-turbo.eu/) pozwala wyszukać np. wszystkie hydranty w gminie. Gotowe mapy i eksporty są na [OpenFireMap](https://openfiremap.org/).
