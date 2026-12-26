import { useEffect, useState, type RefObject } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COPY } from '../config/studio';
import { WhatsAppIcon } from './WhatsAppIcon';

interface MobileStickyBarProps {
  waUrl: string;
  heroCtaRef: RefObject<HTMLAnchorElement | null>;
}

export function MobileStickyBar({ waUrl, heroCtaRef }: MobileStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = heroCtaRef.current;
    if (!target || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.1 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [heroCtaRef]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#B8864F]/30 bg-[#0F2A23] px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-200 md:hidden ${
        visible ? 'translate-y-0' : 'pointer-events-none translate-y-full'
      }`}
      aria-hidden={!visible}
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="cta-gold mx-auto flex max-w-md items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-[0.86rem] font-bold"
      >
        <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
        <span>{COPY.cta}</span>
        <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.2]" aria-hidden="true" />
      </a>
    </div>
  );
}
