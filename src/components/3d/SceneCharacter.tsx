'use client';
import { lazy, Suspense, useEffect } from 'react';
import { gsap } from 'gsap';
import { PANDA_GLB } from '@/scene/assets';
import { sceneStore } from '@/scene/sceneStore';
import CharacterRig from './CharacterRig';
import PandaPlane from './PandaPlane';
import { usePandaModel } from './usePandaModel';

// drei/GLTF só carregam se existir um GLB.
const PandaModel = lazy(() => import('./PandaModel'));

/** Tio Panda dentro da cena global: entrada suave + boas-vindas na primeira visita. */
export default function SceneCharacter() {
  const kind = usePandaModel();

  useEffect(() => {
    if (kind === 'checking') return;
    const intro = gsap.to(sceneStore.intro, { value: 1, duration: 1.8, delay: 0.25, ease: 'power2.out' });
    const welcome = gsap.delayedCall(1.4, () => sceneStore.playGreeting());
    return () => { intro.kill(); welcome.kill(); };
  }, [kind]);

  if (kind === 'checking') return null;
  return (
    <CharacterRig>
      <Suspense fallback={null}>
        {kind === 'glb' ? <PandaModel url={PANDA_GLB} /> : <PandaPlane />}
      </Suspense>
    </CharacterRig>
  );
}
