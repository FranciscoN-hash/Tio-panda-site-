import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MISSION_COLORS, SECTION_SCENE, STATES } from './sceneStates';
import { blendStates, lerpRGB, smootherstep } from './sceneMath';
import { sceneStore } from './sceneStore';
import type { SceneKey } from './sceneTypes';

gsap.registerPlugin(ScrollTrigger);

interface Anchor { key: SceneKey; top: number }

/**
 * Liga o scroll ao estado da cena. Não cria outro Lenis: usa o ScrollTrigger, que já recebe `lenis.on('scroll')`
 * em SmoothScroll.tsx. Funciona também com rolagem nativa (reduced motion) e com âncoras (#missoes).
 * Retorna a função de limpeza.
 */
export function createSceneScroll(): () => void {
  let anchors: Anchor[] = [];
  let missionCenters: number[] = [];
  let first = true;

  const isPortrait = () => window.innerWidth < 768 || window.innerWidth / window.innerHeight < 0.95;

  const measure = () => {
    const y = window.scrollY;
    anchors = Object.keys(SECTION_SCENE).flatMap((id) => {
      const el = document.getElementById(id);
      return el ? [{ key: SECTION_SCENE[id], top: el.getBoundingClientRect().top + y }] : [];
    }).sort((a, b) => a.top - b.top);
    if (anchors.length) anchors[0] = { ...anchors[0], top: 0 };
    missionCenters = Array.from(document.querySelectorAll<HTMLElement>('[data-mission]')).map((el) => {
      const r = el.getBoundingClientRect();
      return r.top + y + r.height / 2;
    });
  };

  const apply = () => {
    if (!anchors.length) return;
    const pos = window.scrollY + window.innerHeight * 0.45;
    let i = 0;
    for (let k = 0; k < anchors.length; k++) if (pos >= anchors[k].top) i = k;
    const a = anchors[i];
    const b = anchors[i + 1];
    // A transição acontece no fim de cada seção; no começo ela "segura" o estado.
    const t = b ? smootherstep(((pos - a.top) / Math.max(1, b.top - a.top) - 0.6) / 0.4) : 0;
    const portrait = isPortrait();
    const v = blendStates(STATES[a.key], STATES[b ? b.key : a.key], t, portrait);

    // Missões: a luz de contorno acompanha a missão em foco (verde, azul, vermelho).
    const w = Math.min(1, (a.key === 'missoes' ? 1 - t : 0) + (b?.key === 'missoes' ? t : 0));
    if (w > 0 && missionCenters.length > 1) {
      const c = missionCenters;
      let m: number;
      if (pos <= c[0]) m = 0;
      else if (pos >= c[c.length - 1]) m = c.length - 1;
      else {
        let k = 0;
        while (k < c.length - 2 && pos > c[k + 1]) k++;
        m = k + (pos - c[k]) / (c[k + 1] - c[k]);
      }
      const lo = Math.floor(m);
      const col = (n: number) => MISSION_COLORS[Math.min(n, MISSION_COLORS.length - 1)];
      const mix = lerpRGB(col(lo), col(lo + 1), smootherstep(m - lo));
      v.rim.color = lerpRGB(v.rim.color, mix, w * 0.9);
      v.particles.color = lerpRGB(v.particles.color, mix, w * 0.45);
      v.rim.intensity += w * 0.4;
    }

    sceneStore.target = v;
    sceneStore.portrait = portrait;
    sceneStore.activeKey = t > 0.5 && b ? b.key : a.key;
    if (first) { sceneStore.snap(); first = false; }
  };

  const onRefresh = () => { measure(); apply(); };
  const onPointer = (e: PointerEvent) => {
    sceneStore.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
    sceneStore.pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  };

  measure();
  apply();
  const trigger = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: apply });
  ScrollTrigger.addEventListener('refresh', onRefresh);
  window.addEventListener('pointermove', onPointer, { passive: true });
  const late = window.setTimeout(onRefresh, 800); // fontes/imagens podem mudar a altura das seções

  return () => {
    window.clearTimeout(late);
    window.removeEventListener('pointermove', onPointer);
    ScrollTrigger.removeEventListener('refresh', onRefresh);
    trigger.kill();
  };
}
