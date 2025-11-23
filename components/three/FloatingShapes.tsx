"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Float, Icosahedron, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

export function FloatingShapes() {
  const group = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!group.current || !torusRef.current || !icoRef.current) return;
    
    const t = state.clock.getElapsedTime();
    
    // Rotate the entire group slightly based on mouse
    const mouseX = state.mouse.x * 0.5;
    const mouseY = state.mouse.y * 0.5;
    
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouseY, 0.05);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mouseX, 0.05);

    // Individual object rotations
    torusRef.current.rotation.x = t * 0.2;
    torusRef.current.rotation.y = t * 0.3;
    
    icoRef.current.rotation.x = -t * 0.2;
    icoRef.current.rotation.z = t * 0.1;
  });

  const materialProps = {
    thickness: 0.2,
    roughness: 0,
    transmission: 1,
    ior: 1.2,
    chromaticAberration: 0.02,
    backside: true,
  };

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={torusRef} position={[3, 0, -2]} scale={1.5}>
          <torusKnotGeometry args={[1, 0.3, 128, 16]} />
          <MeshTransmissionMaterial {...materialProps} color="#00f3ff" />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh ref={icoRef} position={[-3, 1, -1]} scale={1.2}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshTransmissionMaterial {...materialProps} color="#bc13fe" />
        </mesh>
      </Float>
      
      <Float speed={3} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, -2, -3]} scale={0.8}>
          <icosahedronGeometry args={[1, 0]} />
          <MeshTransmissionMaterial {...materialProps} color="#00ff9d" />
        </mesh>
      </Float>
    </group>
  );
}
