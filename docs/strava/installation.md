---
sidebar_position: 2
---

# Installation

## From Chrome Web Store

1. Open the [Chrome Web Store listing](https://chromewebstore.google.com/detail/gmgjagnoidahjplbkhiibakbpofdoebj?utm_source=item-share-cb)
2. Click **Add to Chrome**
3. Confirm the permissions dialog. See [what each permission is for](privacy.md#extension-permissions)

A welcome page opens after installation. To keep TrailRoam within reach, click the Extensions icon in Chrome and pin it to the toolbar.

## Loading Unpacked (Development)

1. Clone the repository:
   ```bash
   git clone https://github.com/kostyrko/trailroam-for-strava.git
   cd trailroam-for-strava
   ```
2. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```
3. Open `chrome://extensions` in Chrome
4. Enable **Developer mode** (toggle in top-right)
5. Click **Load unpacked**
6. Select `dist/trailroam-for-strava/browser/`

## Verify Installation

Click the TrailRoam icon in the Chrome toolbar or in the Extensions menu. The app opens in a new tab.

Next, log in to [strava.com](https://www.strava.com) in the same browser and [sync your activities](syncing.md). You can also start without Strava and [import files](features.md#import-activities).

## Updating

Chrome updates extensions from the Chrome Web Store automatically. To see which version you have, open the ⋮ menu in TrailRoam and choose **About**. The [release notes](/blog) list what changed.

If you loaded TrailRoam unpacked, pull the latest code, run `npm install` and `npm run build` again, then reload the extension in `chrome://extensions`.

## Uninstalling

Removing the extension also deletes your TrailRoam library from the browser. To keep it, first save a copy with **Settings → Backup local data**. Your activities on Strava are not affected.
