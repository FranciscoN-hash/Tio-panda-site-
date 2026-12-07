'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface Props { links: { href: string; label: string }[] }

/** Menu do celular: antes a navegação por seções só existia no desktop. Fecha com Esc ou ao escolher um link. */
export default function MobileNav({ links }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div>
      <button
        type="button" aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setOpen((o) => !o)}
        className="grid size-10 place-items-center rounded-full border border-bone/20 text-bone"
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
      </button>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="absolute inset-x-0 top-full border-t border-bone/10 bg-night/95 px-6 py-4 backdrop-blur">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg text-bone/90 hover:text-amber">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
