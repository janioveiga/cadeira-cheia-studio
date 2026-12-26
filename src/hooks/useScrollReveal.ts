import { useEffect } from 'react';

/**
 * Fallback leve com IntersectionObserver apenas quando scroll-driven animations
 * nativas (animation-timeline: view() + animation-range: entry) não são suportadas.
 * O conteúdo começa visível por padrão no CSS e só recebe transição quando observado.
 */
export function useScrollReveal(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const supportsNativeScrollTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    if (supportsNativeScrollTimeline) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    if (elements.length === 0) return;

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const viewportHeight = window.innerHeight || 800;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.remove('reveal-fallback-pending');
            target.classList.add('reveal-fallback-visible');
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.96) {
        el.classList.add('reveal-fallback-visible');
      } else {
        el.classList.add('reveal-fallback-pending');
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      for (const el of elements) {
        el.classList.remove('reveal-fallback-pending');
      }
    };
  }, []);
}
