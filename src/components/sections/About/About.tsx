'use client';
import { useRef } from 'react';
import Image from 'next/image';
import { GraduationCap, HeartPulse, Leaf, Megaphone, ShieldCheck } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const areas = [
  { label: 'Segurança do Trabalho e CIPAT', icon: ShieldCheck },
  { label: 'Primeiros Socorros', icon: HeartPulse },
  { label: 'Educação Ambiental e Sustentabilidade', icon: Leaf },
  { label: 'Treinamentos, capacitações e palestras', icon: GraduationCap },
  { label: 'Eventos e campanhas de conscientização', icon: Megaphone },
];

export default function About() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    // Seção: apresentação de Bruno Proença, idealizador do Projeto Tio Panda.
    <section ref={root} id="sobre" aria-labelledby="sobre-title" className="relative z-10 overflow-hidden px-6 py-[var(--space-section)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_50%,rgba(15,77,42,0.32),transparent_58%)]" />
      <div className="mx-auto grid max-w-[var(--max-w)] items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <figure data-reveal className="relative mx-auto w-full max-w-[28rem] md:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-amber/20 bg-amber/5" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-bone/15 bg-night/70 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/people/bruno-proenca.jpg"
              alt="Bruno Proença, idealizador do Projeto Tio Panda"
              fill
              sizes="(max-width: 767px) 90vw, 40vw"
              quality={85}
              draggable={false}
              className="select-none object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent to-night/10" aria-hidden="true" />
            <figcaption className="absolute inset-x-6 bottom-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">Idealizador do projeto</span>
              <span className="mt-2 block font-display text-3xl text-bone md:text-4xl">Bruno Proença</span>
            </figcaption>
          </div>
        </figure>

        <div>
          <p data-reveal className="text-xs font-semibold uppercase tracking-[0.35em] text-amber">Quem está por trás do projeto</p>
          <h2 id="sobre-title" data-reveal className="mt-4 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95]">
            Bruno Proença,<br /><span className="text-amber">o Tio Panda.</span>
          </h2>
          <p data-reveal className="mt-7 text-lg leading-relaxed text-bone/85">
            Sou o idealizador de um projeto que leva conhecimento de forma lúdica, prática e acessível nas áreas de <strong className="font-semibold text-bone">Segurança, Saúde e Meio Ambiente</strong>.
          </p>
          <p data-reveal className="mt-4 leading-relaxed text-bone/70">
            Com treinamentos, palestras, eventos e ações educativas para empresas, escolas e comunidades.
          </p>

          <div data-reveal className="mt-7 rounded-2xl border border-lime-400/25 bg-lime-400/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-lime-300">Principal foco</p>
            <p className="mt-2 text-lg font-medium text-bone">Prevenção de acidentes com animais peçonhentos</p>
          </div>

          <p data-reveal className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-bone/60">O trabalho também inclui</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {areas.map(({ label, icon: Icon }) => (
              <li key={label} data-reveal className="flex items-center gap-3 rounded-2xl border border-bone/10 bg-night/45 p-4 text-sm leading-snug text-bone/85">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber/10 text-amber">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
