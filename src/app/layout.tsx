import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/config/site';
import Analytics from '@/components/layout/Analytics';
import JsonLd from '@/components/seo/JsonLd';
import './globals.css';

// Metadados globais usados pelos mecanismos de busca e compartilhamento.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/images/brand/logo-tio-panda.webp', width: 1536, height: 1024, alt: siteConfig.name }],
  },
};
export const viewport: Viewport = { themeColor: '#07120c', width: 'device-width', initialScale: 1 };

// Estrutura compartilhada: idioma, dados estruturados, conteúdo e analytics.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd />
      </head>
      <body>
        <noscript><style dangerouslySetInnerHTML={{ __html: "[data-scene-pending='true']{visibility:visible!important}" }} /></noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
