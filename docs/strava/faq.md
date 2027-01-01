---
sidebar_position: 6
---

# FAQ

### Do I need a TrailRoam account?
No. Your library is stored in this browser. To sync, you need to be logged in to Strava in the same browser. Without Strava, you can import GPX, FIT and TCX files.

### Does TrailRoam have access to my Strava password?
TrailRoam uses your existing session for sync and Strava heatmap cookies for tile access. It does not ask for your password.

### When do coordinates leave my browser?
Routing sends waypoints to BRouter. Drawing, editing or saving a planned route with missing elevations can send route coordinates to Open-Meteo, even with routing off. Photon may receive a selected point to suggest a place name. Map providers receive requests for the area you view. See [Privacy & Data](privacy.md) for controls and details.

### How do I sync activities?
Click **Sync Strava** in the header, then select **Sync activities**. TrailRoam opens Strava and fetches your activities. Keep both tabs open until it finishes. See [Syncing with Strava](syncing.md).

### Why did my sync pause?
Strava limits how many requests it accepts in a short time. What was already imported is kept. Try **Sync activities** again later, then **Sync missing routes**. See [Rate Limiting](syncing.md#rate-limiting).

### Can I use this without an internet connection?
The app requires internet for syncing, place search, route lookups and loading map tiles. Once synced, you can browse activities offline (map tiles may not load).

### Why are some activities missing GPS routes?
Activities recorded without GPS (e.g., indoor workouts, treadmill) don't have route data. If an activity does have a route on Strava, choose **Sync missing routes**, or **Retry sync** in the activity's ⋮ menu in the Logbook.

### Why doesn't the map show all my activities?
Check the sport and date filters. Large libraries open with your latest 12 months, so change the date range to **All time** to see everything. Activities without a GPS route appear only in the Logbook.

### Does TrailRoam change anything on Strava?
No. Edits and deletions stay in TrailRoam. If you delete a Strava activity only in TrailRoam, a later sync can bring it back.

### How do I export my routes?
Click **Download GPX** in an activity's details, or select several activities in the Logbook and choose **Download GPX**. See [GPX Export](features.md#gpx-export).

### How do I combine several activities into one trip?
Select them in the Logbook and choose **Create Trail**. See [Trails](features.md#trails).

### Can I plan a route?
Yes. See [Create Route](features.md#create-route).

### Can I import GPX files from other apps?
Yes. In the **Logbook**, choose **Import Activity** or drag a GPX, FIT or TCX file onto the table. Files are imported one at a time.

### Can I import my whole Strava history at once?
Yes, with the Strava archive import (beta). See [Import a Strava Archive](syncing.md#import-a-strava-archive-beta).

### How do I find out when I visited a place?
Right-click the map and choose **When was I here?** to list every recorded activity that passed that spot.

### How do I back up my data?
Go to **Settings** → **Backup local data**. This downloads a JSON file with your activities, routes, trails, saved places and settings. To be reminded regularly, set a **Backup reminder** in **Settings**.

### How do I move my library to another computer?
Make a backup, install TrailRoam on the other computer and choose **Settings** → **Restore local data**. This replaces any data already there. TrailRoam does not sync between computers.

### What happens if I remove the extension?
Your library is deleted from the browser. Make a backup first if you want to keep it.

### Is there a limit on how many activities I can sync?
TrailRoam sets no limit. With a very large library, Strava may pause the sync, and the map shows a warning when it has so many routes that it may be slow.

### How do I clear my data?
Go to **Settings** → **Clear synced local data**. This removes activities and routes from the browser without affecting your Strava account. Activities you imported from files are removed too. To remove everything, including saved places, planned routes and settings, use **Delete all my data**.

### Will you add support for other platforms?
Komoot support is planned (a separate plugin) and bulk import as well (TrailRoam standalone plugin).
