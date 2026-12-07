'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { missions } from '@/config/missions';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createMissionReveals } from './Missions.animation';

export default function Missions() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!root.current) return;
    const ctx = createMissionReveals(root.current, reduced);
    return () => ctx.revert();
  }, [reduced]);

  return (
    // Seção: missões de proteção, prevenção e salvamento.
    <section ref={root} id="missoes" aria-labelledby="missoes-title" className="relative z-10 px-6 py-[var(--space-section)]">
      <div className="mx-auto max-w-[var(--max-w)]">
        <p className="text-xs uppercase tracking-[0.35em] text-amber">Três missões. Um mesmo propósito.</p>
        <h2 id="missoes-title" className="mt-4 max-w-3xl font-display text-[clamp(2rem,5vw,4rem)] leading-tight">
          Uma expedição em três atos.
        </h2>

        <ol className="mt-24 space-y-32">
          {missions.map((m) => (
            <li key={m.id} data-mission className="grid items-center gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-12">
              <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-bone/10 md:aspect-auto md:min-h-[28rem]">
                <Image
                  src={m.image.src}
                  alt={m.image.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 45vw"
                  quality={80}
                  draggable={false}
                  className={`select-none object-cover ${m.id === 'proteger' ? 'object-center' : 'object-[center_12%]'}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent" aria-hidden="true" />
                <h3 className="absolute bottom-6 left-6 font-display text-[clamp(3rem,8vw,7rem)] leading-none" style={{ color: m.color }}>
                  {m.verb}
                </h3>
              </div>
              <div>
                <div data-bar className="mb-6 h-px w-full origin-left" style={{ background: m.color }} />
                <p data-reveal className="text-xl leading-relaxed text-bone/85">{m.lead}</p>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {m.topics.map((t) => (
                    <li data-reveal key={t} className="rounded-full border border-bone/15 px-4 py-2 text-sm text-bone/75">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
