---
title: Primi <em>passi.</em>
nav: Primi passi
eyebrow: Inizio
icon: i-user
topnav: yes
summary: Crea un account, aggiungi l’app alla schermata Home, autorizza gli accessi e accedi.
description: Crea un account OSM, aggiungi Hydranten Jäger alla schermata Home, consenti l’accesso a posizione, bussola e fotocamera e connettiti a OpenStreetMap.
lead: In cinque minuti è tutto pronto. Ti servono solo il telefono e un account OpenStreetMap gratuito. Non devi installare nulla.
order: 1
---

## Cosa ti serve {#voraussetzungen}

- **Uno smartphone** con GPS, bussola e fotocamera. Va bene qualsiasi iPhone o telefono Android recente.
- **Un browser aggiornato:** Safari su iPhone; Chrome, Firefox, Edge o Samsung Internet su Android.
- **Un account OpenStreetMap.** È gratuito e i tuoi inserimenti appariranno con questo nome.
- **Rete mobile o Wi-Fi.** Senza connessione la mappa non carica gli idranti e il caricamento non riesce.

L’app funziona anche su computer, ma è pensata per la strada: ti posizioni davanti all’idrante, scatti una foto e lo carichi.

## Crea un account OSM {#osm-konto}

Hai già un account OpenStreetMap? Salta questa sezione.

:::steps
1. Apri [openstreetmap.org/user/new](https://www.openstreetmap.org/user/new).
2. Scegli un **nome utente**. È pubblico e verrà mostrato con ogni tua modifica.
3. Conferma l’e-mail che OpenStreetMap ti invia.
4. Fatto. Non devi configurare altro su OpenStreetMap.
:::

:::tip Quale nome scegliere?
Scegline uno che ti piace. Ogni modifica su OpenStreetMap è pubblica, anche per i vigili del fuoco della tua città.
:::

## Aggiungi l’app alla schermata Home {#installieren}

Hydranten Jäger è una web app (PWA). Apri [hydrantenjaeger.de](/) nel browser. Una volta aggiunta alla schermata Home, si avvia come una normale app: a schermo intero, senza barra degli indirizzi e più velocemente.

### iPhone e iPad (Safari) {#ios}

:::steps
1. Apri **hydrantenjaeger.de** in Safari.
2. Tocca **Condividi** in basso (il quadrato con la freccia verso l’alto).
3. Scegli **Aggiungi alla schermata Home** e conferma con **Aggiungi**.
:::

### Android (Chrome) {#android}

:::steps
1. Apri **hydrantenjaeger.de** in Chrome.
2. Tocca il menu **⋮** in alto a destra.
3. Scegli **Installa app** oppure **Aggiungi a schermata Home**.
:::

:::note Gli aggiornamenti arrivano da soli
Quando è disponibile una nuova versione, l’app mostra *«È disponibile una nuova versione dell’app»*. Tocca **Aggiorna ora**. L’app chiede conferma prima di ricaricare, quindi un inserimento già iniziato non va mai perso.
:::

## Consenti posizione, bussola e fotocamera {#freigaben}

La prima volta che tocchi **INIZIA**, il telefono richiede tre autorizzazioni. Senza di esse l’app non funziona:

| Autorizzazione | A cosa serve | Se manca |
| --- | --- | --- |
| **Posizione** | Indica dove ti trovi. L’app calcola da lì la posizione dell’idrante. | L’app segnala *«GPS non disponibile»*. |
| **Movimento e orientamento** (solo iPhone) | Bussola: indica verso dove stai guardando. | Il segnaposto viene messo sulla tua posizione invece che 3&nbsp;m davanti a te. |
| **Fotocamera** | Scatta una foto dell’idrante per verificarlo. | L’app mostra *«Fotocamera non disponibile»*. |

Hai negato un’autorizzazione per errore? Riattivala nelle impostazioni del telefono:

- **iPhone:** Impostazioni › App › Safari › Impostazioni siti web › Fotocamera o Posizione. Controlla anche in Privacy e sicurezza › Localizzazione che *Siti web Safari* possano usare la posizione. L’app richiede di nuovo la bussola al successivo tocco su INIZIA.
- **Android:** in Chrome, tocca l’icona a sinistra dell’indirizzo › Autorizzazioni › consenti Posizione e Fotocamera.

:::tip Posizione precisa?
Attiva la **posizione precisa** nelle impostazioni di sistema (iPhone: «Posizione precisa»; Android: «Migliora la precisione della posizione»). L’app accetta solo posizioni precise almeno 40&nbsp;metri.
:::

## Connettiti a OpenStreetMap {#anmelden}

Puoi consultare la mappa senza accedere. Per caricare dati devi collegare il tuo account OSM.

:::steps
1. Nella schermata iniziale tocca **Login OSM** in basso. Si aprono le impostazioni.
2. Tocca **Connetti a OSM**.
3. Si apre il sito OpenStreetMap. Accedi lì e autorizza Hydranten Jäger.
4. L’app si riapre e mostra il tuo nome OSM. Fatto.
:::

:::figure settings spots=account,history,style
Impostazioni dopo l’accesso: (1) il tuo account OSM, (2) la cronologia delle modifiche, (3) lo stile della mappa. Sotto trovi il tuo grado.
:::

La password si inserisce solo su OpenStreetMap, mai nell’app. L’app riceve un token di accesso con due soli permessi: leggere il tuo nome e modificare i dati della mappa. Resta sul telefono e si rinnova automaticamente. I dettagli tecnici sono nella pagina [Tecnologia](../technology/#anmeldung).

## Pronto {#bereit}

È tutto. Continua con la [mappa](../map/) oppure aggiungi subito il tuo [primo idrante](../capture/).
