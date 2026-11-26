// Projection: real longitude/latitude/elevation -> scene units.
// 1 scene unit = 1 km horizontally. Vertical is exaggerated (VERT units per km of height)
// so the Himalaya read dramatically while keeping true positions.

export const CENTER = { lon: 84.15, lat: 28.4 };

const KM_PER_LON = 111.32 * Math.cos((CENTER.lat * Math.PI) / 180); // ≈ 97.9
const KM_PER_LAT = 110.6;
export const VERT = 1.8;

// Elevation grid covering Nepal (lon/lat degrees).
// Covers Nepal plus the surrounding land (Tibet, India, Bangladesh), so there is no hard edge.
export const GRID = { lon0: 79.0, lon1: 89.5, lat0: 25.0, lat1: 32.0, step: 0.025 };
export const EDGE_FADE_DEG = 0.6; // the outer band fades into haze so the map ends softly

// Sun direction for lighting (scene units).
export const SUN_POSITION = [-900, 1300, 900];

export function project(lon, lat, elevM = 0) {
  return [
    (lon - CENTER.lon) * KM_PER_LON,
    (elevM / 1000) * VERT,
    -(lat - CENTER.lat) * KM_PER_LAT,
  ];
}
