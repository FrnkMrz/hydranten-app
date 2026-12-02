---
title: Otázky <em>a pomoc.</em>
nav: FAQ a pomoc
eyebrow: FAQ
icon: i-question
topnav: yes
summary: Časté otázky a pomoc, když něco nefunguje.
description: Odpovědi na běžné otázky k Hydranten Jäger a pomoc při potížích s GPS, kompasem, fotoaparátem, přihlášením a nahráváním.
lead: Nejběžnější otázky a rady, když se něco zasekne. Nenašli jste svou otázku? Napište nám.
order: 8
---

## Obecně {#allgemein}

### Je to oficiální aplikace hasičů? {#offiziell}

Ne. Hydranten Jäger je bezplatný komunitní projekt postavený na OpenStreetMap. Zmapovaná data jsou otevřená všem, ale nenahrazují oficiální plány hydrantů od dodavatelů vody.

### Něco to stojí? {#kosten}

Ne. Aplikace je zdarma, bez reklam a sledování. Zdrojový kód je otevřený na [GitHubu](https://github.com/FrnkMrz/hydranten-app).

### Musím něco instalovat? {#installation}

Ne. Aplikace běží v prohlížeči. Pro rychlý přístup ji přidejte na plochu. Viz [Začínáme](../getting-started/#installieren).

### Potřebuji účet OSM? {#konto}

K prohlížení mapy ne. K nahrávání, úpravám a mazání ano, protože každá změna v OpenStreetMap patří k nějakému účtu. Účet je zdarma.

### Funguje aplikace všude? {#weltweit}

Ano, po celém světě. V Německu, Rakousku, Švýcarsku, Lichtenštejnsku a Lucembursku se mapa načítá rychleji díky zvláštní datové sadě. Jinde přicházejí data přímo z OpenStreetMap.

### Kdy ostatní uvidí můj hydrant? {#sichtbar}

V aplikaci ho uvidíte hned. Po nahrání se okamžitě uloží do OpenStreetMap. Mapy a služby využívající data OSM ho obvykle převezmou během několika minut až hodin.

### K čemu jsou hodnosti? {#dienstgrade}

Čím více hydrantů se počítá k vašemu účtu, tím výše postupujete v hodnostech bavorských hasičů – od Feuerwehranwärter (čekatel) po Kreisbrandrat (okresní hasičský ředitel). Viz [Účet a hodnost](../account/#dienstgrade).

### Mohu mapovat hydranty na soukromém pozemku? {#privat}

Ano, pokud je vidíte z veřejného prostoru. Bez svolení na cizí pozemek nevstupujte.

## Soukromí {#datenschutz}

### Ukládá se moje fotografie někam? {#foto}

Ne. Fotografie se dočasně zpracuje pouze v prohlížeči. Nenahrává se ani neanalyzuje. Kopie s polohou GPS se uloží do vašeho zařízení jen tehdy, když ji výslovně uložíte nebo nasdílíte.

### Co o mně OpenStreetMap zobrazuje? {#oeffentlich}

Vaše uživatelské jméno OSM, čas změny a to, co jste změnili. Tak OpenStreetMap funguje: každou změnu lze veřejně dohledat. Nikdo nevidí, kde jste při focení stáli, pouze polohu hydrantu.

### Co si aplikace ukládá do telefonu? {#lokal}

Přihlášení, jazyk, styl mapy, poslední polohu a hydranty, které jste právě přidali nebo smazali. Zůstávají v úložišti prohlížeče v telefonu. Volba *Resetovat aplikaci* v nastavení vše smaže. Přesný seznam je v [zásadách ochrany osobních údajů](/datenschutz/#en).

## Když něco nefunguje {#probleme}

### „GPS není dostupné“ nebo „Poloha nemá dostatečnou přesnost“ {#gps}

- Povolili jste prohlížeči přístup k poloze? Viz [Začínáme](../getting-started/#freigaben).
- Je zapnutá **přesná poloha**? Aplikace potřebuje přesnost alespoň 40 metrů.
- Vyjděte ven, dál od vysokých budov.
- Na chvíli otevřete mapovou aplikaci, aby se GPS probudilo, a potom se vraťte.

### Značka je mimo {#marker}

Kompas často ruší kovové předměty v okolí: auta, lampy nebo ploty. Udělejte pár kroků stranou a jednou pohybujte telefonem do osmičky. Před nahráním můžete značku vždy posunout ručně.

### Kompas ukazuje 0° nebo se nehýbe {#kompass}

Na iPhonu potřebuje aplikace oprávnění **Pohyb a orientace**. Požádá o něj po klepnutí na START. Pokud jste žádost odmítli, aplikaci úplně zavřete a znovu otevřete. Počítače obvykle kompas nemají, a proto aplikace umístí značku na vaši polohu.

### „Fotoaparát není dostupný“ {#kamera}

Povolte prohlížeči přístup k fotoaparátu a zavřete aplikace, které ho právě používají (například videohovor).

### Na mapě nejsou žádné hydranty {#keine-hydranten}

- Zobrazuje se nahoře *„Data mapy momentálně nejsou dostupná“*? Pak nefunguje síť nebo jsou datové servery přetížené. Chvíli počkejte a klepněte na tlačítko polohy.
- Možná ve vašem okolí ještě nikdo nic nezmapoval. Právě zde můžete pomoci.

### Přihlášení nefunguje {#anmeldung}

- Povoluje prohlížeč otevírání vyskakovacích oken a přesměrování na openstreetmap.org?
- Pokud se po přihlášení nevrátíte do aplikace, znovu otevřete hydrantenjaeger.de a zkuste to ještě jednou.
- Při hlášce *„401“* nebo *„Chybí přihlašovací údaje OSM“* se v nastavení odpojte a znovu připojte.

### Nahrání se nezdařilo {#upload}

Zkontrolujte připojení k internetu a zkuste nahrávání znovu. Formulář zůstane zachovaný. Pokud aplikace oznámí **konflikt**, někdo jiný hydrant právě změnil. Zobrazí vám, co se změnilo; zvolte *Načíst aktuální verzi* a zadejte svou změnu znovu.

### Aplikace zamrzá nebo zobrazuje stará data {#haengt}

1. Aplikaci úplně zavřete a znovu otevřete.
2. Pokud se zobrazí upozornění na novou verzi, klepněte na **Aktualizovat nyní**.
3. Pokud to nepomůže: Nastavení › **Resetovat aplikaci (nouzové řešení)**. Potom se budete muset znovu přihlásit.

## Kontakt {#kontakt}

Našli jste chybu nebo máte nápad? Napište na [info@openfiremap.org](mailto:info@openfiremap.org) nebo založte [issue na GitHubu](https://github.com/FrnkMrz/hydranten-app/issues). Pomůže nám model telefonu, prohlížeč a snímek obrazovky.
