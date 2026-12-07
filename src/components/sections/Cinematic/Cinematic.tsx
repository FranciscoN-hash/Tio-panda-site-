'use client';
import { useEffect, useRef, type CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import { cinemaScenes, type ArtPose, type CinemaScene } from '@/config/cinema';
import { whatsappLink } from '@/config/site';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createCinematic } from './Cinematic.animation';

const N = cinemaScenes.length;
const accent = (s: CinemaScene) => s.color ?? 'var(--c-amber)';
const TITLE = 'font-display uppercase leading-[0.92] tracking-tight text-bone text-[clamp(2.5rem,10.5vw,9rem)]';
// Títulos com palavras longas ("CONHECIMENTO") ficam menores no desktop para não cobrir o rosto do mascote.
const titleClass = (s: CinemaScene) => (Math.max(...s.lines.map((l) => l.length)) > 9 ? `${TITLE} md:text-[clamp(2.2rem,6.4vw,6.2rem)]` : TITLE);
// Estado inicial no HTML: só a cena 1 aparece (sem flash antes do JS assumir). Sem `transform` aqui:
// o GSAP converteria em px e somaria com o yPercent da animação (o texto ficaria fora da máscara).
const hiddenFrom = (i: number): CSSProperties | undefined => (i === 0 ? undefined : { visibility: 'hidden', opacity: 0 });

function Photo({ s, mobile = false }: { s: CinemaScene & { image: NonNullable<CinemaScene['image']> }; mobile?: boolean }) {
  return (
    <Image
      src={s.image.src} alt={s.image.alt} fill sizes="100vw" quality={80} draggable={false}
      className="select-none object-cover"
      style={{ objectPosition: mobile ? s.image.positionMobile ?? s.image.position : s.image.position }}
    />
  );
}

/** Fundo da cena gerado na cor da missão: gradiente profundo + raios de luz girando devagar. */
function Backdrop({ s }: { s: CinemaScene }) {
  const c = s.color ?? 'var(--c-amber)';
  return (
    <>
      <div className="absolute inset-0" style={{ background: `radial-gradient(75% 85% at 72% 48%, color-mix(in srgb, ${c} 60%, #0f4d2a) 0%, #0b2a18 48%, #07120c 100%)` }} />
      <div className="absolute" style={{ left: '72%', top: '46%', width: '220vmax', height: '220vmax', margin: '-110vmax 0 0 -110vmax' }}>
        <div
          className="size-full animate-[spin_120s_linear_infinite] opacity-70 mix-blend-screen"
          style={{ background: 'conic-gradient(from 0deg, transparent 0 8%, rgba(255,255,255,0.10) 10%, transparent 14% 30%, rgba(255,255,255,0.07) 33%, transparent 38% 60%, rgba(255,255,255,0.09) 63%, transparent 68%)' }}
        />
      </div>
    </>
  );
}

/** Arte do portfólio (recorte transparente). O GSAP anima o filho [data-art]; o pai só posiciona. */
function Art({ s, pose, className }: { s: CinemaScene & { art: NonNullable<CinemaScene['art']> }; pose: ArtPose; className: string }) {
  return (
    <div className={`absolute ${className}`} style={{ right: pose.right, bottom: pose.bottom, height: pose.height, aspectRatio: '916 / 880' }}>
      <div className="absolute inset-x-[10%] bottom-[1%] h-[7%] rounded-full bg-black/55 blur-xl" aria-hidden="true" />
      <div data-art data-rot={pose.rotate} className="absolute inset-0 drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)]" style={{ transform: `rotate(${pose.rotate}deg)` }}>
        <Image src={s.art.src} alt={className.includes('md:hidden') ? '' : s.art.alt} fill sizes="(max-width: 768px) 60vw, 50vw" draggable={false} className="select-none object-contain" />
      </div>
    </div>
  );
}

/** Tudo que forma o "plano" de uma cena: foto OU fundo + arte. */
function Plate({ s }: { s: CinemaScene }) {
  if (s.videoGroup) {
    return (
      <div className="absolute inset-0 grid grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1">
        {s.videoGroup.map((character) => (
          <div key={character.src} className="relative min-h-0 min-w-0 overflow-hidden border-b border-bone/15 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
            <Image src={character.poster} alt={character.alt} fill sizes="(max-width: 767px) 100vw, 33vw" quality={80} draggable={false} className="select-none object-cover" />
          </div>
        ))}
      </div>
    );
  }
  if (s.art) {
    const withArt = s as CinemaScene & { art: NonNullable<CinemaScene['art']> };
    return (
      <>
        <Backdrop s={s} />
        <Art s={withArt} pose={s.art.desktop} className="hidden md:block" />
        <Art s={withArt} pose={s.art.mobile} className="md:hidden" />
      </>
    );
  }
  if (s.image) {
    const withImage = s as CinemaScene & { image: NonNullable<CinemaScene['image']> };
    if (!s.image.positionMobile || s.image.positionMobile === s.image.position) {
      return <div className="absolute inset-0"><Photo s={withImage} /></div>;
    }
    return (
      <>
        <div className="absolute inset-0 md:hidden"><Photo s={withImage} mobile /></div>
        <div className="absolute inset-0 hidden md:block"><Photo s={withImage} /></div>
      </>
    );
  }
  return <Backdrop s={s} />;
}

