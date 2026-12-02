---
title: Add the <em>details.</em>
nav: Add details
eyebrow: Steps 3 and 4
icon: i-pencil
topnav: yes
summary: Type, location, diameter, sign – and upload.
description: Check the position, choose type and location, enter diameter, number, water source and sign, and upload to OpenStreetMap.
lead: After the photo you check the position and say what kind of hydrant it is. Almost nothing is required. Leave out anything you don’t know for sure.
order: 4
---

## The form {#formular}

:::figure form-top spots=back,marker,expand,photo,type,upload
The map with the marker and your photo at the top, the details below, the upload button at the very bottom.
:::

1. **Back:** discards the photo and opens the camera again.
2. **Marker:** this is where the hydrant will be added. You can move it.
3. **Enlarge map:** full-screen map for precise placing.
4. **Photo:** tap to enlarge and save.
5. **Type:** what is standing there? See below.
6. **UPLOAD TO OSM:** saves the hydrant to OpenStreetMap.

## Check the position {#position}

At the top right of the map the app shows how accurate your GPS was, e.g. *“GPS accuracy ±4 m. Check the position before saving.”* If the accuracy is low, look especially carefully.

Is the marker exactly on the hydrant? If not:

- **Drag:** move the marker with your finger to the right spot.
- **Tap:** tap the map. The marker jumps there.
- **More precise:** enlarge the map with the button at the bottom left. The *Satellit* (satellite) map style shows kerbs and grass verges particularly well.

The map can be moved about 200 meters around your location. Nothing further away can be added.

## Which type? {#typ}

Choose what you see. If you are unsure, pick the type you can recognise for sure and leave out the details.

<div class="types">
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-pillar"/></svg>
    <div><h3>Pillar</h3><p>Stands above ground as a column, usually red or yellow, with outlets on the sides.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-underground"/></svg>
    <div><h3>Underground</h3><p>A cover in the ground, often with a red and white sign on a nearby wall or post.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-wall"/></svg>
    <div><h3>Wall hydrant</h3><p>A connection in or on a building wall, often behind a small door.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-dry"/></svg>
    <div><h3>Dry hydrant</h3><p>A fixed pipe without water pressure. The fire brigade pumps water through it.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-cistern"/></svg>
    <div><h3>Cistern / tank</h3><p>An underground firefighting water tank, usually with a sign and a suction connection.</p></div>
  </article>
  <article class="type">
    <svg class="icon" aria-hidden="true"><use href="#t-suction"/></svg>
    <div><h3>Suction point</h3><p>A prepared spot at a pond, lake or river where the fire brigade draws water directly.</p></div>
  </article>
</div>

At the very bottom there is also **Defibrillator**. Use it to add an AED instead of a hydrant. The form then switches to its own fields, see [Defibrillators](../aed/).

:::figure form-type spots=main,more,aed,sign
The type selection: (1) the two most common types, (2) other water points, (3) defibrillator, (4) sign, for underground hydrants only.
:::

### Sign for underground hydrants {#schild}

An underground hydrant is hard to find under snow, leaves or a parked car. That is what the sign is for. In Germany it is a red-bordered sign with a large **H**, the diameter and two distance figures. Choose

- **Yes** if there is a sign,
- **No** if there is definitely none,
- **Unknown** if you can’t see one or aren’t sure.

If the sign says *H 100*, for example, **100** is the pipe diameter in millimeters. Enter it under *Diameter* below.

## Location and details {#details}

:::figure form-details spots=position,diameter,ref,source
The details below the type: (1) location, (2) diameter, (3) number, (4) water source.
:::

Everything here is optional. Empty fields are not saved.

| Field | What to enter | Becomes |
| --- | --- | --- |
| **Location** | Where is the hydrant? *Sidewalk*, *Street*, *Parking*, *Green Area* or *None*. | `fire_hydrant:position` |
| **Diameter / size** | Pipe diameter in millimeters, e.g. `80`, `100`, `150`. It is on the sign. Hydrants only. | `fire_hydrant:diameter` |
| **Volume** | Capacity in m³, e.g. `100`. Cisterns only. | `water_tank:volume` |
| **Number / ref** | Number on the hydrant or on the sign, if there is one. | `ref` |
| **Water source** | Where the water comes from. For new hydrants *Water Main* is preselected; for suction points e.g. *Pond* or *River*. | `water_source` |
| **Note** | A hint for other mappers, e.g. “cover often parked over”. Saved publicly. | `note` |

:::warn Only what you know for sure
A wrong diameter is worse than none. Fire brigades plan with this data. Don’t guess; read what is written on the sign or the hydrant.
:::

## Upload {#hochladen}

All good? Tap **UPLOAD TO OSM**. The app shows you what it is doing:

:::steps
1. **Find the place name:** the app asks Nominatim for the street and town. The name goes into the description of your change.
2. **Open a changeset:** OpenStreetMap creates a change set, e.g. *“Adding Hydrant in Nürnberg via Hydranten Jäger”*.
3. **Save the hydrant:** the point is created with its tags.
4. **Close the changeset:** done. You see the new node ID and the changeset number.
:::

:::figure upload
Uploaded successfully: the app shows the log, the node ID of the new hydrant and the changeset number.
:::

Tap **Done**. You are back on the home screen, and the new hydrant is already on the map.

:::note When will others see it?
It is saved in OpenStreetMap immediately. Maps such as [OpenFireMap](https://openfiremap.org/) usually pick it up within minutes to a few hours.
:::

### If something goes wrong {#fehler}

- **“No OSM credentials found”:** you are not connected to OpenStreetMap. Sign in in the settings, see [Getting started](../getting-started/#anmelden).
- **“Upload Failed”:** usually the network has dropped. Check your connection and tap upload again. Your form is kept.
- More help in the [FAQ](../faq/#probleme).
