'use client';
import { useFrame } from '@react-three/fiber';
import type { PerspectiveCamera } from 'three';
import { damp, dampValues } from '@/scene/sceneMath';
import { sceneStore } from '@/scene/sceneStore';

/** Câmera: segue o alvo do scroll com inércia, mais um parallax discreto do cursor. Nunca "salta". */
export default function SceneRig() {
  useFrame((state, dt) => {
    const d = Math.min(dt, 0.1); // aba em segundo plano não deve causar salto
    const { current: c, target, pointer, pointerSmooth: p } = sceneStore;
    dampValues(c, target, d);
    p.x = damp(p.x, pointer.x, 3, d);
    p.y = damp(p.y, pointer.y, 3, d);
    const cam = state.camera as PerspectiveCamera;
    cam.position.set(c.cam.x + p.x * 0.22, c.cam.y + p.y * 0.12, c.cam.z);
    if (Math.abs(cam.fov - c.cam.fov) > 0.01) { cam.fov = c.cam.fov; cam.updateProjectionMatrix(); }
  });
  return null;
}
