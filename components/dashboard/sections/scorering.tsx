// components/dashboard/ScoreRing.tsx

interface ScoreRingProps {
  score: number | null;
  max?: number;
  size?: number;
  strokeWidth?: number;
}

/** Progress ring for dark (charcoal) surfaces. */
export function ScoreRing({ score, max = 100, size = 80, strokeWidth = 5 }: ScoreRingProps) {
  const r = size / 2 - strokeWidth;
  const circ = 2 * Math.PI * r;
  const fill = score !== null ? Math.max(0, Math.min(1, score / max)) * circ : 0;

  return (
    <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        className="stroke-charcoal-line"
        strokeWidth={strokeWidth}
      />
      {score !== null && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          className="stroke-accent"
          strokeWidth={strokeWidth}
          strokeDasharray={`${fill} ${circ}`}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
