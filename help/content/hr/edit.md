---
title: Provjerite i <em>ispravite.</em>
nav: Provjera i uređivanje
eyebrow: Postojeći hidranti
icon: i-check-circle
summary: Ispravite postojeće hidrante i brišite ih samo kad je to opravdano.
description: Na terenu provjerite hidrante koji su već u OpenStreetMapu, ispravite vrstu, lokaciju i položaj te izbrišite samo one koji su zaista uklonjeni.
lead: Mnogi hidranti već su ucrtani, ali ne uvijek ispravno. Provjera i ispravak na terenu često su vatrogascima korisniji od novog unosa.
order: 5
---

## Otvorite hidrant {#oeffnen}

:::steps
1. Dođite do hidranta koji je na karti prikazan kao crvena ili plava točka.
2. **Dodirnite točku.** Aplikacija izravno s OpenStreetMapa učitava trenutačne podatke.
3. Otvara se obrazac **„Uredi objekt”** sa svim spremljenim podacima.
:::

Za uređivanje morate biti prijavljeni. Fotografija nije potrebna.

## Što možete promijeniti {#aendern}

:::figure edit spots=marker,way,change
Hidrant u načinu uređivanja: (1) spremljeni položaj, (2) može li se položaj promijeniti, (3) promjena položaja.
:::

Pri uređivanju se otvara velika karta. Oznaka prikazuje položaj spremljen na OpenStreetMapu. Ne možete je samo povući, kako slučajnim prelaskom prsta ne biste pomaknuli hidrant.

### Promijenite položaj {#position}

:::steps
1. Dodirnite **Promijeni položaj**. Karta se otvara preko cijelog zaslona, a u sredini se pojavljuje **nišan**.
2. Pomičite kartu dok nišan ne bude točno na hidrantu.
3. Dodirnite **Koristi ovaj položaj**. **Vrati izvorni položaj** vraća staru točku, a **Odustani** ostavlja sve kako jest.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Promjena položaja: (1) nišan, (2) povratak na spremljeni položaj, (3) odustani, (4) primijeni novi položaj.
:::

Dolje lijevo na karti možete vidjeti smijete li promijeniti položaj:

- *„Položaj se može promijeniti”*: hidrant je samostalna točka.
- *„Položaj je zaključan: čvor je dio puta”*: hidrant je dio linije na OpenStreetMapu, npr. zida zgrade ili ograde. Pomicanjem bi se linija izobličila. Za ispravak položaja upotrijebite OSM uređivač poput [iD-a](https://www.openstreetmap.org/edit).
- *„Pripadnost putu nije jasna”*: aplikacija nije mogla provjeriti, obično zbog mrežne veze. Radi sigurnosti položaj ostaje zaključan. **Ponovno provjeri pripadnost putu** pokušava još jednom.

### Vrsta i pojedinosti {#details}

:::figure edit-form spots=type,position,update
Niže u obrascu: (1) vrsta, (2) lokacija i ostali podaci, (3) spremanje.
:::

1. **Vrsta:** npr. promjena s *Nadzemni* na *Podzemni* ako je pogrešno ucrtan. Ako bi se zbog nove vrste uklonili podaci koji joj ne pripadaju, aplikacija će ih najprije prikazati i zatražiti potvrdu.
2. **Lokacija i podaci:** lokacija, promjer, broj, izvor vode, znak i bilješka.
3. **Spremanje:** čim nešto promijenite, gumb pri dnu kaže **Ažuriraj OSM**. Ako nema promjena, piše **Natrag**.

Prije spremanja aplikacija navodi **što će se promijeniti** i pita *„Spremiti ove promjene u učitani OSM objekt?”*. Spremaju se samo podaci koje ste promijenili. Sve ostalo ostaje isto, uključujući oznake koje obrazac ne poznaje, npr. `operator` ili `survey:date`. Vrijednosti koje aplikacija ne može prikazati označene su kao *„Nepoznata postojeća vrijednost”* i ne mijenjaju se.

Ako nakon izmjene izađete iz uređivanja, aplikacija pita želite li odbaciti promjene.

### Ako je netko bio brži {#konflikt}

Ako je netko uredio isti hidrant dok vam je obrazac bio otvoren, aplikacija ništa ne prepisuje. Prikazuje **OSM sukob** i pokazuje što se *promijenilo nakon učitavanja*. Vi odlučujete:

- **Zadrži skicu:** uneseni podaci ostaju kako biste ih mogli provjeriti.
- **Ponovno učitaj aktualnu verziju:** aplikacija ponovno učitava hidrant. Zatim ponovno unesite svoju izmjenu.

## Brisanje {#loeschen}

:::figure edit-delete spots=delete
Pri samom dnu obrasca nalazi se Brisanje. Aplikacija još jednom pita prije nego što išta učini.
:::

Pri dnu obrasca nalazi se **Obriši**. Aplikacija pita *„Stvarno obrisati hidrant?”*. Tek nakon vaše potvrde točka se uklanja s OpenStreetMapa.

:::warn Brišite samo ako je zaista nestao
Hidrant brišite samo ako ste **na terenu** sigurni da više ne postoji. Podzemni hidrant ispod automobila ili lišća nije nestao. Ako niste sigurni, ostavite ga i dodajte **bilješku**, npr. „Nije pronađen 12. listopada, možda je prekriven asfaltom.”
:::

Ako je hidrant samo na pogrešnom mjestu, pomaknite ga umjesto da ga izbrišete i ponovno dodate. Tako čuva povijest na OpenStreetMapu.

## Kako izgleda dobar unos {#qualitaet}

Hidrant je dobro ucrtan kada:

- točka je **točno** na hidrantu (kod podzemnog na poklopcu),
- **vrsta** je ispravna,
- za podzemne hidrante zabilježen je **znak**,
- **promjer** je pročitan sa znaka, a ne nagađan.

Ako nešto od toga nedostaje, vrijedi ga ponovno provjeriti.
