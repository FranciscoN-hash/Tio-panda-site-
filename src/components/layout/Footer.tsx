import Image from 'next/image';
import { Instagram } from 'lucide-react';
import { siteConfig, whatsappLink } from '@/config/site';
import { solutions } from '@/config/solutions';

const footerLinks = [
  { href: '#topo', label: 'Início' },
  { href: '#expedicao', label: 'Expedição' },
  { href: '#missoes', label: 'Missões' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#treinamento', label: 'Treinamento' },
  { href: '#parceiros', label: 'Parceiros' },
  { href: '#formatos', label: 'Formatos' },
  { href: '#faq', label: 'Dúvidas frequentes' },
  { href: '#contato', label: 'Fale conosco' },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className={className}>
      <path d="M16 3.5a12 12 0 0 0-10.2 18.3L4.2 27.8l6.2-1.6A12 12 0 1 0 16 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12.2 9.7c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.9c.2.3 2.5 4 6.1 5.4 3 .1 3.6-.3 4.2-.7.7-.4 1.2-1.2 1.3-1.8.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.7-.4l-2.2-1.1c-.3-.1-.6-.2-.8.2-.2.4-.9 1.1-1.1 1.3-.2.2-.4.3-.8.1-.4-.2-1.5-.6-2.8-1.8-1-.9-1.7-2-1.9-2.3-.2-.4 0-.6.2-.8l.6-.7c.2-.2.2-.4.4-.6.1-.2 0-.5 0-.7l-.9-2.1Z" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  return (
    <>
      <footer className="relative overflow-hidden border-t border-bone/10 bg-[#050907] px-6 py-14 text-sm text-bone/70 md:py-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(245,185,66,0.08),transparent_38%)]" />
        <div className="relative mx-auto grid max-w-[var(--max-w)] gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Coluna institucional: marca, descrição e redes sociais. */}
          <div>
            <a href="#topo" aria-label={`${siteConfig.name}, voltar ao início`} className="inline-flex">
              <Image
                src="/images/brand/logo-tio-panda.webp"
                alt={siteConfig.name}
                width={240}
                height={160}
                className="h-14 w-auto object-contain object-left"
              />
            </a>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm leading-relaxed">{siteConfig.description}</p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${siteConfig.instagram.handle}`}
                className="grid size-10 place-items-center rounded-full bg-gradient-to-tr from-fuchsia-600 via-rose-500 to-amber-300 text-white transition-transform hover:scale-105"
              >
                <Instagram aria-hidden="true" className="size-5" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${siteConfig.whatsapp.display}`}
                className="grid size-10 place-items-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-105"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            </div>
          </div>

          {/* Coluna de navegação: atalhos para as seções da página. */}
          <nav aria-label="Navegação do rodapé">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">Navegação</h2>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-amber">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coluna de soluções: serviços apresentados no site. */}
          <nav aria-label="Soluções">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">Soluções</h2>
            <ul className="mt-4 space-y-3">
              {solutions.map((solution) => (
                <li key={solution}>
                  <a href="#servicos" className="transition-colors hover:text-amber">{solution}</a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coluna de contato: canais oficiais do Tio Panda. */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">Contato</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="transition-colors hover:text-amber">
                  {siteConfig.whatsapp.display}
                </a>
              </li>
              <li>
                <a href={siteConfig.instagram.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-amber">
                  {siteConfig.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Faixa inferior: direitos autorais e crédito de desenvolvimento. */}
        <div className="relative z-10 mx-auto mt-12 flex max-w-[var(--max-w)] flex-col gap-3 border-t border-bone/10 pt-6 pr-32 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</p>
          <p>Desenvolvido por Antryon</p>
        </div>
      </footer>

      {/* Atalho flutuante: conversa direta pelo WhatsApp. */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noreferrer"
        aria-label={`Fale com ${siteConfig.name} pelo WhatsApp`}
        data-event="whatsapp_click"
        className="fixed bottom-6 right-6 z-[60] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 focus-visible:outline-white"
      >
        <WhatsAppIcon className="size-8" />
      </a>
    </>
  );
}
