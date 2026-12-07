'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { PANDA_ASPECT, PANDA_TEXTURE } from '@/scene/assets';
import { sceneStore } from '@/scene/sceneStore';
import { createGlowTexture } from './glowTexture';

/**
 * Solução 2.5D TEMPORÁRIA: a arte oficial do mascote em um plano dentro da cena 3D (mesma câmera, luz e profundidade).
 * Sem articulação: não há braço/mão para acenar nem piscar. Isso exige o GLB rigado (ver docs/ASSETS.md).
 */
export default function PandaPlane() {
  const art = useLoader(THREE.TextureLoader, PANDA_TEXTURE);
  const glow = useMemo(createGlowTexture, []);
  const body = useRef<THREE.MeshBasicMaterial>(null);
  const aura = useRef<THREE.MeshBasicMaterial>(null);
  const shadow = useRef<THREE.MeshBasicMaterial>(null);

  useEffect(() => {
    art.colorSpace = THREE.SRGBColorSpace;
    art.anisotropy = 4;
    art.needsUpdate = true;
    return () => { art.dispose(); glow.dispose(); };
  }, [art, glow]);

  useFrame(() => {
    const o = sceneStore.charOpacity;
    const { key, rim } = sceneStore.current;
    if (body.current) {
      body.current.opacity = o;
      body.current.color.setRGB(...key.color, THREE.SRGBColorSpace).lerp(new THREE.Color(1, 1, 1), 0.88); // luz da seção tinge de leve
    }
    if (aura.current) {
      aura.current.opacity = o * (0.2 + 0.12 * rim.intensity);
      aura.current.color.setRGB(...rim.color, THREE.SRGBColorSpace);
    }
    if (shadow.current) shadow.current.opacity = o * 0.55;
  });

  return (
    <>
      <mesh position={[0, 0.5, -0.05]} scale={[1.9, 1.9, 1]} renderOrder={0}>
        <planeGeometry />
        <meshBasicMaterial ref={aura} map={glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.01, 0]} scale={[0.85, 0.11, 1]} renderOrder={1}>
        <planeGeometry />
        <meshBasicMaterial ref={shadow} map={glow} color="#000000" transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.5, 0]} scale={[PANDA_ASPECT, 1, 1]} renderOrder={2}>
        <planeGeometry />
        <meshBasicMaterial ref={body} map={art} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </>
  );
}
