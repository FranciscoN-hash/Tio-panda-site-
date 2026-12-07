'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGraphicsTier } from '@/hooks/useGraphicsTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useSceneMode } from '@/hooks/useSceneMode';
import { log } from '@/lib/logger';
import { sceneStore } from '@/scene/sceneStore';
import styles from './Experience3D.module.css';

gsap.registerPlugin(ScrollTrigger);

// three + R3F ficam fora do bundle inicial: só carregam quando o modo é "webgl".
const SceneCanvas = dynamic(() => import('./SceneCanvas'), { ssr: false });

/**
 * Raiz da cena global (fixa, atrás do HTML). Decide o modo UMA vez para o site todo:
 *  - "webgl": um único Canvas persistente (câmera, luz, partículas e Tio Panda), guiado pelo scroll.
 *  - "fallback": sem WebGL, tier "low" ou prefers-reduced-motion => só o gradiente CSS + mascote em imagem.
 */
export default function Experience3D() {
  const gfx = useGraphicsTier();
  const reduced = useReducedMotion();
  const mode = useSceneMode();
  const [showStaticPanda, setShowStaticPanda] = useState(false);

  useEffect(() => {
    if (!gfx) return;
    sceneStore.setMode(!reduced && gfx.webgl && gfx.tier !== 'low' ? 'webgl' : 'fallback');
  }, [gfx, reduced]);

  useEffect(() => {
    const section = document.getElementById('servicos');
    if (!section) {
      log.error('scene', 'seção "servicos" ausente; mascote estático não pode ser ativado');
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      onEnter: () => setShowStaticPanda(true),
      onEnterBack: () => setShowStaticPanda(true),
      onLeaveBack: () => setShowStaticPanda(false),
      onRefresh: (self) => setShowStaticPanda(self.progress > 0),
    });
    return () => trigger.kill();
  }, []);

  return (
    <div className={styles.root} aria-hidden="true" data-testid="experience3d" data-mode={mode === 'webgl' ? '3d' : 'fallback'}>
      <div className={styles.glow} />
      {mode === 'webgl' && gfx && <SceneCanvas tier={gfx.tier} />}
      <div className={`${styles.staticPanda} ${showStaticPanda ? styles.staticPandaVisible : ''}`}>
        <Image
          src="/images/characters/panda-expedicao.jpg"
          alt=""
          fill
          sizes="(max-width: 767px) 72vw, 50vw"
          draggable={false}
          className="select-none object-cover object-center"
        />
      </div>
    </div>
  );
}
