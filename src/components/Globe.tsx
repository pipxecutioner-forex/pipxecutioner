"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Torus, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useSystemStore } from '@/store/useSystemStore';
import { useIntelligenceStore } from '@/store/useIntelligenceStore';

export default function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const { authStatus, marketCondition, volatilityLevel, portfolioData, sessionCharacteristics } = useSystemStore();
  const { isIntelligenceLoading } = useIntelligenceStore();

  // DEFAULT STATE FOR NEW VISITORS / UNAUTHENTICATED USERS
  // We explicitly set a low riskScore (15) so the globe breathes and moves (living/thinking feel) 
  // without exceeding the 0.1 distortion threshold that causes the black inner sphere to clip through and create patches.
  const activeBias = portfolioData?.market_bias || marketCondition || 'neutral';
  const riskScore = portfolioData?.risk_score ?? 35;
  const aiConf = portfolioData?.ai_confidence ?? 0.8;

  // Determine globe color based on market condition
  let targetColor = '#050505';
  let emissiveColor =
    activeBias === 'bullish' ? '#059669' :
      activeBias === 'bearish' ? '#dc2626' :
        '#10b981';

  // Determine distortion and speed based on risk score (smooth interpolation)
  // Add a slight multiplier when intelligence is loading to simulate processing
  const baseSpeed = Math.max(0.5, (riskScore / 100) * 3) * (sessionCharacteristics?.pacingMultiplier || 1);
  const speed = isIntelligenceLoading ? baseSpeed * 1.5 : baseSpeed;
  const distort = Math.max(0.05, (riskScore / 100) * 0.4) * (1 + (sessionCharacteristics?.tensionLevel || 0) * 0.5);

  // Generate subtle data particles for ambient intelligence
  // High confidence = clearer, denser particles. Low = sparse
  const particleCount = Math.floor(200 + (aiConf * 300));
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.55 + Math.random() * 0.2; // Hugging the globe closely
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [particleCount]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const safeDelta = Math.min(delta, 0.1); // Prevent tab switch spikes

    if (meshRef.current) {
      // Calm orbital motion
      meshRef.current.rotation.y += safeDelta * 0.05 * speed;

      // Gentle pulse propagation through the grid (animating emissiveIntensity)
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      if (material) {
        // Base intensity of 0.6, pulsing up to 0.9 slowly
        material.emissiveIntensity = 0.6 + (Math.sin(time * 1.5 * speed) + 1) * 0.15;
      }
    }

    if (ringsRef.current) {
      // Luxurious, slow orbital motion
      ringsRef.current.rotation.x = Math.sin(time * 0.05 * speed) * 0.15;
      ringsRef.current.rotation.y += safeDelta * 0.05 * speed;
      ringsRef.current.rotation.z = Math.cos(time * 0.03 * speed) * 0.08;
    }

    if (particlesRef.current) {
      // Subtle liquidity flow animations
      particlesRef.current.rotation.y -= safeDelta * 0.08 * speed;
      particlesRef.current.rotation.z = Math.sin(time * 0.1) * 0.05;
    }
  });

  return (
    <group>
      {/* Core holographic globe (V1 Structure preserved) */}
      <Sphere ref={meshRef} args={[2.5, 64, 64]}>
        <MeshDistortMaterial
          color={targetColor}
          emissive={emissiveColor}
          emissiveIntensity={0.6} // Will be modulated by useFrame pulse
          wireframe={true}
          transparent={true}
          opacity={0.35} // Slightly increased for holographic depth
          distort={distort}
          speed={speed}
        />
      </Sphere>

      {/* Inner solid core (Maintains institutional silhouette) */}
      <Sphere args={[2.4, 32, 32]}>
        <meshStandardMaterial color="#050505" />
      </Sphere>

      {/* Subtle Data Particles (Intelligence Presence) */}
      <Points ref={particlesRef} positions={positions} stride={3}>
        <PointMaterial
          transparent
          color={emissiveColor}
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.4}
        />
      </Points>

      {/* Orbital Macro Rings (Very low opacity, cinematic restraint) */}
      <group ref={ringsRef}>
        {/* Ring 1 - Equator */}
        <Torus args={[3.2, 0.003, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshBasicMaterial color="#d4af37" transparent opacity={0.05} />
        </Torus>
        {/* Ring 2 - Angled */}
        <Torus args={[3.8, 0.0015, 16, 100]} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
          <meshBasicMaterial color={emissiveColor} transparent opacity={0.06} />
        </Torus>
        {/* Ring 3 - Outer Thin */}
        <Torus args={[4.5, 0.001, 16, 100]} rotation={[-Math.PI / 4, 0, Math.PI / 8]}>
          <meshBasicMaterial color="#ffffff" transparent opacity={0.02} />
        </Torus>
      </group>

      {/* Lighting for Edge Illumination & Holographic Depth */}
      <ambientLight intensity={0.2} />
      {/* Front/Top rim light */}
      <directionalLight position={[5, 3, 5]} intensity={1.5} color={emissiveColor} />
      {/* Back edge illumination to catch the wireframe */}
      <directionalLight position={[-5, -2, -5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[0, -5, 0]} intensity={0.6} color="#d4af37" />
    </group>
  );
}
