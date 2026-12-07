import { gsap } from 'gsap';

export interface PandaRig {
  figure: HTMLElement;
  bubble: HTMLElement;
  shadow: HTMLElement;
}

/** Interações do panda (modo cutout): olhar para o cursor, respirar, cumprimentar. Retorna cleanup. */
export function createPandaInteractions({ figure, bubble, shadow }: PandaRig, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    // balão de boas-vindas sempre aparece (texto), mesmo com reduced motion
    const hello = gsap.timeline({ delay: 1.1 });
    hello.fromTo(bubble, { opacity: 0, y: 10, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(2)' })
      .to(bubble, { opacity: 0, y: -6, duration: 0.5, delay: 3.2 });
    if (reduced) return;

    // respiração
    gsap.to(figure, { y: -10, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to(shadow, { scaleX: 0.92, opacity: 0.8, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }, figure);

  if (reduced) return () => ctx.revert();

  const rotY = gsap.quickTo(figure, 'rotationY', { duration: 0.8, ease: 'power3.out' });
  const rotX = gsap.quickTo(figure, 'rotationX', { duration: 0.8, ease: 'power3.out' });
  const onMove = (e: PointerEvent) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    rotY(-nx * 16);
    rotX(ny * 9);
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  // cumprimento: inclina de um lado a outro (aceno corporal) + balão
  let greeting: gsap.core.Timeline | null = null;
  const greet = () => {
    if (greeting?.isActive()) return;
    greeting = gsap.timeline();
    greeting
      .to(figure, { rotationZ: 7, scale: 1.04, duration: 0.18, ease: 'power2.out' })
      .to(figure, { rotationZ: -7, duration: 0.3, ease: 'sine.inOut' })
      .to(figure, { rotationZ: 5, duration: 0.3, ease: 'sine.inOut' })
      .to(figure, { rotationZ: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    gsap.timeline().to(bubble, { opacity: 1, y: 0, scale: 1, duration: 0.25 }).to(bubble, { opacity: 0, duration: 0.4, delay: 1.6 });
  };
  figure.addEventListener('pointerenter', greet);
  figure.addEventListener('click', greet);

  return () => {
    window.removeEventListener('pointermove', onMove);
    figure.removeEventListener('pointerenter', greet);
    figure.removeEventListener('click', greet);
    greeting?.kill();
    ctx.revert();
  };
}
