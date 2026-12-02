---
title: La <em>mappa.</em>
nav: La mappa
eyebrow: Schermata iniziale
icon: i-map
summary: Simboli, stato dei dati, stile della mappa e funzioni dei pulsanti.
description: Cosa trovi nella schermata iniziale: idranti, punti d’acqua e defibrillatori, la tua posizione, lo stato dei dati e lo stile della mappa.
lead: La schermata iniziale mostra cosa è già mappato intorno a te. A colpo d’occhio puoi vedere dove manca ancora un idrante.
order: 2
---

## Panoramica {#ueberblick}

:::figure home spots=hydrant,aed,me,fullscreen,locate,start,language,account,info
La schermata iniziale: la mappa dei dintorni in alto, i quattro passaggi e il pulsante Inizia sotto.
:::

1. **Idrante:** un punto rosso. Toccalo per consultare i dati e verificarli.
2. **Defibrillatore:** simbolo verde con un cuore.
3. **Tu:** il segnaposto blu mostra la tua posizione GPS attuale.
4. **Ingrandisci mappa:** mostra la mappa a schermo intero.
5. **Posizione:** acquisisce una nuova posizione GPS e centra la mappa su di te.
6. **INIZIA:** apre la fotocamera per aggiungere un idrante.
7. **Lingua:** sono disponibili 15 lingue e la scelta viene ricordata.
8. **Account:** mostra *Login OSM* o il tuo nome OSM e apre le impostazioni.
9. **Info:** versione, link alla documentazione, note legali e informativa sulla privacy.

## Significato dei simboli {#symbole}

| Simbolo | Significato | Tag OSM |
| --- | --- | --- |
| Punto rosso | Idrante: a colonna, sotterraneo, a muro o a secco | `emergency=fire_hydrant` |
| Punto blu | Cisterna o punto di aspirazione | `emergency=water_tank`, `emergency=suction_point` |
| Quadrato verde con cuore | Defibrillatore (AED) | `emergency=defibrillator` |
| Segnaposto blu | La tua posizione | – |

Dopo aver caricato o eliminato un elemento, la mappa lo mostra subito, prima ancora che le fonti dei dati registrino la modifica. Approfondisci in [Tecnologia](../technology/#sofort-sichtbar).

## La tua zona {#ausschnitt}

La mappa parte vicino alla tua posizione, così puoi vedere ogni idrante singolarmente. Puoi spostarla di circa **200 metri** in ogni direzione. Avvicina e allontana con due dita.

Il limite è voluto: mappa solo ciò che puoi verificare sul posto, non gli idranti dall’altra parte della città. Per esplorare altre zone usa [OpenFireMap](https://openfiremap.org/), che mostra gli stessi dati in tutto il mondo.

:::figure map-full spots=close,locate
Mappa a schermo intero: (1) torna alla vista normale, (2) individua di nuovo la tua posizione.
:::

## Stato dei dati {#datenstand}

Durante il caricamento, un breve messaggio in alto indica cosa succede:

- *«Caricamento dei dati degli idranti …»*: l’app richiede gli idranti della tua zona.
- *«Il recupero dei dati richiede più tempo»*: i server sono lenti. L’app continua a provare e cambia server se necessario.
- *«I dati degli idranti sono aggiornati»*: è tutto caricato. Il messaggio scompare dopo poco.
- *«Dati esistenti – aggiornamento non riuscito»*: vedi gli ultimi punti caricati, ma potrebbero mancare modifiche recenti.
- *«I dati degli idranti non sono disponibili»*: nessuna fonte dati è raggiungibile. Controlla la rete e tocca il pulsante della posizione.

In Germania, Austria, Svizzera, Liechtenstein e Lussemburgo gli idranti provengono da un dataset regionale rapido di OpenFireMap. L’app controlla poi in tempo reale le modifiche a OpenStreetMap. Altrove interroga direttamente OpenStreetMap (Overpass). I dettagli sono in [Tecnologia](../technology/#daten-laden).

## Stile della mappa {#kartenstil}

Nelle impostazioni puoi scegliere fra quattro sfondi:

- **OpenFireMap** (predefinito): il nostro stile per i vigili del fuoco, realizzato con dati OpenStreetMap. Le zone tranquille non sono rosse, così gli idranti e le caserme risaltano. Include numeri civici leggibili già da lontano, sensi unici, ponti e tunnel, passaggi a livello ed edifici importanti in caso d’emergenza, come ospedali, scuole, asili e case di riposo. È disponibile in Germania, Austria e Svizzera. Altrove l’app mostra automaticamente la normale mappa OpenStreetMap.
- **Standard:** la normale mappa OpenStreetMap, in tutto il mondo.
- **Satellite:** immagini satellitari di Esri, utili per posizionare un idrante sul bordo di un marciapiede o su un prato.
- **Topo:** OpenTopoMap con curve di livello, utile per punti di aspirazione e cisterne in campagna.

Lo stile si applica alla mappa iniziale e a quella del modulo. La modifica è immediata, anche su una mappa già aperta.

## Info e note legali {#info}

:::figure info
Finestra info: versione dell’app, link alla guida, avviso d’uso, note legali, informativa sulla privacy e licenze.
:::

Il pulsante **ⓘ** in basso a destra porta sempre a questa documentazione, alle note legali e all’informativa sulla privacy. Mostra anche l’avviso più importante: **Hydranten Jäger non è uno strumento d’emergenza.** I dati possono essere incompleti o non aggiornati.
