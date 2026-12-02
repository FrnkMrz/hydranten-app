---
title: <em>Mapa.</em>
nav: Mapa
eyebrow: Úvodní obrazovka
icon: i-map
summary: Symboly, stav dat, styl mapy a funkce tlačítek.
description: Co vidíte na úvodní obrazovce: hydranty, vodní zdroje a defibrilátory, svou polohu, stav dat a styl mapy.
lead: Úvodní obrazovka ukazuje, co už je ve vašem okolí zmapováno. Na první pohled poznáte, kde hydrant ještě chybí.
order: 2
---

## Přehled {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
Úvodní obrazovka: nahoře mapa okolí, pod ní čtyři kroky a tlačítko Start.
:::

1. **Hydrant:** červená tečka. Klepnutím otevřete jeho údaje ke kontrole nebo úpravě.
2. **Defibrilátor:** zelený symbol se srdcem.
3. **Vy:** modrý špendlík označuje vaši aktuální polohu GPS.
4. **Zvětšit mapu:** zobrazí mapu přes celou obrazovku.
5. **Poloha:** získá novou polohu GPS a vycentruje na ni mapu.
6. **START:** otevře fotoaparát pro přidání hydrantu.
7. **Jazyk:** k dispozici je 15 jazyků. Vaše volba se uloží.
8. **Účet:** zobrazuje *OSM Login* nebo vaše jméno OSM a vede do nastavení.
9. **Informace:** verze, odkaz na tuto dokumentaci, právní informace a ochrana osobních údajů.

## Co znamenají symboly {#symbole}

| Symbol | Význam | Značka OSM |
| --- | --- | --- |
| Červená tečka | Hydrant: nadzemní, podzemní, nástěnný nebo suchý | <code>emergency=fire_hydrant</code> |
| Modrá tečka | Cisterna nebo sací místo | <code>emergency=water_tank</code>, <code>emergency=suction_point</code> |
| Zelený čtverec se srdcem | Defibrilátor (AED) | <code>emergency=defibrillator</code> |
| Modrý špendlík | Vaše poloha | – |

Pokud jste právě něco nahráli nebo smazali, mapa to zobrazí hned, ještě než zdroje dat změnu převezmou. Více se dozvíte na stránce [Technika](../technology/#sofort-sichtbar).

## Zobrazená oblast {#ausschnitt}

Mapa se otevře poblíž vaší polohy, abyste viděli každý hydrant zvlášť. Můžete s ní pohybovat asi **200 metrů** každým směrem. Přibližujte a oddalujte dvěma prsty.

Tento limit je záměrný. Mapujte jen to, co můžete ověřit na místě, ne hydranty na druhém konci města. Pro prohlížení jinde použijte [OpenFireMap](https://openfiremap.org/), která zobrazuje stejná data po celém světě.

:::figure map-full spots=close,locate
Mapa přes celou obrazovku: (1) návrat k běžnému zobrazení, (2) opětovné určení polohy.
:::

## Stav dat {#datenstand}

Při načítání se nahoře zobrazí krátká zpráva o tom, co se děje:

- *„Načítání dat mapy…“*: aplikace načítá hydranty ve vaší oblasti.
- *„Načítání dat trvá déle“*: servery jsou pomalé. Aplikace zkouší další server, pokud je to potřeba.
- *„Data mapy jsou aktuální“*: vše je načteno. Zpráva za chvíli zmizí.
- *„Dostupná data – aktualizace se nezdařila“*: vidíte naposledy načtené body. Nedávné změny mohou chybět.
- *„Data mapy momentálně nejsou dostupná“*: nelze se spojit s žádným zdrojem dat. Zkontrolujte síť a klepněte na tlačítko polohy.

V Německu, Rakousku, Švýcarsku, Lichtenštejnsku a Lucembursku pocházejí hydranty z rychlé regionální datové sady OpenFireMap. Aplikace pak živě kontroluje novější změny v OpenStreetMap. Jinde se ptá přímo OpenStreetMap (Overpass). Podrobnosti jsou na stránce [Technika](../technology/#daten-laden).

## Styl mapy {#kartenstil}

V nastavení si vyberte jedno ze čtyř podkladových zobrazení:

- **OpenFireMap** (výchozí): vlastní styl mapy pro hasiče z dat OpenStreetMap. Klidné plochy bez červené barvy zvýrazňují hydranty a hasičské stanice. Dále zobrazuje čitelná čísla domů, šipky jednosměrných ulic, mosty, tunely, železniční přejezdy a důležité budovy, například nemocnice, školy, školky a domovy péče. Je dostupná v Německu, Rakousku a Švýcarsku. Jinde aplikace automaticky zobrazí běžnou mapu OpenStreetMap.
- **Standardní:** běžná mapa OpenStreetMap z celého světa.
- **Satellit:** satelitní snímky od Esri. Hodí se pro přesné umístění hydrantu na okraj chodníku nebo na trávník.
- **Topo:** OpenTopoMap s vrstevnicemi. Hodí se pro sací místa a cisterny v přírodě.

Styl se použije na mapě úvodní obrazovky i ve formuláři. Změna se projeví okamžitě, i když už je mapa otevřená.

## Informace a právní údaje {#info}

:::figure info
Dialog informací: verze aplikace, odkaz na návod, upozornění k použití, právní informace, ochrana osobních údajů a licence.
:::

Ikona **ⓘ** vpravo dole vás vždy zavede k této dokumentaci, právním informacím a zásadám ochrany osobních údajů. Obsahuje také důležité upozornění: **Hydranten Jäger není aplikace pro tísňové situace.** Data mohou být neúplná nebo zastaralá.
