import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingItemProps {
  position: [number, number, number];
  rotationSpeed: [number, number, number];
  floatSpeed: number;
  floatAmplitude: number;
  geometry: THREE.BufferGeometry;
  wireframeGeometry: THREE.BufferGeometry;
  color: string;
  wireframeColor: string;
  reducedMotion?: boolean;
}

const FloatingItem: React.FC<FloatingItemProps> = ({
  position,
  rotationSpeed,
  floatSpeed,
  floatAmplitude,
  geometry,
  wireframeGeometry,
  color,
  wireframeColor,
  reducedMotion = false,
}) => {
  const meshRef = useRef<THREE.Group>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // Subtle restrained rotation
    meshRef.current.rotation.x += rotationSpeed[0] * 0.008;
    meshRef.current.rotation.y += rotationSpeed[1] * 0.008;
    meshRef.current.rotation.z += rotationSpeed[2] * 0.008;

    // Gentle vertical float oscillation
    meshRef.current.position.y = initialY + Math.sin(t * floatSpeed + position[0]) * floatAmplitude;
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Translucent Solid Inner Core */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.22}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Crisp Wireframe Outer Overlay */}
      <mesh geometry={wireframeGeometry}>
        <meshBasicMaterial
          color={wireframeColor}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
};

export const FloatingGeometry: React.FC<{ reducedMotion?: boolean }> = ({ reducedMotion = false }) => {
  // Shared geometry instances to reduce GPU memory allocations and draw call overhead
  const geometries = useMemo(() => {
    return {
      octahedron: new THREE.OctahedronGeometry(0.28, 0),
      octahedronWire: new THREE.OctahedronGeometry(0.285, 0),
      icosahedron: new THREE.IcosahedronGeometry(0.3, 0),
      icosahedronWire: new THREE.IcosahedronGeometry(0.306, 0),
      tetrahedron: new THREE.TetrahedronGeometry(0.25, 0),
      tetrahedronWire: new THREE.TetrahedronGeometry(0.255, 0),
    };
  }, []);

  const nodes = [
    {
      position: [-2.4, 1.8, -1.2] as [number, number, number],
      rotationSpeed: [0.5, 0.7, 0.3] as [number, number, number],
      floatSpeed: 0.7,
      floatAmplitude: 0.14,
      geometry: geometries.octahedron,
      wireframeGeometry: geometries.octahedronWire,
      color: '#083344',
      wireframeColor: '#00f0ff',
    },
    {
      position: [2.6, 1.4, -0.8] as [number, number, number],
      rotationSpeed: [0.4, -0.6, 0.3] as [number, number, number],
      floatSpeed: 0.8,
      floatAmplitude: 0.16,
      geometry: geometries.icosahedron,
      wireframeGeometry: geometries.icosahedronWire,
      color: '#064e3b',
      wireframeColor: '#10b981',
    },
    {
      position: [-2.0, -1.8, 0.2] as [number, number, number],
      rotationSpeed: [-0.3, 0.5, -0.4] as [number, number, number],
      floatSpeed: 0.6,
      floatAmplitude: 0.12,
      geometry: geometries.tetrahedron,
      wireframeGeometry: geometries.tetrahedronWire,
      color: '#0e7490',
      wireframeColor: '#38bdf8',
    },
    {
      position: [2.2, -1.7, -1.4] as [number, number, number],
      rotationSpeed: [0.3, 0.4, -0.3] as [number, number, number],
      floatSpeed: 0.75,
      floatAmplitude: 0.13,
      geometry: geometries.octahedron,
      wireframeGeometry: geometries.octahedronWire,
      color: '#065f46',
      wireframeColor: '#34d399',
    },
  ];

  return (
    <group>
      {nodes.map((node, i) => (
        <FloatingItem key={i} {...node} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
};
