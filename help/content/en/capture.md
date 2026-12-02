---
title: Add a <em>hydrant.</em>
nav: Add a hydrant
eyebrow: Steps 1 and 2
icon: i-camera
topnav: yes
summary: Where to stand, GPS and compass, the photo for checking.
description: Stand in the right spot in front of the hydrant, keep an eye on GPS and compass, take the photo. Why the app places the marker 3 meters ahead of you.
lead: Stand in front of the hydrant, point your phone at it and press the shutter. The app works out where the hydrant is.
order: 3
---

## How it works {#ablauf}

:::steps
1. On the home screen, tap **START**. The camera opens.
2. Stand about **3 meters in front of the hydrant** and point your phone at it, held upright.
3. Wait until the top right shows coordinates instead of *“GPS: Searching...”*.
4. Press the **round shutter button**. The app gets a fresh position and opens the form.
:::

:::figure camera spots=back,gps,compass,shutter
The camera view: (1) back to the start, (2) GPS position, (3) facing direction from the compass, (4) shutter.
:::

1. **Back:** cancels and returns to the home screen.
2. **GPS:** your position in degrees. If it says *“GPS: Searching...”*, the phone has no position yet.
3. **Compass:** the direction your phone is pointing, in degrees (0° = north, 90° = east).
4. **Shutter:** takes the photo and keeps the position and direction.

## Why 3 meters? {#drei-meter}

When you photograph a hydrant, you are not standing on it but in front of it. If the app just took your GPS position, every hydrant would end up a few meters too far back, often in the middle of the pavement or the road.

So the app calculates: **your position + 3 meters in the direction you are facing**. That is where the marker goes. The direction comes from the compass, from where the back of your phone is pointing.

:::diagram offset
From your GPS position the app goes 3 meters in the compass direction and places the marker there.
:::

:::tip Getting it exact
- Hold your phone **upright**, with the camera pointing at the hydrant.
- Keep away from **cars, lamp posts and metal fences**. They throw the compass off.
- If the degree figure jumps around, move your phone once in a **figure eight**. That recalibrates the compass.
- If you are clearly closer or further away than 3 meters, simply drag the marker by hand in the next step.
:::

If your phone has no compass or you did not grant the permission, the app places the marker on your GPS position. You can still move it in the form.

## Good GPS {#gps}

The app only accepts a position that is **fresh** (at most 20 seconds old) and **accurate to at least 40 meters**. Otherwise you see *“No sufficiently accurate, recent location is available.”*

- **Outdoors is better than indoors.** Tall buildings, trees and bridges weaken the signal.
- **A short wait helps.** GPS often needs a few seconds after the app opens.
- **GPS stuck?** Briefly open a maps app (Apple Maps, Google Maps). That wakes up the GPS. Then go back to Hydranten Jäger.

## The photo {#foto}

The photo is **for you to check with**. It helps you recognise the type in the form and makes your find traceable.

- It is **not uploaded** and not analysed. It only lives in your browser’s memory and is gone once you finish the entry.
- To keep it, tap the small preview in the form and then **Save**. On a phone the share menu opens, where you can choose *Save Image*, for example.
- The saved copy contains the **hydrant’s GPS position** in its image data (EXIF). Useful for your own records. If you pass it on, be aware that the position is in it.

:::figure photo spots=save,cancel
Tap the preview: (1) save or share a copy with the GPS position, (2) back to the form.
:::

:::warn Please don’t photograph
People, number plates or doorbell name plates. Only enter private property with permission. For a hydrant in a courtyard, a look from the pavement is often enough.
:::

## No camera? {#keine-kamera}

If you see *“Camera Unavailable”*, the browser has no access. Allow the camera as described under [Getting started](../getting-started/#freigaben). If another app is using the camera (a video call), close it.

Next up: the [hydrant’s details](../form/).
