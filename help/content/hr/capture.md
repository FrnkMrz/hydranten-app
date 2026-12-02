---
title: Dodajte <em>hidrant.</em>
nav: Dodaj hidrant
eyebrow: Koraci 1 i 2
icon: i-camera
topnav: yes
summary: Gdje stati, GPS i kompas te snimanje fotografije za provjeru.
description: Stanite pred hidrant, pratite GPS i kompas pa ga fotografirajte. Saznajte zašto se oznaka postavlja 3 metra ispred vas.
lead: Stanite pred hidrant, usmjerite telefon prema njemu i dodirnite okidač. Aplikacija izračunava položaj hidranta.
order: 3
---

## Kako radi {#ablauf}

:::steps
1. Na početnom zaslonu dodirnite **START**. Otvorit će se kamera.
2. Stanite otprilike **3 metra ispred hidranta** i usmjerite uspravno držani telefon prema njemu.
3. Pričekajte da se gore desno prikažu koordinate umjesto poruke *„GPS: Traženje…”*.
4. Dodirnite **okrugli okidač**. Aplikacija osvježava vašu lokaciju i otvara obrazac.
:::

:::figure camera spots=back,gps,compass,shutter
Prikaz kamere: (1) povratak na početni zaslon, (2) GPS položaj, (3) smjer kompasa, (4) okidač.
:::

1. **Natrag:** prekida postupak i vraća vas na početni zaslon.
2. **GPS:** vaš položaj u stupnjevima. Ako piše *„GPS: Traženje…”*, telefon još nema lokaciju.
3. **Kompas:** smjer u kojem je telefon usmjeren, u stupnjevima (0° = sjever, 90° = istok).
4. **Okidač:** snima fotografiju i preuzima položaj i smjer.

## Zašto 3 metra? {#drei-meter}

Kad fotografirate hidrant, stojite ispred njega, a ne na njemu. Kad bi aplikacija koristila samo vaš GPS položaj, hidrant bi bio nekoliko metara predaleko, često nasred pločnika ili kolnika.

Zato aplikacija računa: **vaš položaj + 3 metra u smjeru gledanja**. Oznaka se postavlja upravo ondje. Smjer određuje kompas, odnosno strana telefona prema kojoj je okrenut.

:::diagram offset
Od vašeg GPS položaja aplikacija prelazi 3 metra u smjeru kompasa i ondje postavlja oznaku.
:::

:::tip Za precizniji rezultat
- Držite telefon **uspravno**, a kameru usmjerite izravno prema hidrantu.
- Odmaknite se od **automobila, uličnih svjetiljki i metalnih ograda** jer utječu na kompas.
- Ako broj stupnjeva jako oscilira, jednom pomaknite telefon u obliku ležeće **osmice**. Time se kompas ponovno kalibrira.
- Ako ste znatno bliže ili dalje od 3 metra, oznaku u sljedećem koraku jednostavno pomaknite ručno.
:::

Ako telefon nema kompas ili niste dali dopuštenje, aplikacija postavlja oznaku na vaš GPS položaj. I tada je možete pomaknuti u obrascu.

## Dobar GPS signal {#gps}

Aplikacija prihvaća samo **svjež** položaj (star najviše 20 sekundi) i preciznost od **najmanje 40 metara**. U suprotnom se prikazuje *„Nema dovoljno precizne i aktualne lokacije”*.

- **Vani je bolje nego unutra.** Uske ulice, drveće i mostovi pogoršavaju signal.
- **Kratko pričekajte.** GPS-u nakon otvaranja aplikacije često treba nekoliko sekundi.
- **GPS ne radi?** Nakratko otvorite aplikaciju za karte, poput Apple Karti ili Google Mapsa, da biste pokrenuli GPS. Zatim se vratite u Hydranten Jäger.

## Fotografija {#foto}

Fotografija je **slika za vašu provjeru**. Pomaže vam prepoznati tip u obrascu i dokumentira što ste pronašli.

- **Ne šalje se i ne analizira.** Ostaje samo u memoriji preglednika i nestaje kad završite unos.
- Želite je sačuvati? Dodirnite malu sličicu u obrascu pa **Spremi**. Na telefonu se otvara izbornik dijeljenja, u kojem možete odabrati, primjerice, *Spremi sliku*.
- Spremljena kopija sadržava **GPS položaj hidranta** u EXIF podacima slike. Korisna je za vašu evidenciju. Imajte na umu da je položaj uključen kad dijelite fotografiju.

:::figure photo spots=save,cancel
Dodirnite sličicu: (1) spremite ili podijelite kopiju s GPS položajem, (2) povratak na obrazac.
:::

:::warn Što ne fotografirati
Nemojte fotografirati ljude, registarske pločice ni kućne brojeve. Ne ulazite na privatni posjed bez dopuštenja. Za hidrant u dvorištu često je dovoljan pogled s pločnika.
:::

## Kamera ne radi? {#keine-kamera}

Ako se prikaže *„Kamera nije dostupna”*, preglednik nema pristup. Dopustite kameru prema uputama u odjeljku [Prvi koraci](../getting-started/#freigaben). Ako kameru koristi druga aplikacija, primjerice za videopoziv, zatvorite je.

Nastavite na [podatke o hidrantu](../form/).
