import React from 'react';
import { SceneLights } from './SceneLights';
import { AIOrb } from './AIOrb';
import { ParticleField } from './ParticleField';
import { FloatingGeometry } from './FloatingGeometry';

interface HeroSceneProps {
  pointerFactor?: number;
  reducedMotion?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  pointerFactor = 1,
  reducedMotion = false,
}) => {
  return (
    <>
      {/* Lighting Architecture */}
      <SceneLights />

      {/* Ambient and Orbital Particle Fields */}
      <ParticleField reducedMotion={reducedMotion} />

      {/* Floating Geometric Mathematical Data Nodes */}
      <FloatingGeometry reducedMotion={reducedMotion} />

      {/* Central Abstract AI Core / Orb - Positioned with right-offset for typography clearance */}
      <group position={[0.75, 0, 0]}>
        <AIOrb pointerFactor={pointerFactor} reducedMotion={reducedMotion} />
      </group>
    </>
  );
};
