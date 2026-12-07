'use client';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { log } from '@/lib/logger';
import { sceneStore } from '@/scene/sceneStore';

// Convenção de nomes (docs/ASSETS.md): clipes "Idle" e "Wave"; osso da cabeça com "Head" no nome.
const IDLE = /idle|breath|respira|parado/i;
const WAVE = /wave|tchau|aceno|greet|hello|ola/i;
const HEAD = /head|cabe[cç]a/i;

/**
 * Panda rigado (GLB) dentro da cena global (sem Canvas próprio). Normalizado para altura 1, pés em y=0.
 * Idle em loop, aceno ao receber a saudação (cliente/primeira visita/clique) e cabeça seguindo o cursor.
 */
export default function PandaModel({ url }: { url: string }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions, names, mixer } = useAnimations(animations, group);
  const waving = useRef(false);

  const idleName = names.find((n) => IDLE.test(n)) ?? names.find((n) => !WAVE.test(n));
  const waveName = names.find((n) => WAVE.test(n));

  const fit = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = 1 / Math.max(size.y, 0.001);
    return { s, offset: new THREE.Vector3(-center.x * s, -box.min.y * s, -center.z * s) };
  }, [scene]);

  const materials = useMemo(() => {
    const list: THREE.Material[] = [];
    scene.traverse((o) => {
      const m = (o as THREE.Mesh).isMesh ? (o as THREE.Mesh).material : null;
      if (m) (Array.isArray(m) ? m : [m]).forEach((x) => list.push(x));
    });
    return list;
  }, [scene]);

  const head = useMemo(() => {
    const found: THREE.Object3D[] = [];
    scene.traverse((o) => { if (o.type === 'Bone' && HEAD.test(o.name)) found.push(o); });
    return found[0] ?? null;
  }, [scene]);
  const animatesHead = useMemo(
    () => (head ? animations.some((a) => a.tracks.some((t) => t.name.startsWith(`${head.name}.`))) : false),
    [head, animations],
  );
  const rest = useMemo(() => head?.quaternion.clone() ?? null, [head]);
  const euler = useMemo(() => new THREE.Euler(), []);
  const offset = useMemo(() => new THREE.Quaternion(), []);

  useEffect(() => { materials.forEach((m) => { m.transparent = true; m.needsUpdate = true; }); }, [materials]);

  useEffect(() => {
    log.info('panda', 'clips', names, { idleName, waveName, head: head?.name });
    if (!waveName) log.warn('panda', 'nenhum clipe de aceno (Wave/Tchau/Aceno) no GLB: a saudação usa o movimento do corpo');
    sceneStore.hasWaveClip = Boolean(waveName);
    if (idleName) actions[idleName]?.reset().fadeIn(0.3).play();

    const wave = () => {
      if (!waveName || waving.current) return;
      const w = actions[waveName];
      const idle = idleName ? actions[idleName] : null;
      if (!w) return;
      waving.current = true;
      w.reset().setLoop(THREE.LoopOnce, 1);
      w.clampWhenFinished = true;
      if (idle) idle.crossFadeTo(w.play(), 0.25, false);
      else w.play();
    };
    const onDone = (e: { action: THREE.AnimationAction }) => {
      if (e.action.getClip().name !== waveName) return;
      waving.current = false;
      const idle = idleName ? actions[idleName] : null;
      if (idle) { idle.reset().play(); e.action.crossFadeTo(idle, 0.3, false); }
    };
    mixer.addEventListener('finished', onDone as never);
    const off = sceneStore.onGreeting(wave);
    return () => { off(); mixer.removeEventListener('finished', onDone as never); mixer.stopAllAction(); sceneStore.hasWaveClip = false; };
  }, [actions, names, mixer, idleName, waveName, head]);

  // roda depois do mixer (useAnimations registra seu useFrame antes deste)
  useFrame(() => {
    const o = sceneStore.charOpacity;
    materials.forEach((m) => { m.opacity = o; });
    if (head && rest) {
      const p = sceneStore.pointerSmooth;
      euler.set(-p.y * 0.25, p.x * 0.45, 0);
      offset.setFromEuler(euler);
      if (animatesHead) head.quaternion.multiply(offset); // o clipe reescreve o osso a cada frame
      else head.quaternion.copy(rest).multiply(offset);
    }
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={fit.s} position={fit.offset} />
    </group>
  );
}
