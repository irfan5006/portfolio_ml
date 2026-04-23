"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// Particle field simulating neural network / data flow
function ParticleField() {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2 + Math.random() * 6;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Cyan to blue gradient color
      const t = Math.random();
      colors[i * 3] = t * 0.0 + (1 - t) * 0.0;      // R
      colors[i * 3 + 1] = t * 0.83 + (1 - t) * 0.4;  // G
      colors[i * 3 + 2] = t * 1.0 + (1 - t) * 1.0;   // B
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.05;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3}>
      <PointMaterial
        transparent
        vertexColors
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

// Central brain-like distorted sphere
function BrainSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  return (
    <group>
      <Sphere ref={meshRef} args={[1.3, 64, 64]}>
        <MeshDistortMaterial
          color="#001a4d"
          emissive="#0044aa"
          emissiveIntensity={0.3}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </Sphere>
      {/* Outer glow shell */}
      <Sphere args={[1.55, 32, 32]}>
        <MeshDistortMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.05}
          distort={0.2}
          speed={1.5}
          transparent
          opacity={0.06}
          wireframe={false}
        />
      </Sphere>
    </group>
  );
}

// Orbiting rings
function OrbitRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.z = t * 0.3;
      ring1.current.rotation.x = 1.0;
    }
    if (ring2.current) {
      ring2.current.rotation.z = -t * 0.2;
      ring2.current.rotation.x = 0.5;
    }
    if (ring3.current) {
      ring3.current.rotation.z = t * 0.15;
      ring3.current.rotation.y = t * 0.1;
    }
  });

  const ringMaterial = (
    <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} />
  );

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[2.2, 0.008, 8, 200]} />
        {ringMaterial}
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.8, 0.006, 8, 200]} />
        <meshBasicMaterial color="#0066ff" transparent opacity={0.1} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[3.5, 0.004, 8, 200]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

// Floating data nodes
function DataNodes() {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 2.5 + Math.random() * 1.5;
      return {
        x: Math.cos(angle) * radius,
        y: (Math.random() - 0.5) * 3,
        z: Math.sin(angle) * radius,
        size: 0.04 + Math.random() * 0.04,
        speed: 0.5 + Math.random() * 0.5,
      };
    });
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh key={i} position={[node.x, node.y, node.z]}>
          <sphereGeometry args={[node.size, 8, 8]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function BrainScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#0066ff" />
        <pointLight position={[0, 5, 0]} intensity={0.3} color="#7c3aed" />

        <BrainSphere />
        <OrbitRings />
        <DataNodes />
        <ParticleField />
      </Canvas>
    </div>
  );
}
