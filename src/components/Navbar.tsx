import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BarberChairEmblem } from './BarberChairEmblem';
import { STUDIO_CONFIG } from '../config/studio';

interface NavbarProps {
  waUrl: string;
}

const NAV_LINKS = [
  { href: '#vitrine', label: 'Vitrine' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Navbar({ waUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0F2A23]/92 backdrop-blur-md border-b border-[#B8864F]/25 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#0F2A23]/80 via-[#0F2A23]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-8 sm:py-3.5 lg:px-10">
        <a
          href="#topo"
          className="group inline-flex min-w-0 items-center gap-2 text-[#F5F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm sm:gap-2.5"
          aria-label={`${STUDIO_CONFIG.brandName} — voltar ao topo`}
        >
          <BarberChairEmblem className="h-8 w-8 shrink-0 text-[#C9975E] transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9" />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-[0.8rem] font-semibold tracking-[0.1em] uppercase sm:text-[1.02rem] sm:tracking-[0.14em]">
              Cadeira Cheia
            </span>
            <span className="mt-1 whitespace-nowrap text-[0.58rem] font-medium tracking-[0.22em] text-[#C9975E] uppercase sm:text-[0.62rem] sm:tracking-[0.28em]">
              Studio · MOC
            </span>
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[0.84rem] font-medium tracking-[0.04em] text-[#F5F3EE]/85 transition-colors hover:text-[#C9975E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9975E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cta-gold inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.74rem] font-bold tracking-[0.02em] sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-[0.82rem]"
        >
          <span>3 posts grátis</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 stroke-[2.4]" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
