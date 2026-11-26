import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FLAG_COLORS = ['#2f5fb3', '#f4f2ea', '#c8362e', '#2f8a58', '#e3b33f'];

// A string of Tibetan-style prayer flags, sagging between two anchor points
// (given in the parent's local space). Flags flutter gently.
export default function PrayerFlagLine({ from, to, sag = 2, count = 9 }) {
  const { rope, flags } = useMemo(() => {
    const A = new THREE.Vector3(...from);
    const B = new THREE.Vector3(...to);
    const M = A.clone().add(B).multiplyScalar(0.5);
    M.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(A, M, B);

    const flagList = Array.from({ length: count }, (_, i) => {
      const t = (i + 0.5) / count;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      return {
        p: [p.x, p.y - 0.5, p.z],
        rotY: -Math.atan2(tan.z, tan.x),
        color: FLAG_COLORS[i % FLAG_COLORS.length],
        phase: i * 0.8,
      };
    });
    return {
      rope: new THREE.TubeGeometry(curve, 32, 0.035, 5, false),
      flags: flagList,
    };
  }, [from.join(), to.join(), sag, count]);

  const refs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((g, i) => {
      if (g) g.rotation.y = Math.sin(t * 1.6 + flags[i].phase) * 0.25;
    });
  });

  return (
    <group>
      <mesh geometry={rope}>
        <meshStandardMaterial color="#3b2d24" roughness={0.9} />
      </mesh>
      {flags.map((f, i) => (
        <group
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={f.p}
          rotation={[0, f.rotY, 0]}
        >
          <mesh position={[0, -0.4, 0]} castShadow>
            <planeGeometry args={[0.9, 0.7]} />
            <meshStandardMaterial color={f.color} side={THREE.DoubleSide} roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
