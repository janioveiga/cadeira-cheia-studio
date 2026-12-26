import { useEffect, useState } from 'react';
import { BarberChairEmblem } from './BarberChairEmblem';
import { STUDIO_CONFIG } from '../config/studio';

const NAV_LINKS = [
  { href: '#vitrine', label: 'Vitrine' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#servicos', label: 'Serviços' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-[#0F2A23] transition-colors duration-200 ${
        scrolled ? 'border-b border-[#F5F3EE]/10' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-3.5 sm:px-8 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a
          href="#topo"
          className="inline-flex min-w-0 items-center gap-2.5 text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm md:justify-self-start"
          aria-label={`${STUDIO_CONFIG.brandName} — voltar ao topo`}
        >
          <BarberChairEmblem className="h-7 w-7 shrink-0 text-[#C9975E] sm:h-8 sm:w-8" />
          <span className="whitespace-nowrap font-display text-[0.95rem] font-semibold tracking-[0.06em] sm:text-[1.05rem]">
            Cadeira Cheia
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center justify-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[0.875rem] font-medium text-[#F5F3EE]/85 transition-colors hover:text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block" aria-hidden="true" />
      </div>
    </header>
  );
}
