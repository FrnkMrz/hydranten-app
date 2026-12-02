---
title: Pitanja <em>i pomoć.</em>
nav: Pitanja i pomoć
eyebrow: ČPP
icon: i-question
topnav: yes
summary: Česta pitanja i rješenja kad nešto ne radi.
description: Odgovori na česta pitanja o aplikaciji Hydranten Jäger i pomoć za probleme s GPS-om, kompasom, kamerom, prijavom i slanjem.
lead: Najčešća pitanja i savjeti kad nešto zapne. Nema vašeg pitanja? Javite nam se.
order: 8
---

## Općenito {#allgemein}

### Je li ovo službena vatrogasna aplikacija? {#offiziell}

Nije. Hydranten Jäger besplatan je projekt zajednice koji se temelji na OpenStreetMapu. Ucrtani su podaci javni, ali ne zamjenjuju službene planove hidrantske mreže vodovoda.

### Plaća li se aplikacija? {#kosten}

Ne. Besplatna je, bez oglasa i praćenja. Izvorni je kod otvoren ([GitHub](https://github.com/FrnkMrz/hydranten-app)).

### Moram li nešto instalirati? {#installation}

Ne. Aplikacija radi u pregledniku. Za brzi pristup dodajte je na početni zaslon; pogledajte [Prvi koraci](../getting-started/#installieren).

### Trebam li OSM račun? {#konto}

Ne za pregled karte. Za slanje, uređivanje i brisanje trebate ga jer je svaka izmjena na OpenStreetMapu vezana uz račun. Račun je besplatan.

### Radi li aplikacija svugdje? {#weltweit}

Da, širom svijeta. U Njemačkoj, Austriji, Švicarskoj, Lihtenštajnu i Luksemburgu karta se učitava posebno brzo jer postoji poseban skup podataka. Drugdje podaci dolaze izravno s OpenStreetMapa.

### Kad će drugi vidjeti moj hidrant? {#sichtbar}

U aplikaciji se vidi odmah. Sprema se na OpenStreetMap čim ga pošaljete. Karte i usluge koje koriste OSM podatke obično ga preuzmu za nekoliko minuta ili sati.

### Čemu služe činovi? {#dienstgrade}

Što je više hidranta povezano s vašim računom, to je viši vaš čin u bavarskim vatrogasnim postrojbama, od Feuerwehranwärter (pripravnik) do Kreisbrandrat (okružni vatrogasni zapovjednik). Pogledajte [Račun i čin](../account/#dienstgrade).

### Smijem li ucrtavati hidrante na privatnom zemljištu? {#privat}

Da, ako ih vidite s javne površine. Ne ulazite na posjed bez dopuštenja.

## Privatnost {#datenschutz}

### Sprema li se moja fotografija negdje? {#foto}

Ne. Fotografija se privremeno obrađuje samo u pregledniku. Ne šalje se niti analizira. Samo ako je izričito spremite ili podijelite, kopija s GPS položajem dospijeva na vaš uređaj.

### Što OpenStreetMap prikazuje o meni? {#oeffentlich}

Vaše OSM korisničko ime, vrijeme izmjene i što ste promijenili. Tako OpenStreetMap funkcionira: sve izmjene javno su dostupne. Nitko ne vidi gdje ste stajali dok ste fotografirali, samo položaj hidranta.

### Što aplikacija sprema na moj telefon? {#lokal}

Prijavu, jezik, stil karte, zadnju lokaciju i hidrante koje ste upravo dodali ili obrisali. Ti podaci ostaju u pohrani preglednika na telefonu. Opcija *Resetiranje aplikacije* briše ih. Točan popis nalazi se u [pravilima privatnosti](/datenschutz/#en).

## Kad nešto zapne {#probleme}

### „GPS nije dostupan” ili „Nema dovoljno precizne lokacije” {#gps}

- Smije li preglednik pristupiti lokaciji? Pogledajte [Prvi koraci](../getting-started/#freigaben).
- Je li uključena **precizna lokacija**? Aplikacija treba preciznost od barem 40 metara.
- Izađite van, dalje od visokih zgrada.
- Nakratko otvorite aplikaciju za karte kako biste aktivirali GPS, pa se vratite.

### Oznaka je pomaknuta {#marker}

Kompas obično ometaju obližnji metalni predmeti: automobili, svjetiljke ili ograde. Odmaknite se nekoliko koraka i pomaknite telefon u obliku osmice. Oznaku uvijek možete ručno povući prije slanja.

### Kompas pokazuje 0° ili se ne pomiče {#kompass}

Na iPhoneu aplikacija treba dopuštenje **Kretanje i orijentacija**. Zatraži ga kad dodirnete START. Ako ste ga odbili, potpuno zatvorite aplikaciju pa je ponovno otvorite. Računala obično nemaju kompas pa se oznaka postavlja na vašu lokaciju.

### „Kamera nije dostupna” {#kamera}

Dopustite pristup kameri za preglednik i zatvorite aplikacije koje je trenutačno koriste (npr. videopoziv).

### Na karti nema hidranta {#keine-hydranten}

- Piše li pri vrhu *„Podaci o hidrantima trenutačno nisu dostupni”*? Možda nema mreže ili su poslužitelji preopterećeni. Pričekajte trenutak i dodirnite gumb lokacije.
- Možda još nitko nije ucrtao hidrante u vašem području. Upravo zato ste ovdje!

### Prijava ne radi {#anmeldung}

- Dopušta li preglednik skočne prozore i preusmjeravanje na openstreetmap.org?
- Ako se nakon prijave ne vratite u aplikaciju, ponovno otvorite hydrantenjaeger.de i pokušajte još jednom.
- Za poruku *„401”* ili *„Nema OSM podataka za prijavu”* odjavite se u postavkama i ponovno povežite račun.

### Slanje nije uspjelo {#upload}

Provjerite internetsku vezu i ponovno pokušajte poslati. Obrazac je sačuvan. Ako aplikacija javi **sukob**, netko je upravo promijenio hidrant. Prikazat će se što je promijenjeno; odaberite *Ponovno učitaj aktualnu verziju* pa ponovno unesite izmjenu.

### Aplikacija se zamrzava ili prikazuje stare podatke {#haengt}

1. Potpuno zatvorite aplikaciju i ponovno je otvorite.
2. Ako se prikaže obavijest o novoj verziji, dodirnite **Ažuriraj sada**.
3. Ako to ne pomogne: Postavke › **Resetiranje aplikacije**. Morat ćete se ponovno prijaviti.

## Kontakt {#kontakt}

Pronašli ste grešku ili imate ideju? Pišite na [info@openfiremap.org](mailto:info@openfiremap.org) ili otvorite [prijavu na GitHubu](https://github.com/FrnkMrz/hydranten-app/issues). Korisni su model telefona, preglednik i snimka zaslona.
