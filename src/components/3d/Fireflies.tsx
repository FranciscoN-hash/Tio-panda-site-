'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneStore } from '@/scene/sceneStore';
import { createGlowTexture } from './glowTexture';

interface Props { count: number }

/** Partículas (vaga-lumes): deriva suave + parallax do cursor. Cor, brilho, velocidade e dispersão vêm da seção atual. */
export default function Fireflies({ count }: Props) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.PointsMaterial>(null);
  const sprite = useMemo(createGlowTexture, []);
  useEffect(() => () => sprite.dispose(), [sprite]); // libera a textura da GPU ao desmontar

  const { positions, phases } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 16;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 12;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: p, phases: ph };
  }, [count]);

  useFrame((state) => {
    const pts = points.current;
    const mat = material.current;
    if (!pts || !mat) return;
    const { particles: part } = sceneStore.current;
    const ptr = sceneStore.pointerSmooth;
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    const k = part.speed;
    for (let i = 0; i < count; i++) {
      attr.setY(i, attr.getY(i) + Math.sin(t * 0.4 + phases[i]) * 0.0025 * k);
      attr.setX(i, attr.getX(i) + Math.cos(t * 0.3 + phases[i]) * 0.002 * k);
    }
    attr.needsUpdate = true;
    pts.scale.setScalar(part.spread);
    pts.rotation.y = ptr.x * 0.15;
    pts.rotation.x = -ptr.y * 0.08;
    mat.opacity = part.opacity;
    mat.color.setRGB(...part.color, THREE.SRGBColorSpace);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial ref={material} map={sprite} alphaTest={0.01} size={0.11} color="#f5b942" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}
