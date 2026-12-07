import { gsap } from 'gsap';

/** Timeline de entrada do hero. Retorna o contexto para limpeza (ctx.revert()). */
export function createHeroIntro(root: HTMLElement, reduced: boolean): gsap.Context {
  return gsap.context(() => {
    if (reduced) {
      gsap.set('[data-hero]', { opacity: 1, y: 0, clipPath: 'none' });
      return;
    }
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('[data-hero="line"]', { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.14 }, 0.15)
      .fromTo('[data-hero="fade"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.7)
      .fromTo('[data-hero="portrait"]', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2, ease: 'power3.out' }, 0);

    gsap.to('[data-hero="portrait"]', {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    });
  }, root);
}
