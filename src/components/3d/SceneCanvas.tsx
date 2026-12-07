'use client';
import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import type { GraphicsTier } from '@/types/content';
import { log } from '@/lib/logger';
import { createSceneScroll } from '@/scene/sceneScroll';
import { sceneStore } from '@/scene/sceneStore';
import Fireflies from './Fireflies';
import SceneCharacter from './SceneCharacter';
import SceneErrorBoundary from './SceneErrorBoundary';
import SceneLights from './SceneLights';
import SceneRig from './SceneRig';

const PARTICLES = { low: 0, medium: 220, high: 600 } as const;

/** O único Canvas WebGL do site. Persiste durante toda a navegação; o scroll só muda o estado da cena. */
export default function SceneCanvas({ tier }: { tier: GraphicsTier }) {
  useEffect(() => createSceneScroll(), []);

  return (
    <SceneErrorBoundary>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 38, near: 0.1, far: 60 }}
        dpr={tier === 'high' ? [1, 1.5] : [1, 1.25]}
        gl={{ antialias: tier === 'high', alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            log.error('scene', 'contexto WebGL perdido, usando fallback');
            sceneStore.setMode('fallback');
          });
        }}
      >
        <SceneRig />
        <SceneLights />
        <Fireflies count={PARTICLES[tier]} />
        <SceneCharacter />
      </Canvas>
    </SceneErrorBoundary>
  );
}
