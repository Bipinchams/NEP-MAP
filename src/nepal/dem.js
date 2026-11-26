import { GRID } from './geo.js';

// Real elevation from public Terrarium DEM tiles (SRTM/ASTER-derived, Mapzen/AWS).
// Tiles are decoded in the browser: height = R*256 + G + B/256 - 32768 (metres).
const Z = 9;
const TILE = 256;
const tileUrl = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;

const lonToPx = (lon) => ((lon + 180) / 360) * Math.pow(2, Z) * TILE;
const latToPx = (lat) => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Math.pow(2, Z) * TILE;
};

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(url));
    img.src = url;
  });
}

// Loads and samples the elevation grid. Returns { nx, ny, heights } where heights are metres,
// row 0 is the northern edge (lat1) and column 0 the western edge (lon0).
export async function loadElevation(onProgress) {
  const x0 = Math.floor(lonToPx(GRID.lon0) / TILE);
  const x1 = Math.floor(lonToPx(GRID.lon1) / TILE);
  const y0 = Math.floor(latToPx(GRID.lat1) / TILE);
  const y1 = Math.floor(latToPx(GRID.lat0) / TILE);
  const cols = x1 - x0 + 1;
  const rows = y1 - y0 + 1;

  const canvas = document.createElement('canvas');
  canvas.width = cols * TILE;
  canvas.height = rows * TILE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const total = cols * rows;
  let done = 0;
  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      jobs.push(
        loadImage(tileUrl(Z, tx, ty))
          .then((img) => ctx.drawImage(img, (tx - x0) * TILE, (ty - y0) * TILE))
          .catch(() => {}) // a missing tile reads as sea level
          .finally(() => onProgress?.(++done / total)),
      );
    }
  }
  await Promise.all(jobs);

  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const nx = Math.round((GRID.lon1 - GRID.lon0) / GRID.step) + 1;
  const ny = Math.round((GRID.lat1 - GRID.lat0) / GRID.step) + 1;
  const heights = new Float32Array(nx * ny);

  for (let j = 0; j < ny; j++) {
    const lat = GRID.lat1 - j * GRID.step;
    const py = Math.min(canvas.height - 1, Math.max(0, Math.floor(latToPx(lat) - y0 * TILE)));
    for (let i = 0; i < nx; i++) {
      const lon = GRID.lon0 + i * GRID.step;
      const px = Math.min(canvas.width - 1, Math.max(0, Math.floor(lonToPx(lon) - x0 * TILE)));
      const k = (py * canvas.width + px) * 4;
      const r = pixels[k];
      const g = pixels[k + 1];
      const b = pixels[k + 2];
      heights[j * nx + i] = r * 256 + g + b / 256 - 32768;
    }
  }
  return { nx, ny, heights };
}

// Elevation (metres) at lon/lat, nearest grid sample.
export function groundAt(elev, lon, lat) {
  const i = Math.round((lon - GRID.lon0) / GRID.step);
  const j = Math.round((GRID.lat1 - lat) / GRID.step);
  const ci = Math.min(elev.nx - 1, Math.max(0, i));
  const cj = Math.min(elev.ny - 1, Math.max(0, j));
  return Math.max(0, elev.heights[cj * elev.nx + ci]);
}
