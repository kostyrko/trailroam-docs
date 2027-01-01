---
slug: trailroam-for-strava-v2.1.0
title: Explored Areas, Hiking Map & Strava Archive Import (v2.1.0 release)
authors: [mkostyrko]
tags: [release, strava]
---

See where you've been, find what you haven't explored yet, and browse your activities on a new hiking map.

If you install TrailRoam from the Chrome Web Store, this update also brings the changes from 2.0.1, which was released only on GitHub.

## New Features

- **Hiking map** — Choose **Hiking (Maptoolkit)** in the map layers for contours, hill shading and marked trails.
- **Explored areas** — The hexagon button on the map darkens places you haven't visited. Or switch to explorer tiles to see your largest square and largest cluster.
- **When was I here?** — Right-click the map, or open a saved place, to list every recorded activity that passed that spot.
- **Backup reminder** — In **Settings**, choose how often and at what time TrailRoam should remind you to back up. It is off until you turn it on.
- **Strava archive import (beta)** — Bring in your history from the ZIP that Strava sends when you download your account data. TrailRoam reads the file on your computer and does not upload it. This import is new, so back up your library first. Archives in languages other than English may import with less detail.

## Fixes

- Map Explorer no longer stays empty with an endless loading circle at the start of a year. Large libraries now open with your latest 12 months instead of "This year".

## Also Included from 2.0.1

- **Delete all my data** — A new button in **Settings** removes everything TrailRoam stores in your browser, including saved places, planned routes, trails and imported files.
- **Stop sync** — Stop a sync while it's running. Data imported so far is kept.
- **Safer backups** — A failed restore no longer erases your current library. Backups of large libraries are more reliable, and you see an error if one fails.
- **Cleaner deletion** — Deleting an activity now also deletes its full GPS track. Tracks left behind by earlier versions are removed automatically.
- **Strava heatmap cookies** are no longer saved to disk, and those saved by earlier versions are removed.
- **Sync** no longer gets stuck when you're logged out of Strava or close its tab.
- **GPX export** works for retried routes, which now save the full track. For routes already affected, run **Sync missing routes**.

## Permissions and Privacy

- **Alarms** (`alarms`) — Marks the toolbar icon when a backup reminder is due.
- **Unlimited storage** (`unlimitedStorage`) — Keeps Chrome from removing your library when disk space is low.
- Maptoolkit receives requests for the area you view when you use the hiking map, and terrain shading loads from Mapterhorn. See [Privacy & Data](/docs/strava/privacy).

Before upgrading, you can save a local backup in **Settings**.
