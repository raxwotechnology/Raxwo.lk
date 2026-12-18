# World map data

`ne_110m_land.geojson` is Natural Earth 1:110m land data, downloaded 2026-12-18 from:
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson

Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/

Run `node scripts/generate-world-map.mjs` from the repository root to regenerate
`worldMapDots.js`. Only the resulting dot coordinates are imported by the app;
the GeoJSON is not shipped in its JavaScript bundle. Dots use a 2.25 degree grid
and the shared equirectangular projection in `worldMapGeometry.js`. Very small
islands may fall between dots; country pins always use their geographic coordinates.

Country markers use local square SVGs from https://github.com/lipis/flag-icons
(MIT; full license in `frontend/public/flags/LICENSE`). Their circular presentation
matches the original flag pins. Marker offsets are presentation offsets only,
with leader lines back to the actual geographic anchors.
