// ─── Hero 3D Canvas ──────────────────────────────────────────────────────────
// Three.js particle field + floating geometric shapes reacting to mouse

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// ── Particle Field ────────────────────────────────────────────────────────────
function ParticleField({ count = 3000 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.03;
      ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00d4ff"
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

// ── Floating Torus ────────────────────────────────────────────────────────────
function FloatingTorus({ position, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * speed * 0.4;
      ref.current.rotation.y = state.clock.elapsedTime * speed * 0.6;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[0.6, 0.15, 16, 60]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

// ── Distorted Sphere (central hero element) ───────────────────────────────────
function HeroSphere({ mousePos }) {
  const ref = useRef();
  const { viewport } = useThree();

  useFrame((state) => {
    if (ref.current) {
      // Subtle mouse tracking
      const targetX = (mousePos.current.x / window.innerWidth - 0.5) * 0.8;
      const targetY = -(mousePos.current.y / window.innerHeight - 0.5) * 0.8;
      ref.current.rotation.x += (targetY - ref.current.rotation.x) * 0.05;
      ref.current.rotation.y += (targetX - ref.current.rotation.y) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={ref} position={[2.5, 0, 0]} scale={1.4}>
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#0a0f1e"
            emissive="#00d4ff"
            emissiveIntensity={0.15}
            distort={0.4}
            speed={2}
            roughness={0.1}
            metalness={0.9}
            wireframe={false}
          />
        </Sphere>
        {/* Outer wireframe ring */}
        <mesh scale={1.15}>
          <Sphere args={[1, 32, 32]}>
            <meshStandardMaterial
              color="#00d4ff"
              emissive="#00d4ff"
              emissiveIntensity={0.3}
              wireframe
              transparent
              opacity={0.15}
            />
          </Sphere>
        </mesh>
      </mesh>
    </Float>
  );
}

// ── Grid Plane ────────────────────────────────────────────────────────────────
function GridPlane() {
  return (
    <gridHelper
      args={[40, 40, '#00d4ff', '#0a1628']}
      position={[0, -4, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

// ── Main Canvas Export ────────────────────────────────────────────────────────
export default function HeroCanvas({ mousePos }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: 'absolute', inset: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} color="#00d4ff" intensity={2} />
      <pointLight position={[-5, -5, -5]} color="#bf00ff" intensity={1.5} />
      <pointLight position={[0, 5, -5]} color="#00ffea" intensity={1} />

      {/* Scene elements */}
      <ParticleField count={2500} />
      <HeroSphere mousePos={mousePos} />
      <FloatingTorus position={[-3, 1.5, -2]} color="#bf00ff" speed={0.8} />
      <FloatingTorus position={[-2, -2, -1]} color="#00ffea" speed={1.2} />
      <FloatingTorus position={[4, -1, -3]} color="#00d4ff" speed={0.6} />
      <GridPlane />
    </Canvas>
  );
}
