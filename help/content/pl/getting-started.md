---
title: Pierwsze <em>kroki.</em>
nav: Pierwsze kroki
eyebrow: Start
icon: i-user
topnav: yes
summary: Utwórz konto, dodaj aplikację, przyznaj uprawnienia i zaloguj się.
description: Utwórz konto OSM, dodaj Hydranten Jäger do ekranu początkowego i zezwól na dostęp do lokalizacji, kompasu oraz aparatu.
lead: Przygotowanie zajmie 5 minut. Potrzebujesz tylko smartfona i bezpłatnego konta OpenStreetMap. Nie trzeba nic instalować.
order: 1
---

## Co będzie potrzebne {#voraussetzungen}

- **Smartfon z GPS-em, kompasem i aparatem.** Wystarczy nowszy iPhone lub telefon z Androidem.
- **Aktualna przeglądarka:** Safari na iPhonie; Chrome, Firefox, Edge lub Samsung Internet na Androidzie.
- **Konto OpenStreetMap.** Jest bezpłatne; zmiany będą widoczne pod tą nazwą.
- **Internet komórkowy lub Wi-Fi.** Bez połączenia mapa i wysyłanie danych nie będą działać.

Aplikacja działa też na komputerze, ale jest przeznaczona do pracy w terenie. Stań przy hydrancie, zrób zdjęcie i wyślij dane.

## Utwórz konto OSM {#osm-konto}

Jeśli masz już konto OpenStreetMap, pomiń tę sekcję.

:::steps
1. Otwórz [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Wybierz **nazwę użytkownika**. Jest publiczna i pojawia się przy każdej edycji.
3. Potwierdź wiadomość e-mail od OpenStreetMap.
4. Gotowe. Nie trzeba niczego więcej konfigurować.
:::

:::tip Jakiej nazwy użyć?
Wybierz nazwę, której chcesz używać. Wszystkie edycje OSM są publiczne i mogą je przeglądać również lokalne straże pożarne.
:::

## Dodaj aplikację do ekranu początkowego {#installieren}

Hydranten Jäger to aplikacja internetowa (PWA). Otwórz [hydrantenjaeger.de](/) w przeglądarce. Dodanie do ekranu początkowego pozwala uruchamiać ją szybko na pełnym ekranie.

### iPhone / iPad (Safari) {#ios}

:::steps
1. Otwórz **hydrantenjaeger.de** w Safari.
2. Stuknij u dołu **Udostępnij** (kwadrat ze strzałką w górę).
3. Wybierz **Do ekranu początkowego** i stuknij **Dodaj**.
:::

### Android (Chrome) {#android}

:::steps
1. Otwórz **hydrantenjaeger.de** w Chrome.
2. Stuknij menu **⋮** w prawym górnym rogu.
3. Wybierz **Zainstaluj aplikację** lub **Dodaj do ekranu głównego**.
:::

:::note Aktualizacje są dostępne automatycznie
Gdy pojawi się nowa wersja, zobaczysz powiadomienie. Stuknij **Aktualizuj teraz**. Aplikacja najpierw zapyta o zgodę, więc rozpoczęty wpis nie zostanie utracony.
:::

## Zezwól na lokalizację, kompas i aparat {#freigaben}

Przy pierwszym stuknięciu **Start** telefon poprosi o trzy uprawnienia potrzebne aplikacji.

| Uprawnienie | Zastosowanie | Bez niego |
| --- | --- | --- |
| **Lokalizacja** | Ustala Twoje położenie, aby obliczyć pozycję hydrantu. | Pojawi się komunikat *GPS niedostępny*. |
| **Ruch i orientacja** (tylko iPhone) | Odczytuje kierunek z kompasu. | Znacznik zostanie na Twojej pozycji zamiast 3 m dalej. |
| **Aparat** | Robi zdjęcie hydrantu do kontroli. | Pojawi się komunikat *Aparat niedostępny*. |

Jeśli odmówisz przez pomyłkę, zmień uprawnienia w ustawieniach telefonu. Włącz też **Dokładną lokalizację**; aplikacja przyjmuje pozycje o dokładności do 40 m.

## Połącz z OpenStreetMap {#anmelden}

Mapę można oglądać bez logowania. Aby przesyłać dane, połącz konto OSM.

:::steps
1. Stuknij **OSM Login** u dołu ekranu początkowego.
2. Stuknij **Połącz z OSM**.
3. Zaloguj się na stronie OpenStreetMap i zezwól Hydranten Jäger na dostęp.
4. Wróć do aplikacji. Zobaczysz swoją nazwę OSM.
:::

:::figure settings spots=account,history,style
Ustawienia po zalogowaniu: (1) konto OSM, (2) historia edycji, (3) styl mapy. Poniżej znajduje się ranga.
:::

Hasło wpisujesz wyłącznie na stronie OpenStreetMap. Aplikacja otrzymuje token do odczytu nazwy użytkownika i edycji mapy. Zobacz [Technologia](../technology/#anmeldung).

## Gotowe {#bereit}

Otwórz [mapę](../map/) albo dodaj [pierwszy hydrant](../capture/).
