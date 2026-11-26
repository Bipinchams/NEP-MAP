import { useMemo } from 'react';
import * as THREE from 'three';
import { project } from '../nepal/geo.js';
import { groundAt } from '../nepal/dem.js';
import BORDER from '../nepal/border.json';

// Glowing outline of Nepal, lifted just above the terrain it follows.
export default function Border({ elev }) {
  const line = useMemo(() => {
    const pts = [];
    BORDER.forEach(([lon, lat]) => {
      const [x, , z] = project(lon, lat, 0);
      const y = project(0, 0, groundAt(elev, lon, lat) + 150)[1];
      pts.push(new THREE.Vector3(x, y, z));
    });
    pts.push(pts[0].clone());
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.85 });
    return new THREE.Line(geo, mat);
  }, [elev]);

  return <primitive object={line} />;
}
