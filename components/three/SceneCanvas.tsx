"use client";

import { Canvas } from "@react-three/fiber";
import { HeroScene } from "@/components/three/HeroScene";

export default function SceneCanvas() {
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={isMobile ? [1, 1.3] : [1, 2]}
        gl={{ alpha: true, antialias: !isMobile }}
      >
        <HeroScene />
      </Canvas>
    </div>
  );
}
