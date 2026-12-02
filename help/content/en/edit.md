---
title: Check and <em>correct.</em>
nav: Check & edit
eyebrow: Existing hydrants
icon: i-check-circle
summary: Correct existing hydrants and delete the right way.
description: Check hydrants that are already in OpenStreetMap on site, correct type, location and position, and only delete hydrants that are really gone.
lead: Many hydrants are already mapped, but not always correctly. Checking and correcting them on site often helps the fire brigade more than a new entry.
order: 5
---

## Open a hydrant {#oeffnen}

:::steps
1. Go to a hydrant that appears on the map as a red or blue dot.
2. **Tap the dot.** The app loads the current data straight from OpenStreetMap.
3. The **“Edit Object”** form opens with all saved details.
:::

You need to be signed in to edit. You don’t need a photo for it.

## What you can change {#aendern}

:::figure edit spots=marker,type,position,update
A hydrant in edit mode: (1) position, (2) type, (3) location, (4) save.
:::

1. **Position:** drag the marker or tap the map if the point is not exactly right.
2. **Type:** e.g. from *Pillar* to *Underground* if it was mapped wrongly.
3. **Location and details:** location, diameter, number, water source, sign and note. *Location* is right below the type, the rest further down.
4. **Save:** as soon as you change something, the button at the bottom says **Update OSM**. Without changes it says **Back**.

Tags the form doesn’t know about stay untouched. If someone added e.g. `operator` or `survey:date` in OpenStreetMap, it is kept.

:::note Point can’t be moved?
Some hydrants are part of a line in OpenStreetMap, such as a building wall or a fence. Their position is locked in the app so the line doesn’t get bent. You can still change type and details. To correct the position in that case, use an OSM editor such as [iD](https://www.openstreetmap.org/edit).
:::

### If someone was faster {#konflikt}

If someone edited the same hydrant while you had the form open, the app reports *“Conflict! Someone just edited this hydrant. Please reload.”* Nothing is overwritten. Go back to the map, open the hydrant again and re-enter your change.

## Delete {#loeschen}

:::figure edit-delete spots=delete
At the very bottom of the form: Delete. The app asks once more before it does anything.
:::

At the very bottom of the form is **Delete**. The app asks *“Really delete hydrant?”*. Only after you confirm is the point removed from OpenStreetMap.

:::warn Only delete it if it is really gone
Only delete a hydrant if you are sure **on site** that it no longer exists. An underground hydrant under a car or under leaves is not gone. If in doubt, leave it and add a **note**, e.g. “Not found on 12 Oct, possibly tarmacked over”.
:::

If the hydrant is just in the wrong place, move it instead of deleting it and adding it again. That keeps its history in OpenStreetMap.

## What a good entry looks like {#qualitaet}

A hydrant is well mapped when

- the point is **exactly** on the hydrant (for underground ones: on the cover),
- the **type** is right,
- the **sign** is recorded for underground hydrants,
- the **diameter** has been read off the sign, not guessed.

If any of that is missing, it is a good reason for a detour.
