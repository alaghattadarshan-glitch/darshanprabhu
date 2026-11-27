import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SkillClusterData, TechnologyNode } from '../../data/skillsNetwork';

interface SkillClusterNodeProps {
  cluster: SkillClusterData;
  isSelected: boolean;
  isHovered: boolean;
  activeTechName: string | null;
  reducedMotion?: boolean;
  onSelectCluster: (cluster: SkillClusterData) => void;
  onHoverCluster: (cluster: SkillClusterData | null) => void;
  onHoverTech: (tech: TechnologyNode | null) => void;
}

export const SkillClusterNode: React.FC<SkillClusterNodeProps> = ({
  cluster,
  isSelected,
  isHovered,
  activeTechName,
  reducedMotion = false,
  onSelectCluster,
  onHoverCluster,
  onHoverTech,
}) => {
  const hubRef = useRef<THREE.Mesh>(null);
  const auraRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (hubRef.current) {
      hubRef.current.rotation.y = t * 0.2 + cluster.position[0];
      hubRef.current.rotation.x = Math.sin(t * 0.25 + cluster.position[1]) * 0.15;
    }

    if (auraRef.current) {
      auraRef.current.rotation.z = -t * 0.3;
      const pulse = isSelected || isHovered ? 1 + Math.sin(t * 3.0) * 0.08 : 1;
      auraRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  const isActive = isSelected || isHovered;

  return (
    <group ref={groupRef} position={cluster.position}>
      {/* Primary Cluster Hub Point Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={isActive ? 2.6 : 1.2}
        distance={3.5}
        color={cluster.color}
      />

      {/* Primary Cluster Hub Node */}
      <mesh
        ref={hubRef}
        scale={isActive ? [1.25, 1.25, 1.25] : [1.0, 1.0, 1.0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectCluster(cluster);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHoverCluster(cluster);
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
          onHoverCluster(null);
        }}
      >
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color={cluster.color}
          emissive={cluster.color}
          emissiveIntensity={isActive ? 1.4 : 0.75}
          roughness={0.15}
          metalness={0.8}
        />
      </mesh>

      {/* Outer Wireframe Geodesic Shell for Cluster Hub */}
      <mesh scale={isActive ? [0.34, 0.34, 0.34] : [0.3, 0.3, 0.3]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={cluster.color}
          wireframe
          transparent
          opacity={isActive ? 0.8 : 0.4}
        />
      </mesh>

      {/* Active Selection / Hover Orbital Aura Ring */}
      <mesh ref={auraRef}>
        <torusGeometry args={[0.42, 0.007, 16, 60]} />
        <meshBasicMaterial
          color={cluster.color}
          transparent
          opacity={isActive ? 0.9 : 0.25}
        />
      </mesh>

      {/* Satellite Technology Nodes */}
      {cluster.technologies.map((tech, idx) => {
        const isTechActive = activeTechName === tech.name;

        return (
          <group key={idx} position={tech.offset}>
            {/* Tech Node Mesh */}
            <mesh
              scale={isTechActive ? [1.4, 1.4, 1.4] : [1.0, 1.0, 1.0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectCluster(cluster);
                onHoverTech(tech);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
                onHoverTech(tech);
                onHoverCluster(cluster);
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
                onHoverTech(null);
              }}
            >
              <icosahedronGeometry args={[0.11, 0]} />
              <meshStandardMaterial
                color={cluster.color}
                emissive={cluster.color}
                emissiveIntensity={isTechActive ? 1.6 : isActive ? 1.0 : 0.55}
                roughness={0.2}
                metalness={0.7}
              />
            </mesh>

            {/* Wireframe outer ring for satellite tech node */}
            <mesh scale={[0.14, 0.14, 0.14]}>
              <octahedronGeometry args={[1, 0]} />
              <meshBasicMaterial
                color={cluster.color}
                wireframe
                transparent
                opacity={isTechActive ? 0.8 : 0.35}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

