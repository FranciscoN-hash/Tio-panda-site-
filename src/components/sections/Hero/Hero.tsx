'use client';
import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { siteConfig, whatsappLink } from '@/config/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createHeroIntro } from './Hero.animation';
import styles from './Hero.module.css';

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!root.current) return;
    const ctx = createHeroIntro(root.current, reduced);
    return () => ctx.revert(); // limpeza: evita ScrollTriggers órfãos ao desmontar
  }, [reduced]);

  return (
    // Seção: apresentação principal do site.
    <section ref={root} id="topo" className={styles.root} aria-labelledby="hero-title">
      <div className={styles.background} data-hero="portrait">
        <video
          src="/videos/hero-panda.mp4"
          autoPlay={!reduced}
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/brand/panda-mascote.webp"
          aria-hidden="true"
          className="h-full w-full select-none object-cover"
        />
      </div>

      {/* pointer-events-none: o bloco ocupa a largura toda e cobriria o mascote; só os links recebem clique */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[var(--max-w)] px-6 pt-28 [&_a]:pointer-events-auto">
        <p data-hero="fade" className="mb-6 text-xs uppercase tracking-[0.35em] text-amber">
          {siteConfig.pillars.join('  ·  ')}
        </p>
        <h1 id="hero-title" className="font-display text-[clamp(2.8rem,7.4vw,7rem)] leading-[0.95] tracking-tight">
          <span className={styles.lineMask}><span data-hero="line" className="block">Educação</span></span>
          <span className={styles.lineMask}><span data-hero="line" className="block text-amber">que protege.</span></span>
        </h1>
        <p data-hero="fade" className="mt-8 max-w-md text-lg leading-relaxed text-bone/75">
          Conteúdo que vira atitude. Treinamentos e experiências em Segurança, Saúde e Meio Ambiente para quem precisa que as pessoas realmente lembrem.
        </p>
        <div data-hero="fade" className="mt-10 flex flex-wrap items-center gap-6">
          <a href={whatsappLink()} className="rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
            Montar minha programação
          </a>
          <a href="#expedicao" className="group inline-flex items-center gap-2 text-sm tracking-wide text-bone/80 hover:text-amber">
            Entrar na expedição <ArrowDown className="size-4 transition-transform group-hover:translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
