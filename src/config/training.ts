// Treinamento em destaque. Para trocar de turma, edite só este arquivo (ver docs/CONTEUDO.md).
export interface TrainingClass {
  id: string;
  /** ISO com fuso. A seção descobre sozinha se a turma já passou. */
  start: string;
  end: string;
  dateLabel: string;
  timeLabel: string;
  /** Local ainda não confirmado: deixe undefined (a página mostra "a confirmar"). */
  location?: string;
  /** Marque true quando houver vagas abertas para esta turma. */
  open: boolean;
}

export const training = {
  name: 'Animais Peçonhentos',
  kicker: 'Treinamento presencial',
  hours: 6,
  topics: ['Identificação', 'Prevenção', 'Primeiros socorros', 'Manejo e resgate', 'Procedimentos e responsabilidades'],
  audience: 'Bombeiros civis, técnicos em segurança do trabalho, vigilantes, profissionais da saúde e interessados.',
  classes: [
    {
      id: '2026-11-20', start: '2026-11-20T13:00:00-03:00', end: '2026-11-20T19:00:00-03:00',
      dateLabel: '20 de novembro de 2026', timeLabel: '13h às 19h', open: false,
    },
  ] as TrainingClass[],
  partners: [
    { name: 'Projeto Bicharada', alt: 'Logo do Projeto Bicharada', logo: '/images/partners/projeto-bicharada.webp', width: 512, height: 562 },
    { name: 'Bombeiro Aprendiz', alt: 'Logo Bombeiro Aprendiz', logo: '/images/partners/bombeiro-aprendiz.webp', width: 272, height: 261 },
    { name: 'Dr. Caio H. Pereira', alt: 'Logo do médico-veterinário Dr. Caio H. Pereira', logo: '/images/partners/dr-caio-pereira.webp', width: 302, height: 242, note: 'Médico-veterinário · CRMV/SP 37621' },
    { name: 'Núcleo da Floresta CTAS', alt: 'Logo do Núcleo da Floresta CTAS', logo: '/images/partners/nucleo-da-floresta.webp', width: 522, height: 435 },
    { name: 'Pets Miudinhos', alt: 'Logo da Pets Miudinhos Pet Store', logo: '/images/partners/pets-miudinhos.webp', width: 150, height: 150 },
    { name: 'Antryon', alt: 'Logo da Antryon', logo: '/images/partners/antryon.webp', width: 600, height: 472, note: 'Parceira de desenvolvimento' },
  ],
};

/** Próxima turma que ainda não começou (ou undefined). Avaliado no cliente. */
export const nextClass = (now: number): TrainingClass | undefined =>
  training.classes.find((c) => new Date(c.start).getTime() > now);
