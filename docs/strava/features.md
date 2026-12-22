---
sidebar_position: 4
---

# Features

## Map Explorer

Open the **Map Explorer** to see all your GPS routes overlaid on a single map. Routes are color-coded by sport type. Click any route to see details, or use the filter toolbar to show only specific activities.

- **Basemap**: Switch between OpenFreeMap, OpenTopoMap, Esri Satellite, and VersaTiles Aerial
- **Heatmap**: Toggle a route-density heatmap to find your most traveled roads
- **Clustering**: At zoomed-out levels, routes are clustered into count circles
- **Fullscreen**: Expand the map to full viewport
- **Opacity**: Adjust route line opacity
- **Filter** by sport type, date range, and route status
- **Side panel** shows route list (filter to current map view)
- **Export** selected routes as GPX files or a zip archive


## Activities List

Browse all imported activities in a sortable, filterable table.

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

## GPX Export

Export any activity as a GPX 1.1 file. Bulk export selected activities as a zip archive.

## Settings

- **Sync** new activities or missing routes
- **Backup** all local data to JSON
- **Restore** from a previous backup
- **Clear** synced data without affecting Strava
- **Sync History** shows past sync operations
