---
title: Photos for <em>your brigade.</em>
nav: Brigade photos
eyebrow: Photos
summary: Redact, collect and submit object photos for review.
description: Set up and use the brigade photo feature in Hydranten Jäger.
lead: Take a photo on site, redact sensitive details and submit the reviewed image to your brigade.
order: 9
languages: de, en
---

## Set up at home {#einrichten}

You need internet access and a GitHub account with write access to your brigade’s registered source repository. You can set this up without signing in to OpenStreetMap or taking a photo.

**Rollhofen on iPhone**

1. Open **Photos for my brigade** in Settings. Scan the QR code or open the [Rollhofen setup link](https://hydrantenjaeger.de/#setup=ff-rollhofen/fotos-quelle). Check the destination and tap **Apply settings**.
2. Tap **Sign in with GitHub** and approve access.
3. A **Connected to GitHub** dialog confirms success. Tap **Close**. You can now submit photos to FF Rollhofen.

Under **Photos for my brigade**, **✓ Connected to GitHub** confirms verified access. Rollhofen needs no token field. If disconnected, tap **Sign in with GitHub**. If verification fails, check your connection and reopen Settings. For missing write permissions check your GitHub account with your brigade. **Disconnect GitHub** clears local credentials and keeps your destination.

**Check connection** also tells you whether the photo directory is reachable. Try it at home without taking a picture. The check sends no photos and needs no location.

If Safari stays open, switch back to the original app. It picks up access automatically. Sign in again after at most eight hours. A successful sign-in replaces any previous local token. The old token remains valid on GitHub until revoked or expired.

## Manual token setup for other brigades {#manuell}

1. Open [Hydranten Jäger](https://hydrantenjaeger.de/) on your phone. If you normally use the home screen app, open it there.
2. Tap **OSM Login** or your **username** at the bottom to open Settings.
3. Under **Photos for my brigade**, enable **Send photos to my brigade**.
4. Enter your **Brigade source repository** as `owner/repo`.
5. Tap **Create a GitHub token** and sign in to GitHub if prompted.
6. Check **Resource owner**. Under **Repository access**, choose **Only select repositories** and select just your brigade’s repository. Give **Contents** and **Pull requests** **Read and write** access.
7. Tap **Generate token**, copy the token, return to **Paste token** in the app and tap **Save photo settings**. Keep the token secret. It stays in this browser profile.

**Access configured for** followed by your repository means the app could reach it. The first submission will test write access. If the owner or repository is missing, check your account and ask your brigade about access or token approval. [GitHub token guide](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

Choose **Submit now** under **Preferred action** to highlight that button. You still confirm each submission. Open **Collection and submissions** to check the target. **You can stop here without uploading a photo.**

## First photo in the field {#ablauf}

Tapping a marker on the start map takes you straight to editing. You can take a brigade photo without signing in to OSM or changing any map data.

1. Tap the **pencil** at the bottom left, then tap the hydrant. Choose **Add photo**. Allow camera and location access and take the photo.
2. Redact sensitive details, complete the checklist and confirm your photo rights.
3. Tap **Submit now**. If offline, submit the saved photo later from your collection.
4. Open **Collection and submissions** to find the pull request number. This is the submission your brigade reviews.

**What happened to my photo?**

- A review status with a number means the brigade can review the picture. Publication still needs approval.
- **Saved on this device only** means you can submit later from **Collection and submissions**. If access expired, tap **Sign in with GitHub** and then open the collection.
- **Submission not confirmed** means the app has no receipt. Retry the same photos from your collection. The app checks for an existing submission first.

The result stays visible until you tap **Done**. A batch keeps any unconfirmed photos in your collection.

**Add photo** is disabled while you have unsaved changes. Save your changes first and open the hydrant again using the pencil. If you undo your changes, you can take a photo straight away.

For a new hydrant, choose **Photo for the brigade** after a successful OSM upload to reuse the photo you took. The photo appears in the directory and OpenFireMap after approval and publication.

## Prepare a photo {#schwaerzen}

Draw solid black rectangles over faces, people, readable number plates, house numbers, names and addresses. You see a preview while dragging. The magnifier button toggles between **2×** and **Whole photo**. Use the hand button to pan a zoomed image; tap it again to redact. A check mark shows when zoom or pan is active. **Undo** removes the last rectangle. **Clear all** resets redaction. Each icon button also has a tooltip with its accessible name.

Complete every checklist item. Take photos from public paths and do not photograph into windows, carports or gardens. You must confirm the rights before saving or submitting a photo.

The app stores only the newly encoded, redacted JPEG for this workflow. The unredacted camera image remains in memory only while you edit it.

## Set up by QR code or link {#qr}

Open your brigade’s setup link on your phone or scan its code with your phone camera.

1. Using the installed app? Open it directly, tap **OSM Login** or your name, then scroll to **Photos for my brigade**. Use **Scan QR code** to photograph the code or **Choose QR image** for a saved image.
2. Check the brigade, source repository and directory. Tap **Apply settings** only for your own destination. This enables photos and highlights **Submit now**. You still confirm each submission.
3. For Rollhofen tap **Sign in with GitHub**. For other brigades use **Paste token** and tap **Save photo settings**. The repository is already filled in.
4. For manual setup without access, tap **Create a GitHub token** and follow the [GitHub steps](#manuell). The code contains no token.

The image is read locally. Checking registered destinations requires internet access. Pending photos block switching. Confirming a switch removes the old token on this device. Manual setup remains available.

If the image cannot be opened, choose a PNG or JPEG file. If no code is detected, include its white border in the picture. If the destination is missing from the registry, check the setup link with your brigade.

## Check access or start again {#reset}

**Disconnect** also clears your brigade, local photo credentials and photo settings. Queued photos stay on this device. Set up the same brigade again to see them. Automatic OSM session expiry keeps your photo setup.

For manual setup only, copy the token on GitHub and switch back to the same browser tab or installed app where you started setup. GitHub does not paste it automatically.

For manual setup, **✓ Photo access configured** remains visible when you return. It confirms the saved settings. Your next submission checks whether the token is still valid and has write access.

Confirm **Reset photo setup** to return to the QR scanner. This clears just the destination, local token, photo toggle and preferred action. Pending photos block a reset. Your OSM login and submission history remain intact. To revoke the token on GitHub, do so there.

## Collection and submission {#sammlung}

**Save to collection** stores the cleaned photo locally so you can submit several photos together when reception improves. **Submit now** sends only the current photo. Before a batch submission, the app shows the target repository and asks you to confirm the rights again. Offline photos stay in the collection.

After submission, the app shows the pull request link. **Submitted** lists its number, date and photo count. Status is checked when you open the list. **Approved** means the pull request was merged. The photo may take longer to appear in the public directory.

If a pull request is closed, the photos stay in the collection. Choose **Submit intentionally as a new pull request** to start a new attempt. Only photos from the closed attempt are sent again; photos added later remain separate in the collection.

The **My photos** link opens the OOP management page. You can withdraw or delete a submission there; enter the GitHub token separately on that site.

## Troubleshooting {#probleme}

- **No access:** Check the repository, token permissions and any organization approval.
- **Expired token:** Tap **Discard token**. Create a replacement token at GitHub and save it in Settings.
- **Offline:** Save the photo to the collection and submit it later.
- **Unclear whether it was sent:** Open the saved pull request link before submitting again.
- **Delete a photo:** Remove it from the collection. Close an already submitted pull request in GitHub.

## Privacy {#datenschutz}

During setup, the app checks access to the source repository. When you open **Submitted**, it checks the status of saved pull requests. The maximum-photo check counts only photos from the mapped destination directory and submissions not yet published. Open pull requests count; merged photos continue to count until they appear in the published directory. Closed, unmerged pull requests no longer count. The mapping comes from the photo registry. The app loads fixed cells of about 100 m; the exact position is not sent. Submission sends cleaned photos with capture location, optional bearing and date, plus filenames to GitHub. GitHub shows the submitting account as the pull request author. The brigade is responsible for review and publication. The app privacy policy describes transfers and local storage in detail.

Optional sign-in for Rollhofen uses the Cloudflare Worker `oop-photo-login.aedjaeger.workers.dev`. The local verifier is valid for ten minutes and the one-time code for up to three minutes. Photos go directly to GitHub.
