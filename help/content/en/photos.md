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

## Quick guide {#ablauf}

Open an existing map object and choose **Photo for the brigade**. You can also use the photo action after an OSM upload succeeds. Take the photo, redact people, number plates and addresses, then complete the checklist. Save the cleaned photo to your collection or submit it directly as a pull request.

The brigade reviews the pull request. The photo appears in its directory and in OpenFireMap only after approval and publication. Mapping a hydrant in OpenStreetMap and submitting a photo are separate steps.

## Set up once {#einrichten}

1. Open **Settings** and enable **Photos for my brigade**.
2. Enter the source repository as `owner/repo`.
3. Create a GitHub fine-grained token. Select only the source repository and grant **Contents** and **Pull requests** **Read and write** access. An organization may need to approve the token.
4. Paste the token into the app and save the settings. It stays in this browser profile and is never placed in a link.

Use one source repository per device. If you change repositories, queued photos stay attached to their original repository.

## Prepare a photo {#schwaerzen}

Draw solid black rectangles over faces, people, readable number plates, house numbers, names and addresses. You see a preview while dragging. The magnifier button toggles between **2×** and **Whole photo**. Use the hand button to pan a zoomed image; tap it again to redact. A check mark shows when zoom or pan is active. **Undo** removes the last rectangle. **Clear all** resets redaction. Each icon button also has a tooltip with its accessible name.

Complete every checklist item. Take photos from public paths and do not photograph into windows, carports or gardens. You must confirm the rights before saving or submitting a photo.

The app stores only the newly encoded, redacted JPEG for this workflow. The unredacted camera image remains in memory only while you edit it.

## Set up by QR code or link {#qr}

Open your brigade’s setup link on your phone or scan its code with your phone camera.

1. Using the installed app? Open it directly, tap **OSM Login** or your name, then scroll to **Photos for my brigade**. Use **Scan QR code** to photograph the code or **Choose QR image** for a saved image.
2. Check the brigade, source repository and directory. Tap **Apply settings** only for your own destination. This enables photos and highlights **Submit now**. You still confirm each submission.
3. If you need access, tap **Create a GitHub token** and follow the [GitHub steps](#einrichten). The code contains no token.

The image is read locally. Checking registered destinations requires internet access. Pending photos block switching. Confirming a switch removes the old token on this device. Manual setup remains available.

## Collection and submission {#sammlung}

**Save to collection** stores the cleaned photo locally so you can submit several photos together when reception improves. **Submit now** sends only the current photo. Before a batch submission, the app shows the target repository and asks you to confirm the rights again. Offline photos stay in the collection.

After submission, the app shows the pull request link. **Submitted** lists its number, date and photo count. Status is checked when you open the list. **Approved** means the pull request was merged. The photo may take longer to appear in the public directory.

If a pull request is closed, the photos stay in the collection. Choose **Submit intentionally as a new pull request** to start a new attempt. Only photos from the closed attempt are sent again; photos added later remain separate in the collection.

The **My photos** link opens the OOP management page. You can withdraw or delete a submission there; enter the GitHub token separately on that site.

## Troubleshooting {#probleme}

- **No access:** Check the repository, token permissions and any organization approval.
- **Expired token:** Create a replacement token at GitHub and save it in Settings.
- **Offline:** Save the photo to the collection and submit it later.
- **Unclear whether it was sent:** Open the saved pull request link before submitting again.
- **Delete a photo:** Remove it from the collection. Close an already submitted pull request in GitHub.

## Privacy {#datenschutz}

During setup, the app checks access to the source repository. When you open **Submitted**, it checks the status of saved pull requests. The maximum-photo check counts only photos from the mapped destination directory and submissions not yet published. Open pull requests count; merged photos continue to count until they appear in the published directory. Closed, unmerged pull requests no longer count. The mapping comes from the photo registry. The app loads fixed cells of about 100 m; the exact position is not sent. Submission sends cleaned photos with capture location, optional bearing and date, plus filenames to GitHub. GitHub shows the submitting account as the pull request author. The brigade is responsible for review and publication. The app privacy policy describes transfers and local storage in detail.
