'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createPandaInteractions } from './PandaStage.animation';
import styles from './PandaStage.module.css';

/**
 * Mascote em imagem (fallback): usado quando a cena 3D global não está ativa (sem WebGL, tier baixo,
 * movimento reduzido). Arte oficial com inclinação 3D em CSS, respiração e cumprimento.
 * Enquanto o modo ainda não foi decidido (`interactive=false`), fica oculto, mas permanece no HTML (SEO/leitores de tela).
 * O modelo GLB e o 3D real vivem na cena global (SceneCanvas), nunca em um Canvas separado.
 */
export default function PandaStage({ interactive }: { interactive: boolean }) {
  const reduced = useReducedMotion();
  const figure = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive || !figure.current || !bubble.current || !shadow.current) return;
    return createPandaInteractions({ figure: figure.current, bubble: bubble.current, shadow: shadow.current }, reduced);
  }, [interactive, reduced]);

  return (
    <div className={styles.stage} data-testid="panda" data-mode="cutout" data-scene-pending={interactive ? undefined : 'true'}>
      <div className={styles.glow} aria-hidden="true" />
      <div ref={figure} className={styles.figure}>
        <Image
          src="/images/brand/panda-mascote.webp"
          alt="Tio Panda, mascote explorador de chapéu verde e colete, fazendo sinal de positivo"
          fill sizes="(max-width: 768px) 90vw, 46vw" draggable={false} className="select-none object-contain"
        />
        <div ref={shadow} className={styles.shadow} aria-hidden="true" />
        <div ref={bubble} className={styles.bubble} aria-hidden="true">Olá! Eu sou o Tio Panda.</div>
      </div>
    </div>
  );
}
