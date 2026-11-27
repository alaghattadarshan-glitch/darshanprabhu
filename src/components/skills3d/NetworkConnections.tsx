import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SKILL_CLUSTERS, SkillClusterData } from '../../data/skillsNetwork';

interface NetworkConnectionsProps {
  selectedClusterId: string | null;
  hoveredClusterId: string | null;
  reducedMotion?: boolean;
}

export const NetworkConnections: React.FC<NetworkConnectionsProps> = ({
  selectedClusterId,
  hoveredClusterId,
  reducedMotion = false,
}) => {
  const pulseGroupRef = useRef<THREE.Group>(null);

  // 1. Build Static Vertex Lines
  // Center to Clusters (5 major arteries) + Clusters to Satellite Nodes
  const { lineSegments, clusterLines } = useMemo(() => {
    const centerPos = new THREE.Vector3(0, 0, 0);

    const clusterData = SKILL_CLUSTERS.map((cluster) => {
      const cPos = new THREE.Vector3(...cluster.position);
      const points: THREE.Vector3[] = [centerPos, cPos];

      // Satellite branches
      cluster.technologies.forEach((tech) => {
        const tPos = new THREE.Vector3(
          cPos.x + tech.offset[0],
          cPos.y + tech.offset[1],
          cPos.z + tech.offset[2]
        );
        points.push(cPos, tPos);
      });

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      return {
        id: cluster.id,
        geometry,
        color: cluster.color,
      };
    });

    return { lineSegments: clusterData, clusterLines: clusterData };
  }, []);

  // 2. Animated Pulse Packets (Data traversing along branches)
  const pulseData = useMemo(() => {
    return SKILL_CLUSTERS.map((cluster, i) => ({
      clusterId: cluster.id,
      start: new THREE.Vector3(0, 0, 0),
      end: new THREE.Vector3(...cluster.position),
      speed: 0.6 + i * 0.1,
      color: cluster.color,
    }));
  }, []);

  const pulseMeshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    pulseData.forEach((pulse, i) => {
      const mesh = pulseMeshRefs.current[i];
      if (!mesh) return;

      // Fraction traveling from 0 to 1 repeatedly
      const progress = (t * pulse.speed) % 1;
      mesh.position.lerpVectors(pulse.start, pulse.end, progress);

      // Subtle pulse scale
      const scale = 0.05 + Math.sin(progress * Math.PI) * 0.035;
      mesh.scale.set(scale, scale, scale);
    });
  });

  return (
    <group>
      {/* Structural Network Line Segments */}
      {clusterLines.map((item) => {
        const isActive =
          selectedClusterId === item.id || hoveredClusterId === item.id;
        const isAnyActive = selectedClusterId !== null || hoveredClusterId !== null;

        // Dim inactive lines slightly when a specific cluster is focused
        const opacity = isActive ? 0.85 : isAnyActive ? 0.18 : 0.45;
        const lineWidth = isActive ? 2 : 1;

        return (
          <lineSegments key={item.id} geometry={item.geometry}>
            <lineBasicMaterial
              color={item.color}
              transparent
              opacity={opacity}
              linewidth={lineWidth}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </lineSegments>
        );
      })}

      {/* Traveling Neural Data Pulse Packets */}
      <group ref={pulseGroupRef}>
        {pulseData.map((pulse, i) => (
          <mesh
            key={i}
            ref={(el) => {
              pulseMeshRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[1, 12, 12]} />
            <meshBasicMaterial
              color={pulse.color}
              transparent
              opacity={0.9}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

