'use client';
import { useSyncExternalStore } from 'react';
import { sceneStore, type SceneMode } from '@/scene/sceneStore';

/** 'pending' (antes de decidir) | 'webgl' (cena 3D global ativa) | 'fallback' (sem 3D). No servidor é sempre 'pending'. */
export function useSceneMode(): SceneMode {
  return useSyncExternalStore(sceneStore.subscribe, sceneStore.getMode, () => 'pending');
}
