import React, { Suspense, useState, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroScene } from './HeroScene';
import { HeroFallback } from './HeroFallback';

interface HeroCanvasProps {
  className?: string;
  pointerFactor?: number;
}

// Robust WebGL availability detection
function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const HeroCanvas: React.FC<HeroCanvasProps> = ({
  className = '',
  pointerFactor = 1,
}) => {
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    setHasWebGL(checkWebGLSupport());

    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(media.matches);

      const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, []);

  // Adaptive DPR capped at 1.5 to protect mobile GPUs and avoid thermal throttling
  const dpr = useMemo<[number, number]>(() => {
    if (typeof window === 'undefined') return [1, 1.5];
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    return [1, ratio];
  }, []);

  if (!hasWebGL || hasError) {
    return <HeroFallback />;
  }

  return (
    <div className={`relative w-full h-full min-h-[280px] ${className}`}>
      <Suspense fallback={<HeroFallback />}>
        <Canvas
          camera={{ position: [0, 0, 5.0], fov: 45, near: 0.1, far: 40 }}
          dpr={dpr}
          frameloop={reducedMotion ? 'demand' : 'always'}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
          }}
          onError={() => setHasError(true)}
          style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}
        >
          <HeroScene pointerFactor={pointerFactor} reducedMotion={reducedMotion} />
        </Canvas>
      </Suspense>
    </div>
  );
};
