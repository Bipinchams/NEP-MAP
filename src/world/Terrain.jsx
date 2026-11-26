import { useMemo } from 'react';
import * as THREE from 'three';
import { EDGE_FADE_DEG, GRID, project } from '../nepal/geo.js';
import { smoothstep } from '../nepal/smooth.js';
import BORDER from '../nepal/border.json';

// Ray-cast point-in-polygon against the Nepal border ring (lon, lat).
export function insideNepal(lon, lat) {
  let inside = false;
  for (let i = 0, j = BORDER.length - 1; i < BORDER.length; j = i++) {
    const [xi, yi] = BORDER[i];
    const [xj, yj] = BORDER[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

// Real terrain draped with satellite imagery. Relief comes from the elevation grid,
// colour from the photo. Land outside Nepal is kept for context but darkened.
export default function Terrain({ elev, satellite, style = 'earth' }) {
  const geometry = useMemo(() => {
    const { nx, ny, heights } = elev;
    const count = nx * ny;
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);
    const colors = new Float32Array(count * 3);
    const inside = new Uint8Array(count);

    for (let j = 0; j < ny; j++) {
      const lat = GRID.lat1 - j * GRID.step;
      for (let i = 0; i < nx; i++) {
        const lon = GRID.lon0 + i * GRID.step;
        const idx = j * nx + i;
        const h = Math.max(0, heights[idx]);
        positions.set(project(lon, lat, h), idx * 3);
        uvs.set(satellite.uvAt(lon, lat), idx * 2);
        inside[idx] = insideNepal(lon, lat) ? 1 : 0;

        const edgeDist = Math.min(lon - GRID.lon0, GRID.lon1 - lon, lat - GRID.lat0, GRID.lat1 - lat);
        const shade = 1 - 0.35 * smoothstep(0, EDGE_FADE_DEG, edgeDist);
        colors.set([shade, shade, shade], idx * 3);
      }
    }

    // Only Nepal: a quad is kept when all four of its corners lie inside the border.
    const indices = new Uint32Array((nx - 1) * (ny - 1) * 6);
    let k = 0;
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const a = j * nx + i;
        const b = a + 1;
        const d = a + nx;
        const e = d + 1;
        if (!(inside[a] && inside[b] && inside[d] && inside[e])) continue;
        indices[k++] = a;
        indices[k++] = d;
        indices[k++] = b;
        indices[k++] = b;
        indices[k++] = d;
        indices[k++] = e;
      }
    }
    const used = indices.slice(0, k);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(new THREE.BufferAttribute(used, 1));
    geo.computeVertexNormals();
    return geo;
  }, [elev, satellite]);

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(satellite.textures[style] ?? satellite.textures.earth);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [satellite, style]);

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial
        map={texture}
        vertexColors
        side={THREE.DoubleSide}
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
}
