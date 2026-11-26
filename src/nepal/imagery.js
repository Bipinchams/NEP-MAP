// Satellite imagery for Nepal (Esri World Imagery, public tile service).
// The tiles are composed into one canvas. uvAt() maps lon/lat to a texture coordinate
// using Web Mercator, so the photo lines up exactly with the terrain grid.
const Z = 9;
const TILE = 256;
const tileUrl = (x, y) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${Z}/${y}/${x}`;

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

export const IMAGERY_CREDIT = 'Imagery © Esri, Maxar, Earthstar Geographics';

export async function loadSatellite(bounds, onProgress) {
  const x0 = Math.floor(lonToPx(bounds.lon0) / TILE);
  const x1 = Math.floor(lonToPx(bounds.lon1) / TILE);
  const y0 = Math.floor(latToPx(bounds.lat1) / TILE);
  const y1 = Math.floor(latToPx(bounds.lat0) / TILE);
  const cols = x1 - x0 + 1;
  const rows = y1 - y0 + 1;

  const canvas = document.createElement('canvas');
  canvas.width = cols * TILE;
  canvas.height = rows * TILE;
  const ctx = canvas.getContext('2d');

  const total = cols * rows;
  let done = 0;
  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      jobs.push(
        loadImage(tileUrl(tx, ty))
          .then((img) => ctx.drawImage(img, (tx - x0) * TILE, (ty - y0) * TILE))
          .catch(() => {}) // a missing tile stays dark
          .finally(() => onProgress?.(++done / total)),
      );
    }
  }
  await Promise.all(jobs);

  // Earth look: a vivid, clear natural grade in the spirit of modern satellite globes.
  // It is a colour adjustment of the imagery itself, not Google's own tiles.
  const natural = document.createElement('canvas');
  natural.width = canvas.width;
  natural.height = canvas.height;
  const nctx = natural.getContext('2d');
  nctx.filter = 'saturate(1.18) contrast(1.07) brightness(1.03)';
  nctx.drawImage(canvas, 0, 0);
  nctx.filter = 'none';

  // Printed-paper look: muted, warm and slightly faded, with paper grain.
  const paper = document.createElement('canvas');
  paper.width = canvas.width;
  paper.height = canvas.height;
  const pctx = paper.getContext('2d');
  pctx.filter = 'sepia(0.45) saturate(0.7) contrast(0.92) brightness(1.06)';
  pctx.drawImage(canvas, 0, 0);
  pctx.filter = 'none';
  const grain = pctx.createImageData(paper.width, paper.height);
  for (let i = 0; i < grain.data.length; i += 4) {
    const n = 200 + Math.random() * 55;
    grain.data[i] = n;
    grain.data[i + 1] = n * 0.96;
    grain.data[i + 2] = n * 0.86;
    grain.data[i + 3] = 26; // faint paper fibre
  }
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = paper.width;
  grainCanvas.height = paper.height;
  grainCanvas.getContext('2d').putImageData(grain, 0, 0);
  pctx.drawImage(grainCanvas, 0, 0);

  const W = canvas.width;
  const H = canvas.height;
  return {
    textures: { earth: natural, paper },
    uvAt(lon, lat) {
      const u = (lonToPx(lon) - x0 * TILE) / W;
      const v = 1 - (latToPx(lat) - y0 * TILE) / H; // canvas textures are flipped in three.js
      return [u, v];
    },
  };
}
