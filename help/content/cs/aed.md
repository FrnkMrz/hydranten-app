---
title: Přidejte <em>defibrilátor.</em>
nav: Defibrilátory
eyebrow: AED
icon: i-heart
summary: Zaznamenejte defibrilátory včetně polohy, přístupu a otevírací doby.
description: Přidejte do OpenStreetMap veřejně přístupné defibrilátory (AED) nebo doplňte jejich údaje – popis umístění, přístup, dobu přístupu, podlaží a provozovatele.
lead: Není to voda, ale je stejně důležitý. Defibrilátor může zachránit život, když ho někdo najde v prvních minutách. S Hydranten Jäger ho přidáte stejně rychle jako hydrant.
order: 6
---

## Přidejte nový defibrilátor {#neu}

:::steps
1. Vyfoťte ho stejně jako hydrant, ideálně samotné zařízení nebo zelenou značku AED.
2. Ve formuláři úplně dole vyberte typ **Defibrilátor**.
3. Pole hydrantu zmizí a místo nich se zobrazí **údaje o defibrilátoru**.
4. Vyplňte, co můžete zjistit, a klepněte na **NAHRÁT NA OSM**.
:::

Je-li AED uvnitř budovy, umístěte značku tam, kde se zařízení nachází, ne na ulici před budovou.

## Údaje {#angaben}

:::figure aed spots=where,access,hours
Údaje o defibrilátoru: (1) kde přesně je, (2) kdo ho může použít, (3) kdy je dostupný.
:::

**Všechna pole jsou volitelná.** Hodnota ponechaná na *Neuvedeno* se neuloží.

| Údaj | Příklad | Značka OSM |
| --- | --- | --- |
| **Popis umístění** | „Ve vstupní hale vlevo od výtahu“. Pomohou tlačítka *Vchod*, *Hala*, *Recepce* a *Schodiště*. | <code>defibrillator:location</code> |
| **Přístup** | *Veřejný přístup*, *Pro zákazníky*, *Soukromý přístup* | <code>access</code> |
| **Doba přístupu** | *Nepřetržitě (24/7)* nebo *V určitou dobu*, např. <code>Mo-Fr 08:00-18:00</code> | <code>opening_hours</code> |
| **Uvnitř / venku** | Je zařízení uvnitř budovy, nebo na vnější stěně? | <code>indoor</code> |
| **Podlaží** | Jen uvnitř: <code>0</code> = přízemí, <code>-1</code> = suterén, <code>1</code> = první patro | <code>level</code> |
| **Provozovatel** | Kdo zařízení provozuje, například obec nebo firma | <code>operator</code> |
| **Telefon** | Jen číslo uvedené na zařízení nebo značce. Ne soukromá čísla. | <code>phone</code> |
| **Poznámka pro mapující** | Upozornění, které se nehodí do ostatních polí | <code>description</code> |
| **Referenční číslo** | Číslo zařízení, pokud existuje | <code>ref</code> |

V části **„Co se uloží“** aplikace před nahráním přesně ukáže, které údaje jsou nové a které se mění.

## Doplňte existující AED {#ergaenzen}

Zelené symboly na mapě označují defibrilátory, které už jsou v OpenStreetMap. Klepnutím je zkontrolujte a doplňte.

:::note Aplikace nic nemaže
Pro defibrilátory platí přísné pravidlo: aplikace údaje **jen přidává a opravuje**. Prázdné pole nikdy nesmaže nic, co už je v OpenStreetMap. Údaj, který zde nelze upravit, je označen *„Zde jej nelze upravit, zůstane beze změny.“* Pokud chcete nějaký údaj odstranit, udělejte to přímo v OpenStreetMap.
:::

## Co nezadávat {#nicht}

- **Přístupové kódy** ke skříňkám a schránkám. Aplikace se na ně záměrně neptá. Do veřejné databáze nepatří.
- **Soukromá telefonní čísla** ani jména osob.
- Zařízení v **soukromých místnostech**, kam se zvenku nikdo nedostane. Výjimkou je situace, kdy znáte způsob přístupu a poctivě jej uvedete jako *soukromý*.

## Kdo data používá? {#nutzung}

Defibrilátory z OpenStreetMap se zobrazují v mapách a aplikacích, například na [OpenFireMap](https://openfiremap.org/) a v projektech prvních zasahujících. Čím přesnější popis místa a otevírací doba, tím rychleji někdo zařízení v nouzi najde.
