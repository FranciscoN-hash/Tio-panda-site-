import type { Mission } from '@/types/content';

// Conteúdo literal do portfólio (p.2–7). Não acrescentar promessas.
export const missions: Mission[] = [
  {
    id: 'proteger', verb: 'Proteger', color: 'var(--c-protect)',
    image: { src: '/images/characters/panda-expedicao.jpg', alt: 'Tio Panda explorador acenando em uma floresta' },
    lead: 'Fauna, zoonoses, resíduos, sustentabilidade e convivência segura com o ambiente.',
    topics: ['Animais peçonhentos', 'Zoonoses', 'Animais sinantrópicos', 'Emergências com abelhas', 'Coleta seletiva e consumo consciente', 'Consultoria e vistoria de fauna'],
  },
  {
    id: 'prevenir', verb: 'Prevenir', color: 'var(--c-prevent)',
    image: { src: '/images/characters/tst-poster.jpg', alt: 'Tio Panda técnico de segurança do trabalho' },
    lead: 'Segurança do trabalho, percepção de risco, comportamento seguro e prevenção de acidentes.',
    topics: ['NR 5, 6, 7, 11, 12, 18, 20, 23', 'NR 31, 32, 33, 35, 36', 'DDS e SIPAT', 'Treinamentos operacionais', 'Procedimentos seguros de trabalho'],
  },
  {
    id: 'salvar', verb: 'Salvar', color: 'var(--c-save)',
    image: { src: '/images/characters/socorrista-poster.jpg', alt: 'Tio Panda socorrista' },
    lead: 'Primeiros socorros, resposta inicial e condutas corretas diante de emergências.',
    topics: ['Parada cardiorrespiratória e RCP', 'Engasgo em adultos e crianças', 'Quedas, queimaduras e ferimentos', 'Hemorragias', 'Mal súbito e convulsões'],
  },
];
