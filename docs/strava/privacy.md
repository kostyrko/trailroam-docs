---
sidebar_position: 5
---

# Privacy & Data

## Where Your Data Lives

TrailRoam stores all imported data **locally in your browser** using IndexedDB (via Dexie.js).

- Activity metadata (name, date, type, distance, etc.)
- GPS route coordinates
- Elevation and distance streams
- Trails, planned routes and saved places
- Sync history
- App settings

This data is not encrypted. Anyone who can use your browser profile can see it, including GPS tracks that may show where you live.

If you import a Strava archive, TrailRoam reads the ZIP on your computer and keeps only the activities and their tracks. It does not upload the file.

## Online features

TrailRoam has no cloud account, backend or analytics. Your browser contacts the following services directly. They receive your IP address and the information needed for each request.

| Feature | What gets sent |
|---|---|
| Sync and resync | Strava receives authenticated requests for activity lists and tracks using your current session. TrailRoam does not ask for your password. |
| Maps | OpenFreeMap, OpenTopoMap, Maptoolkit, VersaTiles or Esri receive tile requests for the area and zoom level you view. The Maptoolkit hiking map also loads terrain shading from Mapterhorn. |
| Strava heatmap | TrailRoam checks access and requests heatmap tiles using Strava cookies. |
| Place search | Photon (Komoot) receives search text as you type. Recognized coordinate pairs are parsed locally. When you select a map point to save a place, Photon can receive those coordinates to suggest a name. |
| Follow trails | BRouter receives waypoint coordinates and your routing profile when calculating paths. |
| Fetch missing elevation | If elevation data is incomplete, drawing, editing or saving a planned route can send route coordinates to Open-Meteo. This includes imported routes you edit. |

## Control route lookups

In **Map Explorer → Create Route**, switch off **Follow trails** before drawing to connect points with straight lines. Separately, switch off **Fetch missing elevation** before drawing or editing to skip Open-Meteo. This option starts on and remembers your choice in this browser. Matching elevations you already have are preserved. Viewing maps still requests map tiles.

See the [full privacy policy](https://github.com/kostyrko/trailroam-for-strava/blob/main/PRIVACY.md) for storage and deletion details.

## Deleting Your Data

- **Delete an activity** to remove it together with its GPS track.
- **Settings → Clear synced local data** removes activities, routes, trails and sync history, including activities you imported from files. It keeps saved places, planned routes and settings.
- **Settings → Delete all my data** permanently removes everything TrailRoam stores in this browser.

None of these delete your data on Strava or backups you downloaded.

## Inspecting Stored Data

You can inspect your local data at any time:
1. Open Chrome DevTools (F12)
2. Go to **Application** tab
3. Expand **IndexedDB** → `trailroam_for_strava`

## Backups

Backup files (JSON) contain your activities, GPS routes, trails, planned routes, saved places and settings. They are not encrypted. Store them somewhere private — they contain your location history.

An optional **Backup reminder** in **Settings** tells you when it's time for a new backup. It never saves or sends a backup by itself.
