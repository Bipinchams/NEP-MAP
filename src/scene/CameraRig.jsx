import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { OVERVIEW } from '../nepal/overview.js';

// Softer ease for flights: starts and stops gently, with no sharp acceleration.
const easeInOutCubic = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

// Keys that pan the map (arrows and WASD); Q and E zoom.
const PAN_KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
const ZOOM_KEYS = { KeyQ: 'in', KeyE: 'out' };

// Map-style controls: left-drag pans, right-drag rotates, wheel or pinch zooms,
// arrow keys / WASD pan, Q / E zoom. Also supports smooth, cancellable fly-to flights.
// `focus` = { target: [x,y,z], offset: [dx,dy,dz] } — a new object starts a new flight.
export default function CameraRig({ focus }) {
  const { camera, gl } = useThree();
  const controlsRef = useRef();
  const flight = useRef(null);
  const keys = useRef(new Set());
  const velocity = useRef(new THREE.Vector3());

  // A user drag or zoom takes control back from any flight in progress.
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return undefined;
    const cancel = () => {
      flight.current = null;
    };
    controls.addEventListener('start', cancel);
    return () => controls.removeEventListener('start', cancel);
  }, []);

  // Track held keys (ignored while typing in the command box).
  useEffect(() => {
    const isTyping = () => {
      const el = document.activeElement;
      return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
    };
    const down = (e) => {
      if (isTyping()) return;
      if (PAN_KEYS[e.code] || ZOOM_KEYS[e.code]) {
        keys.current.add(e.code);
        flight.current = null;
        e.preventDefault();
      }
    };
    const up = (e) => keys.current.delete(e.code);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!focus || !controls) return;
    const toTarget = new THREE.Vector3(...focus.target);
    flight.current = {
      t: 0,
      duration: focus.duration ?? 2.6,
      lift: focus.lift ?? 10,
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toTarget,
      toPos: toTarget.clone().add(new THREE.Vector3(...focus.offset)),
    };
  }, [focus, camera]);

  useFrame((_, dt) => {
    const controls = controlsRef.current;
    if (!controls) return;

    // Keyboard panning and zooming, relative to the way the camera is facing.
    if (keys.current.size) {
      const dist = camera.position.distanceTo(controls.target);
      const step = dist * 0.9 * dt;
      const forward = new THREE.Vector3().subVectors(controls.target, camera.position);
      forward.y = 0;
      if (forward.lengthSq() < 1e-6) forward.set(0, 0, -1);
      forward.normalize();
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
      const move = new THREE.Vector3();
      for (const code of keys.current) {
        const dir = PAN_KEYS[code];
        if (dir === 'up') move.add(forward);
        if (dir === 'down') move.sub(forward);
        if (dir === 'left') move.sub(right);
        if (dir === 'right') move.add(right);
        const zoom = ZOOM_KEYS[code];
        if (zoom) {
          const factor = zoom === 'in' ? -1 : 1;
          const zoomStep = dist * 0.8 * dt * factor;
          const toCam = new THREE.Vector3().subVectors(camera.position, controls.target).normalize().multiplyScalar(zoomStep);
          camera.position.add(toCam);
        }
      }
      // Ease the pan speed toward the wanted direction so keyboard movement glides.
      const want = move.lengthSq() > 0 ? move.normalize().multiplyScalar(step / Math.max(dt, 1e-4)) : new THREE.Vector3();
      velocity.current.lerp(want, 1 - Math.exp(-dt * 8));
    } else {
      velocity.current.multiplyScalar(Math.exp(-dt * 8));
    }
    if (velocity.current.lengthSq() > 1e-8) {
      const delta = velocity.current.clone().multiplyScalar(dt);
      controls.target.add(delta);
      camera.position.add(delta);
    }

    const f = flight.current;
    if (f) {
      f.t = Math.min(1, f.t + dt / f.duration);
      const e = easeInOutCubic(f.t);
      controls.target.lerpVectors(f.fromTarget, f.toTarget, e);
      camera.position.lerpVectors(f.fromPos, f.toPos, e);
      camera.position.y += Math.sin(Math.PI * e) * f.lift; // gentle arc over the peaks
      if (f.t >= 1) flight.current = null;
    }
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={OVERVIEW.target}
      domElement={gl.domElement}
      enableDamping
      dampingFactor={0.05}
      enablePan
      screenSpacePanning
      mouseButtons={{ LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE }}
      touches={{ ONE: THREE.TOUCH.PAN, TWO: THREE.TOUCH.DOLLY_ROTATE }}
      rotateSpeed={0.55}
      zoomSpeed={0.9}
      panSpeed={1.1}
      minDistance={6}
      maxDistance={1800}
      minPolarAngle={0.15}
      maxPolarAngle={Math.PI * 0.48}
    />
  );
}
