---
title: Add <em>defibrillators.</em>
nav: Defibrillators
eyebrow: AED
icon: i-heart
summary: Add defibrillators with location, access and hours.
description: Add or complete publicly accessible defibrillators (AEDs) in OpenStreetMap with location description, access, access hours, level and operator.
lead: Not water, but just as important. A defibrillator saves lives if someone finds it within the first few minutes. With Hydranten Jäger you add one just as quickly as a hydrant.
order: 6
---

## Add a new defibrillator {#neu}

:::steps
1. Take a photo as you would for a hydrant, ideally of the device or the green AED sign.
2. In the form, choose the type **Defibrillator** at the very bottom.
3. The hydrant fields disappear and the **defibrillator details** appear instead.
4. Fill in what you can see and tap **UPLOAD TO OSM**.
:::

If the AED hangs inside a building, put the marker where it hangs inside the building, not on the street in front of it.

## The details {#angaben}

:::figure aed spots=where,access,hours
The defibrillator details: (1) where exactly the device is, (2) who may use it, (3) when.
:::

**Everything is optional.** Anything left on *Unspecified* is not saved.

| Detail | Example | OSM tag |
| --- | --- | --- |
| **Location description** | “In the foyer, left of the lift”. The buttons *Entrance*, *Foyer*, *Reception* and *Stairwell* help you write it. | `defibrillator:location` |
| **Access** | *Public access*, *For customers*, *Private* | `access` |
| **Access hours** | *Around the clock (24/7)* or *At specific times*, e.g. `Mo-Fr 08:00-18:00` | `opening_hours` |
| **Indoors / outdoors** | Is the device inside the building or on an outside wall? | `indoor` |
| **Level** | Indoors only: `0` = ground floor, `-1` = basement, `1` = first floor | `level` |
| **Operator** | Who runs the device, e.g. the municipality or a company | `operator` |
| **Phone** | Only a number written on the device or its sign. No private numbers. | `phone` |
| **Note for other mappers** | Hints that don’t fit into the other fields | `description` |
| **Reference** | Device number, if there is one | `ref` |

Under **“What will be saved”** the app shows you exactly which details are new and which change before you upload.

## Complete an existing AED {#ergaenzen}

Green symbols on the map are defibrillators that are already in OpenStreetMap. Tap one to check and complete it.

:::note The app deletes nothing
A strict rule applies to defibrillators: the app **only adds and corrects**. An empty field never deletes anything that is already in OpenStreetMap. Anything the app can’t edit is marked *“Cannot be edited here and stays unchanged.”* If you really want to remove a detail, do it directly in OpenStreetMap.
:::

## What you shouldn’t enter {#nicht}

- **Access codes** for cabinets or boxes. The app deliberately doesn’t ask for them. They don’t belong in a public database.
- **Private phone numbers** or names of people.
- Devices in **private rooms** that nobody can reach from outside. Exception: you know the access and honestly record it as *Private*.

## Who uses the data? {#nutzung}

Defibrillators from OpenStreetMap appear in maps and apps, e.g. on [OpenFireMap](https://openfiremap.org/) and in first-responder projects. The more precise the location description and the hours, the faster someone finds the device in an emergency.
