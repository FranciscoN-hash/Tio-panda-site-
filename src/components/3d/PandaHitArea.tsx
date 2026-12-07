'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { sceneStore } from '@/scene/sceneStore';
import styles from './PandaStage.module.css';

/**
 * Área clicável/focável do Tio Panda no hero quando a cena 3D está ativa. O personagem em si é desenhado
 * no Canvas global; aqui ficam só o botão acessível (clique, Enter, Espaço) e o balão de boas-vindas em HTML.
 */
export default function PandaHitArea() {
  const bubble = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return sceneStore.onGreeting(() => {
      const el = bubble.current;
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.timeline()
        .fromTo(el, { opacity: 0, y: 10, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' })
        .to(el, { opacity: 0, y: -6, duration: 0.5, delay: 2.6 });
    });
  }, []);

  return (
    <div className="relative h-full w-full" data-testid="panda" data-mode="webgl">
      <button
        type="button"
        onClick={() => sceneStore.playGreeting()}
        onPointerEnter={() => sceneStore.playGreeting()}
        aria-label="Cumprimentar o Tio Panda, mascote explorador de chapéu verde e colete"
        className="absolute inset-x-[6%] bottom-0 top-[6%] cursor-pointer rounded-[2rem] bg-transparent"
      />
      <div ref={bubble} className={styles.bubble} aria-hidden="true">Olá! Eu sou o Tio Panda.</div>
    </div>
  );
}
