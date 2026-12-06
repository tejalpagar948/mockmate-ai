// components/dashboard/MiniBar.tsx

interface MiniBarProps {
  value: number;
  /** accent = orange (ratings / recency), ink = charcoal (counts) */
  tone?: 'accent' | 'ink';
}

export function MiniBar({ value, tone = 'ink' }: MiniBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-warm-stone">
      <div
        className={`h-full rounded-full transition-all duration-700 ${
          tone === 'accent' ? 'bg-accent' : 'bg-charcoal'
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
