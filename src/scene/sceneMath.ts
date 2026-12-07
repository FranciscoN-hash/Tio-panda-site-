import type { CharacterPose, RGB, SceneState, SceneValues } from './sceneTypes';

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smootherstep = (x: number) => { const t = clamp01(x); return t * t * t * (t * (t * 6 - 15) + 10); };
/** Amortecimento independente de framerate (mesma ideia de MathUtils.damp, sem importar three). */
export const damp = (a: number, b: number, lambda: number, dt: number) => lerp(a, b, 1 - Math.exp(-lambda * dt));

export const lerpRGB = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const lerpPose = (a: CharacterPose, b: CharacterPose, t: number): CharacterPose => ({
  x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), h: lerp(a.h, b.h, t), rotY: lerp(a.rotY, b.rotY, t), opacity: lerp(a.opacity, b.opacity, t),
});

export function blendStates(a: SceneState, b: SceneState, t: number, portrait: boolean): SceneValues {
  const pa = portrait ? a.mobile : a.desktop;
  const pb = portrait ? b.mobile : b.desktop;
  return {
    cam: { x: lerp(a.cam.x, b.cam.x, t), y: lerp(a.cam.y, b.cam.y, t), z: lerp(a.cam.z, b.cam.z, t), fov: lerp(a.cam.fov, b.cam.fov, t) },
    key: { color: lerpRGB(a.key.color, b.key.color, t), intensity: lerp(a.key.intensity, b.key.intensity, t) },
    rim: { color: lerpRGB(a.rim.color, b.rim.color, t), intensity: lerp(a.rim.intensity, b.rim.intensity, t) },
    ambient: lerp(a.ambient, b.ambient, t),
    particles: {
      color: lerpRGB(a.particles.color, b.particles.color, t), opacity: lerp(a.particles.opacity, b.particles.opacity, t),
      speed: lerp(a.particles.speed, b.particles.speed, t), spread: lerp(a.particles.spread, b.particles.spread, t),
    },
    char: lerpPose(pa, pb, t),
  };
}

export const resolveState = (s: SceneState, portrait: boolean): SceneValues => blendStates(s, s, 0, portrait);

const dampRGB = (c: RGB, t: RGB, l: number, dt: number) => { c[0] = damp(c[0], t[0], l, dt); c[1] = damp(c[1], t[1], l, dt); c[2] = damp(c[2], t[2], l, dt); };

/** Aproxima `cur` de `tgt` com inércia. Muta `cur` (sem alocação por frame). */
export function dampValues(cur: SceneValues, tgt: SceneValues, dt: number, l = 3.2): void {
  cur.cam.x = damp(cur.cam.x, tgt.cam.x, l, dt); cur.cam.y = damp(cur.cam.y, tgt.cam.y, l, dt);
  cur.cam.z = damp(cur.cam.z, tgt.cam.z, l, dt); cur.cam.fov = damp(cur.cam.fov, tgt.cam.fov, l, dt);
  dampRGB(cur.key.color, tgt.key.color, l, dt); cur.key.intensity = damp(cur.key.intensity, tgt.key.intensity, l, dt);
  dampRGB(cur.rim.color, tgt.rim.color, l, dt); cur.rim.intensity = damp(cur.rim.intensity, tgt.rim.intensity, l, dt);
  cur.ambient = damp(cur.ambient, tgt.ambient, l, dt);
  dampRGB(cur.particles.color, tgt.particles.color, l, dt);
  cur.particles.opacity = damp(cur.particles.opacity, tgt.particles.opacity, l, dt);
  cur.particles.speed = damp(cur.particles.speed, tgt.particles.speed, l, dt);
  cur.particles.spread = damp(cur.particles.spread, tgt.particles.spread, l, dt);
  for (const k of ['x', 'y', 'h', 'rotY', 'opacity'] as const) cur.char[k] = damp(cur.char[k], tgt.char[k], l, dt);
}

export function copyValues(dst: SceneValues, src: SceneValues): void {
  dst.cam = { ...src.cam };
  dst.key = { color: [...src.key.color], intensity: src.key.intensity };
  dst.rim = { color: [...src.rim.color], intensity: src.rim.intensity };
  dst.ambient = src.ambient;
  dst.particles = { ...src.particles, color: [...src.particles.color] };
  dst.char = { ...src.char };
}
