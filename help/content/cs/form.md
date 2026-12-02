---
title: Doplňte <em>údaje.</em>
nav: Přidat údaje
eyebrow: Kroky 3 a 4
icon: i-pencil
topnav: yes
summary: Typ, umístění, průměr, značka – a nahrání.
description: Zkontrolujte polohu, zvolte typ a umístění, zadejte průměr, číslo, zdroj vody a značku a nahrajte údaje do OpenStreetMap.
lead: Po fotografii zkontrolujete polohu a určíte, o jaký hydrant jde. Skoro nic není povinné. Vynechte vše, čím si nejste jistí.
order: 4
---

## Formulář {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Nahoře je mapa se značkou a fotografií, pod ní údaje a úplně dole tlačítko nahrání.
:::

1. **Zpět:** zahodí fotografii a znovu otevře fotoaparát.
2. **Značka:** zde bude hydrant přidán. Můžete ji posunout.
3. **Zvětšit mapu:** otevře mapu přes celou obrazovku pro přesné umístění.
4. **Fotografie:** klepnutím ji zvětšíte nebo uložíte.
5. **Typ:** co se na místě nachází? Viz níže.
6. **NAHRÁT NA OSM:** uloží hydrant do OpenStreetMap.

## Zkontrolujte polohu {#position}

Vpravo nahoře na mapě aplikace ukazuje přesnost GPS, například *„Přesnost GPS ±4 m. Před uložením zkontrolujte polohu.“* Pokud je přesnost nízká, polohu pečlivě zkontrolujte.

Leží značka přesně na hydrantu? Pokud ne:

- **Přetáhněte ji:** prstem ji posuňte na správné místo.
- **Klepněte:** klepnutím na mapu značku přesunete tam.
- **Přesněji:** tlačítkem vlevo dole mapu zvětšíte. Styl *Satellit* dobře ukazuje obrubníky a okraje trávníků.

Mapu lze kolem vaší polohy posunout asi o 200 metrů. Nic vzdálenějšího nelze přidat.

## Jaký typ zvolit? {#typ}

Vyberte to, co vidíte. Pokud si nejste jistí, zvolte typ, který bezpečně poznáte, a ostatní údaje nechte prázdné.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Nadzemní hydrant</h3><p>Stojí nad zemí jako sloupek, obvykle červený nebo žlutý, s vývody po stranách.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Podzemní hydrant</h3><p>Poklop v zemi, často s červenobílou značkou na blízké stěně nebo sloupku.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Nástěnný hydrant</h3><p>Přípojka ve stěně budovy nebo na ní, často za malými dvířky.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Suchovod</h3><p>Pevné potrubí bez tlaku vody. Vodu jím čerpají hasiči.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Cisterna / nádrž</h3><p>Podzemní nádrž s vodou pro hašení, obvykle se značkou a sací přípojkou.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Sací místo</h3><p>Připravené místo u rybníka, jezera nebo řeky, odkud hasiči čerpají vodu přímo.</p></div>
  </article>
</div>

Úplně dole je také **Defibrilátor**. Zvolte ho, chcete-li přidat AED místo hydrantu. Formulář pak přejde na vlastní pole. Viz [Defibrilátory](../aed/).

:::figure form-type spots=main,more,aed,sign
Výběr typu: (1) dva nejčastější typy, (2) další vodní zdroje, (3) defibrilátor, (4) značka pouze pro podzemní hydranty.
:::

### Značka podzemního hydrantu {#schild}

Podzemní hydrant se pod sněhem, listím nebo zaparkovaným autem hledá obtížně. K tomu slouží značka. V Německu je to tabulka s červeným okrajem, velkým **H**, průměrem a dvěma údaji o vzdálenosti. Zvolte:

- **Ano**, pokud značku vidíte,
- **Ne**, pokud tam určitě není,
- **Neznámé**, pokud ji nevidíte nebo si nejste jistí.

Pokud je na značce například *H 100*, číslo **100** je průměr potrubí v milimetrech. Zadejte ho níže do pole *Průměr*.

## Umístění a údaje {#details}

:::figure form-details spots=position,diameter,ref,source
Údaje pod typem: (1) umístění, (2) průměr, (3) číslo, (4) zdroj vody.
:::

Všechna tato pole jsou volitelná. Prázdná pole se neukládají.

| Pole | Co zadat | Výsledná značka |
| --- | --- | --- |
| **Umístění** | Kde hydrant je? *Chodník*, *Ulice*, *Parkoviště*, *Zeleň* nebo *Žádné*. | <code>fire_hydrant:position</code> |
| **Průměr / velikost** | Průměr potrubí v milimetrech, například <code>80</code>, <code>100</code> nebo <code>150</code>. Je na značce. Pouze pro hydranty. | <code>fire_hydrant:diameter</code> |
| **Objem** | Kapacita v m³, například <code>100</code>. Jen pro cisterny. | <code>water_tank:volume</code> |
| **Číslo / ref** | Číslo na hydrantu nebo značce, pokud existuje. | <code>ref</code> |
| **Zdroj vody** | Odkud voda pochází. U nových hydrantů je předvolen vodovodní řad; u sacích míst například rybník nebo řeka. | <code>water_source</code> |
| **Poznámka** | Upozornění pro ostatní mapující, například „poklop často zakrývá auto“. Ukládá se veřejně. | <code>note</code> |

:::warn Zadejte jen to, čím jste si jistí
Špatný průměr je horší než žádný. Hasiči podle těchto údajů plánují. Nehádejte; přečtěte údaj na značce nebo hydrantu.
:::

## Nahrání {#hochladen}

Je vše v pořádku? Klepněte na **NAHRÁT NA OSM**. Aplikace ukáže, co právě dělá:

:::steps
1. **Zjištění názvu místa:** aplikace požádá Nominatim o název ulice a obce. Název přidá do popisu změny.
2. **Otevření sady změn:** OpenStreetMap vytvoří sadu změn, například „Adding Hydrant in Nürnberg via Hydranten Jäger“.
3. **Uložení hydrantu:** vytvoří se bod s jeho značkami.
4. **Uzavření sady změn:** hotovo. Zobrazí se ID nového uzlu a číslo sady změn.
:::

:::figure upload
Nahrání proběhlo úspěšně: aplikace ukazuje záznam, ID nového hydrantu a číslo sady změn.
:::

Klepněte na **Hotovo**. Vrátíte se na úvodní obrazovku a nový hydrant už bude na mapě.

:::note Kdy ho uvidí ostatní?
Do OpenStreetMap se uloží okamžitě. Mapy jako [OpenFireMap](https://openfiremap.org/) ho obvykle převezmou během několika minut až hodin.
:::

### Když se něco pokazí {#fehler}

- **„Chybí přihlašovací údaje OSM“:** nejste připojeni k OpenStreetMap. Přihlaste se v nastavení, viz [Začínáme](../getting-started/#anmelden).
- **„Nahrání se nezdařilo“:** obvykle vypadlo připojení. Zkontrolujte síť a zkuste nahrání znovu. Formulář zůstane zachovaný.
- Další pomoc najdete v [FAQ](../faq/#probleme).
