// Run manually with node scripts/generate-world-map.mjs after updating local data.
import { readFile, writeFile } from 'node:fs/promises';
import { projectLocation } from '../frontend/src/data/worldMapGeometry.js';

const source = JSON.parse(await readFile(new URL('../frontend/src/data/geography/ne_110m_land.geojson', import.meta.url), 'utf8'));
const polygons = source.features.flatMap(({ geometry }) => geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates);
function insideRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const dots = [];
for (let latitude = -55; latitude <= 83; latitude += 2.25) {
  for (let longitude = -179; longitude < 180; longitude += 2.25) {
    if (polygons.some(([outline, ...holes]) => insideRing(longitude, latitude, outline) && !holes.some((hole) => insideRing(longitude, latitude, hole)))) {
      dots.push(projectLocation(longitude, latitude));
    }
  }
}
await writeFile(new URL('../frontend/src/data/worldMapDots.js', import.meta.url), `// Generated from local Natural Earth 1:110m land data. See geography/README.md.\nexport const worldMapDots = ${JSON.stringify(dots)};\n`);
console.log(`Generated ${dots.length} land dots.`);
