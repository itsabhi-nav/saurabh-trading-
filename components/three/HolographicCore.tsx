"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial, Float, Html, Environment } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function CoreGeometry() {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.1;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.2;
      innerRef.current.rotation.z = t * 0.2;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3;
      ring1Ref.current.rotation.y = t * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.2;
      ring2Ref.current.rotation.y = t * 0.2;
    }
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
    <group ref={outerRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Inner Core - Darker for contrast with text */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.5, 0]} />
          <MeshTransmissionMaterial {...materialProps} color="#2a0845" emissive="#4c1d95" emissiveIntensity={0.2} />
        </mesh>

        {/* Outer Rings - Distinct colors */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[2.5, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ff0080" emissive="#ff0080" emissiveIntensity={2} toneMapped={false} />
        </mesh>

        <mesh ref={ring2Ref} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3, 0.05, 16, 100]} />
          <meshStandardMaterial color="#ffd700" emissive="#ffd700" emissiveIntensity={2} toneMapped={false} />
        </mesh>

        {/* Data Annotations - Positioned closer for mobile visibility */}
        <Html position={[2.5, 0, 0]} center distanceFactor={8} className="pointer-events-none">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
            <span className="text-neon-blue font-bold text-sm md:text-base whitespace-nowrap bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-neon-blue/30">
              5000+ Retailers
            </span>
          </div>
        </Html>
        <Html position={[-2.5, 1.5, 0]} center distanceFactor={8} className="pointer-events-none">
          <div className="flex items-center gap-2 flex-row-reverse">
            <div className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
            <span className="text-neon-purple font-bold text-sm md:text-base whitespace-nowrap bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-neon-purple/30">
              Premium Brands
            </span>
          </div>
        </Html>
        <Html position={[0, -2.8, 0]} center distanceFactor={8} className="pointer-events-none">
          <div className="flex flex-col items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-neon-green font-bold text-sm md:text-base whitespace-nowrap bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-neon-green/30">
              Fast Logistics
            </span>
          </div>
        </Html>
      </Float>
    </group>
  );
}

export function HolographicCore() {
  return (
    <section className="py-20 relative overflow-hidden min-h-[600px] flex flex-col items-center justify-center bg-gradient-to-b from-black via-slate-950 to-black">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      <div className="relative z-10 text-center pointer-events-none mb-8 px-4">
        <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
          SAURABH TRADING
        </h2>
        <p className="text-neon-blue font-medium tracking-[0.2em] md:tracking-[0.5em] text-sm md:text-lg mt-2 md:mt-4 uppercase drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
          The Future of Electronics Wholesale
        </p>
      </div>

      <div className="absolute inset-0 z-0 top-20 md:top-0">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 10], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ffffff" />
          <Environment preset="city" />
          <CoreGeometry />
        </Canvas>
      </div>
    </section>
  );
}
