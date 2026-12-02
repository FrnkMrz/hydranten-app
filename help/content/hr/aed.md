---
title: Dodajte <em>defibrilatore.</em>
nav: Defibrilatori
eyebrow: AED
icon: i-heart
summary: Dodajte defibrilatore s lokacijom, pristupom i radnim vremenom.
description: Dodajte javno dostupne defibrilatore (AED) u OpenStreetMap ili dopunite podatke o lokaciji, pristupu, radnom vremenu, katu i operateru.
lead: Nemaju vode, ali nisu ništa manje važni. Defibrilator može spasiti nečiji život ako ga netko pronađe u prvih nekoliko minuta. Dodajte ga aplikacijom Hydranten Jäger gotovo jednako brzo kao hidrant.
order: 6
---

## Dodajte novi uređaj {#neu}

:::steps
1. Fotografirajte uređaj kao i hidrant; najbolje sam uređaj ili zeleni znak AED.
2. U obrascu pri dnu popisa odaberite vrstu **Defibrilator**.
3. Polja za hidrant nestat će, a pojavit će se **podaci o defibrilatoru**.
4. Unesite što možete provjeriti i dodirnite **POŠALJI NA OSM**.
:::

Ako je uređaj unutar zgrade, postavite oznaku na njegovo mjesto u zgradi, a ne na ulicu ispred nje.

## Podaci {#angaben}

:::figure aed spots=where,access,hours
Podaci o defibrilatoru: (1) točna lokacija, (2) tko ga može koristiti, (3) kad je dostupan.
:::

**Sva su polja neobavezna.** Polja ostavljena na *Nije navedeno* ne spremaju se.

| Podatak | Primjer | OSM oznaka |
| --- | --- | --- |
| **Opis lokacije** | „U predvorju, lijevo od dizala.” Gumbi *Ulaz*, *Predvorje*, *Recepcija* i *Stubište* pomažu pri opisu. | <code>defibrillator:location</code> |
| **Pristup** | *Javni pristup*, *Za kupce* ili *Privatno* | <code>access</code> |
| **Vrijeme pristupa** | *Non-stop (24/7)* ili *U određeno vrijeme*, npr. <code>Mo-Fr 08:00-18:00</code> | <code>opening_hours</code> |
| **Unutra ili vani** | Je li uređaj unutar zgrade ili na vanjskom zidu? | <code>indoor</code> |
| **Kat** | Samo unutar zgrade: <code>0</code> = prizemlje, <code>-1</code> = podrum, <code>1</code> = prvi kat | <code>level</code> |
| **Operater** | Tko vodi uređaj, npr. općina ili tvrtka | <code>operator</code> |
| **Telefon** | Samo broj naveden na uređaju ili znaku. Nemojte unositi privatne brojeve. | <code>phone</code> |
| **Bilješka drugim maperima** | Podaci koji ne pripadaju drugim poljima | <code>description</code> |
| **Oznaka / referenca** | Broj uređaja, ako postoji | <code>ref</code> |

Ispod naslova **„Što će se spremiti”** aplikacija prije slanja prikazuje nove podatke i izmjene.

## Dopunite postojeći defibrilator {#ergaenzen}

Uređaji koji su već u OpenStreetMapu prikazuju se na karti zelenim simbolima. Dodirnite jedan kako biste provjerili i dopunili podatke.

:::note Aplikacija ne briše podatke
Za defibrilatore vrijedi strogo pravilo: aplikacija **samo dodaje i ispravlja podatke**. Prazno polje ne briše ništa s OpenStreetMapa. Za stavke koje nije moguće uređivati aplikacija prikazuje *„Ovdje se ne može uređivati i ostaje nepromijenjeno.”* Ako želite nešto ukloniti, uredite to izravno na OpenStreetMapu.
:::

## Što ne unositi {#nicht}

- **Kodove za otvaranje ormarića ili kutija.** Aplikacija ih namjerno ne traži i ne pripadaju javnoj bazi podataka.
- **Privatne telefonske brojeve** ni imena osoba.
- Uređaje u **privatnim prostorijama** kojima se ne može pristupiti izvana. Iznimka je ako znate kako ući i pošteno označite pristup kao *Privatno*.

## Tko koristi ove podatke? {#nutzung}

Defibrilatori s OpenStreetMapa prikazuju se na kartama i u aplikacijama, poput [OpenFireMapa](https://openfiremap.org/), te u projektima prve pomoći. Što su lokacija i radno vrijeme precizniji, to će se uređaj brže pronaći u hitnom slučaju.
