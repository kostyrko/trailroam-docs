---
sidebar_position: 3
---

# Syncing with Strava

TrailRoam imports your Strava activities using your existing browser session — no separate OAuth or API keys needed.

## How It Works

1. The extension opens `strava.com/dashboard` in a new tab
2. If you're logged into Strava, the content script fetches your activity list and GPS routes
3. If you're not logged in, Strava redirects to its login page
4. After syncing, data is stored locally in IndexedDB

## Sync Actions

### Sync New Activities
Opens Strava and fetches new activities incrementally — it detects already-synced activities and stops pagination early.

### Sync Missing Routes
Fetches GPS routes for activities that were imported without route data.

### Clear and Re-sync
Deletes local activities and routes, then starts a fresh import from Strava. Activities you imported from GPX, FIT or TCX files are deleted too, and Strava can't restore files that were never uploaded there. Back up your library first.

### Stop Sync
Click **Stop sync** in the progress banner to stop a sync while it's running. Data imported so far is kept.

## Import a Strava Archive (beta)

Use the archive when sync has problems, or to bring in your whole history at once.

1. On strava.com, open **Settings → My Account**
2. Under **Download your account**, choose **Get Started**, then **Request download**. Strava emails you a link to a ZIP file
3. In TrailRoam, open **Settings → Import Strava archive** and choose the ZIP. **Import Activity** in the Logbook accepts it too

TrailRoam reads the file on your computer and does not upload it. Activities already in your library are kept as they are, and get their GPS track if it was missing. You can use sync and the archive together without creating duplicates.

:::note
This import is new, so back up your library first. Archives in languages other than English may import with less detail.
:::

## What Gets Synced

- Activity metadata: name, date, sport type, distance, moving time, elevation
- GPS route coordinates (where available)
- Per-point elevation and distance data (where available)

## Rate Limiting

Strava's API has rate limits. The sync script respects these and retries automatically. If you have thousands of activities, the initial sync may take several minutes. If a large sync pauses, keep your data and follow the retry guidance, or [import a Strava archive](#import-a-strava-archive-beta) instead.
