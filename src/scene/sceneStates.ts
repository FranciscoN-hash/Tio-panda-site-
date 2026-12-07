import type { RGB, SceneKey, SceneState } from './sceneTypes';

const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Mesma ordem de config/missions.ts: proteger, prevenir, salvar. */
export const MISSION_COLORS: RGB[] = [hex('#6fcf2c'), hex('#2f80ed'), hex('#e5383b')];

/**
 * Estados visuais por seção. Para ajustar a "direção de cena", edite apenas este arquivo.
 * cam: câmera (z = distância, fov = abertura) · key: luz quente principal · rim: luz de contorno
 * particles: vaga-lumes · desktop/mobile: onde o Tio Panda fica na tela.
 */
export const STATES: Record<SceneKey, SceneState> = {
  home: {
    cam: { x: 0, y: 0, z: 6, fov: 38 },
    key: { color: hex('#ffd98a'), intensity: 2.4 }, rim: { color: hex('#6fcf2c'), intensity: 1.6 }, ambient: 0.8,
    particles: { color: hex('#f5b942'), opacity: 0.85, speed: 1, spread: 1 },
    desktop: { x: 0.46, y: -0.06, h: 3.2, rotY: -0.1, opacity: 0 },
    mobile: { x: 0, y: -0.6, h: 1.4, rotY: 0, opacity: 0 },
  },
  cinema: {
    cam: { x: 0, y: 0, z: 6.6, fov: 38 },
    key: { color: hex('#ffe2b0'), intensity: 1.2 }, rim: { color: hex('#6fcf2c'), intensity: 0.8 }, ambient: 0.8,
    particles: { color: hex('#f5b942'), opacity: 0.15, speed: 0.3, spread: 1 },
    desktop: { x: 0.46, y: -0.06, h: 3.2, rotY: -0.1, opacity: 0 },
    mobile: { x: 0, y: -0.6, h: 1.4, rotY: 0, opacity: 0 },
  },
  sobre: {
    cam: { x: -0.35, y: 0.1, z: 5.2, fov: 36 },
    key: { color: hex('#d8ffb0'), intensity: 2.0 }, rim: { color: hex('#6fcf2c'), intensity: 2.0 }, ambient: 0.9,
    particles: { color: hex('#b9f27a'), opacity: 0.9, speed: 0.8, spread: 1.1 },
    desktop: { x: 0.44, y: -0.04, h: 3.3, rotY: 0.22, opacity: 0 },
    mobile: { x: 0, y: -0.6, h: 1.4, rotY: 0.1, opacity: 0 },
  },
  missoes: {
    cam: { x: 0.25, y: 0, z: 7.4, fov: 40 },
    key: { color: hex('#fff3d0'), intensity: 1.6 }, rim: { color: hex('#6fcf2c'), intensity: 1.8 }, ambient: 0.7,
    particles: { color: hex('#f5b942'), opacity: 0.7, speed: 0.9, spread: 1.25 },
    desktop: { x: 0.86, y: -0.24, h: 2.4, rotY: -0.28, opacity: 0 },
    mobile: { x: 0.55, y: -0.55, h: 1.3, rotY: -0.2, opacity: 0 },
  },
  servicos: {
    cam: { x: -0.2, y: 0.15, z: 6.6, fov: 38 },
    key: { color: hex('#ffe2b0'), intensity: 1.9 }, rim: { color: hex('#f59e0b'), intensity: 1.4 }, ambient: 0.8,
    particles: { color: hex('#f5b942'), opacity: 0.75, speed: 0.8, spread: 1.1 },
    desktop: { x: 0.86, y: -0.2, h: 2.5, rotY: -0.35, opacity: 0 },
    mobile: { x: 0.55, y: -0.55, h: 1.3, rotY: -0.2, opacity: 0 },
  },
  processo: {
    cam: { x: 0, y: 0.2, z: 7.2, fov: 36 },
    key: { color: hex('#fff3d0'), intensity: 1.6 }, rim: { color: hex('#2f80ed'), intensity: 1.2 }, ambient: 0.8,
    particles: { color: hex('#9fd0ff'), opacity: 0.6, speed: 0.7, spread: 1.2 },
    desktop: { x: 0.86, y: -0.16, h: 2.4, rotY: -0.3, opacity: 0 },
    mobile: { x: 0.55, y: -0.55, h: 1.3, rotY: -0.2, opacity: 0 },
  },
  contato: {
    cam: { x: 0, y: 0, z: 6.6, fov: 38 },
    key: { color: hex('#ffe2b0'), intensity: 1.3 }, rim: { color: hex('#6fcf2c'), intensity: 0.8 }, ambient: 1,
    particles: { color: hex('#f5b942'), opacity: 0.3, speed: 0.35, spread: 1 },
    desktop: { x: 0.64, y: -0.3, h: 2.3, rotY: -0.12, opacity: 0 },
    mobile: { x: 0, y: -0.62, h: 1.1, rotY: 0, opacity: 0 },
  },
};

/**
 * id da seção no HTML -> estado de cena. Seções sem elemento correspondente são ignoradas em tempo de execução.
 */
export const SECTION_SCENE: Record<string, SceneKey> = {
  topo: 'home', home: 'home',
  expedicao: 'cinema',
  sobre: 'sobre',
  missoes: 'missoes',
  servicos: 'servicos', formatos: 'servicos',
  processo: 'processo',
  treinamento: 'processo',
  faq: 'servicos',
  contato: 'contato',
};
