import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cinemaScenes } from '@/config/cinema';

gsap.registerPlugin(ScrollTrigger);

/**
 * Sequência cinematográfica: uma única timeline (1 unidade por cena) ligada ao scroll (scrub).
 * Por cena: a imagem entra em fusão com zoom lento, o título sobe linha a linha (máscara) e sai antes da próxima.
 * Se a cena tiver vídeo, o scroll controla o frame do vídeo.
 */
export function createCinematic(root: HTMLElement) {
  return gsap.context(() => {
    const N = cinemaScenes.length;
    const plates = gsap.utils.toArray<HTMLElement>('[data-plate]', root);
    const copies = gsap.utils.toArray<HTMLElement>('[data-copy]', root);
    const bar = root.querySelector<HTMLElement>('[data-bar]');
    const hint = root.querySelector<HTMLElement>('[data-hint]');

    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    plates.forEach((plate, i) => {
      const inner = plate.querySelector<HTMLElement>('[data-plate-inner]');
      const video = plate.querySelector<HTMLVideoElement>('video:not([data-loop-video])');
      const arts = plate.querySelectorAll<HTMLElement>('[data-art]');
      const lines = copies[i].querySelectorAll<HTMLElement>('[data-line]');
      const start = Math.max(0, i - 0.3);

      if (i > 0) tl.fromTo(plate, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power1.inOut' }, i - 0.3);
      if (i < N - 1) tl.to(plate, { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, i + 0.7);
      if (inner) tl.fromTo(inner, { scale: i === 0 ? 1.06 : 1.16, yPercent: 2 }, { scale: 1, yPercent: -2, duration: i === 0 ? 1 : 1.3 }, start);

      // A arte se move em outra velocidade que o fundo (paralaxe), com leve giro: dá profundidade e "câmera".
      arts.forEach((art) => {
        const rot = Number(art.dataset.rot ?? 0);
        tl.fromTo(art, { yPercent: 5, scale: i === 0 ? 0.97 : 0.93, rotation: rot - 2 }, { yPercent: -4, scale: 1.05, rotation: rot + 2, duration: i === 0 ? 1 : 1.3 }, start);
      });

      if (video) {
        const p = { t: 0 };
        tl.fromTo(p, { t: 0 }, {
          t: 1, duration: 1.3,
          onUpdate: () => {
            if (!video.duration) return;
            const target = p.t * video.duration;
            if (Math.abs(video.currentTime - target) > 0.03) video.currentTime = target;
          },
        }, start);
      }

      if (i > 0) tl.fromTo(lines, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.22, stagger: 0.04, ease: 'power3.out' }, i - 0.08);
      if (i < N - 1) tl.to(lines, { yPercent: -110, autoAlpha: 0, duration: 0.2, stagger: 0.03, ease: 'power2.in' }, i + 0.66);
    });
    tl.to({}, { duration: 0 }, N); // garante duração total = N cenas

    let current = -1;
    ScrollTrigger.create({
      trigger: root, start: 'top top', end: 'bottom bottom', animation: tl, scrub: 0.8,
      onUpdate: (self) => {
        const idx = Math.min(N - 1, Math.max(0, Math.floor(self.progress * N + 0.35)));
        if (idx !== current) {
          current = idx;
          root.style.setProperty('--accent', cinemaScenes[idx].color ?? 'var(--c-amber)');
        }
        plates.forEach((plate, plateIndex) => {
          plate.querySelectorAll<HTMLVideoElement>('video[data-loop-video]').forEach((loopVideo) => {
            if (plateIndex === idx) {
              if (loopVideo.paused) {
                void loopVideo.play().catch((error: unknown) => {
                  if (error instanceof DOMException && error.name === 'AbortError') return;
                  console.error('[tio-panda:cinema] falha ao reproduzir vídeo em loop', error);
                });
              }
            } else {
              loopVideo.pause();
            }
          });
        });
        if (bar) bar.style.transform = `scaleX(${self.progress})`;
        if (hint) hint.style.opacity = self.progress < 0.04 ? '1' : '0';
      },
    });
  }, root);
}
