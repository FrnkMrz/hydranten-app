---
title: Come funziona <em>tecnicamente.</em>
nav: Tecnologia
eyebrow: Sotto il cofano
icon: i-code
topnav: yes
summary: Fonti dati, calcolo dei 3 metri, OAuth, caricamento e sicurezza.
description: Come è costruito Hydranten Jäger: web app senza un server proprio, dati degli idranti da OpenFireMap e Overpass, spostamento di 3 metri, OAuth 2.0 con PKCE, caricamento su OpenStreetMap, sicurezza e privacy.
lead: Per chi vuole sapere cosa succede quando tocca un pulsante. In breve, tutto funziona nel browser. I dati sono salvati direttamente su OpenStreetMap; non abbiamo un server che li conserva.
order: 9
---

## In breve {#ueberblick}

:::diagram architecture
L’app funziona interamente nel browser. Comunica direttamente con OpenStreetMap, le fonti dati della mappa e i server delle tile. Non esiste un server Hydranten Jäger che conservi dati degli utenti.
:::

- **Nessun backend proprio.** hydrantenjaeger.de serve solo file statici (GitHub Pages). Tutto il resto avviene nel browser.
- **I dati appartengono a OpenStreetMap.** Ciò che inserisci entra direttamente nella mappa libera del mondo, sotto la [Open Database License](https://www.openstreetmap.org/copyright).
- **Codice aperto.** Il codice completo è su [GitHub](https://github.com/FrnkMrz/hydranten-app) (licenza MIT).

## La web app {#web-app}

| Componente | A cosa serve |
| --- | --- |
| **JavaScript Vanilla** (moduli ES) | Tutta l’app, senza framework. Piccola e rapida da caricare. |
| **Vite** | Server di sviluppo e build di produzione. |
| **Tailwind CSS** | Stili. |
| **Leaflet** | Mappe nella schermata iniziale e nel modulo. |
| **vite-plugin-pwa / Workbox** | Service worker: file dell’app disponibili offline e avviso di aggiornamento. |
| **geolib** | Calcolo geodetico dello spostamento di 3 metri. |
| **piexifjs** | Scrive la posizione GPS nei dati EXIF della foto salvata. |
| **pmtiles** e tile vettoriali | Leggono il dataset regionale degli idranti e la mappa OpenFireMap. |
| **MapLibre GL** | Disegna la mappa base OpenFireMap come mappa vettoriale (WebGL). |

L’app è una **progressive web app** (PWA). Il service worker memorizza l’app (HTML, JavaScript, CSS, icone) così si avvia velocemente. Le tile e i dati degli idranti richiedono una connessione. Una volta all’ora l’app cerca una nuova versione e chiede conferma prima di ricaricare, così un inserimento iniziato non va perso.

## Da dove arrivano gli idranti {#daten-laden}

:::diagram loading
Prima il dataset regionale rapido, poi l’aggiornamento in tempo reale da Overpass. Fuori dalla regione l’app interroga direttamente Overpass.
:::

Dal livello di zoom 14 l’app carica nell’area visibile della mappa i punti con tag `emergency=fire_hydrant`, `water_tank`, `suction_point` e `defibrillator`.

:::steps
1. **Dataset regionale:** se l’area è in Germania, Austria, Svizzera, Liechtenstein o Lussemburgo, l’app legge i punti da un file PMTiles prodotto dal [pipeline OpenFireMap](https://openfiremap.org/) (`pipeline.openfiremap.org`). Il file viene generato regolarmente dai dati OpenStreetMap. Le richieste HTTP Range caricano solo le tile necessarie, così la mappa si riempie in poche centinaia di millisecondi.
2. **Aggiornamento in tempo reale:** poi l’app chiede a Overpass solo i punti **più recenti** del dataset (`newer:`). Sostituiscono i vecchi. Se l’aggiornamento non riesce, i dati regionali restano visibili.
3. **Overpass diretto:** fuori dalla regione, o se il dataset non è raggiungibile, tutti i punti vengono da Overpass.
:::

**Resilienza di Overpass.** I server pubblici Overpass sono spesso occupati. L’app alterna quindi quattro istanze: `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` e `overpass.kumi.systems`. In caso di errori di rete, timeout (12 s per richiesta), sovraccarico (429, 5xx) o altri errori HTTP, passa al successivo. Un server che ha appena limitato le richieste si ferma per 30–90 secondi. Solo per HTTP 400 l’app si arresta subito, perché una query non valida fallirebbe su tutti i server.

**Cache.** L’app conserva in memoria per tre minuti le aree già caricate (fino a dodici), così piccoli spostamenti non causano nuove richieste.

## La mappa base OpenFireMap {#grundkarte}

Lo stile predefinito *OpenFireMap* è una mappa vettoriale. L’app carica un file PMTiles da `pipeline.openfiremap.org`, solo per l’area visibile, e lo disegna con MapLibre sopra la normale mappa OpenStreetMap. È pensato per le emergenze: aree tranquille senza rosso, numeri civici leggibili già a basso zoom, sensi unici, ponti, tunnel, passaggi a livello ed edifici importanti.

La mappa è disponibile in Germania, Austria e Svizzera. Fuori da queste aree, o se il file, una richiesta Range o WebGL non funzionano, resta visibile la mappa OpenStreetMap sottostante. Gli idranti non dipendono da questa mappa: appaiono sempre in primo piano come punti separati.

## Modifiche visibili subito {#sofort-sichtbar}

Dopo un caricamento, Overpass e il dataset regionale impiegano un po’ ad aggiornarsi. Per mostrarti subito l’idrante, l’app memorizza nel browser i punti creati, modificati ed eliminati (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). Quando disegna la mappa sovrappone questo elenco ai dati caricati. La tecnica si chiama **interfaccia ottimistica**.

## Lo spostamento di 3 metri {#versatz}

:::diagram offset
Il punto di partenza è la posizione GPS. L’app si sposta di 3 metri nella direzione dello sguardo e colloca lì il segnaposto.
:::

1. **Posizione:** quando premi il pulsante di scatto, l’app acquisisce una posizione nuova e precisa (`enableHighAccuracy`). La accetta solo se ha al massimo 20 secondi e una precisione entro 40 metri.
2. **Direzione:** se il GPS fornisce la direzione di marcia, l’app usa quella. Altrimenti usa la bussola: `deviceorientationabsolute` su Android, `webkitCompassHeading` su iPhone. Un filtro passa-basso (fattore 0,15) attenua le letture instabili.
3. **Calcolo:** con `computeDestinationPoint` di geolib, l’app calcola il punto a 3 metri in quella direzione sulla superficie ellissoidale terrestre, non su una mappa piana.
4. **Senza direzione:** il segnaposto resta sulla posizione GPS.

Poi il segnaposto può essere spostato solo di circa 200 metri (±0,002°), così non finiscono su OpenStreetMap inserimenti lontani.

## Accesso con OAuth 2.0 e PKCE {#anmeldung}

L’app usa lo standard **OAuth 2.0 Authorization Code con PKCE**, consigliato per le app senza un proprio server:

:::steps
1. L’app crea un **code verifier** casuale e ne ricava il **code challenge** con SHA-256, più uno **state** casuale per rilevare risposte contraffatte.
2. Ti invia a `openstreetmap.org/oauth2/authorize` chiedendo i permessi `read_prefs` (leggere il tuo nome) e `write_api` (modificare i dati della mappa).
3. Accedi **su OpenStreetMap**. L’app non vede mai la tua password.
4. OpenStreetMap ti rimanda un codice monouso. L’app verifica lo state e scambia il codice e il verifier con un token d’accesso.
5. Il token è nella memoria del browser (`osm-auth`) e si rinnova automaticamente prima della scadenza.
:::

L’ID client dell’app è pubblico. Con PKCE è previsto e non è un segreto.

## Caricamento su OpenStreetMap {#hochladen}

:::diagram upload
Ogni caricamento è un piccolo changeset autonomo: aprirlo, scrivere un punto, chiuderlo.
:::

Ogni modifica passa dall’API OSM 0.6 in tre passaggi:

1. **Apri un changeset** (`PUT /changeset/create`) con i tag `created_by=Hydranten Jäger v<version>`, `comment` (per es. *«Aggiunta di un idrante a Nürnberg tramite Hydranten Jäger»*) e `locale`. Il nome del luogo nel commento arriva prima da una ricerca inversa con **Nominatim**.
2. **Scrivi il punto:** `PUT /node/create` per gli idranti nuovi. Quando modifichi, `PUT /node/<id>` con la versione letta all’apertura. Quando elimini, `DELETE /node/<id>`.
3. **Chiudi il changeset** (`PUT /changeset/<id>/close`).

Quando modifichi, l’app scrive solo i tag cambiati. Se nel frattempo qualcuno ha modificato il punto (versione diversa, **409 Conflict**), non sovrascrive nulla. Carica la versione attuale, mostra cosa è cambiato e ti lascia decidere: mantieni la bozza o ricarica. Puoi spostare un punto solo se l’API OSM conferma che non appartiene a una via. Se non è chiaro, la posizione resta bloccata. Tutti i valori vengono escapati per XML prima dell’invio. Gli ID di nodi e changeset sono convalidati prima di inserirli in un indirizzo.

## Quali tag vengono scritti {#tags}

| Tipo nell’app | Tag |
| --- | --- |
| A colonna | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Sotterraneo | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| A muro | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| A secco | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Cisterna / serbatoio | `emergency=water_tank` |
| Punto di aspirazione | `emergency=suction_point` |
| Defibrillatore | `emergency=defibrillator` |

In base al tipo e a ciò che inserisci, si aggiungono:

| Dettaglio | Tag | Valori |
| --- | --- | --- |
| Posizione | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Diametro | `fire_hydrant:diameter` | millimetri, per es. `100` |
| Volume (cisterna) | `water_tank:volume` | per es. `100 m3` |
| Numero | `ref` | testo libero |
| Fonte d’acqua | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Segnale (sotterraneo) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Nota | `note` | testo libero |
| Dettagli AED | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | vedi [Defibrillatori](../aed/#angaben) |

In modifica l’app salva solo i tag cambiati. Tutti gli altri restano invariati. Se un cambio di tipo rimuove tag, l’app li mostra prima. Per i defibrillatori non cancella mai tag. I tag usati sono elencati anche nel [file taginfo](/taginfo.json) in formato leggibile da macchine.

## Foto ed EXIF {#foto}

La foto viene acquisita dall’immagine della fotocamera in un elemento `<canvas>` e resta in memoria come blob. Non viene mai trasmessa. Se salvi una copia, `piexifjs` scrive la posizione dell’idrante nei dati GPS EXIF del JPEG. Sul telefono l’app la passa al menu di condivisione (Web Share API); sul computer avvia il download.

## Grado {#rang}

Per il grado, l’app chiede a Overpass quanti punti taggati `emergency=fire_hydrant`, `suction_point` o `water_tank` sono stati modificati per ultimi dal tuo nome OSM (`node(user:"…")` con `out count`). È una query mondiale, non limitata all’area della mappa. Usa gli stessi quattro server e attende fino a 50 secondi. Conserva il risultato per un’ora.

## Sicurezza {#sicherheit}

- **Content Security Policy:** l’app può caricare script solo dal proprio indirizzo e comunicare solo con servizi esplicitamente elencati (OpenStreetMap, Overpass, Nominatim, pipeline OpenFireMap, tile). Script inline, plugin e frame sono bloccati.
- **Nessuno script di terze parti**, tracciamento, pubblicità o cookie.
- **I dati di OpenStreetMap sono testo non attendibile.** Nomi e tag entrano nella pagina con escape o come `textContent`, mai come HTML.
- **Referrer policy** `strict-origin`: gli altri servizi al massimo sanno che la richiesta viene da hydrantenjaeger.de, non da quale pagina.
- **Dipendenze:** CI controlla le vulnerabilità note con `npm audit` a ogni build.

Hai trovato un problema di sicurezza? Non segnalarlo pubblicamente; scrivi a [info@openfiremap.org](mailto:info@openfiremap.org).

## Privacy, dal punto di vista tecnico {#datenschutz}

| Servizio | Dati | Quando |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | Indirizzo IP (log del server) | Quando apri app e documentazione |
| Tile: OpenStreetMap, Esri, OpenTopoMap | Indirizzo IP, area della mappa | Quando mostri la mappa, secondo lo stile |
| Pipeline OpenFireMap | Indirizzo IP, area della mappa | Caricamento idranti in DE, AT, CH, LI, LU e mappa OpenFireMap in DE, AT, CH |
| Server Overpass | Indirizzo IP, area mappa, nome OSM per il grado | Caricamento idranti e calcolo del grado |
| Nominatim | Indirizzo IP, posizione dell’idrante | Al caricamento (nome del luogo per il commento) |
| OpenStreetMap | Token, dati idrante, posizione | Accesso, caricamento, modifica ed eliminazione |

Sul telefono l’app salva in `localStorage`: token (`osm-auth`), nome OSM e immagine del profilo, lingua, stile della mappa, ultima posizione, elenchi per la visualizzazione immediata e conteggio del grado in cache. La foto e le immagini della fotocamera non vengono mai salvate o trasmesse. Il testo legalmente vincolante è nell’[informativa sulla privacy](/datenschutz/#en).

Questa documentazione non carica nulla da altri server: niente font, script o analisi.

## Qualità e pubblicazione {#qualitaet}

Ogni modifica al codice passa attraverso una pipeline GitHub Actions:

1. **Lint** con ESLint e **controllo di sicurezza** delle dipendenze.
2. **Traduzioni:** tutte le 15 lingue devono includere ogni testo. Tedesco e inglese sono obbligatori.
3. **Test unitari e d’integrazione** con Vitest: logica dei tag, accesso, failover Overpass, regole di sicurezza, pagine privacy.
4. **Build di produzione**, documentazione compresa.
5. **Test end-to-end su mobile** con Playwright su Pixel 5 e iPhone 12 simulati: aggiunta e modifica idrante, accesso, mappa e pagine legali.

La nuova versione va su GitHub Pages solo quando tutto è verde.

## Questa documentazione {#doku}

La documentazione viene generata dai file Markdown nella cartella `help/` del progetto. Uno script Playwright acquisisce gli screenshot dall’app reale in formato telefono, con GPS, bussola, fotocamera e accesso simulati. Misura anche la posizione dei pulsanti, così i numeri sulle immagini restano corretti quando cambia l’interfaccia. Non viene caricato nulla durante il processo.

## Link {#links}

- [Codice sorgente su GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): la mappa dei dati
- [Wiki OSM: idranti](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Dfire_hydrant)
- [Wiki OSM: defibrillatori](https://wiki.openstreetmap.org/wiki/Tag:emergency%3Ddefibrillator)
- [API Overpass](https://wiki.openstreetmap.org/wiki/Overpass_API)
- [OAuth 2.0 su OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)
