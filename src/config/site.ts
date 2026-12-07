// Somente dados presentes nos arquivos do cliente. Pendências: ver docs/PROJECT_ANALYSIS.md §7
export const siteConfig = {
  name: 'Tio Panda',
  tagline: 'Educação que protege',
  pillars: ['Segurança', 'Saúde', 'Meio Ambiente'],
  description:
    'Treinamentos, palestras e experiências educativas em Segurança, Saúde e Meio Ambiente para empresas, SIPATs, escolas, condomínios e eventos.',
  whatsapp: { display: '(15) 99116-5122', e164: '5515991165122' },
  instagram: { handle: '@tiopanda_oficial', url: 'https://www.instagram.com/tiopanda_oficial/' },
  // TODO(pendência #3): definir domínio definitivo
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
} as const;

if (typeof window === 'undefined' && process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn('[tio-panda] NEXT_PUBLIC_SITE_URL não definido: metadados, sitemap e robots usarão http://localhost:3000');
}

export const whatsappLink = (msg = 'Olá, Tio Panda! Gostaria de um orçamento.') =>
  `https://wa.me/${siteConfig.whatsapp.e164}?text=${encodeURIComponent(msg)}`;