/** Tom de cor + escurecimento para o título ficar legível em qualquer foto. */
function Grade({ s }: { s: CinemaScene }) {
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-night/45" />
      <div className="absolute inset-0 mix-blend-soft-light" style={{ background: `linear-gradient(to top, ${accent(s)}, transparent 70%)`, opacity: 0.55 }} />
    </>
  );
}

export default function Cinematic() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!root.current || reduced) return;
    const ctx = createCinematic(root.current);
    return () => ctx.revert();
  }, [reduced]);

  // Movimento reduzido: cenas empilhadas, sem pin nem scrub.
  if (reduced) {
    return (
      // Seção: expedição cinematográfica sem animação de rolagem.
      <section id="expedicao" aria-label="Expedição Tio Panda">
        {cinemaScenes.map((s) => (
          <div key={s.id} className="relative flex min-h-[85svh] items-end overflow-hidden">
            <Plate s={s} /><Grade s={s} />
            <div className="relative z-10 mx-auto w-full max-w-[var(--max-w)] px-6 pb-16">
              <p className="border-l-[3px] pl-3 text-xs font-semibold uppercase tracking-[0.3em] text-bone" style={{ borderColor: accent(s) }}>{s.kicker}</p>
              <h2 className={`mt-3 ${titleClass(s)}`}>{s.lines.join(' ')}</h2>
              {s.body && <p className="mt-5 max-w-xl text-lg text-bone/85">{s.body}</p>}
              {s.cta && <a href={whatsappLink()} className="mt-8 inline-block rounded-full bg-amber px-8 py-4 font-semibold text-night">Montar minha programação</a>}
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    // Seção: expedição cinematográfica interativa.
    <section ref={root} id="expedicao" aria-label="Expedição Tio Panda" className="relative" style={{ height: `${N * 85 + 100}svh` }}>
      <div className="sticky top-0 h-svh overflow-hidden bg-night">
        {cinemaScenes.map((s, i) => (
          <div key={s.id} data-plate className="absolute inset-0" style={i === 0 ? undefined : { visibility: 'hidden', opacity: 0 }}>
            <div data-plate-inner className="absolute inset-0 will-change-transform">
              <Plate s={s} />
              {s.video && (s.video.webm || s.video.mp4) && (
                <video
                  muted playsInline loop={s.video.loop} preload={s.video.loop ? 'metadata' : 'auto'}
                  data-loop-video={s.video.loop ? '' : undefined}
                  poster={s.art?.src ?? s.image?.src} aria-hidden="true" tabIndex={-1}
                  className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${s.video.loop ? 'opacity-100' : 'opacity-0'}`}
                  onLoadedData={(e) => { e.currentTarget.style.opacity = '1'; }}
                >
                  {s.video.webm && <source src={s.video.webm} type="video/webm" />}
                  {s.video.mp4 && <source src={s.video.mp4} type="video/mp4" />}
                </video>
              )}
              {s.videoGroup && (
                <div className="absolute inset-0 grid grid-cols-1 grid-rows-3 md:grid-cols-3 md:grid-rows-1">
                  {s.videoGroup.map((character) => (
                    <div key={character.src} className="relative min-h-0 min-w-0 overflow-hidden border-b border-bone/15 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                      <video
                        src={character.src} poster={character.poster} muted playsInline loop preload="metadata"
                        data-loop-video="" aria-hidden="true" tabIndex={-1}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <Grade s={s} />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(7,18,12,0.55)_100%)]" />

        {cinemaScenes.map((s, i) => (
          <div key={s.id} data-copy className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-[13svh] md:pb-[15svh]">
            <div className="mx-auto max-w-[var(--max-w)]">
              <p className="overflow-hidden text-xs font-semibold uppercase tracking-[0.3em] text-bone [text-shadow:0_1px_14px_rgba(0,0,0,0.7)] md:text-sm">
                {/* o traço de cor fica no span animado: some junto com o rótulo nas cenas inativas */}
                <span data-line className="block border-l-[3px] pl-3" style={{ borderColor: accent(s), ...hiddenFrom(i) }}>{s.kicker}</span>
              </p>
              <h2 className={`mt-3 ${titleClass(s)}`}>
                {s.lines.map((l) => (
                  <span key={l} className="-mt-[0.14em] block overflow-hidden pb-[0.06em] pt-[0.14em]"><span data-line className="block" style={hiddenFrom(i)}>{l}</span></span>
                ))}
              </h2>
              {s.body && (
                <p className="mt-6 max-w-xl overflow-hidden text-base text-bone/85 md:text-lg">
                  <span data-line className="block" style={hiddenFrom(i)}>{s.body}</span>
                </p>
              )}
              {s.cta && (
                <div data-line className="mt-8" style={hiddenFrom(i)}>
                  <a href={whatsappLink()} className="pointer-events-auto inline-block rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
                    Montar minha programação
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="pointer-events-none absolute inset-x-0 bottom-[5svh] z-10 px-6">
          <div className="mx-auto flex max-w-[var(--max-w)] items-center justify-between text-xs uppercase tracking-[0.3em] text-bone/70">
            <span data-hint className="inline-flex items-center gap-2 transition-opacity">Role <ArrowDown className="size-4" aria-hidden /></span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 z-10 h-[3px] w-full bg-bone/10">
          <div data-bar className="h-full origin-left" style={{ background: 'var(--accent, var(--c-amber))', transform: 'scaleX(0)' }} />
        </div>
      </div>
    </section>
  );
}
