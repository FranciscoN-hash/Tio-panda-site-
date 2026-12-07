declare global {
  interface Window { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void }
}

/** Eventos do site: cliques no WhatsApp, envio do formulário, inscrição. Sem GA4/Pixel configurados, não faz nada. */
export function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  try {
    window.gtag?.('event', name, params);
    if (name === 'whatsapp_click') window.fbq?.('track', 'Contact', params);
    else if (name === 'form_submit') window.fbq?.('track', 'Lead', params);
    else window.fbq?.('trackCustom', name, params);
  } catch { /* rastreamento nunca pode quebrar a página */ }
}
