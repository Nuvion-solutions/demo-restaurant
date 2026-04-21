export function FernLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 200" fill="currentColor" className={className}>
      <path d="M50 200 Q30 150 10 100 Q30 120 50 150 Q70 120 90 100 Q70 150 50 200Z M50 150 Q20 100 5 50 Q25 80 50 120 Q75 80 95 50 Q80 100 50 150Z" />
    </svg>
  );
}

export function SingleLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 120" fill="currentColor" className={className}>
      <path d="M40 120 Q10 80 5 40 Q20 20 40 0 Q60 20 75 40 Q70 80 40 120Z" />
    </svg>
  );
}

export function Branch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M0 80 Q40 60 80 40 Q100 30 120 10" />
      <path d="M60 55 Q70 35 90 20" />
      <path d="M35 67 Q30 45 45 30" />
    </svg>
  );
}

export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 160" fill="currentColor" className={className}>
      <path d="M30 160 Q28 130 30 100 Q32 130 30 160Z" />
      <path d="M30 130 Q10 110 5 90 Q20 105 30 120Z" />
      <path d="M30 130 Q50 110 55 90 Q40 105 30 120Z" />
      <path d="M30 100 Q12 80 8 58 Q22 76 30 95Z" />
      <path d="M30 100 Q48 80 52 58 Q38 76 30 95Z" />
      <path d="M30 70 Q15 50 12 28 Q24 48 30 68Z" />
      <path d="M30 70 Q45 50 48 28 Q36 48 30 68Z" />
    </svg>
  );
}

export function OakLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 130" fill="currentColor" className={className}>
      <path d="M50 130 Q20 100 15 70 Q10 50 20 30 Q10 20 15 8 Q25 15 30 25 Q35 10 50 0 Q65 10 70 25 Q75 15 85 8 Q90 20 80 30 Q90 50 85 70 Q80 100 50 130Z" />
    </svg>
  );
}
