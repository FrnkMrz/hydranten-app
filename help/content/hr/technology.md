---
title: Kako radi <em>tehnički.</em>
nav: Tehnologija
eyebrow: Ispod površine
icon: i-code
topnav: yes
summary: Izvori podataka, izračun 3 metra, OAuth, slanje i sigurnost.
description: Kako je izrađen Hydranten Jäger: web-aplikacija bez vlastitog poslužitelja, podaci hidranta iz OpenFireMapa i Overpassa, pomak od 3 metra, OAuth 2.0 s PKCE-om, slanje na OpenStreetMap, sigurnost i privatnost.
lead: Za sve koje zanima što se događa kad dodirnete gumb. Ukratko, sve radi u pregledniku. Podaci se spremaju izravno na OpenStreetMap; nemamo vlastiti poslužitelj koji bi ih čuvao.
order: 9
---

## Ukratko {#ueberblick}

:::diagram architecture
Aplikacija u cijelosti radi u pregledniku. Izravno komunicira s OpenStreetMapom, izvorima kartografskih podataka i poslužiteljima kartografskih pločica. Ne postoji poslužitelj Hydranten Jägera na kojem se čuvaju korisnički podaci.
:::

- **Nema vlastitog pozadinskog poslužitelja.** hydrantenjaeger.de poslužuje samo statičke datoteke (GitHub Pages). Sve ostalo odvija se u vašem pregledniku.
- **Podaci pripadaju OpenStreetMapu.** Uneseni podaci idu izravno u slobodnu kartu svijeta pod [Open Database licencom](https://www.openstreetmap.org/copyright).
- **Otvoreni kod.** Cijeli kod nalazi se na [GitHubu](https://github.com/FrnkMrz/hydranten-app) (MIT licenca).

## Web-aplikacija {#web-app}

| Komponenta | Namjena |
| --- | --- |
| **Vanilla JavaScript** (ES moduli) | Cijela aplikacija bez okvira. Mala je i brzo se učitava. |
| **Vite** | Razvojni poslužitelj i izrada produkcijske verzije. |
| **Tailwind CSS** | Stilovi. |
| **Leaflet** | Karte na početnom zaslonu i u obrascu. |
| **vite-plugin-pwa / Workbox** | Service worker: datoteke aplikacije dostupne su izvan mreže, a ažuriranje se najavljuje. |
| **geolib** | Geodetski izračun pomaka od 3 metra. |
| **piexifjs** | Upis GPS položaja u EXIF podatke spremljene fotografije. |
| **pmtiles** i vektorske pločice | Učitavanje regionalnih podataka o hidrantima i karte OpenFireMapa. |
| **MapLibre GL** | Crtanje vektorske osnovne karte OpenFireMapa (WebGL). |

Aplikacija je **progresivna web-aplikacija** (PWA). Service worker sprema samu aplikaciju (HTML, JavaScript, CSS, ikone) kako bi se brzo pokrenula. Kartografske pločice i podaci o hidrantima zahtijevaju vezu. Jednom na sat aplikacija provjerava postoji li nova verzija i prije ponovnog učitavanja traži potvrdu, pa se započeti unos ne gubi.

## Odakle dolaze hidranti {#daten-laden}

:::diagram loading
Najprije se učitavaju brzi regionalni podaci, a zatim ažuriranje uživo s Overpassa. Izvan regije aplikacija izravno pita Overpass.
:::

Aplikacija učitava točke označene s `emergency=fire_hydrant`, `water_tank`, `suction_point` i `defibrillator` unutar vidljivog područja karte, od razine zumiranja 14.

:::steps
1. **Regionalni skup podataka:** ako se područje nalazi u Njemačkoj, Austriji, Švicarskoj, Lihtenštajnu ili Luksemburgu, aplikacija čita točke iz PMTiles datoteke koju izrađuje [OpenFireMapov postupak](https://openfiremap.org/) (`pipeline.openfiremap.org`). Datoteka se redovito stvara iz OpenStreetMap podataka. HTTP Range zahtjevi učitavaju samo potrebne pločice pa se karta ispuni za nekoliko stotina milisekundi.
2. **Ažuriranje uživo:** aplikacija zatim od Overpassa traži samo točke **novije** od skupa podataka (`newer:`). One zamjenjuju stare. Ako ažuriranje ne uspije, regionalni podaci ostaju vidljivi.
3. **Izravni Overpass:** izvan regije ili kad se skupu ne može pristupiti, sve točke dolaze s Overpassa.
:::

**Otpornost Overpassa.** Javni Overpass poslužitelji često su zauzeti. Zato aplikacija kruži kroz četiri instance: `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` i `overpass.kumi.systems`. Kod mrežnih pogrešaka, isteka vremena (12 s po zahtjevu), preopterećenja (429, 5xx) ili drugih HTTP pogrešaka prelazi na sljedeću. Poslužitelj koji je upravo ograničio zahtjeve pauzira 30 do 90 sekundi. Za HTTP 400 odmah prekida jer bi neispravan upit pao na svakom poslužitelju.

**Predmemorija.** Aplikacija tri minute drži u memoriji već učitana područja (do dvanaest), tako da mala pomicanja karte ne izazivaju novi zahtjev.

## Osnovna karta OpenFireMapa {#grundkarte}

Zadani stil *OpenFireMap* vektorska je karta. Aplikacija učitava PMTiles datoteku s `pipeline.openfiremap.org`, i to samo za trenutačno vidljiva područja, a zatim je crta MapLibreom preko obične karte OpenStreetMapa. Stil je namijenjen hitnim intervencijama: mirna područja bez crvene boje, rano čitljivi kućni brojevi, jednosmjerne ulice, mostovi i tuneli, željeznički prijelazi i važne zgrade.

Karta je dostupna u Njemačkoj, Austriji i Švicarskoj. Izvan područja ili ako zakaže datoteka, Range zahtjev ili WebGL, karta OpenStreetMapa ispod ostaje vidljiva. Hidranti nisu ovisni o toj karti; uvijek su prikazani povrh nje kao zasebne točke.

## Izmjene se odmah vide {#sofort-sichtbar}

Nakon slanja treba vremena da Overpass i regionalni skup preuzmu izmjenu. Da biste hidrant odmah vidjeli, aplikacija u pohrani preglednika pamti nove, promijenjene i obrisane točke (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). Pri crtanju karte dodaje taj popis učitanim podacima. Ta se tehnika zove **optimistično sučelje**.

## Pomak od 3 metra {#versatz}

:::diagram offset
Polazište je GPS položaj. Aplikacija pomiče točku 3 metra u smjeru gledanja i ondje postavlja oznaku.
:::

1. **Položaj:** pri dodiru okidača aplikacija traži svjež, precizan položaj (`enableHighAccuracy`). Prihvaća ga samo ako nije stariji od 20 sekundi i precizan je unutar 40 metara.
2. **Smjer:** ako GPS daje smjer kretanja, aplikacija ga koristi. Inače se oslanja na kompas: `deviceorientationabsolute` na Androidu i `webkitCompassHeading` na iPhoneu. Niskopropusni filtar (faktor 0,15) zaglađuje nestabilna očitanja.
3. **Izračun:** funkcijom `computeDestinationPoint` iz geoliba aplikacija računa točku 3 metra dalje u tom smjeru, na Zemljinu elipsoidu, a ne na ravnoj karti.
4. **Bez smjera:** oznaka ostaje na GPS položaju.

Nakon toga oznaku je moguće pomicati samo oko 200 metara (±0,002°) od položaja kako se na OpenStreetMap ne bi slali udaljeni unosi.

## Prijava s OAuth 2.0 i PKCE-om {#anmeldung}

Aplikacija koristi standard **OAuth 2.0 Authorization Code s PKCE-om**, preporučen za aplikacije bez vlastitog poslužitelja:

:::steps
1. Aplikacija stvara nasumični **code verifier** i iz njega pomoću SHA-256 izvodi **code challenge**, kao i nasumični **state** za otkrivanje krivotvorenih odgovora.
2. Preusmjerava vas na `openstreetmap.org/oauth2/authorize` i traži prava `read_prefs` (čitanje vašeg imena) i `write_api` (izmjena podataka karte).
3. Prijavljujete se **na OpenStreetMapu**. Aplikacija nikad ne vidi vašu lozinku.
4. OpenStreetMap vraća jednokratni kod. Aplikacija provjerava stanje i zajedno s verifikatorom mijenja kod za pristupni token.
5. Token se sprema u pohranu preglednika na telefonu (`osm-auth`) i automatski obnavlja prije isteka.
:::

ID klijenta aplikacije javan je. Uz PKCE to je očekivano i nije tajna.

## Slanje na OpenStreetMap {#hochladen}

:::diagram upload
Svako slanje zaseban je skup izmjena: otvoriti ga, upisati točku i zatvoriti ga.
:::

Svaka izmjena prolazi kroz OSM API 0.6 u tri koraka:

1. **Otvaranje skupa izmjena** (`PUT /changeset/create`) s oznakama `created_by=Hydranten Jäger v<version>`, `comment` (npr. *„Dodavanje hidranta u Nürnberg putem aplikacije Hydranten Jäger”*) i `locale`. Naziv mjesta u komentaru prije toga dohvaća se obrnutom geokodifikacijom putem **Nominatima**.
2. **Upis točke:** `PUT /node/create` za nove hidrante. Pri uređivanju `PUT /node/<id>` s brojem verzije pročitanim pri otvaranju. Pri brisanju `DELETE /node/<id>`.
3. **Zatvaranje skupa izmjena** (`PUT /changeset/<id>/close`).

Pri uređivanju aplikacija zapisuje samo oznake koje ste promijenili. Ako je netko u međuvremenu izmijenio točku (nepodudaranje verzije, **409 Conflict**), aplikacija ništa ne prepisuje. Učitava aktualnu verziju, prikazuje što se promijenilo od učitavanja, a vi odlučujete hoćete li zadržati skicu ili ponovno učitati. Točka se može pomaknuti samo ako OSM API potvrdi da nije dio puta. Ako to nije jasno, položaj ostaje zaključan. Prije slanja sve vrijednosti prolaze XML escaping. ID-jevi čvorova i skupova provjeravaju se prije stavljanja u adresu.

## Oznake koje se zapisuju {#tags}

| Vrsta u aplikaciji | Oznake |
| --- | --- |
| Nadzemni | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Podzemni | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| Zidni | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| Suhi hidrant | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Cisterna / spremnik | `emergency=water_tank` |
| Usisno mjesto | `emergency=suction_point` |
| Defibrilator | `emergency=defibrillator` |

Ovisno o vrsti i unosu dodaju se i ove oznake:

| Podatak | Oznaka | Vrijednosti |
| --- | --- | --- |
| Lokacija | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Promjer | `fire_hydrant:diameter` | milimetri, npr. `100` |
| Volumen (cisterna) | `water_tank:volume` | npr. `100 m3` |
| Broj | `ref` | slobodan tekst |
| Izvor vode | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Znak (podzemni) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Bilješka | `note` | slobodan tekst |
| Podaci o AED-u | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | pogledajte [Defibrilatori](../aed/#angaben) |

Pri uređivanju spremaju se samo promijenjene oznake; sve ostale ostaju iste. Ako promjena vrste uklanja neke oznake, aplikacija ih prvo prikazuje. Kod defibrilatora nikad ne briše oznake. Oznake aplikacije navedene su i u strojno čitljivoj [taginfo datoteci](/taginfo.json).

## Fotografija i EXIF {#foto}

Fotografija se uzima iz slike kamere u element `<canvas>` i ostaje u memoriji kao blob. Nikad se ne šalje. Ako spremite kopiju, `piexifjs` u JPEG zapisuje položaj hidranta u GPS EXIF podatke. Na telefonu je aplikacija predaje izborniku dijeljenja (Web Share API), a na računalu pokreće preuzimanje.

## Čin {#rang}

Za vaš čin aplikacija pita Overpass koliko je točaka označenih s `emergency=fire_hydrant`, `suction_point` ili `water_tank` zadnje uređivao vašim OSM imenom (`node(user:"…")` uz `out count`). Upit obuhvaća cijeli svijet, a ne samo područje karte. Koristi se ista četiri poslužitelja i čeka se do 50 sekundi. Rezultat se sprema na jedan sat.

## Sigurnost {#sicherheit}

- **Politika sigurnosti sadržaja:** aplikacija smije učitavati skripte samo s vlastite adrese i komunicirati samo s izričito navedenim uslugama (OpenStreetMap, Overpass, Nominatim, OpenFireMapov postupak i kartografske pločice). Ugrađene skripte, dodaci i okviri su blokirani.
- **Nema skripti trećih strana**, praćenja, oglasa ni kolačića.
- **Podaci s OpenStreetMapa nepouzdan su tekst.** Imena i oznake u stranicu se dodaju escapeani ili kao `textContent`, nikad kao HTML.
- **Pravila referera** `strict-origin`: ostale usluge vide najviše da zahtjev dolazi s hydrantenjaeger.de, a ne s koje stranice.
- **Ovisnosti:** CI pri svakoj izradi provjerava poznate ranjivosti pomoću `npm audit`.

Pronašli ste sigurnosni problem? Nemojte ga javno prijavljivati; pišite na [info@openfiremap.org](mailto:info@openfiremap.org).

## Privatnost, tehnički {#datenschutz}

| Usluga | Podaci | Kada |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | IP adresa (zapis poslužitelja) | Pri otvaranju aplikacije i dokumentacije |
| Kartografske pločice: OpenStreetMap, Esri, OpenTopoMap | IP adresa i područje karte | Pri prikazu karte, ovisno o stilu |
| OpenFireMapov postupak | IP adresa i područje karte | Pri učitavanju hidranta u DE, AT, CH, LI, LU i karte OpenFireMapa u DE, AT, CH |
| Overpass poslužitelji | IP adresa, područje karte i OSM ime za čin | Pri učitavanju hidranta i određivanju čina |
| Nominatim | IP adresa i položaj hidranta | Pri slanju (naziv mjesta za komentar) |
| OpenStreetMap | Token, podaci hidranta, položaj | Pri prijavi, slanju, uređivanju i brisanju |

Na telefonu aplikacija u `localStorage` čuva token (`osm-auth`), vaše OSM ime i profilnu sliku, jezik, stil karte, zadnji položaj, popise za trenutačni prikaz te broj čina u predmemoriji. Fotografije i slike s kamere nikad se ne spremaju ni šalju. Pravno obvezujući tekst nalazi se u [pravilima privatnosti](/datenschutz/#en).

Ova dokumentacija ne učitava ništa s drugih poslužitelja: nema fontova, skripti ni analitike.

## Kvaliteta i objava {#qualitaet}

Svaka izmjena koda prolazi GitHub Actions postupak:

1. **Lint** s ESLintom i **sigurnosna provjera** ovisnosti.
2. **Prijevodi:** svih 15 jezika mora imati svaki tekst. Njemački i engleski su obavezni.
3. **Jedinični i integracijski testovi** s Vitestom: logika oznaka, prijava, prebacivanje Overpassa, sigurnosna pravila i stranice privatnosti.
4. **Produkacijska izrada**, uključujući ovu dokumentaciju.
5. **Mobilni testovi od početka do kraja** s Playwrightom na simuliranom Pixelu 5 i iPhoneu 12: dodavanje i uređivanje hidranta, prijava, karta i pravne stranice.

Nova verzija objavljuje se na GitHub Pages tek kad sve provjere prođu.

## Ova dokumentacija {#doku}

Dokumentacija se generira iz Markdown datoteka u projektnoj mapi `help/`. Playwright skripta automatski snima slike iz stvarne aplikacije u formatu telefona, uz simulirani GPS, kompas, kameru i prijavu. Mjeri i položaje gumba kako bi brojevi na slikama bili točni nakon promjena sučelja. Ništa se pritom ne šalje.

## Poveznice {#links}

- [Izvorni kod na GitHubu](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): karta podataka
- [OSM wiki: hidranti](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [OSM wiki: defibrilatori](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 na OpenStreetMapu](https://wiki.openstreetmap.org/wiki/OAuth)
