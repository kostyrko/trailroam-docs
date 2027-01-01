---
sidebar_position: 6
---

# FAQ

### Do I need a TrailRoam account?
No. Your library is stored in this browser. You need a Strava session to sync. Without one, you can import GPX, FIT and TCX files.

### Does TrailRoam have access to my Strava password?
TrailRoam uses your existing session for sync and Strava heatmap cookies for tile access. It does not ask for your password.

### When do coordinates leave my browser?
Routing sends waypoints to BRouter. Drawing, editing or saving a planned route with missing elevations can send route coordinates to Open-Meteo, even with routing off. Photon may receive a selected point to suggest a place name. Map providers receive requests for the area you view. See [Privacy & Data](privacy.md) for controls and details.

### How do I sync activities?
Click **Sync Strava** in the header, then select **Sync activities**. TrailRoam opens Strava and fetches your activities.

### Can I use this without an internet connection?
The app requires internet for syncing, place search, route lookups and loading map tiles. Once synced, you can browse activities offline (map tiles may not load).

### Why are some activities missing GPS routes?
Activities recorded without GPS (e.g., indoor workouts, treadmill) don't have route data. You can retry syncing these from the ⋮ menu on each activity row.

### How do I export my routes?
Click the **Download GPX** button on any activity detail panel, or bulk-select activities and use the **Download GPX** action in the toolbar.

### Can I import GPX files from other apps?
Yes. Drag GPX, FIT or TCX files onto the **Logbook**, or click **Import Activity**.

### Can I import my whole Strava history at once?
Yes, with the Strava archive import (beta). See [Import a Strava Archive](syncing.md#import-a-strava-archive-beta).

### How do I find out when I visited a place?
Right-click the map and choose **When was I here?** to list every recorded activity that passed that spot.

### How do I back up my data?
Go to **Settings** → **Backup local data**. This downloads a JSON file with your activities, routes, trails, saved places and settings. To be reminded regularly, set a **Backup reminder** in **Settings**.

### Is there a limit on how many activities I can sync?
No. You can sync all your Strava activities. Performance warnings are shown when rendering very large datasets on the map.

### How do I clear my data?
Go to **Settings** → **Clear synced local data**. This removes activities and routes from the browser without affecting your Strava account. Activities you imported from files are removed too. To remove everything, including saved places, planned routes and settings, use **Delete all my data**.

### Will you add support for other platforms?
Komoot support is planned (a separate plugin) and bulk import as well (TrailRoam standalone plugin).
