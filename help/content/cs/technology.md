---
title: Jak to funguje <em>technicky.</em>
nav: Technika
eyebrow: Pod kapotou
icon: i-code
topnav: yes
summary: Zdroje dat, výpočet 3 metrů, OAuth, nahrávání a zabezpečení.
description: Jak je Hydranten Jäger postavený – webová aplikace bez vlastního serveru, data hydrantů z OpenFireMap a Overpass, posun o 3 metry, OAuth 2.0 s PKCE, nahrávání do OpenStreetMap, zabezpečení a soukromí.
lead: Pro všechny, kdo chtějí vědět, co se stane po klepnutí. Stručně: vše běží ve vašem prohlížeči. Data se ukládají přímo do OpenStreetMap; žádný náš server vaše data neuchovává.
order: 9
---

## Přehled {#ueberblick}

:::diagram architecture
Aplikace běží celá v prohlížeči. Komunikuje přímo s OpenStreetMap, zdroji dat pro mapu a servery mapových dlaždic. Neexistuje server Hydranten Jäger, který by uchovával uživatelská data.
:::

- **Bez vlastního backendu.** hydrantenjaeger.de poskytuje jen statické soubory přes GitHub Pages. Vše ostatní se děje v prohlížeči.
- **Data patří OpenStreetMap.** Vše, co zadáte, putuje přímo do otevřené světové mapy pod [Open Database License](https://www.openstreetmap.org/copyright).
- **Otevřený projekt.** Kompletní zdrojový kód je na [GitHubu](https://github.com/FrnkMrz/hydranten-app) pod licencí MIT.

## Webová aplikace {#web-app}

| Součást | K čemu slouží |
| --- | --- |
| **Vanilla JavaScript** (moduly ES) | Celá aplikace bez frameworku; je malá a rychle se načítá. |
| **Vite** | Vývojový server a sestavení produkční verze. |
| **Tailwind CSS** | Vzhled aplikace. |
| **Leaflet** | Mapy na úvodní obrazovce a ve formuláři. |
| **vite-plugin-pwa / Workbox** | Service worker: soubory aplikace jsou dostupné offline, zobrazuje upozornění na aktualizaci. |
| **geolib** | Geodetický výpočet posunu o 3 metry. |
| **piexifjs** | Zapsání GPS polohy do obrazových dat (EXIF) uložené fotografie. |
| **pmtiles** a vektorové dlaždice | Čtení regionální datové sady hydrantů a mapy OpenFireMap. |
| **MapLibre GL** | Vykreslení podkladové mapy OpenFireMap jako vektorové mapy pomocí WebGL. |

Aplikace je **progresivní webová aplikace (PWA)**. Service worker ukládá samotnou aplikaci (HTML, JavaScript, CSS a ikony), aby se rychle spustila. Mapové dlaždice a data hydrantů potřebují připojení. Jednou za hodinu aplikace hledá novou verzi a před opětovným načtením se zeptá, takže nepřijdete o rozpracovaný záznam.

## Odkud hydranty pocházejí {#daten-laden}

:::diagram loading
Nejprve rychlá regionální datová sada, potom živá aktualizace z Overpass. Mimo oblast se aplikace ptá přímo Overpass.
:::

Aplikace od úrovně přiblížení 14 načítá všechny body ve viditelné oblasti mapy označené <code>emergency=fire_hydrant</code>, <code>water_tank</code>, <code>suction_point</code> a <code>defibrillator</code>.

:::steps
1. **Regionální datová sada:** pokud oblast leží v Německu, Rakousku, Švýcarsku, Lichtenštejnsku nebo Lucembursku, aplikace čte body ze souboru PMTiles vytvořeného [datovou pipeline OpenFireMap](https://openfiremap.org/) na <code>pipeline.openfiremap.org</code>. Soubor se pravidelně generuje z OpenStreetMap. Aplikace pomocí požadavků HTTP Range načítá jen potřebné dlaždice, takže se mapa zobrazí během několika set milisekund.
2. **Živá aktualizace:** potom se aplikace ptá Overpass pouze na body **novější** než datová sada pomocí <code>newer:</code>. Nahradí jimi starší body. Pokud se aktualizace nezdaří, regionální data zůstanou viditelná.
3. **Přímo přes Overpass:** mimo region nebo při nedostupnosti datové sady pocházejí všechny body z Overpass.
:::

**Odolnost vůči výpadkům Overpass.** Veřejné servery Overpass bývají často vytížené. Aplikace proto střídá čtyři instance: <code>overpass-api.de</code>, <code>lz4.overpass-api.de</code>, <code>z.overpass-api.de</code> a <code>overpass.kumi.systems</code>. Při chybě sítě, vypršení časového limitu (12 s na požadavek), přetížení (429, 5xx) nebo jiné chybě HTTP převezme požadavek další server. Server, který právě omezil provoz, se na 30 až 90 sekund pozastaví. Pouze při chybě HTTP 400 se aplikace zastaví hned, protože chybný dotaz by selhal na všech serverech.

**Mezipaměť.** Aplikace uchovává v paměti až dvanáct již načtených oblastí po dobu tří minut, takže drobný posun mapy nevyvolá nový požadavek.

## Podkladová mapa OpenFireMap {#grundkarte}

Výchozí styl mapy *OpenFireMap* je vektorová mapa. Aplikace načítá soubor PMTiles z <code>pipeline.openfiremap.org</code> pouze pro právě zobrazené části a vykresluje ho pomocí MapLibre nad běžnou mapou OpenStreetMap. Styl je navržený pro zásahy: klidné plochy bez červené barvy, brzy čitelná čísla domů, šipky jednosměrných ulic, mosty, tunely, železniční přejezdy a budovy důležité při mimořádných událostech.

Mapa je dostupná v Německu, Rakousku a Švýcarsku. Mimo tuto oblast nebo při chybě souboru, požadavku Range či WebGL zůstane viditelná mapa OpenStreetMap pod ní. Hydranty na podkladové mapě nezávisí a vždy se kreslí jako samostatné body nad ní.

## Okamžité zobrazení změn {#sofort-sichtbar}

Po nahrání chvíli trvá, než se změna projeví v Overpass a v regionální datové sadě. Aby se hydrant zobrazil hned, aplikace ukládá nově přidané, upravené a smazané body do úložiště prohlížeče (<code>created_hydrants</code>, <code>updated_hydrants</code>, <code>deleted_hydrants</code>). Při vykreslení mapy je překryje přes načtená data. Této metodě se říká **optimistické uživatelské rozhraní**.

## Posun o 3 metry {#versatz}

:::diagram offset
Výchozím bodem je poloha GPS. Aplikace se posune 3 metry směrem, kterým se díváte, a tam umístí značku.
:::

1. **Poloha:** při stisknutí spouště aplikace získá čerstvou polohu s vysokou přesností (<code>enableHighAccuracy</code>). Přijme ji jen tehdy, pokud není starší než 20 sekund a její přesnost je 40 metrů.
2. **Směr:** pokud GPS poskytne směr pohybu, aplikace použije ten. Jinak použije kompas: <code>deviceorientationabsolute</code> na Androidu a <code>webkitCompassHeading</code> na iPhonu. Dolní propust s faktorem 0,15 vyhlazuje kolísavé hodnoty.
3. **Výpočet:** knihovna geolib pomocí <code>computeDestinationPoint</code> vypočítá bod vzdálený 3 metry v daném směru po zemském elipsoidu, nikoli na rovné mapě.
4. **Bez směru:** značka zůstane na poloze GPS.

Značku lze potom posunout jen asi o 200 metrů (±0,002°), aby se do OpenStreetMap nedostaly záznamy ze vzdálených míst.

## Přihlášení pomocí OAuth 2.0 a PKCE {#anmeldung}

Aplikace používá standard **autorizačního kódu OAuth 2.0 s PKCE**, doporučený způsob pro aplikace bez vlastního serveru:

:::steps
1. Aplikace vytvoří náhodný **ověřovací kód** a pomocí SHA-256 z něj odvodí **výzvu k ověření**. Přidá také náhodnou hodnotu **state**, která chrání před podvrženými odpověďmi.
2. Přesměruje vás na <code>openstreetmap.org/oauth2/authorize</code> a požádá o oprávnění <code>read_prefs</code> (čtení jména) a <code>write_api</code> (změna dat mapy).
3. Přihlásíte se **na OpenStreetMap**. Aplikace vaše heslo nikdy neuvidí.
4. OpenStreetMap vás vrátí s jednorázovým kódem. Aplikace ověří hodnotu state a kód spolu s ověřovacím kódem vymění za přístupový token.
5. Token je v úložišti prohlížeče telefonu (<code>osm-auth</code>) a automaticky se obnoví před vypršením platnosti.
:::

ID klienta aplikace je veřejné. Díky PKCE je to záměr a nejde o tajný údaj.

## Nahrávání do OpenStreetMap {#hochladen}

:::diagram upload
Každé nahrání má vlastní malou sadu změn: otevřít, zapsat bod a uzavřít.
:::

Každá změna prochází rozhraním OSM API 0.6 ve třech krocích:

1. **Otevření sady změn** (<code>PUT /changeset/create</code>) se značkami <code>created_by=Hydranten Jäger v&lt;version&gt;</code>, <code>comment</code> (například *„Adding Hydrant in Nürnberg via Hydranten Jäger“*) a <code>locale</code>. Název místa v komentáři se předem zjistí zpětným vyhledáváním přes **Nominatim**.
2. **Zápis bodu:** pro nový hydrant se použije <code>PUT /node/create</code>. Při úpravě <code>PUT /node/&lt;id&gt;</code> s číslem verze, které aplikace načetla při otevření. Při smazání <code>DELETE /node/&lt;id&gt;</code>.
3. **Uzavření sady změn** (<code>PUT /changeset/&lt;id&gt;/close</code>).

Při úpravě aplikace zapisuje jen značky, které jste změnili. Pokud mezitím bod změnil někdo jiný (nesouhlasí číslo verze, **konflikt 409**), aplikace nic nepřepíše. Načte aktuální verzi, ukáže změny od načtení a vyberete si, zda ponechat koncept, nebo načíst znovu. Bod lze přesunout pouze tehdy, když OSM API potvrdí, že není součástí žádné linie. Pokud to nelze ověřit, poloha zůstane uzamčená. Všechny hodnoty se před odesláním bezpečně escapují pro XML. Aplikace také kontroluje ID uzlů a sad změn před jejich vložením do adresy.

## Jaké značky se zapisují {#tags}

| Typ v aplikaci | Značky |
| --- | --- |
| Nadzemní hydrant | <code>emergency=fire_hydrant</code> + <code>fire_hydrant:type=pillar</code> |
| Podzemní hydrant | <code>emergency=fire_hydrant</code> + <code>fire_hydrant:type=underground</code> |
| Nástěnný hydrant | <code>emergency=fire_hydrant</code> + <code>fire_hydrant:type=wall</code> |
| Suchý hydrant | <code>emergency=fire_hydrant</code> + <code>fire_hydrant:type=dry_hydrant</code> |
| Cisterna / nádrž | <code>emergency=water_tank</code> |
| Sací místo | <code>emergency=suction_point</code> |
| Defibrilátor | <code>emergency=defibrillator</code> |

Podle typu a zadaných údajů se přidají tyto značky:

| Údaj | Značka | Hodnoty |
| --- | --- | --- |
| Umístění | <code>fire_hydrant:position</code> | <code>sidewalk</code>, <code>lane</code>, <code>parking_lane</code>, <code>green</code> |
| Průměr | <code>fire_hydrant:diameter</code> | milimetry, například <code>100</code> |
| Objem cisterny | <code>water_tank:volume</code> | například <code>100 m3</code> |
| Číslo | <code>ref</code> | libovolný text |
| Zdroj vody | <code>water_source</code> | <code>main</code>, <code>groundwater</code>, <code>pond</code>, <code>lake</code>, <code>river</code>, <code>reservoir</code> |
| Značka (podzemní hydrant) | <code>fire_hydrant:diameter:signed</code>, <code>ref:signed</code> | <code>yes</code> / <code>no</code> |
| Poznámka | <code>note</code> | libovolný text |
| Údaje AED | <code>defibrillator:location</code>, <code>access</code>, <code>opening_hours</code>, <code>indoor</code>, <code>level</code>, <code>operator</code>, <code>phone</code>, <code>description</code>, <code>ref</code> | viz [Defibrilátory](../aed/#angaben) |

Při úpravách aplikace uloží jen změněné značky. Ostatní značky bodu zůstanou beze změny. Pokud změna typu některé značky odstraní, aplikace je nejprve zobrazí. U defibrilátorů aplikace značky nikdy nemaže. Seznam používaných značek je také ve strojově čitelném [souboru taginfo](/taginfo.json).

## Fotografie a EXIF {#foto}

Fotografie pochází z obrazu fotoaparátu v prvku <code>&lt;canvas&gt;</code> a zůstává v paměti jako blob. Nikdy se nepřenáší. Pokud uložíte kopii, knihovna <code>piexifjs</code> zapíše polohu hydrantu do GPS EXIF dat souboru JPEG. Na telefonu ji aplikace předá nabídce sdílení (Web Share API); na počítači začne stahování.

## Hodnost {#rang}

Pro výpočet hodnosti se aplikace ptá Overpass, kolik bodů označených <code>emergency=fire_hydrant</code>, <code>suction_point</code> nebo <code>water_tank</code> naposledy upravil váš účet OSM (<code>node(user:&quot;…&quot;)</code> s <code>out count</code>). Jde o dotaz pro celý svět, bez oblasti mapy. Aplikace používá stejné čtyři servery a čeká až 50 sekund. Výsledek uchová jednu hodinu.

## Zabezpečení {#sicherheit}

- **Content Security Policy:** aplikace načítá skripty jen ze své adresy a komunikuje pouze výslovně povolenými službami (OpenStreetMap, Overpass, Nominatim, pipeline OpenFireMap a mapové dlaždice). Vložené skripty, pluginy a rámce jsou blokované.
- **Žádné skripty třetích stran**, sledování, reklamy ani cookies.
- **Data z OpenStreetMap jsou nedůvěryhodný text.** Jména a značky se na stránku dostanou jen escapované nebo jako <code>textContent</code>, nikdy jako HTML.
- **Zásada referreru** <code>strict-origin</code>: ostatní služby zjistí nanejvýš to, že požadavek přišel z hydrantenjaeger.de, ne z které stránky.
- **Závislosti:** CI při každém sestavení kontroluje známé zranitelnosti pomocí <code>npm audit</code>.

Našli jste bezpečnostní problém? Neoznamujte ho veřejně, napište na [info@openfiremap.org](mailto:info@openfiremap.org).

## Soukromí z technického hlediska {#datenschutz}

| Komu | Jaké údaje | Kdy |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | IP adresa (v protokolu hostitelského serveru) | Při otevření aplikace a dokumentace |
| Mapové dlaždice: OpenStreetMap, Esri, OpenTopoMap | IP adresa a oblast mapy | Při zobrazení mapy podle jejího stylu |
| Pipeline OpenFireMap | IP adresa a oblast mapy | Při načítání hydrantů v DE, AT, CH, LI, LU a mapy OpenFireMap v DE, AT, CH |
| Servery Overpass | IP adresa, oblast mapy a vaše jméno OSM pro hodnost | Při načítání hydrantů a zjišťování hodnosti |
| Nominatim | IP adresa a poloha hydrantu | Při nahrávání (název místa v komentáři) |
| OpenStreetMap | Token, data hydrantu a poloha | Při přihlášení, nahrání, úpravě a smazání |

V telefonu aplikace ukládá do <code>localStorage</code>: token (<code>osm-auth</code>), uživatelské jméno OSM a profilovou fotku, jazyk, styl mapy, poslední polohu, seznamy pro okamžité zobrazení a uložený počet pro hodnost. Fotografie ani snímky z fotoaparátu se nikdy neukládají ani neposílají. Právně závazný text je v [zásadách ochrany osobních údajů](/datenschutz/#en).

Tato dokumentace sama nenačítá nic z jiných serverů: žádná písma, skripty ani analytiku.

## Kvalita a vydání {#qualitaet}

Každá změna kódu prochází pipeline GitHub Actions:

1. **Lint** pomocí ESLint a **bezpečnostní kontrola** závislostí.
2. **Překlady:** všech 15 jazyků musí obsahovat všechny texty. Němčina a angličtina jsou povinné.
3. **Jednotkové a integrační testy** přes Vitest: logika značek, přihlášení, přepínání serverů Overpass, bezpečnostní pravidla a stránky ochrany soukromí.
4. **Produkční sestavení**, včetně této dokumentace.
5. **Mobilní end-to-end testy** přes Playwright na simulovaném Pixelu 5 a iPhonu 12: přidání a úprava hydrantu, přihlášení, mapa a právní stránky.

Nová verze se na GitHub Pages zveřejní, až když vše projde.

## Tato dokumentace {#doku}

Dokumentace se vytváří z Markdown souborů ve složce <code>help/</code> projektu. Skript Playwright pořizuje snímky automaticky ze skutečné aplikace v rozměrech telefonu a simuluje GPS, kompas, fotoaparát i přihlášení. Také měří polohu tlačítek, aby čísla na obrázcích zůstala správná po změně rozhraní. Nic se při tom nenahrává.

## Odkazy {#links}

- [Zdrojový kód na GitHubu](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): mapa těchto dat
- [Wiki OSM: hydranty](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM: defibrilátory](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 na OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
