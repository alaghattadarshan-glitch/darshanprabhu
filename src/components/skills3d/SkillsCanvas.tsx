import React, { Suspense, useState, useEffect, useRef, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { SkillClusterData, TechnologyNode } from '../../data/skillsNetwork';
import { SkillsNetworkScene } from './SkillsNetworkScene';
import { SkillsFallback } from './SkillsFallback';

interface SkillsCanvasProps {
  className?: string;
  selectedCluster: SkillClusterData | null;
  onSelectCluster: (cluster: SkillClusterData | null) => void;
  activeTech: TechnologyNode | null;
  onHoverTech: (tech: TechnologyNode | null) => void;
  onSelectProject?: (projectId: string) => void;
}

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

export const SkillsCanvas: React.FC<SkillsCanvasProps> = ({
  className = '',
  selectedCluster,
  onSelectCluster,
  activeTech,
  onHoverTech,
  onSelectProject,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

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

  // IntersectionObserver to pause rendering when section is out of viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dpr = useMemo<[number, number]>(() => {
    if (typeof window === 'undefined') return [1, 1.5];
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    return [1, ratio];
  }, []);

  if (!hasWebGL || hasError) {
    return (
      <SkillsFallback
        selectedCluster={selectedCluster}
        onSelectCluster={onSelectCluster}
        onSelectProject={onSelectProject}
      />
    );
  }

  // Choose frameloop: if not visible, 'never' prevents GPU usage completely!
  const frameloop = !isVisible ? 'never' : reducedMotion ? 'demand' : 'always';

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[480px] lg:min-h-[580px] cursor-grab active:cursor-grabbing select-none ${className}`}
    >
      <Suspense
        fallback={
          <SkillsFallback
            selectedCluster={selectedCluster}
            onSelectCluster={onSelectCluster}
            onSelectProject={onSelectProject}
          />
        }
      >
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 48, near: 0.1, far: 50 }}
          dpr={dpr}
          frameloop={frameloop}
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
          <SkillsNetworkScene
            selectedCluster={selectedCluster}
            onSelectCluster={onSelectCluster}
            activeTech={activeTech}
            onHoverTech={onHoverTech}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};

