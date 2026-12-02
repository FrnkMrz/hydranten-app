---
title: Dodajte <em>podatke.</em>
nav: Dodaj podatke
eyebrow: Koraci 3 i 4
icon: i-pencil
topnav: yes
summary: Vrsta, lokacija, promjer, znak i slanje.
description: Provjerite položaj, odaberite vrstu i lokaciju, unesite promjer, broj, izvor vode i znak pa pošaljite podatke na OpenStreetMap.
lead: Nakon fotografiranja provjerite položaj i odaberite vrstu hidranta. Gotovo ništa nije obavezno. Izostavite sve u što niste sigurni.
order: 4
---

## Obrazac {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Na vrhu su karta s oznakom i fotografija, ispod su podaci, a gumb za slanje na samom dnu.
:::

1. **Natrag:** odbacuje fotografiju i ponovno otvara kameru.
2. **Oznaka:** tu će se dodati hidrant. Možete je pomaknuti.
3. **Povećaj kartu:** otvara kartu preko cijelog zaslona za precizno postavljanje.
4. **Fotografija:** dodirnite je za povećanje i spremanje.
5. **Vrsta:** što se ondje nalazi? Pogledajte niže.
6. **POŠALJI NA OSM:** sprema hidrant na OpenStreetMap.

## Provjerite položaj {#position}

Gore desno na karti aplikacija prikazuje preciznost GPS-a, primjerice *„GPS točnost ±4 m. Provjerite položaj prije spremanja.”* Ako je preciznost niska, pažljivo pregledajte oznaku.

Je li oznaka točno na hidrantu? Ako nije:

- **Povucite:** prstom povucite oznaku na pravo mjesto.
- **Dodirnite:** dodirnite kartu i oznaka će skočiti na to mjesto.
- **Preciznije:** povećajte kartu gumbom dolje lijevo. Stil *Satelit* posebno dobro prikazuje rubove pločnika i travnjake.

Kartu možete pomicati oko 200 metara oko svoje lokacije. Udaljeniji objekti ne mogu se dodati.

## Koja je vrsta? {#typ}

Odaberite ono što vidite. Ako niste sigurni, odaberite vrstu koju prepoznajete i ostavite ostale podatke praznima.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Nadzemni</h3><p>Stoji iznad tla poput stupa, obično je crven ili žut te ima bočne priključke.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Podzemni</h3><p>Poklopac u tlu, često s crveno-bijelim znakom na obližnjem zidu ili stupu.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Zidni</h3><p>Priključak u zidu zgrade ili na njemu, često iza malih vrata.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Suhi hidrant</h3><p>Fiksna cijev bez tlaka vode. Vatrogasci kroz nju pumpaju vodu.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Cisterna / spremnik</h3><p>Podzemni spremnik vode za gašenje, obično sa znakom i priključkom za usisavanje.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Usisno mjesto</h3><p>Uređeno mjesto uz ribnjak, jezero ili rijeku odakle vatrogasci izravno usisavaju vodu.</p></div>
  </article>
</div>

Na samom dnu nalazi se i **Defibrilator**. Odaberite ga za unos AED-a umjesto hidranta. Obrazac će prikazati njegova polja; pogledajte [Defibrilatori](../aed/).

:::figure form-type spots=main,more,aed,sign
Odabir vrste: (1) dvije najčešće vrste, (2) ostali izvori vode, (3) defibrilator, (4) znak, samo za podzemne hidrante.
:::

### Znak za podzemne hidrante {#schild}

Podzemni hidrant teško je pronaći ispod snijega, lišća ili parkiranog automobila. Zato služi znak. U Njemačkoj je to znak s crvenim rubom, velikim slovom **H**, promjerom i dvjema udaljenostima. Odaberite:

- **Da** ako znak postoji.
- **Ne** ako ste sigurni da ga nema.
- **Nepoznato** ako ga ne vidite ili niste sigurni.

Ako na znaku, primjerice, piše *H 100*, **100** je promjer cijevi u milimetrima. Unesite ga u polje *Promjer* niže.

## Lokacija i ostali podaci {#details}

:::figure form-details spots=position,diameter,ref,source
Podaci ispod vrste: (1) lokacija, (2) promjer, (3) broj, (4) izvor vode.
:::

Sve je ovdje neobavezno. Prazna polja ne spremaju se.

| Polje | Što unijeti | OSM oznaka |
| --- | --- | --- |
| **Lokacija** | Gdje je hidrant? *Nogostup*, *Ulica*, *Parking*, *Zelena površina* ili *Nema*. | `fire_hydrant:position` |
| **Promjer / veličina** | Promjer cijevi u milimetrima, npr. `80`, `100`, `150`. Piše na znaku. Samo za hidrante. | `fire_hydrant:diameter` |
| **Volumen** | Kapacitet u m³, npr. `100`. Samo za cisterne. | `water_tank:volume` |
| **Broj / ref.** | Broj na hidrantu ili znaku, ako postoji. | `ref` |
| **Izvor vode** | Odakle dolazi voda. Za nove hidrante unaprijed je odabran *Vodovod*; za usisna mjesta, primjerice, *Ribnjak* ili *Rijeka*. | `water_source` |
| **Bilješka** | Napomena drugim maperima, npr. „često zaklonjen parkiranim automobilom”. Javna je. | `note` |

:::warn Unesite samo ono što sigurno znate
Pogrešan promjer gori je nego nikakav. Vatrogasci planiraju na temelju tih podataka. Nemojte pogađati; pročitajte što piše na znaku ili hidrantu.
:::

## Slanje {#hochladen}

Sve je ispravno? Dodirnite **POŠALJI NA OSM**. Aplikacija prikazuje što radi:

:::steps
1. **Određuje naziv mjesta:** aplikacija pita Nominatim za ulicu i mjesto. Naziv se dodaje opisu izmjene.
2. **Otvara skup izmjena:** OpenStreetMap stvara skup, npr. *„Dodavanje hidranta u Nürnberg putem aplikacije Hydranten Jäger”.*
3. **Sprema hidrant:** izrađuje se točka s pripadajućim oznakama.
4. **Zatvara skup izmjena:** gotovo. Prikazuju se ID novog čvora i broj skupa izmjena.
:::

:::figure upload
Slanje je uspjelo: aplikacija prikazuje zapis, ID novog čvora i broj skupa izmjena.
:::

Dodirnite **Gotovo**. Vraćate se na početni zaslon, a novi se hidrant već vidi na karti.

:::note Kad će ga drugi vidjeti?
Odmah se sprema na OpenStreetMap. Karte poput [OpenFireMapa](https://openfiremap.org/) obično ga preuzmu za nekoliko minuta ili sati.
:::

### Ako nešto pođe po zlu {#fehler}

- **„Nema OSM podataka za prijavu”:** niste povezani s OpenStreetMapom. Prijavite se u postavkama; pogledajte [Prvi koraci](../getting-started/#anmelden).
- **„Slanje nije uspjelo”:** vjerojatno je prekinuta mrežna veza. Provjerite je i ponovno pokušajte. Obrazac je sačuvan.
- Više pomoći nalazi se u [čestim pitanjima](../faq/#probleme).
