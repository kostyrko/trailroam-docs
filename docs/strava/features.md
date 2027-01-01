---
sidebar_position: 4
---

# Features

## Map Explorer

Open the **Map Explorer** to see all your GPS routes overlaid on a single map. Routes are color-coded by sport type. Click any route to see details, or use the filter toolbar to show only specific activities.

- **Basemap**: Switch between OpenFreeMap, Outdoor (OpenTopoMap), Hiking (Maptoolkit), Satellite (Esri), and Aerial (VersaTiles). The hiking map shows contours, hill shading and marked trails
- **Heatmap**: Toggle a route-density heatmap to find your most traveled roads
- **Strava heatmap**: Show the global Strava heatmap over the map (requires a Strava login)
- **Explored areas**: See [which places you haven't visited yet](#explored-areas)
- **Clustering**: At zoomed-out levels, routes are clustered into count circles
- **Fullscreen**: Expand the map to full viewport
- **Opacity**: Adjust route line opacity
- **Filter** by sport type, date range, and route status
- **Side panel** shows route list (filter to current map view)
- **Export** selected routes as GPX files or a zip archive

Large libraries open with your latest 12 months. Change the date range in the filter to see more.

### Explored Areas

The hexagon button on the map offers two views, which also work while you plan a route:

- **Cover unvisited hexagons** darkens everywhere you have not been.
- **Explorer tiles (squares)** marks the tiles you have visited, with your largest square and largest cluster. These are zoom 14 map tiles, about 1.5 km wide in central Europe. A cluster counts tiles whose four neighbors are visited too.

Both use all recorded activities, whatever filters are set. Planned routes and virtual activities do not count.

### When Was I Here?

Right-click the map and choose **When was I here?** to list every recorded activity that passed that spot. Saved places have the same option. Zoomed out, a click covers a wider area. The list shows the distance used.

## Activities List

Open the **Logbook** to browse all imported activities in a sortable, filterable table.

- **Search** by activity name
- **Filter** by sport type (Ride, Run, Hike, Walk, Swim, etc.)
- **Filter** by date range with presets (Last 7 days, Last 30 days, This year)
- **Sort** by date, name, type, distance, speed, moving time, or route status
- **Stat cards** show total count, distance, time, and average speed for filtered activities
- **Bulk select** activities for GPX export or deletion

### Activity Detail Panel

Click any activity to open a side panel with:

- **Interactive mini-map** with speed-colored route segments
- **Elevation profile** (SVG chart, no external library)
- **Metrics**: Distance, moving time, average speed, elevation gain
- **GPX download** button
- **Open on Strava** link

## Create Route

Open **Map Explorer → Create Route** and click the map to add waypoints. Drag a point to move it. Click a straight segment to split it. Give the route a name and choose **Save Route**.

- **Follow trails** sends waypoints and your routing profile to BRouter to find paths.
- **Fetch missing elevation** lets Open-Meteo look up missing heights using route coordinates while you draw, edit or save. Turn it off to skip that request. This preference is independent of routing and persists in this browser.

When heights are available, select **Elevation profile** to see a chart of the current route. Select **Show points** to switch back. If the elevation service is slow, your route may save without a profile.

See [Privacy & Data](privacy.md) for details.

## Import Activities

- **GPX, FIT and TCX files**: Drag files onto the Logbook or click **Import Activity**. Add completed or planned activities without uploading them to Strava.
- **Strava archive (beta)**: Bring in your whole history from the ZIP Strava sends you. See [Import a Strava Archive](syncing.md#import-a-strava-archive-beta).

## GPX Export

Export any activity as a GPX 1.1 file. Bulk export selected activities as a zip archive.

## Settings

- **Sync** new activities or missing routes
- **Import Strava archive** (beta) from a ZIP file
- **Backup** all local data to JSON
- **Backup reminder**: choose how often and at what time TrailRoam should remind you. It is off until you turn it on. The reminder appears in the app, and the toolbar icon shows “!”. Making a backup starts the interval again
- **Restore** from a previous backup
- **Clear** synced data without affecting Strava. This also removes activities you imported from files
- **Delete all my data** removes everything TrailRoam stores in this browser
- **Sync History** shows past sync operations
