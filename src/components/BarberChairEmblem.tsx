interface BarberChairEmblemProps {
  className?: string;
}

/**
 * Emblema vetorial minimalista de cadeira de barbeiro clássica em linha dourada,
 * inspirado na identidade visual de referência do Cadeira Cheia Studio.
 */
export function BarberChairEmblem({ className = 'w-9 h-9' }: BarberChairEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Encosto de cabeça */}
        <rect x="24" y="5" width="16" height="8" rx="3.5" />
        {/* Hastes de apoio do encosto */}
        <path d="M29 13v4.5M35 13v4.5" />
        {/* Encosto principal com frisos verticais sutis */}
        <path d="M21 17.5h22a4 4 0 0 1 4 4v15a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3v-15a4 4 0 0 1 4-4Z" />
        <path d="M25.5 21.5v14M32 21.5v14M38.5 21.5v14" strokeWidth="1.4" opacity="0.85" />
        {/* Apoios de braço angulados */}
        <path d="M17 31h-5.5a1.5 1.5 0 0 0-1.5 1.5V35a1.5 1.5 0 0 0 1.5 1.5H14l3 6.5" />
        <path d="M47 31h5.5a1.5 1.5 0 0 1 1.5 1.5V35a1.5 1.5 0 0 1-1.5 1.5H50l-3 6.5" />
        {/* Assento estofado */}
        <rect x="15.5" y="39.5" width="33" height="8.5" rx="3" />
        {/* Apoio de pernas / estribo */}
        <path d="M18.5 48v5.5a2 2 0 0 0 2 2h23a2 2 0 0 0 2-2V48" />
        <path d="M22.5 55.5h19" strokeWidth="1.5" opacity="0.9" />
        {/* Coluna hidráulica e base circular */}
        <path d="M29.5 55.5v8.5M34.5 55.5v8.5" />
        <path d="M17 66.5c4.5-2.6 25.5-2.6 30 0" />
        <path d="M19.5 67.5h25" strokeWidth="1.6" />
        {/* Alavanca lateral */}
        <path d="M47 50.5h4.5l1.5 3.5" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
