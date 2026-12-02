---
title: Prvi <em>koraci.</em>
nav: Prvi koraci
eyebrow: Početak
icon: i-user
topnav: yes
summary: Izradite račun, dodajte aplikaciju na početni zaslon, odobrite dopuštenja i prijavite se.
description: Izradite OSM račun, dodajte Hydranten Jäger na početni zaslon, dopustite pristup lokaciji, kompasu i kameri te se povežite s OpenStreetMapom.
lead: Sve je spremno za pet minuta. Trebaju vam samo mobitel i besplatan OpenStreetMap račun. Ne morate ništa instalirati.
order: 1
---

## Što vam treba {#voraussetzungen}

- **Pametni telefon** s GPS-om, kompasom i kamerom. Dovoljan je svaki noviji iPhone ili Android telefon.
- **Ažuran preglednik:** Safari na iPhoneu; Chrome, Firefox, Edge ili Samsung Internet na Androidu.
- **OpenStreetMap račun.** Besplatan je, a unosi će se prikazivati pod tim imenom.
- **Mobilni internet ili Wi-Fi.** Bez veze se na karti ne učitavaju hidranti i slanje ne uspijeva.

Aplikacija radi i na računalu, ali namijenjena je radu na terenu: stanete ispred hidranta, fotografirate ga i pošaljete podatke.

## Izradite OSM račun {#osm-konto}

Već imate OpenStreetMap račun? Preskočite ovaj odjeljak.

:::steps
1. Otvorite [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Odaberite **korisničko ime**. Ono je javno i prikazivat će se uz svaku vašu izmjenu.
3. Potvrdite e-poruku koju vam pošalje OpenStreetMap.
4. Gotovo. Na OpenStreetMapu ne morate ništa drugo postavljati.
:::

:::tip Koje ime odabrati?
Odaberite ime koje vam odgovara. Svaka je izmjena na OpenStreetMapu javna, uključujući i vatrogascima u vašem mjestu.
:::

## Dodajte aplikaciju na početni zaslon {#installieren}

Hydranten Jäger je web-aplikacija (PWA). Otvorite [hydrantenjaeger.de](/) u pregledniku. Kad je dodate na početni zaslon, pokreće se kao obična aplikacija: preko cijelog zaslona, bez adresne trake i brže.

### iPhone i iPad (Safari) {#ios}

:::steps
1. Otvorite **hydrantenjaeger.de** u Safariju.
2. Pri dnu dodirnite **Dijeli** (kvadrat sa strelicom prema gore).
3. Odaberite **Dodaj na početni zaslon** i potvrdite s **Dodaj**.
:::

### Android (Chrome) {#android}

:::steps
1. Otvorite **hydrantenjaeger.de** u Chromeu.
2. Dodirnite izbornik **⋮** gore desno.
3. Odaberite **Instaliraj aplikaciju** ili **Dodaj na početni zaslon**.
:::

:::note Ažuriranja stižu automatski
Kad bude dostupna nova verzija, aplikacija će prikazati *„Dostupna je nova verzija aplikacije.”* Dodirnite **Ažuriraj sada**. Aplikacija prvo pita za potvrdu pa se započeti unos nikad ne gubi.
:::

## Dopustite lokaciju, kompas i kameru {#freigaben}

Kad prvi put dodirnete **START**, telefon traži tri dopuštenja. Bez njih aplikacija ne može raditi:

| Dopuštenje | Za što služi | Ako nedostaje |
| --- | --- | --- |
| **Lokacija** | Određuje gdje stojite. Aplikacija iz toga računa položaj hidranta. | Aplikacija javlja *„GPS nije dostupan”*. |
| **Kretanje i orijentacija** (samo iPhone) | Kompas: smjer u kojem gledate. | Oznaka se postavlja na vašu poziciju umjesto 3&nbsp;m ispred vas. |
| **Kamera** | Fotografija hidranta radi provjere. | Aplikacija prikazuje *„Kamera nije dostupna”*. |

Slučajno ste odbili dopuštenje? Ponovno ga omogućite u postavkama telefona:

- **iPhone:** Postavke › Aplikacije › Safari › Postavke web-stranica › Kamera ili Lokacija. Provjerite i u Privatnost i sigurnost › Lokacijske usluge da *Safari web-stranice* smiju koristiti lokaciju. Aplikacija će ponovno zatražiti kompas kad sljedeći put dodirnete START.
- **Android:** U Chromeu dodirnite ikonu lijevo od adrese › Dopuštenja › dopustite Lokaciju i Kameru.

:::tip Precizna lokacija?
Uključite **preciznu lokaciju** u postavkama sustava (iPhone: „Precizna lokacija”; Android: „Poboljšaj točnost lokacije”). Aplikacija prihvaća samo položaje precizne barem 40&nbsp;metara.
:::

## Povežite se s OpenStreetMapom {#anmelden}

Kartu možete pregledavati bez prijave. Za slanje podataka morate povezati svoj OSM račun.

:::steps
1. Na početnom zaslonu pri dnu dodirnite **OSM Prijava**. Otvorit će se postavke.
2. Dodirnite **Poveži s OSM-om**.
3. Otvara se web-stranica OpenStreetMapa. Prijavite se i dopustite pristup aplikaciji Hydranten Jäger.
4. Aplikacija će se ponovno otvoriti i prikazati vaše OSM ime. Gotovo.
:::

:::figure settings spots=account,history,style
Postavke nakon prijave: (1) vaš OSM račun, (2) povijest izmjena, (3) stil karte. Ispod je vaš čin.
:::

Lozinku unosite samo na OpenStreetMapu, nikad u aplikaciju. Aplikacija dobiva pristupni token sa samo dva prava: čitanje imena i izmjena podataka karte. Token ostaje na telefonu i automatski se obnavlja. Tehničke pojedinosti nalaze se na stranici [Tehnologija](../technology/#anmeldung).

## Spremni ste {#bereit}

To je sve. Nastavite na [kartu](../map/) ili odmah dodajte [prvi hidrant](../capture/).
