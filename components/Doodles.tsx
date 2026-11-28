// Hand-drawn style decorative SVGs.

export function Sparkle({ className = "h-8 w-8 text-gold-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 5.4 2.6 8.9 12 12-9.4 3.1-11.4 6.6-12 12-.6-5.4-2.6-8.9-12-12C9.4 8.9 11.4 5.4 12 0Z" />
    </svg>
  );
}

export function Squiggle({ className = "w-40 text-saffron-500" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 20" className={className} fill="none" aria-hidden>
      <path d="M2 12 C 20 2, 30 20, 50 10 S 80 2, 100 11 S 130 20, 150 10 S 180 2, 198 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Underline({ className = "w-full text-saffron-500" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 24" className={className} fill="none" preserveAspectRatio="none" aria-hidden>
      <path d="M4 16 C 70 4, 180 2, 296 12" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 21 C 110 13, 200 12, 270 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function Arrow({ className = "w-20 text-navy-900" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 60" className={className} fill="none" aria-hidden>
      <path d="M4 10 C 30 50, 60 54, 88 34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M76 28 L 90 33 L 82 46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Circle({ className = "text-gold-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" className={className} fill="none" preserveAspectRatio="none" aria-hidden>
      <path d="M150 8 C 60 0, 6 20, 8 42 C 10 70, 120 76, 176 58 C 210 46, 196 12, 120 10" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
