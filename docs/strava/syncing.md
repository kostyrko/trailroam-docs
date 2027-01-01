---
sidebar_position: 3
---

# Syncing with Strava

TrailRoam imports your Strava activities using your existing browser session — no separate OAuth or API keys needed.

## How It Works

1. Log in to [strava.com](https://www.strava.com) in the same browser
2. In TrailRoam, click **Sync Strava** in the header and choose **Sync activities**. The same actions are in **Settings**
3. TrailRoam opens Strava in a new tab and downloads your activity list and GPS routes there
4. Keep both TrailRoam and the Strava tab open until the sync finishes. TrailRoam shows the progress
5. Your activities are saved in this browser

If you're not logged in, the sync stops and TrailRoam asks you to log in to Strava and start again.

## Sync Actions

### Sync Activities
Fetches activities that are not in your library yet, with their GPS routes. Activities you already have are not downloaded again.

### Sync Missing Routes
Fetches GPS routes for activities that don't have one yet, for example after a paused sync. For a single activity, use **Retry sync** in its ⋮ menu in the Logbook.

### Resync One Activity
Open the activity's details and choose **Resync data from Strava** to fetch its route and recorded data again.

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

- Name, date, sport type, distance, moving time and elevation gain
- GPS route with elevation and distance along it, where available
- Average, minimum and maximum heart rate, maximum speed and average temperature, where recorded

Photos, comments and kudos are not synced. Sync only reads from Strava: edits and deletions in TrailRoam don't change anything there.

## Rate Limiting

Strava limits how many requests it accepts in a short time, so a large first sync can pause. TrailRoam saves progress in batches, keeps what it has already imported and shows when to try again if Strava says so. It does not resume by itself.

After a pause:

1. Keep your local data. Don't clear it
2. Run **Sync activities** again if activities are missing
3. Run **Sync missing routes** if routes are missing

If sync keeps having problems, [import a Strava archive](#import-a-strava-archive-beta) instead.
