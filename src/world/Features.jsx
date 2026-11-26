import { Html } from '@react-three/drei';
import { LAKES, FALLS, RESERVES } from '../nepal/features.js';
import { project } from '../nepal/geo.js';
import { groundAt } from '../nepal/dem.js';
import { nameOf } from '../i18n.js';
import { Marker } from './Markers.jsx';

// Lakes: a blue water disc at ground level, with a clickable pin.
// Waterfalls: a white pin. Reserves: a translucent green area and a label.
export default function Features({ elev, activeId, onSelect, lang }) {
  return (
    <>
      {LAKES.map((f) => (
        <Feature key={f.id} f={f} elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} color="#6cc3e8" discRadius={f.radius} />
      ))}
      {FALLS.map((f) => (
        <Feature key={f.id} f={f} elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} color="#f4fbff" />
      ))}
      {RESERVES.map((f) => (
        <Feature key={f.id} f={f} elev={elev} activeId={activeId} onSelect={onSelect} lang={lang} color="#8fdc7a" discRadius={f.radius} soft />
      ))}
    </>
  );
}

function Feature({ f, elev, activeId, onSelect, lang, color, discRadius, soft }) {
  const ground = groundAt(elev, f.lon, f.lat);
  const groundY = project(0, 0, ground)[1];
  const on = activeId === f.id;
  const water = f.kind === 'lake';

  return (
    <Marker id={f.id} lon={f.lon} lat={f.lat} elev={elev} color={color} radius={1.1} lift={2} onSelect={onSelect}>
      {() => (
        <>
          {discRadius && (
            <mesh
              position={[0, water ? -1.4 : -2, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              receiveShadow
            >
              <circleGeometry args={[discRadius, 48]} />
              <meshStandardMaterial
                color={color}
                transparent
                opacity={water ? 0.92 : soft ? 0.28 : 0.4}
                roughness={water ? 0.05 : 1}
                metalness={water ? 0.3 : 0}
                depthWrite={!soft}
              />
            </mesh>
          )}
          <Html position={[0, 8, 0]} center style={{ pointerEvents: 'none' }}>
            <div className={`map-label feature ${on ? 'on' : ''}`}>
              {nameOf(lang, f)}
              {f.elev ? <span>{f.elev.toLocaleString()} m</span> : null}
            </div>
          </Html>
        </>
      )}
    </Marker>
  );
}
