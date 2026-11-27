import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AIOrbProps {
  pointerFactor?: number;
  reducedMotion?: boolean;
}

export const AIOrb: React.FC<AIOrbProps> = ({
  pointerFactor = 1,
  reducedMotion = false,
}) => {
  const masterGroupRef = useRef<THREE.Group>(null);
  const outerSphereRef = useRef<THREE.Mesh>(null);
  const outerFacetRef = useRef<THREE.Mesh>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const energyCoreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // 1. Mouse-Responsive Parallax & Smooth Float on Master Group
    if (masterGroupRef.current) {
      const targetRotationY = (state.pointer.x * 0.28) * pointerFactor;
      const targetRotationX = (-state.pointer.y * 0.18) * pointerFactor;

      masterGroupRef.current.rotation.y = THREE.MathUtils.damp(
        masterGroupRef.current.rotation.y,
        targetRotationY,
        3.0,
        delta
      );
      masterGroupRef.current.rotation.x = THREE.MathUtils.damp(
        masterGroupRef.current.rotation.x,
        targetRotationX,
        3.0,
        delta
      );

      // Gentle floating oscillation
      masterGroupRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    }

    // 2. Outer Glass Sphere & Crystalline Facet Shell
    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y = t * 0.05;
      outerSphereRef.current.rotation.z = Math.sin(t * 0.03) * 0.03;
    }
    if (outerFacetRef.current) {
      outerFacetRef.current.rotation.y = t * 0.05;
      outerFacetRef.current.rotation.x = -t * 0.03;
    }

    // 3. Middle Geodesic Lattice - Counter-rotation with subtle tilt
    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.y = -t * 0.09;
      innerLatticeRef.current.rotation.x = Math.cos(t * 0.05) * 0.07;
    }

    // 4. Inner Energy Core - Breathing pulse and slow tumble
    if (energyCoreRef.current) {
      const pulse = 1 + Math.sin(t * 1.8) * 0.06;
      energyCoreRef.current.scale.set(pulse, pulse, pulse);
      energyCoreRef.current.rotation.y = t * 0.12;
      energyCoreRef.current.rotation.z = t * 0.1;
    }

    // 5. Orbital Gimbal Rings - Multi-axial orbital mechanics
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12;
      ring1Ref.current.rotation.x = 0.85 + Math.sin(t * 0.2) * 0.03;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.1;
      ring2Ref.current.rotation.z = -0.65 + Math.cos(t * 0.18) * 0.03;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.08;
      ring3Ref.current.rotation.y = 0.45;
    }
  });

  return (
    <group ref={masterGroupRef}>
      {/* ========================================================
          LAYER 1: OPTICAL CRYSTALLINE GLASS SPHERE
         ======================================================== */}
      <mesh ref={outerSphereRef}>
        <sphereGeometry args={[1.0, 48, 48]} />
        <meshPhysicalMaterial
          roughness={0.05}
          metalness={0.08}
          transmission={0.92}
          thickness={1.5}
          ior={1.52}
          transparent
          opacity={0.75}
          color="#f0fdfa"
          clearcoat={1}
          clearcoatRoughness={0.05}
          specularIntensity={1.4}
          specularColor="#e0f2fe"
        />
      </mesh>

      {/* Crystalline Geometric Outer Facets */}
      <mesh ref={outerFacetRef}>
        <icosahedronGeometry args={[1.04, 1]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* ========================================================
          LAYER 2: GEODESIC INNER CYBER-LATTICE (CYAN)
         ======================================================== */}
      <mesh ref={innerLatticeRef}>
        <icosahedronGeometry args={[0.92, 2]} />
        <meshStandardMaterial
          color="#00f0ff"
          wireframe
          transparent
          opacity={0.5}
          roughness={0.2}
          metalness={0.8}
          emissive="#00f0ff"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* ========================================================
          LAYER 3: INTERNAL CRYSTALLINE ENERGY CORE
         ======================================================== */}
      {/* Internal point light casting glow from within the crystal */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2.0}
        distance={2.5}
        decay={2}
        color="#00f0ff"
      />

      {/* Compact faceted inner crystal core */}
      <mesh ref={energyCoreRef}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#064e3b"
          emissive="#10b981"
          emissiveIntensity={0.85}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Inner Wireframe Shell */}
      <mesh scale={[0.38, 0.38, 0.38]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#34d399"
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* ========================================================
          LAYER 4: DELICATE ORBITAL GIMBAL RINGS
         ======================================================== */}
      {/* Primary Ring: Cyan */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.36, 0.011, 16, 100]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={1.0}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Secondary Ring: Emerald */}
      <mesh ref={ring2Ref} rotation={[0.7, 0.4, 0]}>
        <torusGeometry args={[1.56, 0.009, 16, 100]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Tertiary Outer Subtle Ring: Sky/Cyan */}
      <mesh ref={ring3Ref} rotation={[-0.5, 0.8, 0.2]}>
        <torusGeometry args={[1.76, 0.007, 16, 80]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};
