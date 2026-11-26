import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { PEAKS, PLACES, RANGES } from '../nepal/data.js';
import { CITIES, VILLAGES } from '../nepal/towns.js';
import { project } from '../nepal/geo.js';
import { groundAt } from '../nepal/dem.js';
import { nameOf } from '../i18n.js';
import PrayerFlagLine from './PrayerFlags.jsx';

// A pulsing marker on the real ground at lon/lat. Clickable.
export function Marker({ lon, lat, elev, color, radius, onSelect, id, lift = 2, children }) {
  const [hover, setHover] = useState(false);
  const ref = useRef();
  const ground = groundAt(elev, lon, lat);
  const [x, , z] = project(lon, lat, 0);
  const y = project(0, 0, ground)[1];

  useFrame((state) => {
    if (ref.current) {
      const s = 1 + 0.18 * Math.sin(state.clock.elapsedTime * 2.2 + lon);
      ref.current.scale.setScalar(s);
    }
  });

  return (
    <group position={[x, y + lift, z]}>
      <mesh ref={ref}>
        <sphereGeometry args={[radius, 16, 12]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      {/* large invisible hit zone */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
      >
        <sphereGeometry args={[radius * 4, 12, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {children?.(hover)}
    </group>
  );
}

export function Peaks({ elev, activeId, onSelect, lang }) {
  return (
    <>
      {PEAKS.map((p) => {
        const big = p.elev >= 8000; // always-labelled summits; others show on hover
        return (
          <Marker
            key={p.id}
            id={p.id}
            lon={p.lon}
            lat={p.lat}
            elev={elev}
            color="#ffe2b8"
            radius={0.9}
            lift={1.5}
            onSelect={onSelect}
          >
            {(hover) =>
              (big || hover || activeId === p.id) && (
                <Html position={[0, 9, 0]} center style={{ pointerEvents: 'none' }}>
                  <div className={`map-label peak ${activeId === p.id ? 'on' : ''}`}>
                    {nameOf(lang, p)} <span>{p.elev.toLocaleString()} m</span>
                  </div>
                </Html>
              )
            }
          </Marker>
        );
      })}
    </>
  );
}

export function Places({ elev, activeId, onSelect, lang }) {
  return (
    <>
      {PLACES.map((p) => {
        const on = activeId === p.id;
        return (
          <Marker
            key={p.id}
            id={p.id}
            lon={p.lon}
            lat={p.lat}
            elev={elev}
            color="#ffb36b"
            radius={1.4}
            lift={3}
            onSelect={onSelect}
          >
            {() => (
              <>
                <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[on ? 9 : 6, on ? 10.5 : 7.5, 48]} />
                  <meshBasicMaterial color="#ffc27a" transparent opacity={on ? 0.9 : 0.5} depthWrite={false} toneMapped={false} />
                </mesh>
                {p.flags && (
                  <group position={[0, 4, 0]} scale={[3, 3, 3]}>
                    <PrayerFlagLine from={[-3, 1, 0]} to={[3, 1, 0]} sag={0.8} count={7} />
                  </group>
                )}
                <Html position={[0, 16, 0]} center style={{ pointerEvents: 'none' }}>
                  <div className={`map-label place ${on ? 'on' : ''}`}>
                    {p.short}
                    <span>{nameOf(lang, p)}</span>
                  </div>
                </Html>
              </>
            )}
          </Marker>
        );
      })}
    </>
  );
}

// Cities (labelled) and villages (dots, named on hover) across Nepal.
export function Towns({ elev, activeId, onSelect, lang }) {
  return (
    <>
      {CITIES.map((c) => (
        <Marker key={c.id} id={c.id} lon={c.lon} lat={c.lat} elev={elev} color="#f4eee2" radius={0.8} lift={1.2} onSelect={onSelect}>
          {(hover) =>
            (hover || activeId === c.id) && (
              <Html position={[0, 7, 0]} center style={{ pointerEvents: 'none' }}>
                <div className="map-label town">{nameOf(lang, c)}</div>
              </Html>
            )
          }
        </Marker>
      ))}
      {VILLAGES.map((v) => (
        <Marker key={v.id} id={v.id} lon={v.lon} lat={v.lat} elev={elev} color="#c9d8a8" radius={0.45} lift={0.6} onSelect={onSelect}>
          {(hover) =>
            (hover || activeId === v.id) && (
              <Html position={[0, 5, 0]} center style={{ pointerEvents: 'none' }}>
                <div className="map-label village">{nameOf(lang, v)}</div>
              </Html>
            )
          }
        </Marker>
      ))}
    </>
  );
}

// Range names, placed over the real mountains, purely as labels.
export function RangeLabels({ elev, lang }) {
  return (
    <>
      {RANGES.map((r) => {
        const [x, , z] = project(r.lon, r.lat, 0);
        const y = project(0, 0, groundAt(elev, r.lon, r.lat) + 900)[1];
        return (
          <Html key={r.name} position={[x, y, z]} center style={{ pointerEvents: 'none' }}>
            <div className="range-label">{nameOf(lang, r)}</div>
          </Html>
        );
      })}
    </>
  );
}
