---
title: Partecipa <em>al progetto.</em>
nav: Contribuisci
eyebrow: Comunità
icon: i-people
summary: Controlla, segnala, traduci, programma e usa i dati.
description: Come aiutare Hydranten Jäger oltre alla mappatura: controllare gli idranti, segnalare bug, tradurre, programmare e usare i dati.
lead: Ogni idrante che aggiungi è utile. Se vuoi fare di più, ecco alcune idee: da una passeggiata con il telefono a una pull request.
order: 10
---

## Sul posto {#unterwegs}

- **Colma le lacune:** cerca sulla mappa le strade senza punti rossi e controllale durante la prossima passeggiata.
- **Verifica ciò che c’è già:** tipo, posizione e diametro sono corretti? Una correzione vale quanto un nuovo inserimento. Vedi [Controlla e modifica](../edit/).
- **Leggi i cartelli:** per gli idranti sotterranei il diametro è spesso scritto sul segnale. Così l’inserimento diventa davvero utile.
- **Aggiungi defibrillatori:** c’è un AED in municipio, al supermercato o nel centro sportivo? Inseriscilo con gli orari di accesso. Vedi [Defibrillatori](../aed/).

## Per i vigili del fuoco {#feuerwehren}

I vigili del fuoco conoscono spesso i loro idranti meglio di chiunque altro. Una serata con Hydranten Jäger aiuta a esercitarsi nella conoscenza del territorio e aggiorna i dati su OpenStreetMap. Ne beneficiano tutti coloro che usano mappe libere, comprese le squadre vicine.

Sulla mappa [OpenFireMap](https://openfiremap.org/) puoi vedere tutti gli idranti della tua zona e stampare i piani in PDF. La [guida OpenFireMap per i vigili del fuoco](https://openfiremap.org/help/fire-brigades/) spiega come fare (solo in tedesco, per la Germania).

:::warn Dati ufficiali
Puoi copiare su OpenStreetMap i piani del gestore idrico o del comune solo con il loro permesso esplicito. Quello che osservi personalmente sul posto puoi sempre aggiungerlo.
:::

## Bug e idee {#feedback}

Qualcosa non funziona o hai un’idea? Apri una [segnalazione su GitHub](https://github.com/FrnkMrz/hydranten-app/issues) o scrivi a [info@openfiremap.org](mailto:info@openfiremap.org). Sono utili:

- modello del telefono e browser (per es. *iPhone 15, Safari*),
- cosa hai fatto e cosa è successo,
- uno screenshot.

## Traduci {#uebersetzen}

L’app è disponibile in 15 lingue; la documentazione è attualmente in tedesco, inglese, arabo, ceco, spagnolo, francese, croato e italiano. Ne arriveranno altre. Parli una di queste lingue e vuoi controllare i testi? Contattaci. La guida per aggiungere una lingua alla documentazione è in `help/TRANSLATING.md` nel progetto.

## Codice {#code}

Hydranten Jäger è open source con licenza MIT. Per eseguirlo in locale:

```bash
git clone https://github.com/FrnkMrz/hydranten-app.git
cd hydranten-app
npm install
npm run dev
```

Prima di una pull request, esegui `npm test` e `npm run lint`. I nuovi testi dell’app vanno aggiunti a tutti i file in `src/locales/`. Le pagine della documentazione sono in `help/content/`. Esegui `npm run help:shots` per rifare gli screenshot.

## Usa i dati {#daten}

Tutto ciò che mappi con Hydranten Jäger è su OpenStreetMap ed è soggetto alla [Open Database License](https://www.openstreetmap.org/copyright). Puoi usare liberamente i dati, anche nelle tue mappe e nei piani operativi, citando *«© OpenStreetMap contributors»* e condividendo le modifiche con la stessa licenza.

I dati si consultano facilmente con [Overpass Turbo](https://overpass-turbo.eu/), per esempio per ottenere tutti gli idranti del comune. Mappe ed esportazioni pronte sono disponibili su [OpenFireMap](https://openfiremap.org/).
