import { gsap } from 'gsap';

export function createMissionReveals(root: HTMLElement, reduced: boolean): gsap.Context {
  return gsap.context(() => {
    if (reduced) return;
    gsap.utils.toArray<HTMLElement>('[data-mission]').forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll('[data-reveal]'),
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 70%', once: true } },
      );
      gsap.fromTo(el.querySelector('[data-bar]'), { scaleX: 0 }, {
        scaleX: 1, ease: 'none', transformOrigin: 'left center',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 30%', scrub: true },
      });
    });
  }, root);
}
