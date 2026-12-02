---
title: Pridružite se <em>projektu.</em>
nav: Doprinos
eyebrow: Zajednica
icon: i-people
summary: Provjeravajte, prijavljujte, prevodite, programirajte i koristite podatke.
description: Kako pomoći projektu Hydranten Jäger osim ucrtavanja: provjera hidranta, prijava grešaka, prijevod, programiranje i korištenje podataka.
lead: Svaki dodani hidrant pomaže. Želite učiniti više? Evo nekoliko prijedloga, od šetnje s telefonom do zahtjeva za izmjenu koda.
order: 10
---

## Na terenu {#unterwegs}

- **Popunite praznine:** pronađite ulice bez crvenih točaka i provjerite ih pri sljedećoj šetnji.
- **Provjerite postojeće:** jesu li vrsta, lokacija i promjer ispravni? Ispravak vrijedi kao i novi unos. Pogledajte [Provjera i uređivanje](../edit/).
- **Pročitajte znakove:** na znaku podzemnog hidranta često piše promjer. Tako unos postaje posebno koristan.
- **Dodajte defibrilatore:** nalazi li se AED u gradskoj vijećnici, supermarketu ili sportskom klubu? Dodajte ga s vremenom pristupa. Pogledajte [Defibrilatori](../aed/).

## Za vatrogasne postrojbe {#feuerwehren}

Vatrogasci obično najbolje poznaju hidrante u svojem području. Zajednička večer uz Hydranten Jäger dobra je vježba poznavanja terena i ažurira podatke na OpenStreetMapu. Od toga koristi imaju svi koji koriste slobodne karte, uključujući susjedne postrojbe.

Na karti [OpenFireMapa](https://openfiremap.org/) možete pregledati sve hidrante u području i ispisati planove hidranta u PDF-u. Upute za vatrogasne postrojbe nalaze se u [pomoći OpenFireMapa za vatrogasce](https://openfiremap.org/help/fire-brigades/) (samo na njemačkom, za Njemačku).

:::warn Službeni podaci
Planove vodovoda ili općine smijete kopirati na OpenStreetMap samo uz njihovo izričito dopuštenje. Ono što sami vidite na terenu uvijek možete dodati.
:::

## Greške i ideje {#feedback}

Nešto ne radi ili imate ideju? Otvorite [prijavu na GitHubu](https://github.com/FrnkMrz/hydranten-app/issues) ili pišite na [info@openfiremap.org](mailto:info@openfiremap.org). Korisno je navesti:

- model telefona i preglednik (npr. *iPhone 15, Safari*),
- što ste učinili i što se dogodilo,
- snimku zaslona.

## Prijevod {#uebersetzen}

Aplikacija je dostupna na 15 jezika, a dokumentacija zasad na njemačkom, engleskom, arapskom, češkom, španjolskom, francuskom i hrvatskom. Uskoro stižu i drugi jezici. Govorite neki od njih i želite pregledati tekstove? Javite nam se. Vodič za dodavanje novog jezika nalazi se u datoteci `help/TRANSLATING.md` u projektu.

## Kod {#code}

Hydranten Jäger je otvorenog koda pod MIT licencom. Za lokalno pokretanje:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Prije zahtjeva za izmjenu pokrenite `npm test` i `npm run lint`. Nove tekstove aplikacije treba dodati u sve jezične datoteke u `src/locales/`. Stranice dokumentacije nalaze se u `help/content/`. Pokrenite `npm run help:shots` za ponovno snimanje slika.

## Korištenje podataka {#daten}

Sve što se ucrta aplikacijom Hydranten Jäger nalazi se na OpenStreetMapu i podliježe [Open Database licenci](https://www.openstreetmap.org/copyright). Podatke možete slobodno koristiti, uključujući vlastite karte i operativne planove, uz navođenje *„© OpenStreetMap contributors”* i dijeljenje izmjena pod istom licencom.

Podatke možete jednostavno dohvatiti pomoću [Overpass Turba](https://overpass-turbo.eu/), primjerice sve hidrante u općini. Gotove karte i izvozi dostupni su na [OpenFireMapu](https://openfiremap.org/).
