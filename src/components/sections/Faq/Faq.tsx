'use client';
import { useRef } from 'react';
import { faq } from '@/config/faq';
import { whatsappLink } from '@/config/site';
import { useReveal } from '@/hooks/useReveal';

export default function Faq() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const items = faq.filter((f): f is { q: string; a: string } => f.a !== null);

  return (
    // Seção: dúvidas frequentes.
    <section ref={root} id="faq" aria-labelledby="faq-title" className="relative z-10 px-6 py-[var(--space-section)]">
      <div className="mx-auto max-w-3xl">
        <p data-reveal className="text-xs uppercase tracking-[0.35em] text-amber">Dúvidas frequentes</p>
        <h2 id="faq-title" data-reveal className="mt-4 font-display text-[clamp(2rem,5vw,4rem)] leading-tight">Perguntas e respostas</h2>
        <div className="mt-10 divide-y divide-bone/10 border-y border-bone/10">
          {items.map((f) => (
            <details key={f.q} data-reveal className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-bone/90 marker:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl text-amber transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-bone/75">{f.a}</p>
            </details>
          ))}
        </div>
        <a data-reveal href={whatsappLink('Olá, Tio Panda! Tenho uma dúvida.')} className="mt-10 inline-block text-amber underline-offset-4 hover:underline">
          Outra dúvida? Chame no WhatsApp
        </a>
      </div>
    </section>
  );
}
