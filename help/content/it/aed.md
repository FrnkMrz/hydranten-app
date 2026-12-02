---
title: Aggiungi <em>defibrillatori.</em>
nav: Defibrillatori
eyebrow: AED
icon: i-heart
summary: Aggiungi defibrillatori con posizione, accesso e orari di disponibilità.
description: Aggiungi a OpenStreetMap i defibrillatori (AED) accessibili al pubblico o completa i dati su posizione, accesso, orari, piano e gestore.
lead: Non contengono acqua, ma sono altrettanto importanti. Un defibrillatore può salvare una vita se qualcuno lo trova nei primi minuti. Aggiungilo con Hydranten Jäger quasi rapidamente come un idrante.
order: 6
---

## Aggiungi un nuovo dispositivo {#neu}

:::steps
1. Scatta una foto come per un idrante, idealmente al dispositivo o al cartello verde AED.
2. Nel modulo, seleziona il tipo **Defibrillatore** in fondo all’elenco.
3. I campi dell’idrante scompaiono e appaiono i **dati del defibrillatore**.
4. Inserisci ciò che puoi verificare e tocca **CARICA SU OSM**.
:::

Se il dispositivo è all’interno di un edificio, metti il segnaposto nel punto in cui si trova, non sulla strada davanti all’edificio.

## Dettagli {#angaben}

:::figure aed spots=where,access,hours
Dettagli del defibrillatore: (1) posizione esatta, (2) chi può usarlo, (3) quando è disponibile.
:::

**Tutti i campi sono facoltativi.** I campi lasciati su *Non specificato* non vengono salvati.

| Dettaglio | Esempio | Tag OSM |
| --- | --- | --- |
| **Descrizione posizione** | «Nell’atrio, a sinistra dell’ascensore». I pulsanti *Ingresso*, *Atrio*, *Reception* e *Vano scale* aiutano a descriverla. | <code>defibrillator:location</code> |
| **Accesso** | *Accesso pubblico*, *Per i clienti* o *Privato* | <code>access</code> |
| **Orari di accesso** | *Sempre (24/7)* oppure *In orari specifici*, per es. <code>Mo-Fr 08:00-18:00</code> | <code>opening_hours</code> |
| **All’interno o all’esterno** | Il dispositivo è nell’edificio o su un muro esterno? | <code>indoor</code> |
| **Piano** | Solo all’interno: <code>0</code> = piano terra, <code>-1</code> = seminterrato, <code>1</code> = primo piano | <code>level</code> |
| **Gestore** | Chi gestisce il dispositivo, per es. il comune o un’azienda | <code>operator</code> |
| **Telefono** | Solo numeri riportati sul dispositivo o sul cartello. Niente numeri privati. | <code>phone</code> |
| **Nota per altri mappatori** | Informazioni che non rientrano negli altri campi | <code>description</code> |
| **Identificazione / riferimento** | Numero del dispositivo, se presente | <code>ref</code> |

Sotto **«Cosa verrà salvato»** l’app mostra le nuove informazioni e le modifiche prima del caricamento.

## Completa un defibrillatore esistente {#ergaenzen}

I dispositivi già presenti su OpenStreetMap appaiono sulla mappa con simboli verdi. Tocca un simbolo per controllare e completare i dati.

:::note L’app non cancella i dati
Per i defibrillatori vale una regola rigorosa: l’app **aggiunge e corregge solo i dati**. Lasciare un campo vuoto non elimina nulla da OpenStreetMap. Per gli elementi che l’app non può modificare appare *«Non modificabile qui, resta invariato»*. Se vuoi cancellare un dettaglio, modificalo direttamente su OpenStreetMap.
:::

## Cosa non inserire {#nicht}

- **Codici di apertura di armadi o cassette.** L’app non li chiede apposta e non hanno posto in un database pubblico.
- **Numeri di telefono privati** o nomi di persone.
- Dispositivi in **stanze private** non accessibili dall’esterno. Fa eccezione il caso in cui tu conosca l’accesso e indichi onestamente che è *Privato*.

## Chi usa questi dati? {#nutzung}

I defibrillatori di OpenStreetMap compaiono su mappe e app come [OpenFireMap](https://openfiremap.org/) e nei progetti di primo soccorso. Più precise sono posizione e disponibilità, più facilmente si trova il dispositivo in un’emergenza.
