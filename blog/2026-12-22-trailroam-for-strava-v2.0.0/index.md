---
slug: trailroam-for-strava-v2.0.0
title: Create Routes in Map Explorer (v2.0.0 release)
authors: [mkostyrko]
tags: [release, strava]
---

Plan your next route in Map Explorer alongside the activities you've already recorded. Start with a blank map or a planned GPX track, edit the route, then export it as a GPX file.

## Create and Edit Routes

- **Follow trails or draw straight lines** — Choose a sport and routing profile, then turn on **Follow trails** to follow roads and paths, or connect waypoints with straight lines.
- **Waypoint editing** — Click to add several points in a row. Drag a waypoint to move it, click a straight segment to split it, or delete an endpoint to make its neighbor the new start or finish.
- **Undo and redo** — Step back and forth through your edits, and hide other routes while drawing.
- **Distance and elevation** — Review the distance and, when heights are available, the elevation profile.
- **Saved routes** — Save a route with a name and planned date.
- **Routing status** — See when a route is being calculated. If the routing service stays busy, you can keep editing the straight segment.

## Logbook, Maps and Sync

- **Activity details from the All tab** — Click an activity row to open its details, or use the map icon to see its route. Both activity lists mark entries without a recorded track.
- **Trail details** — They open on the right in Logbook and Map Explorer. Map filters now apply to trails more consistently.
- **Large Strava imports** — Progress is saved in batches. If Strava limits requests, TrailRoam shows when to retry if available. Use **Sync activities** for missing activities or **Sync missing routes** for missing tracks.
- **Accessibility** — Better contrast, keyboard navigation and map controls.

## Route Planning and Privacy

Saved routes live in your browser. Two optional lookups use external services:

- **Follow trails** sends waypoint coordinates and the routing profile to BRouter.
- **Fetch missing elevation** sends route coordinates to Open-Meteo when heights are missing as you draw, edit or save. It is on by default and independent of **Follow trails**. Turn it off before drawing to skip that lookup. TrailRoam remembers your choice.

See [Create Route](/docs/strava/features#create-route) and [Privacy & Data](/docs/strava/privacy) for details.
