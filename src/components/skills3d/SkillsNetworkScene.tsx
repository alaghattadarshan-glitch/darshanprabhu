import React, { useRef, useState, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SKILL_CLUSTERS, SkillClusterData, TechnologyNode } from '../../data/skillsNetwork';
import { CoreNode } from './CoreNode';
import { SkillClusterNode } from './SkillClusterNode';
import { NetworkConnections } from './NetworkConnections';

interface SkillsNetworkSceneProps {
  selectedCluster: SkillClusterData | null;
  onSelectCluster: (cluster: SkillClusterData | null) => void;
  activeTech: TechnologyNode | null;
  onHoverTech: (tech: TechnologyNode | null) => void;
  reducedMotion?: boolean;
}

export const SkillsNetworkScene: React.FC<SkillsNetworkSceneProps> = ({
  selectedCluster,
  onSelectCluster,
  activeTech,
  onHoverTech,
  reducedMotion = false,
}) => {
  const masterGroupRef = useRef<THREE.Group>(null);
  const [hoveredCluster, setHoveredCluster] = useState<SkillClusterData | null>(null);

  // Drag interaction state
  const isDraggingRef = useRef(false);
  const previousPointerPositionRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0.1, y: 0 });
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;

    const handlePointerDown = (e: PointerEvent) => {
      isDraggingRef.current = true;
      previousPointerPositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - previousPointerPositionRef.current.x;
      const deltaY = e.clientY - previousPointerPositionRef.current.y;

      targetRotationRef.current.y += deltaX * 0.005;
      targetRotationRef.current.x = Math.max(
        -0.6,
        Math.min(0.6, targetRotationRef.current.x + deltaY * 0.005)
      );

      previousPointerPositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [gl]);

  useFrame((state, delta) => {
    if (!masterGroupRef.current) return;

    if (!reducedMotion) {
      // Subtle ambient continuous drift when not actively dragging
      if (!isDraggingRef.current) {
        targetRotationRef.current.y += delta * 0.06;
      }

      // Smooth damping interpolation
      masterGroupRef.current.rotation.y = THREE.MathUtils.damp(
        masterGroupRef.current.rotation.y,
        targetRotationRef.current.y,
        4.0,
        delta
      );
      masterGroupRef.current.rotation.x = THREE.MathUtils.damp(
        masterGroupRef.current.rotation.x,
        targetRotationRef.current.x,
        4.0,
        delta
      );

      // Gentle floating oscillation
      const t = state.clock.getElapsedTime();
      masterGroupRef.current.position.y = Math.sin(t * 0.8) * 0.06;
    }
  });

  return (
    <>
      {/* Balanced Atmospheric Lighting */}
      <ambientLight intensity={0.65} color="#0b1728" />
      <directionalLight position={[5, 8, 5]} intensity={1.4} color="#e0f2fe" />
      <pointLight position={[-4, 3, 3]} intensity={3.0} distance={12} color="#00f0ff" />
      <pointLight position={[4, -3, 3]} intensity={2.6} distance={10} color="#10b981" />
      <pointLight position={[0, 4, -4]} intensity={2.0} distance={10} color="#0284c7" />

      {/* Primary Network Rotational Group */}
      <group ref={masterGroupRef}>
        {/* Central Core Node: DARSHAN - AI & ENGINEERING */}
        <CoreNode
          isSelected={selectedCluster === null}
          reducedMotion={reducedMotion}
          onClick={() => onSelectCluster(null)}
        />

        {/* 5 Primary Skill Clusters & Satellite Nodes */}
        {SKILL_CLUSTERS.map((cluster) => {
          const isSelected = selectedCluster?.id === cluster.id;
          const isHovered = hoveredCluster?.id === cluster.id;

          return (
            <SkillClusterNode
              key={cluster.id}
              cluster={cluster}
              isSelected={isSelected}
              isHovered={isHovered}
              activeTechName={activeTech?.name || null}
              reducedMotion={reducedMotion}
              onSelectCluster={(c) => onSelectCluster(c)}
              onHoverCluster={(c) => setHoveredCluster(c)}
              onHoverTech={(t) => onHoverTech(t)}
            />
          );
        })}

        {/* Neural Network Line Connections & Traveling Pulses */}
        <NetworkConnections
          selectedClusterId={selectedCluster?.id || null}
          hoveredClusterId={hoveredCluster?.id || null}
          reducedMotion={reducedMotion}
        />
      </group>
    </>
  );
};

