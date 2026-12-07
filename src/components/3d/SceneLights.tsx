'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneStore } from '@/scene/sceneStore';

/** Luz quente (dourada), luz de contorno (verde/missão) e ambiente. Cores e intensidades vêm do estado da seção. */
export default function SceneLights() {
  const ambient = useRef<THREE.AmbientLight>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);

  useFrame(() => {
    const c = sceneStore.current;
    if (ambient.current) ambient.current.intensity = c.ambient;
    if (key.current) { key.current.intensity = c.key.intensity; key.current.color.setRGB(...c.key.color, THREE.SRGBColorSpace); }
    if (rim.current) { rim.current.intensity = c.rim.intensity; rim.current.color.setRGB(...c.rim.color, THREE.SRGBColorSpace); }
  });

  return (
    <>
      <ambientLight ref={ambient} intensity={0.8} />
      <directionalLight ref={key} position={[3, 4, 4]} />
      <directionalLight ref={rim} position={[-4, 2, -3]} />
    </>
  );
}
