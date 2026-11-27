import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  reducedMotion?: boolean;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({ reducedMotion = false }) => {
  const ambientPointsRef = useRef<THREE.Points>(null);
  const orbitalPointsRef = useRef<THREE.Points>(null);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  // Adaptive particle counts: 80 on mobile, 160 on desktop for 60fps performance
  const [ambientPositions, ambientColors] = useMemo(() => {
    const count = isMobile ? 70 : 150;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorCyan = new THREE.Color('#00f0ff');
    const colorEmerald = new THREE.Color('#10b981');
    const colorSlate = new THREE.Color('#64748b');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 11;
      pos[i3 + 1] = (Math.random() - 0.5) * 7.5;
      pos[i3 + 2] = (Math.random() - 0.5) * 7 - 1;

      const rand = Math.random();
      const mixedColor = rand < 0.45 ? colorCyan : rand < 0.8 ? colorEmerald : colorSlate;
      col[i3] = mixedColor.r;
      col[i3 + 1] = mixedColor.g;
      col[i3 + 2] = mixedColor.b;
    }
    return [pos, col];
  }, [isMobile]);

  // Orbital Halo around the central AI core: 50 on mobile, 110 on desktop
  const [orbitalPositions, orbitalColors] = useMemo(() => {
    const count = isMobile ? 50 : 110;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color('#00f0ff');
    const emerald = new THREE.Color('#34d399');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.35 + Math.random() * 0.55;
      const elevation = (Math.random() - 0.5) * 0.75;

      pos[i3] = Math.cos(angle) * radius;
      pos[i3 + 1] = elevation;
      pos[i3 + 2] = Math.sin(angle) * radius;

      const c = Math.random() > 0.5 ? cyan : emerald;
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return [pos, col];
  }, [isMobile]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (ambientPointsRef.current) {
      ambientPointsRef.current.rotation.y = t * 0.015;
      ambientPointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.03;
    }

    if (orbitalPointsRef.current) {
      orbitalPointsRef.current.rotation.y = -t * 0.09;
      orbitalPointsRef.current.rotation.x = Math.sin(t * 0.06) * 0.1;
      orbitalPointsRef.current.rotation.z = Math.cos(t * 0.05) * 0.08;
    }
  });

  return (
    <group>
      {/* Ambient Depth Field */}
      <points ref={ambientPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[ambientPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[ambientColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.04 : 0.032}
          vertexColors
          transparent
          opacity={0.55}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Close Orbital Halo */}
      <points ref={orbitalPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[orbitalPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[orbitalColors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.045 : 0.038}
          vertexColors
          transparent
          opacity={0.7}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};
