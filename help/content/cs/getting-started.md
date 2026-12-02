---
title: <em>Začínáme.</em>
nav: Začínáme
eyebrow: Začátek
icon: i-user
topnav: yes
summary: Vytvořte si účet, přidejte aplikaci na plochu, povolte oprávnění a přihlaste se.
description: Vytvořte si účet OSM, přidejte Hydranten Jäger na plochu telefonu, povolte polohu, kompas a fotoaparát a připojte se k OpenStreetMap.
lead: Připraveno za pět minut. Potřebujete jen telefon a bezplatný účet OpenStreetMap. Nic se neinstaluje.
order: 1
---

## Co budete potřebovat {#voraussetzungen}

- **Chytrý telefon** s GPS, kompasem a fotoaparátem. Stačí každý současný iPhone nebo telefon s Androidem.
- **Aktuální prohlížeč:** Safari na iPhonu; Chrome, Firefox, Edge nebo Samsung Internet na Androidu.
- **Účet OpenStreetMap.** Je zdarma a vaše záznamy se později zobrazí pod tímto jménem.
- **Mobilní data nebo Wi-Fi.** Bez připojení mapa nenačte hydranty a nahrání se nezdaří.

Aplikace funguje i na počítači, ale je určená do terénu: stojíte před hydrantem, vyfotíte ho a odešlete záznam.

## Vytvořte si účet OSM {#osm-konto}

Účet OpenStreetMap už máte? Pak tuto část přeskočte.

:::steps
1. Otevřete [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Zvolte **uživatelské jméno**. Je veřejné a zobrazí se u každé vaší změny.
3. Potvrďte e-mail, který vám OpenStreetMap pošle.
4. Hotovo. Na OpenStreetMap už není potřeba nic dalšího nastavovat.
:::

:::tip Jaké jméno zvolit?
Vyberte si jméno, se kterým jste spokojení. Všechny změny v OpenStreetMap jsou veřejné, včetně těch, které provedete pro hasiče ve svém městě.
:::

## Přidejte aplikaci na plochu {#installieren}

Hydranten Jäger je webová aplikace (PWA). Otevřete v prohlížeči [hydrantenjaeger.de](/). Po přidání na plochu se spouští jako běžná aplikace: přes celou obrazovku, bez adresního řádku a rychleji.

### iPhone a iPad (Safari) {#ios}

:::steps
1. Otevřete **hydrantenjaeger.de** v Safari.
2. Dole klepněte na **Sdílet** (čtverec se šipkou nahoru).
3. Zvolte **Přidat na plochu** a potvrďte volbou **Přidat**.
:::

### Android (Chrome) {#android}

:::steps
1. Otevřete **hydrantenjaeger.de** v Chrome.
2. Vpravo nahoře klepněte na nabídku **⋮**.
3. Zvolte **Instalovat aplikaci** nebo **Přidat na plochu**.
:::

:::note Aktualizace se nabídnou samy
Když bude dostupná nová verze, aplikace zobrazí zprávu *„Je k dispozici nová verze aplikace.“* Klepněte na **Aktualizovat nyní**. Aplikace se nejprve zeptá, takže nepřijdete o rozpracovaný záznam.
:::

## Povolte polohu, kompas a fotoaparát {#freigaben}

Když poprvé klepnete na **START**, telefon požádá o tři oprávnění. Bez nich aplikace nefunguje:

| Oprávnění | K čemu slouží | Co se stane, když chybí |
| --- | --- | --- |
| **Poloha** | Kde stojíte. Aplikace z ní vypočítá polohu hydrantu. | Aplikace oznámí *„GPS není dostupné“*. |
| **Pohyb a orientace** (jen iPhone) | Kompas: kterým směrem se díváte. | Značka se umístí na vaši polohu místo 3 m před vás. |
| **Fotoaparát** | Kontrolní fotografie hydrantu. | Aplikace zobrazí *„Fotoaparát není dostupný“*. |

Odmítli jste některé oprávnění omylem? Povolte ho znovu v nastavení telefonu:

- **iPhone:** Nastavení › Aplikace › Safari › Nastavení webových stránek › Fotoaparát nebo Poloha. Zkontrolujte také Soukromí a zabezpečení › Polohové služby, zda smějí polohu používat webové stránky Safari. O oprávnění ke kompasu aplikace požádá znovu při dalším klepnutí na START.
- **Android:** V Chromu klepněte na ikonu vlevo od adresy › Oprávnění › povolte Polohu a Fotoaparát.

:::tip Přesná poloha?
V nastavení systému zapněte **přesnou polohu** (iPhone: „Přesná poloha“, Android: „Zlepšit přesnost polohy“). Aplikace přijímá jen polohy s přesností alespoň 40 metrů.
:::

## Připojte se k OpenStreetMap {#anmelden}

Mapu si můžete prohlížet bez přihlášení. Pro nahrávání je potřeba propojit účet OSM.

:::steps
1. Na úvodní obrazovce klepněte dole na **OSM Login**. Otevře se nastavení.
2. Klepněte na **Připojit k OSM**.
3. Otevře se web OpenStreetMap. Přihlaste se tam a povolte Hydranten Jäger přístup.
4. Aplikace se znovu otevře a zobrazí vaše jméno OSM. Hotovo.
:::

:::figure settings spots=account,history,style
Nastavení po přihlášení: (1) váš účet OSM, (2) historie změn, (3) styl mapy. Níže je vaše hodnost.
:::

Heslo zadáváte vždy pouze na OpenStreetMap, nikdy v aplikaci. Aplikace obdrží přístupový token přesně se dvěma oprávněními: číst vaše jméno a měnit data mapy. Zůstává v telefonu a automaticky se obnovuje. Technické podrobnosti najdete na stránce [Technika](../technology/#anmeldung).

## Připraveno {#bereit}

To je vše. Pokračujte k [mapě](../map/) nebo rovnou k [prvnímu hydrantu](../capture/).
