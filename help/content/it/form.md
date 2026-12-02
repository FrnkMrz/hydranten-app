---
title: Aggiungi i <em>dati.</em>
nav: Aggiungi dati
eyebrow: Passaggi 3 e 4
icon: i-pencil
topnav: yes
summary: Tipo, posizione, diametro, segnale e caricamento.
description: Controlla la posizione, scegli tipo e posizione, inserisci diametro, numero, fonte d’acqua e segnale, poi carica i dati su OpenStreetMap.
lead: Dopo la foto controlla la posizione e indica il tipo di idrante. Quasi tutto è facoltativo. Non inserire ciò che non sai con certezza.
order: 4
---

## Il modulo {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
In alto ci sono la mappa con il segnaposto e la foto, sotto i dettagli e in fondo il pulsante di caricamento.
:::

1. **Indietro:** elimina la foto e riapre la fotocamera.
2. **Segnaposto:** è qui che verrà aggiunto l’idrante. Puoi spostarlo.
3. **Ingrandisci mappa:** apre la mappa a schermo intero per posizionare il punto con precisione.
4. **Foto:** toccala per ingrandirla e salvarla.
5. **Tipo:** che cosa c’è sul posto? Vedi sotto.
6. **CARICA SU OSM:** salva l’idrante su OpenStreetMap.

## Controlla la posizione {#position}

In alto a destra sulla mappa l’app mostra la precisione del GPS, ad esempio *«Precisione GPS ±4 m. Controlla la posizione prima di salvare.»* Se è bassa, controlla con attenzione il segnaposto.

Il segnaposto è esattamente sull’idrante? Altrimenti:

- **Trascina:** sposta il segnaposto con un dito nel punto giusto.
- **Tocca:** tocca la mappa e il segnaposto si sposta lì.
- **Più preciso:** ingrandisci la mappa con il pulsante in basso a sinistra. Lo stile *Satellite* mostra bene cordoli e aiuole.

Puoi spostare la mappa di circa 200 metri intorno alla tua posizione. Non è possibile aggiungere elementi più lontani.

## Quale tipo? {#typ}

Scegli ciò che vedi. Se non sei sicuro, scegli il tipo che riconosci con certezza e lascia vuoti gli altri dati.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>A colonna</h3><p>Sporge dal terreno come una colonna, di solito rossa o gialla, con uscite laterali.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Sotterraneo</h3><p>Un coperchio nel terreno, spesso con un cartello rosso e bianco su un muro o palo vicino.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>A muro</h3><p>Un attacco dentro o su un muro, spesso dietro a uno sportello.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Idrante a secco</h3><p>Una tubazione fissa senza pressione d’acqua, nella quale i vigili del fuoco pompano l’acqua.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Cisterna / serbatoio</h3><p>Serbatoio sotterraneo d’acqua per antincendio, di solito con un cartello e un attacco di aspirazione.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Punto di aspirazione</h3><p>Punto attrezzato presso un laghetto, lago o fiume dove i vigili del fuoco aspirano l’acqua direttamente.</p></div>
  </article>
</div>

In fondo trovi anche **Defibrillatore**. Selezionalo per aggiungere un AED invece di un idrante. Il modulo mostra i campi specifici: vedi [Defibrillatori](../aed/).

:::figure form-type spots=main,more,aed,sign
Selezione del tipo: (1) i due tipi più comuni, (2) altri punti d’acqua, (3) defibrillatore, (4) segnale, solo per gli idranti sotterranei.
:::

### Segnale per gli idranti sotterranei {#schild}

Un idrante sotterraneo è difficile da trovare sotto la neve, le foglie o un’auto parcheggiata. A questo serve il segnale. In Germania ha un bordo rosso, una grande **H**, il diametro e due indicazioni di distanza. Scegli:

- **Sì** se c’è un segnale.
- **No** se sei certo che non ci sia.
- **Sconosciuto** se non lo vedi o non ne sei sicuro.

Se il segnale dice, per esempio, *H 100*, **100** è il diametro della tubazione in millimetri. Inseriscilo nel campo *Diametro* qui sotto.

## Posizione e altri dati {#details}

:::figure form-details spots=position,diameter,ref,source
I dettagli sotto il tipo: (1) posizione, (2) diametro, (3) numero, (4) fonte d’acqua.
:::

Tutti i campi sono facoltativi. I campi vuoti non vengono salvati.

| Campo | Cosa inserire | Tag OSM |
| --- | --- | --- |
| **Posizione** | Dov’è l’idrante? *Marciapiede*, *Strada*, *Parcheggio*, *Area verde* o *Nessuno*. | `fire_hydrant:position` |
| **Diametro / dimensione** | Diametro della tubazione in millimetri, per es. `80`, `100`, `150`. È sul cartello. Solo idranti. | `fire_hydrant:diameter` |
| **Volume** | Capacità in m³, per es. `100`. Solo cisterne. | `water_tank:volume` |
| **Numero / rif.** | Numero sull’idrante o sul cartello, se presente. | `ref` |
| **Fonte d’acqua** | Da dove arriva l’acqua. Per i nuovi idranti è preselezionata *Rete idrica*; per i punti di aspirazione, per es. *Laghetto* o *Fiume*. | `water_source` |
| **Nota** | Indicazione per altri mappatori, per es. «spesso coperto dalle auto». È pubblica. | `note` |

:::warn Inserisci solo ciò che sai con certezza
Un diametro sbagliato è peggio che non inserirlo. I vigili del fuoco pianificano usando questi dati. Non indovinare: leggi quello che c’è scritto sul cartello o sull’idrante.
:::

## Carica {#hochladen}

È tutto corretto? Tocca **CARICA SU OSM**. L’app ti mostra cosa sta facendo:

:::steps
1. **Trova il nome del luogo:** l’app chiede a Nominatim il nome della via e della località. Lo aggiunge alla descrizione della modifica.
2. **Apri un gruppo di modifiche:** OpenStreetMap crea un changeset, per es. *«Aggiunta idrante a Nürnberg tramite Hydranten Jäger»*.
3. **Salva l’idrante:** il punto viene creato con i suoi tag.
4. **Chiudi il changeset:** fatto. Vedi l’ID del nuovo nodo e il numero del changeset.
:::

:::figure upload
Caricamento riuscito: l’app mostra il registro, l’ID del nuovo nodo e il numero del changeset.
:::

Tocca **Fatto**. Torni alla schermata iniziale e il nuovo idrante è già sulla mappa.

:::note Quando lo vedranno gli altri?
Viene salvato subito su OpenStreetMap. Le mappe come [OpenFireMap](https://openfiremap.org/) lo acquisiscono in genere in pochi minuti o ore.
:::

### Se qualcosa non va {#fehler}

- **«Nessuna credenziale OSM»**: non sei connesso a OpenStreetMap. Accedi dalle impostazioni, vedi [Primi passi](../getting-started/#anmelden).
- **«Caricamento non riuscito»**: di solito è caduta la connessione. Controllala e riprova; il modulo viene conservato.
- Altra assistenza nelle [FAQ](../faq/#probleme).
