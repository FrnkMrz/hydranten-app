---
title: Controlla e <em>correggi.</em>
nav: Controlla e modifica
eyebrow: Idranti esistenti
icon: i-check-circle
summary: Correggi gli idranti esistenti ed eliminali solo nel modo giusto.
description: Controlla sul posto gli idranti già presenti su OpenStreetMap, correggi tipo, posizione e collocazione ed elimina solo quelli davvero rimossi.
lead: Molti idranti sono già mappati, ma non sempre correttamente. Controllarli e correggerli sul posto spesso aiuta i vigili del fuoco più di un nuovo inserimento.
order: 5
---

## Apri un idrante {#oeffnen}

:::steps
1. Raggiungi un idrante che sulla mappa appare come punto rosso o blu.
2. **Tocca il punto.** L’app carica i dati aggiornati direttamente da OpenStreetMap.
3. Si apre il modulo **«Modifica oggetto»** con tutti i dettagli salvati.
:::

Per modificare devi aver effettuato l’accesso. Non serve una foto.

## Cosa puoi modificare {#aendern}

:::figure edit spots=marker,way,change
Idrante in modalità modifica: (1) posizione salvata, (2) possibilità di modificarla, (3) modifica posizione.
:::

Durante la modifica l’app apre una mappa grande. Il segnaposto mostra la posizione salvata su OpenStreetMap. Non puoi **trascinarlo** direttamente qui, così una passata accidentale sullo schermo non sposta un idrante.

### Modifica la posizione {#position}

:::steps
1. Tocca **Modifica posizione**. La mappa passa a schermo intero e al centro compare un **mirino**.
2. Sposta la mappa finché il mirino è esattamente sull’idrante.
3. Tocca **Usa questa posizione**. **Ripristina posizione originale** torna al punto precedente; **Annulla** lascia tutto com’è.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Modifica posizione: (1) mirino, (2) torna alla posizione salvata, (3) annulla, (4) applica la nuova posizione.
:::

In basso a sinistra sulla mappa puoi vedere se la posizione è modificabile:

- *«Posizione modificabile»*: l’idrante è un punto singolo.
- *«Posizione bloccata: il nodo appartiene a una via»*: l’idrante fa parte di una linea OSM, come il muro di un edificio o una recinzione. Spostarlo deformerebbe la linea. Per correggerlo usa un editor OSM come [iD](https://www.openstreetmap.org/edit).
- *«Appartenenza a una via incerta»*: l’app non è riuscita a verificarla, spesso per un problema di rete. Per sicurezza la posizione resta bloccata. **Ricontrolla l’appartenenza a una via** riprova.

### Tipo e dettagli {#details}

:::figure edit-form spots=type,position,update
Più in basso: (1) tipo, (2) posizione e altri dettagli, (3) salva.
:::

1. **Tipo:** per esempio da *A colonna* a *Sotterraneo* se era stato mappato male. Se il nuovo tipo eliminerebbe dettagli incompatibili, l’app li mostra prima e chiede conferma.
2. **Posizione e dettagli:** posizione, diametro, numero, fonte d’acqua, segnale e nota.
3. **Salva:** appena modifichi qualcosa, il pulsante in basso mostra **Aggiorna OSM**. Senza modifiche mostra **Indietro**.

Prima di salvare, l’app elenca **cosa cambierà** e chiede *«Salvare queste modifiche sull’oggetto OSM caricato?»*. Vengono salvati solo i dettagli modificati. Tutto il resto resta com’è, compresi i tag che il modulo non conosce (per es. `operator` o `survey:date`). I valori non visualizzabili appaiono come *«Valore esistente sconosciuto»* e non vengono modificati.

Se esci dalla modifica dopo aver cambiato qualcosa, l’app chiede se vuoi scartare le modifiche.

### Se qualcuno è stato più veloce {#konflikt}

Se qualcuno modifica lo stesso idrante mentre hai il modulo aperto, l’app non sovrascrive nulla. Segnala un **conflitto OSM** e mostra cosa è *cambiato dopo il caricamento*. Decidi tu:

- **Mantieni bozza:** i dati inseriti restano così puoi controllarli.
- **Ricarica la versione attuale:** l’app ricarica l’idrante. Poi reinserisci la tua modifica.

## Elimina {#loeschen}

:::figure edit-delete spots=delete
In fondo al modulo c’è Elimina. L’app chiede conferma prima di procedere.
:::

In fondo al modulo trovi **Elimina**. L’app chiede *«Eliminare davvero l’idrante?»*. Il punto viene rimosso da OpenStreetMap solo dopo la conferma.

:::warn Eliminalo solo se è davvero scomparso
Elimina un idrante solo se sei certo **sul posto** che non esista più. Un idrante sotterraneo sotto un’auto o le foglie non è scomparso. In caso di dubbio lascialo e aggiungi una **nota**, per es. «Non trovato il 12 ottobre, forse coperto dall’asfalto».
:::

Se l’idrante è solo nel posto sbagliato, spostalo invece di eliminarlo e aggiungerlo di nuovo. Così conserva la sua cronologia su OpenStreetMap.

## Com’è fatto un buon inserimento {#qualitaet}

Un idrante è mappato bene quando:

- il punto è **esattamente** sull’idrante (sul coperchio per quelli sotterranei),
- il **tipo** è corretto,
- il **segnale** è registrato per gli idranti sotterranei,
- il **diametro** è stato letto dal segnale, non indovinato.

Se manca qualcosa, vale la pena fare una deviazione per controllare.
