import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CoreNodeProps {
  isSelected?: boolean;
  reducedMotion?: boolean;
  onClick?: () => void;
}

export const CoreNode: React.FC<CoreNodeProps> = ({
  isSelected = false,
  reducedMotion = false,
  onClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.y = t * 0.15;
      coreMeshRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
      const pulse = 1 + Math.sin(t * 2.2) * 0.05;
      coreMeshRef.current.scale.set(pulse, pulse, pulse);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.18;
      ring1Ref.current.rotation.x = 0.7 + Math.sin(t * 0.3) * 0.05;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.14;
      ring2Ref.current.rotation.z = -0.5 + Math.cos(t * 0.25) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} onClick={onClick}>
      {/* Central Core Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2.5}
        distance={4}
        color="#00f0ff"
      />

      {/* Outer Crystalline Facet Shell */}
      <mesh ref={coreMeshRef}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshPhysicalMaterial
          color="#083344"
          emissive="#00f0ff"
          emissiveIntensity={isSelected ? 1.4 : 0.8}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.85}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>

      {/* Wireframe Geodesic Overlay */}
      <mesh scale={[0.58, 0.58, 0.58]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#10b981"
          wireframe
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Concentric Gimbal Ring 1 (Cyan) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[0.85, 0.008, 16, 80]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.0}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Concentric Gimbal Ring 2 (Emerald) */}
      <mesh ref={ring2Ref} rotation={[0.6, 0.4, 0]}>
        <torusGeometry args={[1.02, 0.007, 16, 80]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.85}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};
