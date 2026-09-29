import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/*
  Clifford Rift — rotating 4D Clifford torus projected into 3D.
  Adapted from particles.casberry.in.
  Only needs: three, @react-three/fiber (no drei / postprocessing).
*/

const PARAMS = { size: 62, speed: 0.55, warp: 0.72, pulse: 0.16, twist: 3.2 };
const TAU = Math.PI * 2;
const GOLDEN = 0.6180339887498949;
const TIME_SCALE = 0.4; // global slow-down: lower = calmer

const Swarm = ({ count, still }) => {
  const groupRef = useRef();
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  // Flat typed array = far cheaper than one Vector3 per particle
  const pos = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * 100;
    return arr;
  }, [count]);

  const geometry = useMemo(() => new THREE.BoxGeometry(0.7, 0.7, 0.7), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending, // gives the glow without a bloom pass
        depthWrite: false,
      }),
    []
  );

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  const update = (time, pointer) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const { size, speed, warp, pulse, twist } = PARAMS;
    const t0 = time * speed;
    const c0 = Math.cos(t0), s0 = Math.sin(t0);
    const c1 = Math.cos(t0 * 0.731), s1 = Math.sin(t0 * 0.731);

    for (let i = 0; i < count; i++) {
      const u = i / count;
      const f = (i * GOLDEN) % 1;
      const a = u * TAU;
      const b = f * TAU + Math.sin(a * 3 + time * 0.31) * 0.22;
      const ca = Math.cos(a), sa = Math.sin(a);
      const cb = Math.cos(b), sb = Math.sin(b);

      const qx = ca * c0 - sb * s0;
      const qw = ca * s0 + sb * c0;
      const qy = sa * c1 - cb * s1;
      const qz = sa * s1 + cb * c1;

      const phase = a * twist + b * 2 - time * (0.7 + speed * 0.4);
      const wave = Math.sin(phase) * 0.5 + Math.sin(phase * 0.37 + b * 3) * 0.25;
      const breath = 1 + pulse * Math.sin(time * 1.13 + a * 2 + b);
      const denom = 1 + warp * 0.62 * qw;
      const proj = (size * breath) / Math.max(denom, 0.08);
      const bend = 1 + 0.13 * wave;

      const tx = qx * proj * bend;
      const ty = qy * proj * (1 - 0.09 * wave);
      const tz = qz * proj + wave * size * 0.18;

      const k = i * 3;
      pos[k] += (tx - pos[k]) * 0.06;
      pos[k + 1] += (ty - pos[k + 1]) * 0.06;
      pos[k + 2] += (tz - pos[k + 2]) * 0.06;

      dummy.position.set(pos[k], pos[k + 1], pos[k + 2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const energy = 0.5 + 0.5 * Math.sin(phase + qw * 4);
      // Constrain hue to a blue → violet → teal range so it matches the site palette
      const hue = 0.62 + 0.11 * Math.sin(u * TAU + time * 0.12) + 0.03 * qw; // cyan → blue → violet
      color.setHSL(hue, 0.85, 0.45 + energy * 0.25);
      mesh.setColorAt(i, color);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.35 + time * 0.05 - groupRef.current.rotation.y) * 0.03;
      groupRef.current.rotation.x += (-pointer.y * 0.2 - groupRef.current.rotation.x) * 0.03;
    }
  };

  // Reduced motion: settle the swarm once, then never animate again
  useEffect(() => {
    if (!still) return;
    for (let i = 0; i < 90; i++) update(4, { x: 0, y: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);

  useFrame((state) => {
    if (still) return;
    update(state.clock.getElapsedTime() * TIME_SCALE, state.pointer);
  });

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, count]}
        frustumCulled={false}
      />
    </group>
  );
};

const ParticleBackground = () => {
  const [config, setConfig] = useState(null);
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef(null);

  // Decide count / motion on the client (safe for SSR-free and SSR setups)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;
    setConfig({ count: small ? 3500 : 9000, still: reduced });
  }, []);

  // Pause rendering when the hero is scrolled out of view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {config && (
        <Canvas
          frameloop={visible && !config.still ? 'always' : 'demand'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 90], fov: 60 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          style={{ background: 'transparent' }}
        >
          {/* Shift the swarm right so the copy on the left stays readable on desktop */}
          <group position={[window.innerWidth >= 1024 ? 28 : 0, 0, 0]}>
            <Swarm count={config.count} still={config.still} />
          </group>
        </Canvas>
      )}
    </div>
  );
};

export default ParticleBackground;