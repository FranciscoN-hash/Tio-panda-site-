'use client';
import { useState, type FormEvent } from 'react';
import { quoteTypes } from '@/config/solutions';
import { whatsappLink } from '@/config/site';
import { track } from '@/lib/analytics';

type Errors = Partial<Record<'nome' | 'tipo' | 'pessoas' | 'data', string>>;
const field = 'mt-2 w-full rounded-xl border border-bone/20 bg-night/60 px-4 py-3 text-bone placeholder:text-bone/40 focus:border-amber';
const today = () => new Date().toISOString().slice(0, 10);

/** Pedido de orçamento: valida, monta a mensagem e abre o WhatsApp (destino definido no portfólio). */
export default function QuoteForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => String(d.get(k) ?? '').trim();
    const err: Errors = {};
    if (v('nome').length < 2) err.nome = 'Informe seu nome.';
    if (!v('tipo')) err.tipo = 'Escolha o tipo de ação.';
    if (v('pessoas') && !(Number.isInteger(Number(v('pessoas'))) && Number(v('pessoas')) > 0)) err.pessoas = 'Use um número inteiro maior que zero.';
    if (v('data') && v('data') < today()) err.data = 'Escolha uma data de hoje em diante.';
    setErrors(err);
    if (Object.keys(err).length) return;

    const parts = [
      `Olá, Tio Panda! Sou ${v('nome')}${v('org') ? ` (${v('org')})` : ''}.`,
      `Tenho interesse em: ${v('tipo')}.`,
      v('pessoas') && `Pessoas: ${v('pessoas')}.`,
      v('data') && `Data desejada: ${v('data').split('-').reverse().join('/')}.`,
      v('msg'),
    ].filter(Boolean);
    const url = whatsappLink(parts.join(' '));
    track('form_submit', { section: 'contato', tipo: v('tipo') });
    setLink(url);
    window.open(url, '_blank', 'noopener');
  };

  const Err = ({ id, msg }: { id: string; msg?: string }) => (msg ? <p id={id} role="alert" className="mt-1 text-sm text-red-300">{msg}</p> : null);

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="orcamento-title" className="mt-14 max-w-3xl rounded-3xl border border-bone/15 bg-night/80 p-6 backdrop-blur-sm md:p-8">
      <h3 id="orcamento-title" className="font-display text-2xl md:text-3xl">Peça seu orçamento</h3>
      <p className="mt-2 text-bone/70">Preencha e abrimos o WhatsApp com a sua mensagem pronta.</p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="block text-sm text-bone/80">Nome *
          <input name="nome" autoComplete="name" required aria-invalid={Boolean(errors.nome)} aria-describedby="e-nome" className={field} />
          <Err id="e-nome" msg={errors.nome} />
        </label>
        <label className="block text-sm text-bone/80">Empresa, escola ou instituição
          <input name="org" autoComplete="organization" className={field} />
        </label>
        <label className="block text-sm text-bone/80">Tipo de ação *
          <select name="tipo" required defaultValue="" aria-invalid={Boolean(errors.tipo)} aria-describedby="e-tipo" className={field}>
            <option value="" disabled>Selecione</option>
            {quoteTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Err id="e-tipo" msg={errors.tipo} />
        </label>
        <label className="block text-sm text-bone/80">Número de pessoas
          <input name="pessoas" inputMode="numeric" aria-invalid={Boolean(errors.pessoas)} aria-describedby="e-pessoas" className={field} />
          <Err id="e-pessoas" msg={errors.pessoas} />
        </label>
        <label className="block text-sm text-bone/80 md:col-span-2">Data desejada
          <input name="data" type="date" min={today()} aria-invalid={Boolean(errors.data)} aria-describedby="e-data" className={field} />
          <Err id="e-data" msg={errors.data} />
        </label>
        <label className="block text-sm text-bone/80 md:col-span-2">Mensagem
          <textarea name="msg" rows={4} className={field} />
        </label>
      </div>

      <button type="submit" className="mt-6 rounded-full bg-amber px-8 py-4 font-semibold text-night transition-transform hover:-translate-y-0.5">
        Enviar pelo WhatsApp
      </button>
      <p role="status" aria-live="polite" className="mt-4 text-sm text-bone/70">
        {link && <>Abrindo o WhatsApp… Se não abrir, <a href={link} target="_blank" rel="noopener" className="text-amber underline">clique aqui</a>.</>}
      </p>
    </form>
  );
}
