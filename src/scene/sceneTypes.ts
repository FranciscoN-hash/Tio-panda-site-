export type SceneKey = 'home' | 'cinema' | 'sobre' | 'missoes' | 'servicos' | 'processo' | 'contato';
export type RGB = [number, number, number];

/** Pose do personagem: x/y em coordenadas normalizadas da tela (-1..1), h em unidades de mundo. */
export interface CharacterPose { x: number; y: number; h: number; rotY: number; opacity: number }

/** Valores efetivos da cena (alvo e atual). Tudo que a cena 3D lê vem daqui. */
export interface SceneValues {
  cam: { x: number; y: number; z: number; fov: number };
  key: { color: RGB; intensity: number };
  rim: { color: RGB; intensity: number };
  ambient: number;
  particles: { color: RGB; opacity: number; speed: number; spread: number };
  char: CharacterPose;
}

/** Estado visual declarativo de uma seção. O personagem tem pose para desktop e para mobile (vertical). */
export interface SceneState extends Omit<SceneValues, 'char'> { desktop: CharacterPose; mobile: CharacterPose }
