---
title: <em>Karta.</em>
nav: Karta
eyebrow: Početni zaslon
icon: i-map
summary: Simboli, stanje podataka, stil karte i funkcije gumba.
description: Što se prikazuje na početnom zaslonu: hidranti, izvori vode i defibrilatori, vaša lokacija, stanje podataka i stil karte.
lead: Početni zaslon prikazuje što je već ucrtano u vašoj blizini. Odmah možete vidjeti gdje hidranti još nedostaju.
order: 2
---

## Pregled {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Početni zaslon: karta okolice pri vrhu, a ispod četiri koraka i gumb Start.
:::

1. **Hidrant:** crvena točka. Dodirnite je da biste provjerili i uredili podatke.
2. **Defibrilator:** zeleni simbol sa srcem.
3. **Vi:** plava oznaka prikazuje vašu trenutačnu GPS lokaciju.
4. **Povećaj kartu:** prikazuje kartu preko cijelog zaslona.
5. **Lokacija:** dohvaća novu GPS lokaciju i centrira kartu na vas.
6. **START:** otvara kameru za dodavanje novog hidranta.
7. **Jezik:** dostupno je 15 jezika; odabir se pamti.
8. **Račun:** prikazuje *OSM Prijava* ili vaše OSM ime i vodi u postavke.
9. **Informacije:** verzija, poveznica na dokumentaciju, pravne informacije i privatnost.

## Značenje simbola {#symbole}

| Simbol | Značenje | OSM oznaka |
| --- | --- | --- |
| Crvena točka | Hidrant: nadzemni, podzemni, zidni ili suhi | `emergency=fire_hydrant` |
| Plava točka | Cisterna ili usisno mjesto | `emergency=water_tank`, `emergency=suction_point` |
| Zeleni kvadrat sa srcem | Defibrilator (AED) | `emergency=defibrillator` |
| Plava oznaka | Vaša lokacija | – |

Nakon slanja ili brisanja, karta odmah prikazuje promjenu, čak i prije nego što je izvori podataka preuzmu. Više u odjeljku [Tehnologija](../technology/#sofort-sichtbar).

## Vaše područje {#ausschnitt}

Karta se otvara blizu vaše lokacije kako biste vidjeli svaki hidrant zasebno. Možete je pomicati oko **200 metara** u svim smjerovima. Približite ili udaljite prikaz s dva prsta.

Ograničenje je namjerno: ucrtavajte samo ono što možete provjeriti na terenu, a ne hidrante s druge strane grada. Za pregled drugih područja koristite [OpenFireMap](https://openfiremap.org/), koja prikazuje iste podatke širom svijeta.

:::figure map-full spots=close,locate
Karta preko cijelog zaslona: (1) povratak na uobičajeni prikaz, (2) ponovno određivanje vaše lokacije.
:::

## Stanje podataka {#datenstand}

Dok se podaci učitavaju, kratka poruka pri vrhu govori što se događa:

- *„Učitavanje podataka o hidrantima …”*: aplikacija dohvaća hidrante u vašoj okolici.
- *„Dohvaćanje podataka traje dulje”*: poslužitelji su spori. Aplikacija nastavlja pokušavati i po potrebi mijenja poslužitelj.
- *„Podaci o hidrantima su ažurni”*: sve je učitano. Poruka ubrzo nestaje.
- *„Postojeći podaci – ažuriranje nije uspjelo”*: vidite zadnje učitane točke, ali možda nedostaju novije izmjene.
- *„Podaci o hidrantima trenutačno nisu dostupni”*: nema veze ni s jednim izvorom podataka. Provjerite mrežu i dodirnite gumb lokacije.

U Njemačkoj, Austriji, Švicarskoj, Lihtenštajnu i Luksemburgu hidranti se učitavaju iz brzog regionalnog skupa podataka OpenFireMapa. Aplikacija zatim uživo provjerava novije izmjene na OpenStreetMapu. Drugdje izravno upućuje upit OpenStreetMapu (Overpass). Pojedinosti su na stranici [Tehnologija](../technology/#daten-laden).

## Stil karte {#kartenstil}

U postavkama možete odabrati jednu od četiri pozadine:

- **OpenFireMap** (zadano): naš stil karte za vatrogasce, izrađen iz podataka OpenStreetMapa. Mirna područja nisu crvena pa se hidranti i vatrogasne postaje ističu. Prikazuje i rano čitljive kućne brojeve, jednosmjerne ulice, mostove i tunele, željezničke prijelaze te važne zgrade za hitne slučajeve, poput bolnica, škola, vrtića i domova za starije. Dostupna je u Njemačkoj, Austriji i Švicarskoj. Drugdje aplikacija automatski prikazuje običnu kartu OpenStreetMapa.
- **Standardno:** uobičajena karta OpenStreetMapa, dostupna širom svijeta.
- **Satelit:** satelitske snimke tvrtke Esri. Korisne su za precizno postavljanje hidranta uz rub pločnika ili na zelenu površinu.
- **Topo:** OpenTopoMap s izohipsama. Prikladna za usisna mjesta i cisterne u prirodi.

Stil se primjenjuje na kartu početnog zaslona i onu u obrascu. Promjena vrijedi odmah, i na već otvorenoj karti.

## Informacije i pravne napomene {#info}

:::figure info
Dijalog s informacijama: verzija aplikacije, vodič, napomena o korištenju, pravne informacije, privatnost i licence.
:::

Gumb **ⓘ** dolje desno uvijek vodi do ove dokumentacije, pravnih informacija i pravila privatnosti. Prikazuje i najvažniju napomenu: **Hydranten Jäger nije alat za hitne slučajeve.** Podaci mogu biti nepotpuni ili zastarjeli.
