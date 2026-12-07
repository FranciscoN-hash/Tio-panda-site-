'use client';
import { useRef } from 'react';
import { combinations, solutions } from '@/config/solutions';
import { whatsappLink } from '@/config/site';
import { useReveal } from '@/hooks/useReveal';

export default function Solutions() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    // Seção: soluções e formatos de atuação.
    <section ref={root} id="servicos" aria-labelledby="servicos-title" className="relative z-10 px-6 py-[var(--space-section)]">
      <div className="mx-auto max-w-[var(--max-w)]">
        <p data-reveal className="text-xs uppercase tracking-[0.35em] text-amber">Soluções</p>
        <h2 id="servicos-title" data-reveal className="mt-4 max-w-4xl font-display text-[clamp(2rem,5vw,4rem)] leading-tight">
          Soluções que engajam.<br /><span className="text-amber">Conteúdo que vira atitude.</span>
        </h2>

        <ol className="mt-14 divide-y divide-bone/10 border-y border-bone/10">
          {solutions.map((s, i) => (
            <li key={s} data-reveal className="group flex items-baseline gap-6 py-6 md:py-8">
              <span className="font-mono text-sm text-bone/50">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-2xl text-bone/90 transition-colors group-hover:text-amber md:text-4xl">{s}</span>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
          <span className="mr-2 text-sm text-bone/60">Combine do seu jeito:</span>
          {combinations.map((c) => (
            <span key={c} className="rounded-full border border-bone/15 px-4 py-2 text-sm text-bone/80">{c}</span>
          ))}
        </div>

        <a data-reveal href={whatsappLink('Olá, Tio Panda! Quero montar uma programação.')} className="mt-12 inline-block rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
          Montar minha programação
        </a>
      </div>
    </section>
  );
}
