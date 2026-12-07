// Só entram na página as perguntas com resposta (a !== null). As demais aguardam confirmação do cliente (docs/CONTEUDO.md).
export interface FaqItem { q: string; a: string | null }

export const faq: FaqItem[] = [
  {
    q: 'Como funciona o orçamento?',
    a: 'Cada ação é montada sob medida: grupos e turnos, duração, presença do personagem, temas e público (adulto, infantil ou misto) podem ser ajustados. Conte o que você precisa pelo WhatsApp.',
  },
  { q: 'Para quem são as ações?', a: 'Empresas, SIPATs, escolas, condomínios, instituições e eventos.' },
  {
    q: 'Quais temas vocês trabalham?',
    a: 'Três missões: Proteger (fauna, zoonoses, sustentabilidade), Prevenir (segurança do trabalho, NRs, DDS e SIPAT) e Salvar (primeiros socorros e resposta inicial a emergências).',
  },
  // Pendentes (sem resposta oficial ainda):
  { q: 'Os animais vivos oferecem risco?', a: null },
  { q: 'Há certificado?', a: null },
  { q: 'Quais os valores?', a: null },
  { q: 'Vocês se deslocam? Quais regiões atendem?', a: null },
];
