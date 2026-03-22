"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NetworkNodes() {
  const points = useRef<THREE.Points>(null);
  
  const particleCount = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        // Space them out randomly
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (points.current) {
        // Slow rotation for a "data floating" effect
        points.current.rotation.y += delta * 0.05;
        points.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute 
            attach="attributes-position"
            args={[positions, 3]}
        />
      </bufferGeometry>
      {/* Neon primary color nodes */}
      <pointsMaterial 
        size={0.06} 
        color="#00d4ff" 
        transparent 
        opacity={0.8} 
        sizeAttenuation 
      />
    </points>
  );
}

export default function Background() {
  return (
    <div className="absolute inset-0 z-[-1] pointer-events-none bg-[#0a0a0f]">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <NetworkNodes />
            {/* Fog to create depth and blend with the background color */}
            <fog attach="fog" args={["#0a0a0f", 5, 15]} />
        </Canvas>
    </div>
  );
}
