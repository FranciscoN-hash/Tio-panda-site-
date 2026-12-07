import { siteConfig } from '@/config/site';
import { training } from '@/config/training';

/** schema.org: Organization sempre; Event só quando há turma futura COM local confirmado (exigência do Google). Avaliado no build. */
export default function JsonLd() {
  const next = training.classes.find((c) => new Date(c.start).getTime() > Date.now());
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      name: `${siteConfig.name} – Segurança, Saúde e Meio Ambiente`,
      slogan: siteConfig.tagline,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/brand/logo-tio-panda.webp`,
      sameAs: [siteConfig.instagram.url],
      contactPoint: [{ '@type': 'ContactPoint', telephone: `+${siteConfig.whatsapp.e164}`, contactType: 'customer service', availableLanguage: 'pt-BR' }],
    },
  ];
  if (next?.location) {
    graph.push({
      '@type': 'Event',
      name: `Treinamento ${training.name}`,
      startDate: next.start, endDate: next.end,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: { '@type': 'Place', name: next.location },
      organizer: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
    });
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />;
}
