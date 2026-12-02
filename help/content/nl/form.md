---
title: Gegevens <em>invoeren.</em>
nav: Gegevens invoeren
eyebrow: Stap 3 en 4
icon: i-pencil
topnav: yes
summary: Type, ligging, diameter en bord invoeren en uploaden.
description: Controleer de positie, kies type en ligging, vul bekende details in en upload naar OpenStreetMap.
lead: Controleer na de foto de locatie en kies het type brandkraan. Bijna niets is verplicht. Laat weg wat je niet zeker weet.
order: 4
---

## Het formulier {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
Bovenaan staan de kaart en foto, daaronder de velden en onderaan de uploadknop.
:::

1. **Terug:** foto weggooien en camera openen.
2. **Markering:** de plek van de brandkraan; je kunt die verplaatsen.
3. **Kaart vergroten:** volledig scherm voor nauwkeurig plaatsen.
4. **Foto:** tik om te vergroten of op te slaan.
5. **Type:** kies wat je ziet.
6. **UPLOADEN NAAR OSM:** sla de brandkraan op in OpenStreetMap.

## Positie controleren {#position}

Rechtsboven staat de GPS-nauwkeurigheid. Sleep de markering naar de brandkraan of tik op de kaart. Met de knop linksonder zoom je in; de satellietstijl laat randen van trottoirs goed zien. Je kunt de kaart ongeveer 200 meter verplaatsen.

## Welk type? {#typ}

Kies wat je ziet. Bij twijfel kies je alleen het type dat je herkent.

<div class="types">
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg><div><h3>Bovengronds</h3><p>Een zuil boven de grond, meestal rood of geel, met uitgangen aan de zijkant.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg><div><h3>Ondergronds</h3><p>Een deksel in de grond, vaak met een rood-wit bord in de buurt.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg><div><h3>Muurbrandkraan</h3><p>Aansluiting in of aan een gebouwmuur, soms achter een klep.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg><div><h3>Droge brandkraan</h3><p>Vaste leiding zonder waterdruk waar de brandweer water oppompt.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg><div><h3>Reservoir</h3><p>Ondergrondse watervoorraad voor brandbestrijding.</p></div></article>
  <article class="type"><svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg><div><h3>Zuigpunt</h3><p>Plek bij een vijver, meer of rivier waar de brandweer water oppompt.</p></div></article>
</div>

Onderaan staat ook **AED**. Dan verandert het formulier in velden voor een defibrillator. Zie [AED's](../aed/).

:::figure form-type spots=main,more,aed,sign
Typekeuze: (1) meest voorkomende types, (2) andere waterpunten, (3) AED, (4) bord, alleen bij ondergrondse brandkranen.
:::

### Bord bij een ondergrondse brandkraan {#schild}

Een ondergrondse brandkraan is lastig te vinden onder sneeuw, bladeren of een auto. Kies **Ja** als je het bord ziet, **Nee** als je zeker weet dat het ontbreekt en **Onbekend** als je het niet kunt beoordelen. Op een bord met bijvoorbeeld *H 100* is **100** de diameter in millimeters.

## Ligging en details {#details}

:::figure form-details spots=position,diameter,ref,source
Gegevens onder het type: (1) ligging, (2) diameter, (3) nummer, (4) waterbron.
:::

Alle velden zijn optioneel; lege velden worden niet opgeslagen.

| Veld | Wat invullen | OSM-tag |
| --- | --- | --- |
| **Ligging** | Trottoir, rijbaan, parkeerplaats of groen. | `fire_hydrant:position` |
| **Diameter** | Leidingdiameter in mm, af te lezen op het bord. | `fire_hydrant:diameter` |
| **Inhoud** | Volume van reservoir in m³. | `water_tank:volume` |
| **Nummer / Ref** | Nummer op de brandkraan of het bord. | `ref` |
| **Waterbron** | Bijvoorbeeld leidingnet, vijver of rivier. | `water_source` |
| **Notitie** | Openbare tip voor andere kaartmakers. | `note` |

:::warn Alleen wat je zeker weet
Een verkeerde diameter is erger dan geen. Schat niet; lees af wat op het bord of de brandkraan staat.
:::

## Uploaden {#hochladen}

Tik op **UPLOADEN NAAR OSM**. De app zoekt de plaatsnaam, opent een changeset, slaat de brandkraan op en sluit de changeset. Daarna zie je het nieuwe Node-ID en het changesetnummer.

:::figure upload
Geslaagde upload: logboek, nieuw Node-ID en changesetnummer.
:::

:::note Wanneer zien anderen het?
OpenStreetMap slaat de wijziging direct op. Kaarten zoals [OpenFireMap](https://openfiremap.org/) verwerken die meestal binnen minuten tot enkele uren.
:::

### Als er iets misgaat {#fehler}

- **Geen OSM-inloggegevens gevonden:** verbind je account via [Aan de slag](../getting-started/#anmelden).
- **Upload mislukt:** controleer de verbinding en probeer opnieuw. Het formulier blijft bewaard.
- Meer hulp vind je bij de [FAQ](../faq/#probleme).
