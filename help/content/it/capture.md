---
title: Aggiungi un <em>idrante.</em>
nav: Aggiungi idrante
eyebrow: Passaggi 1 e 2
icon: i-camera
topnav: yes
summary: Dove posizionarti, GPS e bussola, scatto della foto di controllo.
description: Posizionati davanti all’idrante, controlla GPS e bussola e scatta una foto. Scopri perché l’app mette il segnaposto 3 metri davanti a te.
lead: Mettiti davanti all’idrante, puntagli il telefono e tocca il pulsante di scatto. L’app calcola la posizione dell’idrante.
order: 3
---

## Come funziona {#ablauf}

:::steps
1. Nella schermata iniziale tocca **INIZIA**. Si apre la fotocamera.
2. Posizionati a circa **3 metri davanti all’idrante** e punta verso di esso il telefono tenuto in verticale.
3. Aspetta che in alto a destra compaiano le coordinate al posto di *«GPS: ricerca…»*.
4. Tocca il **pulsante di scatto rotondo**. L’app aggiorna la posizione e apre il modulo.
:::

:::figure camera spots=back,gps,compass,shutter
Vista della fotocamera: (1) torna all’inizio, (2) posizione GPS, (3) direzione della bussola, (4) pulsante di scatto.
:::

1. **Indietro:** annulla e torna alla schermata iniziale.
2. **GPS:** la tua posizione in gradi. Se appare *«GPS: ricerca…»*, il telefono non ha ancora trovato la posizione.
3. **Bussola:** la direzione verso cui è puntato il telefono, in gradi (0° = nord, 90° = est).
4. **Scatto:** fotografa e rileva posizione e direzione.

## Perché 3 metri? {#drei-meter}

Quando fotografi un idrante, ti trovi davanti a esso, non sopra. Se l’app usasse semplicemente la tua posizione GPS, l’idrante finirebbe alcuni metri troppo indietro, spesso al centro del marciapiede o della carreggiata.

Perciò l’app calcola: **la tua posizione + 3 metri nella direzione dello sguardo**. Il segnaposto cade proprio lì. La direzione viene dalla bussola, che rileva verso dove punta il retro del telefono.

:::diagram offset
Dalla tua posizione GPS, l’app procede di 3 metri nella direzione della bussola e colloca lì il segnaposto.
:::

:::tip Come migliorare la precisione
- Tieni il telefono **in verticale** e punta la fotocamera verso l’idrante.
- Stai lontano da **auto, lampioni e recinzioni metalliche**: disturbano la bussola.
- Se il numero dei gradi oscilla molto, muovi il telefono una volta disegnando un **otto rovesciato**. Ricalibra la bussola.
- Se sei molto più vicino o lontano di 3 metri, nel passaggio successivo puoi spostare il segnaposto a mano.
:::

Se il telefono non ha una bussola o non hai concesso l’autorizzazione, l’app colloca il segnaposto sulla tua posizione GPS. Potrai comunque spostarlo nel modulo.

## Un buon segnale GPS {#gps}

L’app accetta solo una posizione **recente** (massimo 20 secondi) e precisa **entro almeno 40 metri**. Altrimenti mostra *«Nessuna posizione sufficientemente precisa e recente»*.

- **Meglio all’aperto.** Strade strette, alberi e ponti peggiorano il segnale.
- **Aspettare qualche secondo aiuta.** Dopo l’apertura, il GPS può impiegare un po’ a trovare la posizione.
- **GPS bloccato?** Apri brevemente un’app di mappe (Apple Mappe o Google Maps) per attivarlo, poi torna a Hydranten Jäger.

## La foto {#foto}

La foto è un’**immagine di controllo per te**. Ti aiuta a riconoscere il tipo nel modulo e documenta ciò che hai trovato.

- **Non viene caricata né analizzata.** Resta solo nella memoria del browser e scompare quando completi l’inserimento.
- Vuoi conservarla? Tocca la miniatura nel modulo e poi **Salva**. Sul telefono si apre il menu di condivisione; puoi scegliere, per esempio, *Salva immagine*.
- La copia salvata contiene la **posizione GPS dell’idrante** nei dati EXIF. È utile per i tuoi archivi. Ricorda che la posizione è inclusa quando condividi la foto.

:::figure photo spots=save,cancel
Tocca la miniatura: (1) salva o condividi una copia con la posizione GPS, (2) torna al modulo.
:::

:::warn Cosa non fotografare
Non fotografare persone, targhe o numeri civici. Non entrare in proprietà private senza permesso. Per un idrante in cortile spesso basta guardarlo dal marciapiede.
:::

## Fotocamera non disponibile? {#keine-kamera}

Se appare *«Fotocamera non disponibile»*, il browser non ha accesso. Consenti l’uso della fotocamera seguendo [Primi passi](../getting-started/#freigaben). Se un’altra app la sta usando (per esempio una videochiamata), chiudila.

Continua con i [dati dell’idrante](../form/).
