"use client";

import { Float, Stars } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function RotatingMesh({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (!meshRef.current || reducedMotion) {
      return;
    }

    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.25;
  });

  return (
    <Float speed={reducedMotion ? 0.2 : 0.8} rotationIntensity={0.2} floatIntensity={0.35}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[0.75, 0]} />
        <meshStandardMaterial color="#facc15" wireframe opacity={0.45} transparent />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.1} color="#facc15" />
      <Stars
        radius={60}
        depth={30}
        count={reducedMotion ? 700 : 1200}
        factor={3}
        saturation={0}
        fade
        speed={reducedMotion ? 0.15 : 0.5}
      />
      <RotatingMesh position={[-3.2, 1.3, -2.4]} />
      <RotatingMesh position={[3.1, -1.4, -1.5]} />
      <RotatingMesh position={[0.7, 2.3, -3]} />
    </>
  );
}
