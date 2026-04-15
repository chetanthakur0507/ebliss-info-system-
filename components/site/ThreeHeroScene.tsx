"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Group } from "three";

function CoreObject() {
  const groupRef = useRef<Group | null>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = state.clock.elapsedTime * 0.18;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.35;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusKnotGeometry args={[1.2, 0.34, 220, 24]} />
        <meshStandardMaterial color="#00d4ff" roughness={0.12} metalness={0.8} />
      </mesh>
      <mesh scale={0.55}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshPhysicalMaterial color="#1e90ff" transmission={0.35} transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function OrbitingNodes() {
  const points = useMemo(() => {
    return Array.from({ length: 14 }).map((_, index) => {
      const angle = (index / 14) * Math.PI * 2;
      return [Math.cos(angle) * 2.8, Math.sin(angle) * 1.25, Math.sin(angle * 2) * 0.9] as const;
    });
  }, []);

  return (
    <group>
      {points.map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial emissive="#a9f7ff" color="#8ce9ff" emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeHeroScene() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-3xl border border-white/15 bg-[radial-gradient(circle_at_20%_20%,rgba(0,212,255,0.25),transparent_38%),radial-gradient(circle_at_80%_80%,rgba(30,144,255,0.28),transparent_42%),rgba(9,13,34,0.62)] md:h-[460px]">
      <Canvas camera={{ position: [0, 0, 5], fov: 52 }}>
        <ambientLight intensity={0.7} />
        <pointLight color="#00d4ff" intensity={35} position={[3, 2, 4]} />
        <pointLight color="#1e90ff" intensity={20} position={[-2, -2, 2]} />
        <Stars radius={100} depth={50} count={800} factor={4} fade speed={1.2} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1.1}>
          <CoreObject />
          <OrbitingNodes />
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
      </Canvas>
    </div>
  );
}
