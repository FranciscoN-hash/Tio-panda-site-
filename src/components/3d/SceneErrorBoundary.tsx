'use client';
import { Component, type ReactNode } from 'react';
import { log } from '@/lib/logger';
import { sceneStore } from '@/scene/sceneStore';

/** Qualquer falha dentro da cena 3D derruba só a cena: o site volta ao modo fallback e continua utilizável. */
export default class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) {
    log.error('scene', 'falha na cena 3D, usando fallback', error);
    sceneStore.setMode('fallback');
  }
  render() { return this.state.failed ? null : this.props.children; }
}
