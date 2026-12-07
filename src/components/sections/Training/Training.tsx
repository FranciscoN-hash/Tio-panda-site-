'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig, whatsappLink } from '@/config/site';
import { training, type TrainingClass } from '@/config/training';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useReveal } from '@/hooks/useReveal';

gsap.registerPlugin(ScrollTrigger);

type Phase = 'loading' | 'upcoming' | 'ended';

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

const pad = (n: number) => String(n).padStart(2, '0');

function Countdown({ target, now }: { target: number; now: number }) {
  const s = Math.max(0, Math.floor((target - now) / 1000));
  const cells: [string, string][] = [
    [String(Math.floor(s / 86400)), 'dias'], [pad(Math.floor((s % 86400) / 3600)), 'horas'],
    [pad(Math.floor((s % 3600) / 60)), 'min'], [pad(s % 60), 'seg'],
  ];
  return (
    <div role="timer" aria-live="off" aria-label="Contagem regressiva para o início da turma" className="mt-6 grid grid-cols-4 gap-3">
      {cells.map(([v, l]) => (
        <div key={l} className="rounded-2xl border border-bone/15 py-4 text-center">
          <div className="font-display text-3xl text-amber md:text-5xl">{v}</div>
          <div className="mt-1 text-xs uppercase tracking-widest text-bone/60">{l}</div>
        </div>
      ))}
    </div>
  );
}

function statusOf(c: TrainingClass, now: number | null): { label: string; tone: string } {
  if (now !== null && new Date(c.end).getTime() < now) return { label: 'Encerrada', tone: 'border-bone/20 text-bone/60' };
  if (c.open) return { label: 'Vagas abertas', tone: 'border-lime-400/60 text-lime-300' };
  return { label: 'Em breve', tone: 'border-bone/20 text-bone/70' };
}

