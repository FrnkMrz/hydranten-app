---
title: Přidejte <em>hydrant.</em>
nav: Přidat hydrant
eyebrow: Kroky 1 a 2
icon: i-camera
topnav: yes
summary: Kde stát, GPS a kompas, kontrolní fotografie.
description: Postavte se správně před hydrant, sledujte GPS a kompas a pořiďte fotografii. Proč aplikace umístí značku tři metry před vás.
lead: Postavte se před hydrant, namiřte na něj telefon a stiskněte spoušť. Aplikace vypočítá, kde hydrant je.
order: 3
---

## Jak to funguje {#ablauf}

:::steps
1. Na úvodní obrazovce klepněte na **START**. Otevře se fotoaparát.
2. Postavte se asi **3 metry před hydrant** a namiřte na něj telefon držený svisle.
3. Počkejte, až se vpravo nahoře místo *„GPS: Hledám…“* zobrazí souřadnice.
4. Stiskněte **kulaté tlačítko spouště**. Aplikace získá aktuální polohu a otevře formulář.
:::

:::figure camera spots=back,gps,compass,shutter
Pohled fotoaparátu: (1) návrat na začátek, (2) poloha GPS, (3) směr telefonu podle kompasu, (4) spoušť.
:::

1. **Zpět:** zruší akci a vrátí vás na úvodní obrazovku.
2. **GPS:** vaše poloha ve stupních. Pokud se zobrazuje *„GPS: Hledám…“*, telefon ještě polohu nezjistil.
3. **Kompas:** směr, kterým míří telefon, ve stupních (0° = sever, 90° = východ).
4. **Spoušť:** pořídí fotografii a uloží polohu i směr.

## Proč 3 metry? {#drei-meter}

Když hydrant fotografujete, nestojíte přímo na něm, ale před ním. Kdyby aplikace použila jen vaši polohu GPS, každý hydrant by se ocitl o několik metrů za skutečným místem, často uprostřed chodníku nebo silnice.

Proto aplikace vypočítá **vaši polohu + 3 metry ve směru, kterým se díváte**. Tam umístí značku. Směr určuje kompas podle toho, kam míří zadní strana telefonu.

:::diagram offset
Od polohy GPS se aplikace posune tři metry ve směru kompasu a tam umístí značku.
:::

:::tip Jak zamířit přesně
- Držte telefon **svisle** a namiřte fotoaparát na hydrant.
- Držte se dál od **aut, lamp a kovových plotů**. Ruší kompas.
- Pokud údaj o směru poskakuje, jednou opište telefonem **osmičku**. Tím kompas zkalibrujete.
- Jestli jste zjevně blíž nebo dál než 3 metry, posuňte značku ručně v dalším kroku.
:::

Pokud telefon nemá kompas nebo jste nepovolili jeho použití, aplikace umístí značku na vaši polohu GPS. Ve formuláři ji můžete posunout.

## Kvalitní GPS {#gps}

Aplikace přijme pouze **aktuální** polohu (nejvýše 20 sekund starou) s přesností **alespoň 40 metrů**. Jinak se zobrazí *„Není dostupná dostatečně přesná a aktuální poloha.“*

- **Venku je příjem lepší než uvnitř.** Vysoké budovy, stromy a mosty signál zeslabují.
- **Krátké čekání pomůže.** GPS často potřebuje několik sekund po otevření aplikace.
- **GPS se zaseklo?** Na chvíli otevřete mapovou aplikaci (Apple Maps nebo Google Maps), aby se GPS probudilo, a potom se vraťte do Hydranten Jäger.

## Fotografie {#foto}

Fotografie slouží **ke kontrole**. Pomůže vám ve formuláři rozpoznat typ a doloží, co jste našli.

- **Nenahrává se** ani se neanalyzuje. Zůstává jen v paměti prohlížeče a po dokončení záznamu zmizí.
- Chcete-li si ji ponechat, klepněte na malý náhled ve formuláři a pak na **Uložit**. Na telefonu se otevře nabídka sdílení, kde můžete vybrat například *Uložit obrázek*.
- Uložená kopie obsahuje v datech obrázku (EXIF) **GPS polohu hydrantu**. Hodí se pro vaše záznamy. Při sdílení počítejte s tím, že se spolu s obrázkem předá i poloha.

:::figure photo spots=save,cancel
Klepněte na náhled: (1) uložení nebo sdílení kopie s polohou GPS, (2) návrat do formuláře.
:::

:::warn Nefotografujte prosím
Lidi, registrační značky ani jmenovky u zvonků. Na soukromý pozemek vstupujte jen se svolením. Hydrant na dvoře často stačí zkontrolovat z chodníku.
:::

## Nemáte fotoaparát? {#keine-kamera}

Pokud se zobrazí *„Fotoaparát není dostupný“*, prohlížeč k němu nemá přístup. Povolte ho podle návodu v části [Začínáme](../getting-started/#freigaben). Pokud fotoaparát používá jiná aplikace, například videohovor, zavřete ji.

Dále: [podrobnosti o hydrantu](../form/).
