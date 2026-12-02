---
title: Account, grado <em>e cronologia.</em>
nav: Account e grado
eyebrow: Impostazioni
icon: i-rank
summary: Il tuo grado, cronologia delle modifiche, disconnessione e ripristino.
description: Impostazioni di Hydranten Jäger: account OSM, stile della mappa, gradi dei vigili del fuoco, cronologia delle modifiche e ripristino dell’app.
lead: Le impostazioni mostrano la tua identità su OpenStreetMap, quanti idranti hai mappato e le modifiche recenti.
order: 7
---

## Impostazioni {#einstellungen}

Aprile toccando il pulsante con il tuo nome (o *Login OSM*) in fondo alla schermata iniziale.

:::figure settings spots=style,account,history,back
Impostazioni: (1) stile della mappa, (2) account OSM, (3) cronologia, (4) torna alla mappa.
:::

1. **Stile mappa:** OpenFireMap, standard, satellite o topografica. Vedi [La mappa](../map/#kartenstil).
2. **Account OSM:** il tuo nome OpenStreetMap. Da qui puoi accedere o disconnetterti.
3. **Cronologia:** le tue modifiche recenti.
4. **Indietro** alla schermata iniziale.

Sotto trovi **il tuo grado**, un link a questa documentazione e l’opzione *Ripristino App (Emergenza)*.

## Gradi {#dienstgrade}

Per ogni idrante aggiunto avanzi nei gradi dei vigili del fuoco volontari della Baviera, in Germania. È solo un piccolo incentivo. I nomi dei gradi restano in tedesco.

:::pair
:::figure settings-rank
Il tuo grado attuale, il distintivo e il progresso verso quello successivo.
:::
:::figure ranks
Tocca il tuo grado per vedere tutti i livelli. Quelli raggiunti sono evidenziati.
:::
;;;

| Grado | A partire da questo numero di idranti |
| --- | --- |
| Feuerwehranwärter (aspirante vigile del fuoco) | 0 |
| Feuerwehrmann (vigile del fuoco) | 10 |
| Oberfeuerwehrmann | 50 |
| Hauptfeuerwehrmann | 100 |
| Löschmeister | 200 |
| Oberlöschmeister | 400 |
| Hauptlöschmeister | 600 |
| Brandmeister | 1.000 |
| Oberbrandmeister | 2.500 |
| Hauptbrandmeister | 5.000 |
| Kommandant (comandante) | 10.000 |
| Kreisbrandmeister | 25.000 |
| Kreisbrandinspektor | 50.000 |
| Kreisbrandrat (capo dei vigili del fuoco distrettuali) | 100.000 |

### Cosa viene conteggiato? {#was-zaehlt}

Conta ogni **idrante, cisterna o punto di aspirazione** su OpenStreetMap la cui versione attuale è collegata al tuo account. Sono inclusi quelli aggiunti con altri programmi e quelli che hai solo corretto. I defibrillatori non contano.

Se qualcuno modifica in seguito uno dei tuoi idranti, da quel momento viene conteggiato per quella persona. Il tuo numero può quindi anche diminuire.

L’app chiede il totale a un server Overpass pubblico e lo conserva sul telefono per un’ora. Se i server sono occupati, appare *«Grado non disponibile al momento»*. Tocca di nuovo il grado più tardi.

## Cronologia {#verlauf}

:::figure history
Cronologia: le ultime dieci modifiche chiuse, con data, descrizione e programma utilizzato.
:::

La **Cronologia** mostra le ultime dieci modifiche chiuse su OpenStreetMap. Tocca il numero di una modifica per aprirla su openstreetmap.org e vedere esattamente i tag salvati.

## Disconnetti {#abmelden}

**Disconnetti** chiude il collegamento dell’app al tuo account OSM. Il token di accesso viene cancellato dal telefono. Le modifiche su OpenStreetMap restano invariate.

Per revocare l’autorizzazione anche da OpenStreetMap, apri le impostazioni del tuo account su openstreetmap.org, vai a *Applicazioni OAuth 2* e rimuovi Hydranten Jäger.

## Ripristina l’app {#zuruecksetzen}

In fondo alle impostazioni trovi **Ripristino App (Emergenza)**. Elimina tutto ciò che l’app ha salvato sul telefono: accesso, lingua, stile della mappa, ultima posizione e cache. Poi l’app si avvia come se fosse la prima volta.

Usalo solo se l’app si blocca o mostra qualcosa di strano. I dati su OpenStreetMap non vengono modificati.
