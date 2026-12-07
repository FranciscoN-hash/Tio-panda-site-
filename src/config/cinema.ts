import { missions } from './missions';

/** Posição da arte na cena (valores CSS). Desktop: ancorada à direita; celular: acima do texto. */
export interface ArtPose { right: string; bottom: string; height: string; rotate: number }

export interface CinemaScene {
  id: string;
  kicker: string;
  /** Linhas do título gigante (cada linha entra mascarada). */
  lines: string[];
  body?: string;
  /** Cor de acento da cena (barra de progresso, kicker, fundo e tom da imagem). */
  color?: string;
  /**
   * Imagem da cena. Use UMA das duas:
   *  - `art`: arte do portfólio (ex.: mascote) com recorte transparente, sobre um fundo gerado com a cor da cena;
   *  - `image`: foto em tela cheia (object-cover).
   */
  art?: { src: string; alt: string; desktop: ArtPose; mobile: ArtPose };
  image?: { src: string; alt: string; /** object-position no desktop */ position: string; /** no celular (vertical) */ positionMobile?: string };
  /**
   * Vídeo opcional da cena. Sem loop, o scroll controla o frame; com loop, ele toca enquanto a cena está ativa.
   * Ver docs/CINEMA.md para gerar e codificar o vídeo.
   */
  video?: { mp4?: string; webm?: string; loop?: boolean };
  videoGroup?: { src: string; poster: string; alt: string }[];
  cta?: boolean;
}

const MASCOT = '/images/brand/panda-mascote.webp';
const ALT = 'Tio Panda, mascote explorador de chapéu verde e colete, com uma prancheta na mão';

// Textos: frases da marca e leads das missões (config/missions.ts). Sem promessas novas.
// A abertura usa a imagem fornecida pelo cliente; as missões mantêm a arte do mascote como poster.
export const cinemaScenes: CinemaScene[] = [
  {
    id: 'conhecimento', kicker: 'Projeto Tio Panda', lines: ['O conhecimento', 'certo muda a', 'forma de agir.'], body: 'Segurança · Saúde · Meio Ambiente',
    image: { src: '/images/characters/panda-expedicao.jpg', alt: 'Tio Panda acenando em uma floresta', position: 'center', positionMobile: 'center' },
  },
  {
    id: 'proteger', kicker: 'Missão', lines: ['Proteger.'], body: missions[0].lead, color: 'var(--c-protect)',
    art: { src: MASCOT, alt: ALT, desktop: { right: '10vw', bottom: '2svh', height: '88svh', rotate: -4 }, mobile: { right: '2vw', bottom: '36svh', height: '42svh', rotate: -4 } },
    video: { mp4: '/videos/hero-panda.mp4', loop: true },
  },
  {
    id: 'prevenir', kicker: 'Missão', lines: ['Prevenir.'], body: missions[1].lead, color: 'var(--c-prevent)',
    image: { src: '/images/characters/tst-poster.jpg', alt: 'Tio Panda como técnico de segurança do trabalho', position: 'center', positionMobile: 'center' },
    video: { mp4: '/videos/panda-tst.mp4', loop: true },
  },
  {
    id: 'salvar', kicker: 'Missão', lines: ['Salvar.'], body: missions[2].lead, color: 'var(--c-save)',
    image: { src: '/images/characters/socorrista-poster.jpg', alt: 'Tio Panda socorrista', position: 'center', positionMobile: 'center' },
    video: { mp4: '/videos/panda-socorrista.mp4', loop: true },
  },
  {
    id: 'educacao', kicker: 'Vamos juntos', lines: ['Educação', 'que protege.'], body: 'Conteúdo que vira atitude.', cta: true,
    videoGroup: [
      { src: '/videos/hero-panda.mp4', poster: MASCOT, alt: ALT },
      { src: '/videos/panda-tst.mp4', poster: '/images/characters/tst-poster.jpg', alt: 'Tio Panda técnico de segurança do trabalho' },
      { src: '/videos/panda-socorrista.mp4', poster: '/images/characters/socorrista-poster.jpg', alt: 'Tio Panda socorrista' },
    ],
  },
];
