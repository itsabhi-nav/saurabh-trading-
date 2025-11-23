"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Html, Environment, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function IPhoneProMaxModel() {
  const group = useRef<THREE.Group>(null);

  // Accurate iPhone 16 Pro Max proportions: 163mm x 77.6mm (aspect ratio ~2.1:1)
  const phoneWidth = 3.1;
  const phoneHeight = 6.5;
  const phoneDepth = 0.33;

  return (
    <group ref={group} position={[0, 0, 0]}>
      {/* Metal Frame - Premium aerospace-grade alloy */}
      <RoundedBox args={[phoneWidth, phoneHeight, phoneDepth]} radius={0.35} smoothness={8}>
        <meshStandardMaterial 
          color="#4a4a4c" 
          roughness={0.35} 
          metalness={0.98}
          envMapIntensity={2.5}
        />
      </RoundedBox>

      {/* Front Screen Bezel */}
      <RoundedBox args={[phoneWidth - 0.08, phoneHeight - 0.08, 0.02]} radius={0.32} smoothness={8} position={[0, 0, (phoneDepth / 2) + 0.01]}>
        <meshStandardMaterial color="#0a0a0a" roughness={0.05} metalness={0.2} />
      </RoundedBox>

      {/* Display Cutout */}
      <mesh position={[0, phoneHeight / 2 - 0.4, (phoneDepth / 2) + 0.03]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.06, 0.5, 16, 32]} />
        <meshStandardMaterial color="#000" roughness={0.1} metalness={0.1} />
      </mesh>

      {/* Screen Display */}
      <mesh position={[0, 0, (phoneDepth / 2) + 0.04]}>
        <planeGeometry args={[phoneWidth - 0.15, phoneHeight - 0.15]} />
        <meshBasicMaterial>
          <GradientTexture />
        </meshBasicMaterial>
      </mesh>

      {/* Back Panel - Matte glass finish */}
      <RoundedBox args={[phoneWidth - 0.08, phoneHeight - 0.08, 0.02]} radius={0.32} smoothness={8} position={[0, 0, -(phoneDepth / 2) - 0.01]}>
        <meshStandardMaterial 
          color="#1a1a1c" 
          roughness={0.6} 
          metalness={0.05}
          envMapIntensity={0.3}
        />
      </RoundedBox>

      {/* Camera Module - Raised housing */}
      <RoundedBox 
        args={[1.4, 1.4, 0.12]} 
        radius={0.35} 
        smoothness={8} 
        position={[-phoneWidth / 2 + 0.9, phoneHeight / 2 - 0.9, -(phoneDepth / 2) - 0.06]}
      >
        <meshStandardMaterial 
          color="#2a2a2c" 
          roughness={0.5} 
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </RoundedBox>

      {/* Triple Camera System */}
      {/* Main Camera */}
      <group position={[-phoneWidth / 2 + 0.6, phoneHeight / 2 - 0.6, -(phoneDepth / 2) - 0.13]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.01, 32]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.05} metalness={0.95} emissive="#0a0a1a" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Ultra Wide Camera */}
      <group position={[-phoneWidth / 2 + 1.2, phoneHeight / 2 - 0.6, -(phoneDepth / 2) - 0.13]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.01, 32]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.05} metalness={0.95} emissive="#0a0a1a" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Telephoto Camera */}
      <group position={[-phoneWidth / 2 + 0.6, phoneHeight / 2 - 1.2, -(phoneDepth / 2) - 0.13]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 0.04, 32]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.025]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.01, 32]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.05} metalness={0.95} emissive="#0a0a1a" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Depth Sensor */}
      <mesh position={[-phoneWidth / 2 + 1.2, phoneHeight / 2 - 1.2, -(phoneDepth / 2) - 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.03, 32]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.05} metalness={0.95} emissive="#1a1a2a" emissiveIntensity={0.8} />
      </mesh>

      {/* LED Flash */}
      <mesh position={[-phoneWidth / 2 + 0.9, phoneHeight / 2 - 1.2, -(phoneDepth / 2) - 0.11]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.02, 32]} />
        <meshStandardMaterial color="#fffacd" roughness={0.05} metalness={0.05} emissive="#fffacd" emissiveIntensity={0.5} />
      </mesh>

      {/* Brand Logo */}
      <mesh position={[0, 0, -(phoneDepth / 2) - 0.015]}>
        <circleGeometry args={[0.25, 32]} />
        <meshStandardMaterial color="#4a4a4c" roughness={0.2} metalness={0.95} />
      </mesh>

      {/* Annotations - Desktop only to avoid clutter */}
      <Html position={[2.2, 2.2, 0]} distanceFactor={5} style={{ pointerEvents: 'none' }} className="hidden md:block">
        <div className="glass-card px-4 py-2 rounded-xl border border-neon-blue/30 whitespace-nowrap flex items-center gap-3 backdrop-blur-xl bg-black/80">
          <div className="w-2 h-2 rounded-full bg-neon-blue animate-pulse shadow-[0_0_10px_#00f3ff]" />
          <span className="text-neon-blue text-sm font-bold tracking-wide">Pro Camera System</span>
        </div>
      </Html>

      <Html position={[-2.2, 0, 0]} distanceFactor={5} style={{ pointerEvents: 'none' }} className="hidden md:block">
        <div className="glass-card px-4 py-2 rounded-xl border border-neon-purple/30 whitespace-nowrap flex items-center gap-3 flex-row-reverse backdrop-blur-xl bg-black/80">
          <div className="w-2 h-2 rounded-full bg-neon-purple animate-pulse shadow-[0_0_10px_#bc13fe]" />
          <span className="text-neon-purple text-sm font-bold tracking-wide">Premium Build</span>
        </div>
      </Html>

      <Html position={[2.2, -2.2, 0]} distanceFactor={5} style={{ pointerEvents: 'none' }} className="hidden md:block">
        <div className="glass-card px-4 py-2 rounded-xl border border-neon-green/30 whitespace-nowrap flex items-center gap-3 backdrop-blur-xl bg-black/80">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse shadow-[0_0_10px_#00ff9d]" />
          <span className="text-neon-green text-sm font-bold tracking-wide">Latest Processor</span>
        </div>
      </Html>
    </group>
  );
}

function GradientTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (context) {
    const gradient = context.createLinearGradient(0, 0, 128, 256);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(0.5, '#764ba2');
    gradient.addColorStop(1, '#f093fb');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  return <primitive object={texture} attach="map" />;
}

export function SmartphoneShowcase() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black via-slate-950 to-black">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20 [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-500/10 via-transparent to-transparent blur-3xl rounded-full pointer-events-none" />

      {/* Text Section - Separate from 3D */}
      <div className="relative z-20 text-center pt-24 md:pt-28 pb-16 md:pb-20 px-4">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] mb-6">
          FLAGSHIP SMARTPHONES
        </h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base md:text-xl font-light">
          Experience unparalleled craftsmanship. Premium design meets cutting-edge innovation.
        </p>
        <p className="text-gray-500 mt-4 text-xs md:text-sm">
          Drag to rotate • Scroll to explore
        </p>
      </div>

      {/* 3D Model Section */}
      <div className="relative h-[500px] md:h-[700px] w-full">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 12], fov: 35 }}>
          {/* Studio Lighting Setup */}
          <ambientLight intensity={0.4} />
          
          {/* Key Light */}
          <spotLight 
            position={[10, 10, 10]} 
            angle={0.3} 
            penumbra={1} 
            intensity={2} 
            color="#ffffff"
            castShadow
          />
          
          {/* Fill Light */}
          <spotLight 
            position={[-10, 5, 5]} 
            angle={0.3} 
            penumbra={1} 
            intensity={0.8} 
            color="#ffffff"
          />
          
          {/* Rim Light */}
          <pointLight position={[0, -5, -10]} intensity={1.5} color="#667eea" />
          <pointLight position={[5, 0, -5]} intensity={1} color="#f093fb" />
          
          {/* Environment for Reflections */}
          <Environment preset="studio" environmentIntensity={0.5} />
          
          <IPhoneProMaxModel />
          
          {/* Interactive Controls */}
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            autoRotate
            autoRotateSpeed={1.5}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Canvas>
      </div>

      {/* Bottom Spacing */}
      <div className="h-16 md:h-24" />
    </section>
  );
}
