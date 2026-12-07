import Image from 'next/image';
import { siteConfig, whatsappLink } from '@/config/site';
import MobileNav from './MobileNav';

const links = [
  { href: '#expedicao', label: 'Expedição' },
  { href: '#missoes', label: 'Missões' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Soluções' },
  { href: '#treinamento', label: 'Treinamento' },
  { href: '#formatos', label: 'Formatos' },
  { href: '#contato', label: 'Contato' },
];

export default function Header() {
  return (
    // Navegação principal fixa no topo da página.
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-night via-night/85 to-transparent backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-[var(--max-w)] items-center justify-between px-6 py-5">
        <a href="#topo" aria-label={`${siteConfig.name}, início`} className="flex items-center">
          <Image src="/images/brand/logo-tio-panda.webp" alt={siteConfig.name} width={110} height={73} priority className="h-12 w-auto" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-sm tracking-wide md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-bone/80 transition-colors hover:text-amber">{l.label}</a>
          ))}
          <a href={whatsappLink()} className="rounded-full bg-amber px-5 py-2 font-semibold text-night transition-transform hover:-translate-y-0.5">
            Pedir orçamento
          </a>
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <a href={whatsappLink()} className="rounded-full bg-amber px-4 py-2 text-sm font-semibold text-night">WhatsApp</a>
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}
