---
sidebar_position: 4
---

# Features

TrailRoam has three main pages: **Map Explorer**, **Logbook** and **Settings**.

## Map Explorer

Open the **Map Explorer** to see your GPS routes on a single map. Routes are colored by sport type, and planned routes have their own color. Click a route to see its distance, moving time, elevation gain and elevation profile, then choose **View Details** for the full panel.

- **Basemap**: Switch between OpenFreeMap, Outdoor (OpenTopoMap), Hiking (Maptoolkit), Satellite (Esri), and Aerial (VersaTiles). The hiking map shows contours, hill shading and marked trails
- **Strava Heatmap**: Show Strava's global heatmap for all sports, or only rides, runs, water or winter sports. It needs a free Strava login and has its own opacity slider
- **Heatmap**: Replace your routes with a heatmap of where you go most often
- **Explored areas**: See [which places you haven't visited yet](#explored-areas)
- **Opacity**: Adjust how strongly your routes show on the map
- **Search**: Find a place by name, or enter coordinates such as `50.0647, 19.9450`. You can save the result as a [place](#places)
- **Plan a new route**: Open [Create Route](#create-route)
- **Fit map**: Give the map the full page. Press Esc to go back
- **Clustering**: When you zoom out, nearby routes are grouped into circles with a count

Filter the map by sport type and date range. Large libraries open with your latest 12 months. Change the date range in the filter to see more.

### Side Panel

The panel on the left has three views: **Activities**, **Places** and **All**. In **Activities** you can:

- Search by name and sort by **Newest**, **Longest** or **A-Z**
- Use the **Source filter** to show Strava, imported or planned activities, or trails
- Turn on **Visible on map** to list only routes in the area you are viewing
- Hover over an activity to highlight its route
- Choose **Download GPX** to export the activities in the list

### Explored Areas

The hexagon button on the map offers two views, which also work while you plan a route:

- **Cover unvisited hexagons** darkens everywhere you have not been.
- **Explorer tiles (squares)** marks the tiles you have visited, with your largest square and largest cluster. These are zoom 14 map tiles, about 1.5 km wide in central Europe. A cluster counts tiles whose four neighbors are visited too.

Both use all recorded activities, whatever filters are set. Planned routes and virtual activities do not count.

### When Was I Here?

Right-click the map and choose **When was I here?** to list every recorded activity that passed that spot. Saved places have the same option. Zoomed out, a click covers a wider area. The list shows the distance used. Date and sport filters don't apply.

### Places

Save spots you want to remember, such as a viewpoint or a meeting point. Right-click the map and choose **Save place**, or save a search result. Each place has a name and optional notes.

Saved places appear on the map when the side panel shows **Places** or **All**. They are also listed in the Logbook.

## Logbook

The **Logbook** lists your library in three tabs:

- **Activities**: Your activities and trails
- **Places**: Your saved places
- **All**: Activities and places together

In the **Activities** tab you can:

- **Search** by activity name
- **Filter** by sport type, by trails or by date range. Presets include Today, Last 7 days, This month, This year and All time, or you can pick your own dates
- **Filter by source**: Strava, imported (done), imported (planned) or created in TrailRoam
- **Sort** by date, name, source, status, type, distance, speed, time or route status
- **See totals** for the filtered activities: count, distance, time and average speed
- **Select several activities** to create a trail, download GPX files or delete them

The ⋮ menu on each row lets you open the activity on Strava, download its GPX file, edit it, delete it or retry its route sync.

### Activity Detail Panel

Click an activity to open a side panel with:

- **Interactive map** with the route colored by speed. You can change its basemap and expand it
- **Distance, moving time, average speed and elevation gain**
- **Elevation profile** colored by gradient. Hover over it to see the matching point on the map
- **More details**: maximum speed, heart rate, temperature, and start and maximum elevation, where recorded
- **Download GPX**
- **Resync data from Strava** to fetch the route and recorded data again

Use the ⋮ menu to open the activity on Strava, edit it or delete it.

### Edit an Activity

Choose **Edit** to change an activity's name, sport type or status (completed or planned). Changes stay in TrailRoam and don't affect Strava.

## Trails

Combine activities into one trail, for example the days of a long-distance hike.

1. In the **Logbook**, select two or more activities
2. Choose **Create Trail** and enter a name
3. Add or remove activities if needed, then save

Each activity can belong to one trail. On the map, every stage of the selected trail has its own color. The trail panel shows:

- **Itinerary** with each day's distance, time and elevation gain
- **Trail Insights**: highest elevation, longest day, average distance per day and total elevation gain
- **Elevation** profile of the whole trail
- **Export Trail GPX** to save all stages in one file

Deleting a trail keeps its activities.

## Create Route

Choose the pencil button (**Plan a new route**) in **Map Explorer** and click the map to add waypoints.

- **Sport type and routing profile**: Choose how the route is calculated. TrailRoam remembers the profile you pick for each sport
- **Follow trails** sends waypoints and your routing profile to BRouter to find roads and paths. Turn it off to connect points with straight lines
- **Fetch missing elevation** lets Open-Meteo look up missing heights using route coordinates while you draw, edit or save. Turn it off to skip that request. This preference is independent of routing and persists in this browser
- **Hide other routes** clears your other activities from the map while you draw

To edit the route, drag a numbered point to move it, click a straight segment to split it, or remove a point from the **Route points** list. Use **Undo**, **Redo** and **Clear** as you go. If BRouter is busy, a segment may stay straight, so check the route before you save it.

When heights are available, select **Elevation profile** to see a chart of the current route. Select **Show points** to switch back. If the elevation service is slow, your route may save without a profile.

Give the route a name and a planned date, then choose **Save Route**. Saved routes appear in the Map Explorer and the Logbook as planned. Choose **Edit route** to change one later, or **Download GPX** to use it on another device.

You can also edit a planned GPX track from another app. Import it with the status **Planned**, then choose **Edit route** in the Map Explorer. Saving replaces the imported activity with the edited route.

See [Privacy & Data](privacy.md) for details.

## Import Activities

### GPX, FIT and TCX Files

In the **Logbook**, choose **Import Activity** or drag a file onto the table. Files are imported one at a time and are not uploaded to Strava.

A preview shows the route, distance, time and elevation. Check the name and sport type, and choose whether the activity is **Completed** or **Planned**. TrailRoam warns you if a similar activity already exists.

### Strava Archive (beta)

Bring in your whole history from the ZIP Strava sends you. See [Import a Strava Archive](syncing.md#import-a-strava-archive-beta).

## GPX Export

- **One activity**: Choose **Download GPX** in its details or ⋮ menu
- **Several activities**: Select them in the Logbook, or use **Download GPX** in the Map Explorer side panel. You get a ZIP archive
- **A trail**: Choose **Export Trail GPX** in the trail panel
- **A planned route**: Choose **Download GPX** in its details

Files use the GPX 1.1 format with the track, its name and start time, and elevations when available. They don't include heart rate or the time at each point.

## Settings

- **Sync activities** and **Sync missing routes**. See [Syncing with Strava](syncing.md)
- **Import Strava archive** (beta) from a ZIP file
- **Backup local data** to a JSON file
- **Restore local data** from a backup. This replaces everything currently in TrailRoam
- **Backup reminder**: choose how often and at what time TrailRoam should remind you. It is off until you turn it on. The reminder appears in the app, and the toolbar icon shows “!”. Making a backup starts the interval again
- **Clear and re-sync**, **Clear synced local data** and **Delete all my data**. See [Deleting Your Data](privacy.md#deleting-your-data)
- **Sync History** shows past syncs, imports and backups

The ⋮ menu in the header has release notes, **Report a bug**, this documentation and the version you have installed.
