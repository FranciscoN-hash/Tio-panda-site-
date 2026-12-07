'use client';
import { useEffect, useState } from 'react';
import { log } from '@/lib/logger';
import { PANDA_GLB } from '@/scene/assets';

export type PandaModelKind = 'checking' | 'glb' | 'plane';
const GLB_ENABLED = process.env.NEXT_PUBLIC_PANDA_GLB === 'true';

/**
 * Qual versão do personagem usar na cena: "glb" (modelo rigado, quando habilitado e existente)
 * ou "plane" (arte oficial em plano 2.5D). O GLB só é buscado se NEXT_PUBLIC_PANDA_GLB=true (evita 404 no console).
 */
export function usePandaModel(): PandaModelKind {
  const [kind, setKind] = useState<PandaModelKind>(GLB_ENABLED ? 'checking' : 'plane');
  useEffect(() => {
    if (!GLB_ENABLED) return;
    const ctrl = new AbortController();
    fetch(PANDA_GLB, { method: 'HEAD', signal: ctrl.signal })
      .then((r) => { setKind(r.ok ? 'glb' : 'plane'); log.info('panda', r.ok ? 'GLB encontrado' : 'GLB ausente, usando arte 2.5D'); })
      .catch((err: unknown) => {
        if ((err as Error).name !== 'AbortError') { log.warn('panda', 'falha ao checar GLB', err); setKind('plane'); }
      });
    return () => ctrl.abort();
  }, []);
  return kind;
}
