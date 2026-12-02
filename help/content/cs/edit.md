---
title: Zkontrolujte a <em>opravte.</em>
nav: Kontrola a úpravy
eyebrow: Existující hydranty
icon: i-check-circle
summary: Opravujte existující hydranty a mažte jen ty, které zmizely.
description: V terénu kontrolujte hydranty už zapsané v OpenStreetMap, opravte typ a polohu a mažte jen hydranty, které skutečně přestaly existovat.
lead: Mnoho hydrantů už je zmapovaných, ale ne vždy správně. Kontrola a oprava přímo na místě často pomůže hasičům víc než nový záznam.
order: 5
---

## Otevřete hydrant {#oeffnen}

:::steps
1. Najděte hydrant, který se na mapě zobrazuje jako červená nebo modrá tečka.
2. **Klepněte na tečku.** Aplikace načte aktuální údaje přímo z OpenStreetMap.
3. Otevře se formulář **„Upravit hydrant“** se všemi uloženými údaji.
:::

Pro úpravu musíte být přihlášení. Fotografie není potřeba.

## Co můžete změnit {#aendern}

:::figure edit spots=marker,way,change
Hydrant v režimu úprav: (1) uložená poloha, (2) zda lze polohu změnit, (3) změna polohy.
:::

Při úpravě otevře aplikace velkou mapu. Značka ukazuje polohu uloženou v OpenStreetMap. Záměrně ji zde **nelze jen tak přetáhnout**, aby přejetí prstem po telefonu hydrant omylem neposunulo.

### Změna polohy {#position}

:::steps
1. Klepněte na **Změnit polohu**. Mapa vyplní celou obrazovku a uprostřed se zobrazí zaměřovací kříž.
2. Posouvejte mapu, dokud nebude kříž přesně nad hydrantem.
3. Klepněte na **Použít polohu**. Volba **Obnovit původní polohu** vrátí původní bod; **Zrušit** ponechá vše beze změny.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Změna polohy: (1) zaměřovací kříž, (2) návrat k uložené poloze, (3) zrušení, (4) použití nové polohy.
:::

Vlevo dole na mapě uvidíte, zda lze polohu změnit:

- *„Pozice nastavitelná“*: hydrant je samostatný bod.
- *„Poloha uzamčena: uzel je součástí way.“*: hydrant je součástí linie v OpenStreetMap, například stěny budovy nebo plotu. Přesunutí by linii ohnulo. K opravě polohy použijte editor OSM, například [iD](https://www.openstreetmap.org/edit).
- *„Členství ve way není jasné“*: aplikace to nemohla ověřit, obvykle kvůli síti. Pro jistotu zůstane poloha uzamčená. **Znovu ověřit členství ve way** zkusí kontrolu ještě jednou.

### Typ a údaje {#details}

:::figure edit-form spots=type,position,update
Níže ve formuláři: (1) typ, (2) poloha a další údaje, (3) uložení.
:::

1. **Typ:** například změna z *Nadzemní* na *Podzemní*, pokud byl hydrant chybně zmapovaný. Pokud nové hodnotě neodpovídají některé údaje, aplikace je nejprve zobrazí a zeptá se.
2. **Poloha a údaje:** umístění, průměr, číslo, zdroj vody, značka a poznámka.
3. **Uložit:** jakmile něco změníte, tlačítko dole zobrazí **Aktualizovat OSM**. Bez změn nabízí **Zpět**.

Před uložením aplikace vypíše **co se změní** a zeptá se: *„Uložit tyto změny do načteného objektu OSM?“*. Uloží se pouze údaje, které jste skutečně změnili. Všechno ostatní zůstane, včetně značek, které formulář nezná (například <code>operator</code> nebo <code>survey:date</code>). Hodnoty, které aplikace neumí zobrazit, označí jako *„Neznámá existující hodnota“* a ponechá je beze změny.

Když po provedení změn úpravu opustíte, aplikace se zeptá, zda chcete změny zahodit.

### Když vás někdo předběhl {#konflikt}

Pokud stejný hydrant upravil někdo jiný, zatímco jste měli formulář otevřený, aplikace nic nepřepíše. Oznámí **konflikt OSM** a ukáže, co se **změnilo od načtení**. Rozhodněte se:

- **Ponechat koncept:** vaše zadání zůstane a můžete ho zkontrolovat.
- **Načíst aktuální verzi:** aplikace hydrant načte znovu. Potom změnu zadejte znovu.

## Smazání {#loeschen}

:::figure edit-delete spots=delete
Úplně dole ve formuláři je tlačítko Smazat. Aplikace se ještě jednou zeptá, než něco provede.
:::

Úplně dole ve formuláři je **Smazat**. Aplikace se zeptá *„Opravdu smazat hydrant?“*. Bod se z OpenStreetMap odstraní až po vašem potvrzení.

:::warn Mažte jen hydranty, které opravdu zmizely
Hydrant smažte, jen pokud jste se **na místě** ujistili, že už neexistuje. Podzemní hydrant zakrytý autem nebo listím nezmizel. Pokud si nejste jistí, ponechte ho a přidejte **poznámku**, například „12. října nenalezen, možná překrytý asfaltem“.
:::

Pokud je hydrant jen na špatném místě, přesuňte ho místo smazání a nového přidání. Zachováte tím jeho historii v OpenStreetMap.

## Jak vypadá kvalitní záznam {#qualitaet}

Hydrant je dobře zmapovaný, když:

- bod leží **přesně** na hydrantu (u podzemního na poklopu),
- je správný **typ**,
- u podzemních hydrantů je zaznamenána **značka**,
- **průměr** je odečtený ze značky, ne odhadnutý.

Pokud něco z toho chybí, stojí za to hydrant znovu navštívit.
