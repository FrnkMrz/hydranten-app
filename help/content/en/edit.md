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

:::figure edit spots=marker,way,change
A hydrant in edit mode: (1) saved position, (2) whether the position may be changed, (3) change position.
:::

When editing, the app opens a large map. The marker shows the position saved in OpenStreetMap. On purpose, you **can’t** simply drag it here, so a swipe on your phone never moves a hydrant by accident.

### Change the position {#position}

:::steps
1. Tap **Change position**. The map fills the whole screen and a **crosshair** appears in the middle.
2. Move the map until the crosshair is exactly on the hydrant.
3. Tap **Use this position**. **Restore original position** jumps back to the old point; **Cancel** leaves everything as it was.
:::

:::figure edit-position spots=cross,restore,cancel,apply
Change position: (1) crosshair, (2) back to the saved position, (3) cancel, (4) apply the new position.
:::

At the bottom left of the map you can see whether you may change the position:

- *“Position can be changed”*: the hydrant is a single point.
- *“Position locked: this node belongs to a way”*: the hydrant is part of a line in OpenStreetMap, such as a building wall or a fence. Moving it would bend the line. To correct the position in that case, use an OSM editor such as [iD](https://www.openstreetmap.org/edit).
- *“Way membership is unclear”*: the app couldn’t check, usually because of the network. To be safe, the position stays locked. **Check way membership again** tries once more.

### Type and details {#details}

:::figure edit-form spots=type,position,update
Further down: (1) type, (2) location and the other details, (3) save.
:::

1. **Type:** e.g. from *Pillar* to *Underground* if it was mapped wrongly. If details that don’t fit the new type would be dropped, the app shows them first and asks.
2. **Location and details:** location, diameter, number, water source, sign and note.
3. **Save:** as soon as you change something, the button at the bottom says **Update OSM**. Without changes it says **Back**.

Before saving, the app lists **what will change** and asks *“Save these changes to the loaded OSM object?”*. Only the details you actually changed are saved. Everything else about the hydrant stays as it is, including tags the form doesn’t know (e.g. `operator` or `survey:date`). Values the app can’t display are shown as *“Unknown existing value”* and left unchanged.

If you leave the edit after changing something, the app asks whether to discard your changes.

### If someone was faster {#konflikt}

If someone edited the same hydrant while you had the form open, the app overwrites nothing. It reports an **OSM conflict** and shows what has *changed since loading*. You decide:

- **Keep draft:** your input stays so you can check it.
- **Reload current version:** the app loads the hydrant again. Then re-enter your change.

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
