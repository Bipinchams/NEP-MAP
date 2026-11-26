import { useMemo } from 'react';
import * as THREE from 'three';
import { Cloud } from '@react-three/drei';
import { smoothstep } from '../nepal/smooth.js';

// Drifting cloud banks over the Himalaya and low cloud over the southern plains.
// Positions are in scene units (1 unit = 1 km).
const CLOUDS = [
  { position: [-260, 5, 150], bounds: [260, 3, 40], volume: 60, opacity: 0.7, speed: 0.03 },
  { position: [-40, 4, 190], bounds: [240, 3, 40], volume: 60, opacity: 0.75, speed: 0.03 },
  { position: [250, 4, 180], bounds: [200, 3, 40], volume: 50, opacity: 0.7, speed: 0.03 },
];

const DAY_SKY = new THREE.Color('#3f6e9c');
const NIGHT_SKY = new THREE.Color('#0a1626');
const DUSK = new THREE.Color('#c8793a');

// Sun path for a 24-hour clock: rises at 06:00, peaks at 12:00, sets at 18:00.
function sunFor(hour) {
  const t = ((hour - 6) / 12) * Math.PI;
  const elev = Math.sin(t);
  const position = [-900 * Math.cos(t), Math.max(60, 1300 * elev), 900];
  const day = smoothstep(-0.12, 0.2, elev);
  const dusk = Math.max(0, 1 - Math.abs(elev) * 4) * (hour > 12 ? 1 : 0.8); // warm light near the horizon
  return { position, day, dusk };
}

// `hour` (0–24) moves the sun and changes the light and sky: the map's fourth dimension.
export default function Atmosphere({ hour = 11 }) {
  const { position, day, dusk } = sunFor(hour);
  const sky = useMemo(() => {
    const c = NIGHT_SKY.clone().lerp(DAY_SKY, day);
    return c.lerp(DUSK, dusk * 0.35);
  }, [day, dusk]);
  const sunColor = useMemo(() => new THREE.Color('#fff0dc').lerp(DUSK, dusk * 0.7), [dusk]);

  return (
    <>
      <color attach="background" args={[sky]} />
      <fog attach="fog" args={[sky, 2200, 9000]} />

      <hemisphereLight args={['#e4f2ff', '#4d5f6e', 0.25 + 0.6 * day]} />
      <ambientLight intensity={0.05 + 0.12 * day} />
      <directionalLight
        position={position}
        intensity={2.3 * day}
        color={sunColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-600}
        shadow-camera-right={600}
        shadow-camera-top={600}
        shadow-camera-bottom={-600}
        shadow-camera-near={100}
        shadow-camera-far={3000}
        shadow-bias={-0.0006}
        shadow-normalBias={1.5}
      />

      {CLOUDS.map((c, i) => (
        <Cloud
          key={i}
          position={c.position}
          bounds={c.bounds}
          volume={c.volume}
          opacity={c.opacity * (0.5 + 0.5 * day)}
          segments={28}
          speed={c.speed}
          color="#ffffff"
          fade={300}
        />
      ))}
    </>
  );
}
