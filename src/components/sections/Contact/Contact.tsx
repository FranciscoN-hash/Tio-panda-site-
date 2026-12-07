import { siteConfig, whatsappLink } from '@/config/site';
import QuoteForm from './QuoteForm';

// Formatos conforme portfólio p.9
const formats = ['Palestra', 'Workshop', 'Ação itinerante', 'Bancada educativa', 'Personagem Tio Panda'];

export default function Contact() {
  return (
    <>
      {/* Seção: formatos disponíveis para as ações educativas. */}
      <section id="formatos" aria-labelledby="formatos-title" className="relative z-10 px-6 py-[var(--space-section)]">
        <div className="mx-auto max-w-[var(--max-w)]">
          <h2 id="formatos-title" className="font-display text-[clamp(2rem,5vw,4rem)] leading-tight">
            Uma mesma mensagem,<br /><span className="text-amber">diferentes experiências.</span>
          </h2>
          <ul className="mt-12 divide-y divide-bone/10 border-y border-bone/10">
            {formats.map((f) => (
              <li key={f} className="py-6 text-2xl text-bone/85 md:text-4xl">{f}</li>
            ))}
          </ul>
          <p className="mt-6 text-bone/60">O formato se ajusta a público, espaço, turnos e objetivos da empresa.</p>
        </div>
      </section>

      {/* Seção: contato e solicitação de orçamento. */}
      <section id="contato" aria-labelledby="contato-title" className="relative z-10 overflow-hidden px-6 py-[var(--space-section)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(70% 90% at 85% 60%, rgba(15,77,42,0.55), transparent 70%), radial-gradient(50% 70% at 10% 0%, rgba(245,158,11,0.10), transparent 70%)' }} />
        <div className="mx-auto max-w-[var(--max-w)]">
          <h2 id="contato-title" className="max-w-3xl font-display text-[clamp(2.2rem,6vw,5rem)] leading-tight">
            Vamos construir uma experiência que as pessoas realmente lembrem?
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a href={whatsappLink()} className="rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
              Chamar no WhatsApp · {siteConfig.whatsapp.display}
            </a>
            <a href={siteConfig.instagram.url} className="text-bone/80 hover:text-amber">{siteConfig.instagram.handle}</a>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
