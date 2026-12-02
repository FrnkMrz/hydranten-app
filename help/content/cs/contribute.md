---
title: Zapojte se <em>i vy.</em>
nav: Zapojte se
eyebrow: Komunita
icon: i-people
summary: Kontrolujte, hlaste, překládejte, programujte a používejte data.
description: Jak můžete Hydranten Jäger pomoci i jinak než mapováním – kontrolou hydrantů, hlášením chyb, překladem, programováním a využitím dat.
lead: Každý přidaný hydrant pomáhá. Chcete-li udělat víc, tady je několik možností – od procházky s telefonem až po pull request.
order: 10
---

## V terénu {#unterwegs}

- **Doplňte chybějící místa:** podívejte se na mapu, kde v ulicích chybí červené tečky, a při příští procházce je doplňte.
- **Zkontrolujte, co už je zmapované:** odpovídá typ, umístění a průměr? Oprava má stejnou hodnotu jako nový záznam. Viz [Kontrola a úpravy](../edit/).
- **Čtěte značky:** u podzemních hydrantů bývá průměr často napsaný na značce. Díky tomu je záznam opravdu užitečný.
- **Přidejte defibrilátory:** je AED na radnici, v supermarketu nebo ve sportovním klubu? Zaznamenejte ho i s dobou přístupu. Viz [Defibrilátory](../aed/).

## Pro hasičské sbory {#feuerwehren}

Hasiči obvykle znají hydranty ve svém okolí nejlépe. Společný večer s Hydranten Jäger je dobrým cvičením místních znalostí a aktualizuje data v OpenStreetMap. Prospěje všem, kdo používají otevřené mapy, včetně sousedních sborů.

Na mapě [OpenFireMap](https://openfiremap.org/) pak uvidíte všechny hydranty ve svém okolí a můžete vytisknout plány hydrantů jako PDF. Postup pro hasičské sbory popisuje [nápověda OpenFireMap pro hasiče](https://openfiremap.org/help/fire-brigades/) (pouze německy a pro Německo).

:::warn Oficiální data
Plány od dodavatele vody nebo obce smíte do OpenStreetMap kopírovat jen s jejich výslovným souhlasem. Co sami vidíte na místě, můžete přidat vždy.
:::

## Chyby a nápady {#feedback}

Něco nefunguje nebo máte nápad? Založte [issue na GitHubu](https://github.com/FrnkMrz/hydranten-app/issues) nebo napište na [info@openfiremap.org](mailto:info@openfiremap.org). Pomůže nám:

- model telefonu a prohlížeč (např. *iPhone 15, Safari*),
- co jste udělali a co se stalo,
- snímek obrazovky.

## Překládejte {#uebersetzen}

Aplikace je dostupná v 15 jazycích a dokumentace se postupně překládá do dalších. Mluvíte některým z těchto jazyků a chcete texty zkontrolovat? Ozvěte se nám. Návod pro přidání dalšího jazyka do dokumentace najdete v projektu v souboru <code>help/TRANSLATING.md</code>.

## Programování {#code}

Hydranten Jäger je open source pod licencí MIT. Pro spuštění na vlastním počítači:

~~~bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
~~~

Před odesláním pull requestu spusťte <code>npm test</code> a <code>npm run lint</code>. Nové texty aplikace patří do všech jazykových souborů v <code>src/locales/</code>. Stránky dokumentace jsou v <code>help/content/</code>. Pro nové snímky obrazovky spusťte <code>npm run help:shots</code>.

## Použití dat {#daten}

Vše, co zmapujete v Hydranten Jäger, je součástí OpenStreetMap a podléhá [Open Database License](https://www.openstreetmap.org/copyright). Data můžete volně používat, i ve vlastních mapách a operačních plánech, pokud uvedete zdroj *„© OpenStreetMap contributors“* a změny budete sdílet pod stejnou licencí.

Data lze snadno prohledávat pomocí [Overpass Turbo](https://overpass-turbo.eu/), například všechny hydranty ve vaší obci. Hotové mapy a exporty nabízí [OpenFireMap](https://openfiremap.org/).
