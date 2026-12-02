---
title: Domande <em>e aiuto.</em>
nav: Domande e aiuto
eyebrow: FAQ
icon: i-question
topnav: yes
summary: Domande frequenti e soluzioni quando qualcosa non funziona.
description: Risposte alle domande frequenti su Hydranten Jäger e aiuto per problemi con GPS, bussola, fotocamera, accesso e caricamento.
lead: Le domande più comuni e cosa fare quando qualcosa si blocca. Non trovi la tua domanda? Scrivici.
order: 8
---

## In generale {#allgemein}

### È un’app ufficiale dei vigili del fuoco? {#offiziell}

No. Hydranten Jäger è un progetto comunitario gratuito basato su OpenStreetMap. I dati mappati sono pubblici, ma non sostituiscono i piani ufficiali degli idranti dei gestori idrici.

### Costa qualcosa? {#kosten}

No. L’app è gratuita, senza pubblicità né tracciamento. Il codice sorgente è aperto ([GitHub](https://github.com/FrnkMrz/hydranten-app)).

### Devo installare qualcosa? {#installation}

No. L’app funziona nel browser. Per accedervi più rapidamente, aggiungila alla schermata Home; vedi [Primi passi](../getting-started/#installieren).

### Mi serve un account OSM? {#konto}

Non per consultare la mappa. Per caricare, modificare ed eliminare sì, perché ogni modifica su OpenStreetMap è associata a un account. L’account è gratuito.

### L’app funziona ovunque? {#weltweit}

Sì, in tutto il mondo. In Germania, Austria, Svizzera, Liechtenstein e Lussemburgo la mappa si carica più rapidamente grazie a un dataset dedicato. Altrove i dati arrivano direttamente da OpenStreetMap.

### Quando gli altri vedranno il mio idrante? {#sichtbar}

Nell’app appare subito. Viene salvato su OpenStreetMap appena lo carichi. Le mappe e i servizi che usano i dati OSM in genere lo mostrano in pochi minuti o ore.

### A cosa servono i gradi? {#dienstgrade}

Più idranti sono collegati al tuo account, più sali nei gradi dei vigili del fuoco bavaresi, da Feuerwehranwärter (aspirante) a Kreisbrandrat (capo dei vigili del fuoco distrettuali). Vedi [Account e grado](../account/#dienstgrade).

### Posso mappare idranti su proprietà private? {#privat}

Sì, se li vedi da un luogo pubblico. Non entrare in proprietà senza permesso.

## Privacy {#datenschutz}

### La mia foto viene salvata da qualche parte? {#foto}

No. La foto viene elaborata temporaneamente solo nel browser. Non viene caricata né analizzata. Solo se scegli esplicitamente di salvarla o condividerla viene creata sul dispositivo una copia con la posizione GPS.

### Cosa mostra OpenStreetMap su di me? {#oeffentlich}

Il tuo nome utente OSM, l’ora della modifica e cosa hai cambiato. OpenStreetMap funziona così: ogni modifica è consultabile pubblicamente. Nessuno vede dove ti trovavi quando hai scattato la foto, solo la posizione dell’idrante.

### Cosa salva l’app sul telefono? {#lokal}

Accesso, lingua, stile della mappa, ultima posizione e idranti appena aggiunti o eliminati. Restano nella memoria del browser. *Ripristino App* nelle impostazioni li elimina tutti. L’elenco completo è nell’[informativa sulla privacy](/datenschutz/#en).

## Se qualcosa si blocca {#probleme}

### «GPS non disponibile» o «Posizione non abbastanza precisa» {#gps}

- Il browser può accedere alla posizione? Vedi [Primi passi](../getting-started/#freigaben).
- È attiva la **posizione precisa**? L’app richiede una precisione di almeno 40 metri.
- Esci all’aperto, lontano da edifici alti.
- Apri per qualche secondo un’app di mappe per attivare il GPS, poi torna.

### Il segnaposto è spostato {#marker}

Di solito il metallo nelle vicinanze disturba la bussola: auto, lampioni o recinzioni. Fai qualche passo e muovi il telefono tracciando un otto. Prima di caricare puoi sempre trascinare il segnaposto a mano.

### La bussola segna 0° o non si muove {#kompass}

Su iPhone l’app richiede il permesso **Movimento e orientamento**, chiesto quando tocchi INIZIA. Se lo hai negato, chiudi completamente l’app e riaprila. I computer di solito non hanno una bussola: il segnaposto viene collocato sulla tua posizione.

### «Fotocamera non disponibile» {#kamera}

Consenti l’accesso alla fotocamera per il browser e chiudi le app che la stanno usando, per esempio una videochiamata.

### La mappa non mostra idranti {#keine-hydranten}

- In alto appare *«I dati degli idranti non sono disponibili»*? Potrebbe mancare la rete oppure i server sono sovraccarichi. Aspetta un momento e tocca il pulsante della posizione.
- Forse nella tua zona non è ancora stato mappato nulla. Ecco perché la tua presenza è utile!

### Non riesco ad accedere {#anmeldung}

- Il browser consente popup e reindirizzamenti a openstreetmap.org?
- Se dopo l’accesso non torni all’app, riapri hydrantenjaeger.de e riprova.
- Per *«401»* o *«Nessuna credenziale OSM»*, disconnettiti nelle impostazioni e riconnettiti.

### Caricamento non riuscito {#upload}

Controlla la connessione internet e riprova a caricare. Il modulo viene conservato. Se l’app segnala un **conflitto**, qualcuno ha appena modificato l’idrante. Controlla cosa è cambiato, scegli *Ricarica la versione attuale* e reinserisci la modifica.

### L’app si blocca o mostra dati vecchi {#haengt}

1. Chiudi completamente l’app e riaprila.
2. Se appare l’avviso di una nuova versione, tocca **Aggiorna ora**.
3. Se non basta: Impostazioni › **Ripristino App (Emergenza)**. Dovrai accedere di nuovo.

## Contatti {#kontakt}

Hai trovato un bug o hai un’idea? Scrivi a [info@openfiremap.org](mailto:info@openfiremap.org) oppure apri una [segnalazione su GitHub](https://github.com/FrnkMrz/hydranten-app/issues). Sono utili il modello del telefono, il browser e uno screenshot.
