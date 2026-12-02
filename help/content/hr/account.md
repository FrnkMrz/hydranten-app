---
title: Račun, čin <em>i povijest.</em>
nav: Račun i čin
eyebrow: Postavke
icon: i-rank
summary: Vaš čin, povijest izmjena, odjava i resetiranje.
description: Postavke aplikacije Hydranten Jäger: OSM račun, stil karte, vatrogasni činovi, povijest izmjena i resetiranje aplikacije.
lead: Postavke prikazuju vaš identitet na OpenStreetMapu, koliko ste hidranta ucrtali i što ste nedavno uređivali.
order: 7
---

## Postavke {#einstellungen}

Otvorite ih dodirom na gumb s vašim imenom (ili *OSM Prijava*) pri dnu početnog zaslona.

:::figure settings spots=style,account,history,back
Postavke: (1) stil karte, (2) OSM račun, (3) povijest, (4) povratak na kartu.
:::

1. **Stil karte:** OpenFireMap, standardni, satelitski ili topografski. Pogledajte [Karta](../map/#kartenstil).
2. **OSM račun:** vaše ime na OpenStreetMapu. Ovdje se možete prijaviti ili odjaviti.
3. **Povijest:** vaše nedavne izmjene.
4. **Natrag** na početni zaslon.

Ispod ćete pronaći **svoj čin**, poveznicu na dokumentaciju i opciju *Resetiranje aplikacije*.

## Činovi {#dienstgrade}

Za svaki dodani hidrant napredujete kroz činove dobrovoljnih vatrogasaca u Bavarskoj u Njemačkoj. To je samo mali poticaj. Nazivi činova ostaju na njemačkom.

:::pair
:::figure settings-rank
Vaš trenutačni čin, njegova oznaka i napredak prema sljedećem.
:::
:::figure ranks
Dodirnite svoj čin da biste vidjeli sve razine. Dosegnute razine prikazane su svjetlije.
:::
;;;

| Čin | Potreban broj hidranta |
| --- | --- |
| Feuerwehranwärter (vatrogasni pripravnik) | 0 |
| Feuerwehrmann (vatrogasac) | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1.000 |
| Oberbrandmeister | 2.500 |
| Hauptbrandmeister | 5.000 |
| Kommandant (zapovjednik) | 10.000 |
| Kreisbrandmeister | 25.000 |
| Kreisbrandinspektor | 50.000 |
| Kreisbrandrat (okružni vatrogasni zapovjednik) | 100.000 |

### Što se računa? {#was-zaehlt}

Računa se svaki **hidrant, cisterna ili usisno mjesto** na OpenStreetMapu čija je trenutačna verzija povezana s vašim računom. Uključeni su i objekti dodani drugim programima te hidranti koje ste samo ispravili. Defibrilatori se ne računaju.

Ako netko drugi poslije uredi jedan od vaših hidranta, od tog trenutka računa se toj osobi. Zato se i vaš broj može smanjiti.

Aplikacija dohvaća broj s javnog poslužitelja Overpass i sprema ga na telefon na jedan sat. Ako su poslužitelji zauzeti, prikazuje se *„Čin trenutačno nije dostupan”*. Dodirnite čin ponovno kasnije.

## Povijest {#verlauf}

:::figure history
Povijest: zadnjih deset zaključenih izmjena, s datumom, opisom i korištenim programom.
:::

**Povijest** prikazuje zadnjih deset izmjena koje ste zaključili na OpenStreetMapu. Dodirnite broj izmjene da biste je otvorili na openstreetmap.org i vidjeli koje su oznake spremljene.

## Odjava {#abmelden}

**Odjava** prekida vezu aplikacije s vašim OSM računom. Pristupni token briše se s telefona. Vaše izmjene na OpenStreetMapu ostaju nepromijenjene.

Želite li opozvati dopuštenje i na OpenStreetMapu? Otvorite postavke računa na openstreetmap.org, odjeljak *OAuth 2 aplikacije*, pa uklonite Hydranten Jäger.

## Resetirajte aplikaciju {#zuruecksetzen}

Na samom dnu postavki nalazi se **Resetiranje aplikacije**. Briše sve što je aplikacija spremila na telefon: prijavu, jezik, stil karte, zadnju lokaciju i predmemoriju. Aplikacija se zatim pokreće kao prvi put.

Upotrijebite to samo ako se aplikacija zaglavila ili prikazuje nešto neobično. Podaci na OpenStreetMapu neće se promijeniti.