export default function Training() {
  const root = useRef<HTMLElement>(null);
  const partnersGrid = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  useReveal(root);
  const now = useNow();

  useEffect(() => {
    const grid = partnersGrid.current;
    if (!grid || reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = gsap.utils.toArray<HTMLElement>('[data-partner-card]', grid);
    const visuals = gsap.utils.toArray<HTMLElement>('[data-partner-visual]', grid);
    if (!cards.length || !visuals.length) return;

    const context = gsap.context(() => {
      // Revela os cards e os logos em etapas ao entrar na área visível.
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: grid, start: 'top 82%', once: true },
      });

      reveal.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 72,
          rotateX: 20,
          rotateY: (index) => (index % 2 === 0 ? -12 : 12),
          scale: 0.84,
          filter: 'blur(10px)',
          transformPerspective: 1000,
        },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.95,
          stagger: 0.14,
          ease: 'back.out(1.35)',
        },
      );

      reveal.fromTo(
        visuals,
        { autoAlpha: 0, y: 18, scale: 0.6, rotateZ: (index) => (index % 2 === 0 ? -8 : 8) },
        { autoAlpha: 1, y: 0, scale: 1, rotateZ: 0, duration: 0.7, stagger: 0.1, ease: 'back.out(1.8)' },
        '<0.3',
      );
    }, grid);

    return () => context.revert();
  }, [reduced]);

  const upcoming = now === null ? undefined : training.classes.find((c) => new Date(c.start).getTime() > now);
  const phase: Phase = now === null ? 'loading' : upcoming ? 'upcoming' : 'ended';
  const last = training.classes[training.classes.length - 1];
  const shown = upcoming ?? last;

  const cta =
    phase === 'upcoming' && upcoming?.open
      ? { label: 'Quero me inscrever', msg: `Olá! Quero me inscrever no treinamento ${training.name} de ${upcoming.dateLabel}.`, ev: 'inscricao' }
      : phase === 'ended'
        ? { label: 'Quero ser avisado da próxima turma', msg: `Olá! Quero ser avisado da próxima turma do treinamento ${training.name}.`, ev: 'whatsapp_click' }
        : { label: 'Falar sobre o treinamento', msg: `Olá! Quero saber mais sobre o treinamento ${training.name}.`, ev: 'whatsapp_click' };

  return (
    // Seção: treinamento em destaque e parceiros.
    <section ref={root} id="treinamento" aria-labelledby="treinamento-title" className="relative z-10 px-6 py-[var(--space-section)]">
      <div className="mx-auto grid max-w-[var(--max-w)] gap-14 md:grid-cols-[1.15fr_1fr]">
        <div>
          <p data-reveal className="text-xs uppercase tracking-[0.35em] text-amber">{training.kicker}</p>
          <h2 id="treinamento-title" data-reveal className="mt-4 font-display text-[clamp(2.4rem,7vw,6rem)] leading-[0.95]">{training.name}</h2>
          <p data-reveal className="mt-6 max-w-xl text-lg text-bone/80">
            <strong className="font-semibold text-bone">Público:</strong> {training.audience}
          </p>
          <ul className="mt-8 space-y-3">
            {training.topics.map((t, i) => (
              <li key={t} data-reveal className="flex items-baseline gap-4 border-b border-bone/10 pb-3 text-xl text-bone/90">
                <span className="font-mono text-sm text-bone/50">{String(i + 1).padStart(2, '0')}</span>{t}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="self-start rounded-3xl border border-bone/15 bg-night/80 p-6 backdrop-blur-sm md:p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-bone/60">{phase === 'upcoming' ? 'Próxima turma' : 'Turma mais recente'}</p>
          <p className="mt-3 font-display text-3xl leading-tight md:text-4xl">{shown.dateLabel}</p>
          <p className="mt-1 text-bone/75">{shown.timeLabel} · carga horária de {training.hours} horas</p>
          <p className="mt-1 text-sm text-bone/60">Local: {shown.location ?? 'a confirmar'}</p>

          {phase === 'upcoming' && upcoming && now !== null && <Countdown target={new Date(upcoming.start).getTime()} now={now} />}
          {phase === 'ended' && (
            <p className="mt-6 rounded-2xl border border-bone/15 p-4 text-bone/80">
              Esta turma foi encerrada. A data da próxima ainda será divulgada, e você pode pedir aviso pelo WhatsApp.
            </p>
          )}

          <a href={whatsappLink(cta.msg)} data-event={cta.ev} className="mt-6 inline-block rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
            {cta.label}
          </a>

          <h3 className="mt-10 text-xs uppercase tracking-[0.3em] text-bone/60">Agenda</h3>
          <ul className="mt-3 divide-y divide-bone/10 border-y border-bone/10">
            {training.classes.map((c) => {
              const st = statusOf(c, now);
              return (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span>{c.dateLabel} · {c.timeLabel}</span>
                  <span className={`rounded-full border px-3 py-1 text-xs ${st.tone}`}>{st.label}</span>
                </li>
              );
            })}
            <li className="flex flex-wrap items-center justify-between gap-2 py-3 text-bone/60">
              <span>Próxima turma: data a confirmar</span>
              <span className="rounded-full border border-bone/20 px-3 py-1 text-xs">Em breve</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Subseção: parceiros do Tio Panda. */}
      <section id="parceiros" aria-labelledby="parceiros-title" className="mx-auto mt-20 max-w-[var(--max-w)] scroll-mt-20">
        <h3 id="parceiros-title" data-reveal className="text-xs uppercase tracking-[0.35em] text-amber">Parceiros</h3>
        <ul ref={partnersGrid} className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" style={{ perspective: 1200 }}>
          {training.partners.map((p) => (
            <li
              key={p.name}
              data-partner-card
              className="group relative isolate overflow-hidden rounded-2xl border border-bone/10 bg-night/70 p-4 transition-[border-color,background-color,box-shadow] duration-300 hover:border-amber/50 hover:bg-night hover:shadow-[0_16px_50px_rgba(245,185,66,0.12)]"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -inset-y-1 left-[-60%] z-10 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-[left,opacity] duration-700 group-hover:left-[130%] group-hover:opacity-100" />
              <div data-partner-visual className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-night p-3">
                <Image
                  src={p.logo}
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 18vw"
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-center text-sm font-medium text-bone/90">{p.name}</p>
              {'note' in p && p.note && <p className="mt-1 text-center text-xs text-bone/60">{p.note}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-bone/50">Fale com o {siteConfig.name} para saber como o treinamento pode ser levado à sua empresa.</p>
      </section>
    </section>
  );
}
