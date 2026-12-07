'use client';
import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PANDA_ASPECT } from '@/scene/assets';
import { sceneStore } from '@/scene/sceneStore';

/**
 * Posiciona o personagem (qualquer versão: arte 2.5D ou GLB) a partir do estado da seção.
 * Convenção para os filhos: altura 1, pés em y=0, centrado em x. O rig aplica escala, posição, respiração e olhar.
 */
export default function CharacterRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const { current: c, pointerSmooth: p, greet, intro } = sceneStore;
    const aspect = state.size.width / state.size.height;
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(c.cam.fov / 2)) * c.cam.z;
    const visW = visH * aspect;

    // tamanho: reduz em janelas pouco largas e nunca passa da largura da tela
    const fit = aspect < 0.95 ? 1 : Math.min(1, aspect / 1.8);
    const h = Math.min(c.char.h * fit, (visW * 0.92) / PANDA_ASPECT);
    const halfW = (h * PANDA_ASPECT) / 2;
    const cx = THREE.MathUtils.clamp(c.cam.x + (c.char.x * visW) / 2, c.cam.x - visW / 2 + halfW, c.cam.x + visW / 2 - halfW);

    const t = state.clock.elapsedTime;
    const breath = Math.sin(t * 1.6) * 0.006; // respiração
    const bob = Math.sin(t * 1.1) * 0.02 * h; // flutuação discreta
    g.position.set(cx, c.cam.y + (c.char.y * visH) / 2 - h / 2 + bob + greet.y * h, 0);
    const s = h * greet.scale;
    g.scale.set(s, s * (1 + breath), s);
    g.rotation.set(-p.y * 0.06 + greet.rotX, c.char.rotY + p.x * 0.22 + greet.rotY, 0); // olhar/inclinação com inércia (p já é suavizado)

    sceneStore.charOpacity = c.char.opacity * intro.value;
    g.visible = sceneStore.charOpacity > 0.01;
  });

  return <group ref={group}>{children}</group>;
}
