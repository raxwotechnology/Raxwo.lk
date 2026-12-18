// Equirectangular projection shared by the precomputed dots, markers and routes.
// Antarctica is outside this presentation's viewport, as in the original map.
export const mapViewBox = '0 0 1200 470';
export function projectLocation(longitude, latitude) {
  return [Number((42 + (longitude + 180) * 3.1).toFixed(2)), Number((20 + (84 - latitude) * 3.1).toFixed(2))];
}

export const mapCountries = [
  { id: 'lk', name: 'Sri Lanka', nameSi: 'ශ්‍රී ලංකාව', coordinates: [80.77, 7.87], offset: [-24, 30] },
  { id: 'us', name: 'United States', nameSi: 'ඇමරිකා එක්සත් ජනපදය', coordinates: [-98.58, 39.83], offset: [18, 20] },
  { id: 'ca', name: 'Canada', nameSi: 'කැනඩාව', coordinates: [-106.35, 56.13], offset: [-18, -6] },
  { id: 'gb', name: 'United Kingdom', nameSi: 'එක්සත් රාජධානිය', coordinates: [-2.59, 54.5], offset: [-15, 0] },
  { id: 'de', name: 'Germany', nameSi: 'ජර්මනිය', coordinates: [10.45, 51.17], offset: [15, -8] },
  { id: 'ae', name: 'United Arab Emirates', nameSi: 'එක්සත් අරාබි එමීර් රාජ්‍යය', coordinates: [53.85, 23.42], offset: [-20, 0] },
  { id: 'in', name: 'India', nameSi: 'ඉන්දියාව', coordinates: [78.96, 20.59], offset: [-14, -10] },
  { id: 'my', name: 'Malaysia', nameSi: 'මැලේසියාව', coordinates: [101.98, 4.21], offset: [30, -16] },
  { id: 'sg', name: 'Singapore', nameSi: 'සිංගප්පූරුව', coordinates: [103.82, 1.35], offset: [-8, 38] },
  { id: 'au', name: 'Australia', nameSi: 'ඕස්ට්‍රේලියාව', coordinates: [133.78, -25.27], offset: [0, 0] },
  { id: 'za', name: 'South Africa', nameSi: 'දකුණු අප්‍රිකාව', coordinates: [22.94, -30.56], offset: [0, 0] },
];

// Preserve the existing marker layout, and expose its local (0, 0) pin tips
// in the root SVG coordinate system for connections and the hub pulse.
export function getMapMarkers(pinScale) {
  return mapCountries.map((country) => {
    const location = projectLocation(...country.coordinates);
    const offset = country.id === 'ae' && pinScale > 1.5 ? [-90, 30] : country.offset;
    const tip = [
      Math.max(24 * pinScale + 8, Math.min(1192 - 24 * pinScale, location[0] + offset[0] * pinScale)),
      Math.max(50 * pinScale + 8, Math.min(462, location[1] + offset[1] * pinScale)),
    ];
    return { ...country, location, tip };
  });
}

export function connectionPath(origin, destination) {
  const start = origin.tip;
  const end = destination.tip;
  // Retain the approved arc height independently of responsive pin placement.
  const lift = Math.min(160, Math.max(25, Math.abs(origin.location[0] - destination.location[0]) * .24)) * 1.35;
  return `M ${start.join(' ')} Q ${(start[0] + end[0]) / 2} ${Math.min(start[1], end[1]) - lift} ${end.join(' ')}`;
}
