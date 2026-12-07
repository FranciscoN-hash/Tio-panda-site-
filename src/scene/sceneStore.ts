import { gsap } from 'gsap';
import { STATES } from './sceneStates';
import { copyValues, resolveState } from './sceneMath';
import type { SceneKey, SceneValues } from './sceneTypes';

export type SceneMode = 'pending' | 'webgl' | 'fallback';
type Listener = () => void;

/**
 * Estado único e mutável da cena (lido a cada frame pelo R3F, sem re-render do React).
 *  - target: calculado pelo scroll (sceneScroll.ts)
 *  - current: valor suavizado, usado por câmera, luzes, partículas e personagem
 * Só o `mode` é reativo (useSyncExternalStore) porque muda o HTML (hero).
 */
class SceneStore {
  mode: SceneMode = 'pending';
  activeKey: SceneKey = 'home';
  portrait = false;
  target: SceneValues = resolveState(STATES.home, false);
  current: SceneValues = resolveState(STATES.home, false);
  pointer = { x: 0, y: 0 };
  pointerSmooth = { x: 0, y: 0 };
  greet = { y: 0, rotX: 0, rotY: 0, scale: 1 };
  intro = { value: 0 };
  charOpacity = 0;
  /** true quando o GLB tem clipe de aceno: a saudação vira o clipe, e não o movimento do corpo todo. */
  hasWaveClip = false;

  private modeListeners = new Set<Listener>();
  private greetListeners = new Set<Listener>();
  private greeting: gsap.core.Timeline | null = null;

  subscribe = (l: Listener) => { this.modeListeners.add(l); return () => { this.modeListeners.delete(l); }; };
  getMode = (): SceneMode => this.mode;
  setMode(m: SceneMode) { if (this.mode === m) return; this.mode = m; this.modeListeners.forEach((l) => l()); }

  /** Sem transição: usado no primeiro cálculo (ex.: abrir direto em /#missoes). */
  snap() { copyValues(this.current, this.target); }

  onGreeting(l: Listener) { this.greetListeners.add(l); return () => { this.greetListeners.delete(l); }; }
  isGreeting() { return Boolean(this.greeting?.isActive()); }

  /**
   * Saudação. Com GLB rigado, dispara o clipe de aceno. Sem GLB (arte 2.5D), faz um gesto do corpo inteiro
   * (vira para o visitante, pulinho e reverência). Não finge braço articulado numa imagem estática.
   */
  playGreeting() {
    if (this.isGreeting()) return;
    this.greetListeners.forEach((l) => l());
    if (this.hasWaveClip) return;
    const g = this.greet;
    this.greeting = gsap.timeline({ onComplete: () => { this.greeting = null; } })
      .to(g, { y: 0.05, scale: 1.035, rotY: -this.current.char.rotY, duration: 0.28, ease: 'power2.out' })
      .to(g, { rotX: 0.1, duration: 0.22, ease: 'sine.inOut' })
      .to(g, { rotX: -0.02, duration: 0.2, ease: 'sine.inOut' })
      .to(g, { y: 0, scale: 1, rotX: 0, rotY: 0, duration: 0.8, ease: 'elastic.out(1, 0.55)' });
  }
}

export const sceneStore = new SceneStore();
