---
title: Účet, hodnost <em>a historie.</em>
nav: Účet a hodnost
eyebrow: Nastavení
icon: i-rank
summary: Hodnosti, historie, odhlášení a resetování.
description: Nastavení Hydranten Jäger – účet OSM, styl mapy, hasičské hodnosti, historie vašich změn a resetování aplikace.
lead: V nastavení vidíte, kdo jste v OpenStreetMap, kolik hydrantů se počítá k vašemu účtu a co jste nedávno změnili.
order: 7
---

## Nastavení {#einstellungen}

Otevřete ho tlačítkem se svým jménem (nebo *OSM Login*) v dolní části úvodní obrazovky.

:::figure settings spots=style,account,history,back
Nastavení: (1) styl mapy, (2) účet OSM, (3) historie, (4) návrat k mapě.
:::

1. **Styl mapy:** OpenFireMap, Standard, Satellit nebo Topo. Viz [Mapa](../map/#kartenstil).
2. **Účet OSM:** vaše jméno v OpenStreetMap. Zde se můžete přihlásit nebo odhlásit.
3. **Historie:** poslední změny.
4. **Zpět** na úvodní obrazovku.

Níže najdete svou **hodnost**, odkaz na tuto dokumentaci a *Resetovat aplikaci*.

## Hodnosti {#dienstgrade}

S každým hydrantem stoupáte v hodnostech dobrovolných hasičů v německém Bavorsku. Je to jen malá motivace. Názvy hodností zůstávají v němčině.

:::pair
:::figure settings-rank
Vaše aktuální hodnost se znakem a postupem k další úrovni.
:::
:::figure ranks
Klepnutím na hodnost zobrazíte všechny úrovně. Dosažené jsou světlejší.
:::
;;;

| Hodnost | od počtu hydrantů |
| --- | --- |
| Feuerwehranwärter (čekatel) | 0 |
| Feuerwehrmann | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1 000 |
| Oberbrandmeister | 2 500 |
| Hauptbrandmeister | 5 000 |
| Kommandant (velitel) | 10 000 |
| Kreisbrandmeister | 25 000 |
| Kreisbrandinspektor | 50 000 |
| Kreisbrandrat (okresní hasičský ředitel) | 100 000 |

### Co se počítá {#was-zaehlt}

Počítají se všechny **hydranty, cisterny a sací místa** v OpenStreetMap, jejichž aktuální verze pochází z vašeho účtu. Patří sem i záznamy vytvořené v jiných programech a hydranty, které jste pouze opravili. Defibrilátory se nepočítají.

Pokud některý z vašich hydrantů později upraví někdo jiný, od té chvíle se počítá jemu. Vaše číslo tedy může také klesnout.

Počet zjišťuje veřejný server Overpass a na telefonu se ukládá na jednu hodinu. Když jsou servery vytížené, aplikace zobrazí *„Hodnost teď nelze načíst – servery OSM jsou přetížené. Klepnutím to zkusíte znovu.“*

## Historie {#verlauf}

:::figure history
Historie: posledních deset uzavřených sad změn s datem, popisem a programem.
:::

**Historie** zobrazuje vašich posledních deset uzavřených sad změn (changesetů) na OpenStreetMap. Klepnutím na číslo záznamu jej otevřete na openstreetmap.org. Tam uvidíte také přesné značky, které byly uloženy.

## Odhlášení {#abmelden}

Volba **Odhlásit** odpojí aplikaci od účtu OSM. Přístupový token se z telefonu smaže. Vaše záznamy v OpenStreetMap samozřejmě zůstanou.

Chcete-li přístup aplikace odebrat také přímo na OpenStreetMap, otevřete na openstreetmap.org nastavení účtu, část *Aplikace OAuth 2*, a odeberte oprávnění Hydranten Jäger.

## Resetování aplikace {#zuruecksetzen}

Úplně dole v nastavení je **Resetovat aplikaci (nouzové řešení)**. Smaže vše, co aplikace uložila v telefonu: přihlášení, jazyk, styl mapy, poslední polohu i mezipaměť. Potom se aplikace spustí jako při prvním použití.

Použijte to jen tehdy, když aplikace zamrzne nebo zobrazuje něco podivného. Vaše data v OpenStreetMap to neovlivní.
