'use client';
import { useEffect, useState } from 'react';
import type { GraphicsTier } from '@/types/content';
import { log } from '@/lib/logger';

export interface GraphicsInfo { tier: GraphicsTier; webgl: boolean; }

function hasWebGL(): boolean {
  const canvas = document.createElement('canvas');
  return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
}

/** Decide a qualidade do 3D: sem WebGL, poucos núcleos/pouca memória ou tela pequena => reduz. */
export function useGraphicsTier(): GraphicsInfo | null {
  const [info, setInfo] = useState<GraphicsInfo | null>(null);
  useEffect(() => {
    const webgl = hasWebGL();
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const mem = nav.deviceMemory ?? 4;
    const small = window.innerWidth < 768;
    const tier: GraphicsTier = !webgl || cores < 4 || mem < 4 ? 'low' : small ? 'medium' : 'high';
    log.info('gfx', { webgl, cores, mem, small, tier });
    setInfo({ tier, webgl });
  }, []);
  return info;
}
