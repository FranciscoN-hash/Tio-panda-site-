'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = 72; // px: altura do header fixo (igual ao scroll-margin-top em globals.css)

/** Lenis dirigido pelo ticker do GSAP: um único loop de animação, sem conflito com ScrollTrigger. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Âncoras (#missoes, #contato...) rolam pelo próprio Lenis. A cena 3D acompanha porque reage ao scroll.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href')?.slice(1) ?? '';
      const target = id ? document.getElementById(id) : null;
      if (id && !target) return;
      e.preventDefault();
      lenis.scrollTo(target ?? 0, { offset: -HEADER_OFFSET, duration: 1.6 });
      history.replaceState(null, '', id ? `#${id}` : window.location.pathname + window.location.search);
      if (target?.getAttribute('tabindex') === '-1') target.focus({ preventScroll: true }); // "Pular para o conteúdo"
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [reduced]);

  return <>{children}</>;
}
