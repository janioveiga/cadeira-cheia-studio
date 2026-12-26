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
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#B8864F]/30 bg-[#0F2A23]/92 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 md:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-md flex-col items-center gap-1.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          className="cta-gold inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-3 text-[0.84rem] font-bold"
        >
          <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
          <span>{COPY.cta}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[2.4]" aria-hidden="true" />
        </a>
        <p className="text-[0.68rem] font-medium text-[#F5F3EE]/72">
          {COPY.note}
        </p>
      </div>
    </div>
  );
}
