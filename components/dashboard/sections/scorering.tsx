// components/dashboard/ScoreRing.tsx

interface ScoreRingProps {
  score: number | null;
  max?: number;
  size?: number;
}

export function ScoreRing({ score, max = 100, size = 80 }: ScoreRingProps) {
  const r = size / 2 - 6;
  const circ = 2 * Math.PI * r;
  const fill = score !== null ? (score / max) * circ : 0;
  const color = score !== null ? '#FF5101' : '#6b6b70';

  return (
    <svg width={size} height={size} className="rotate-[-90deg]">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#ffffff12"
        strokeWidth="6"
      />
      {score !== null && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeDasharray={`${fill} ${circ}`}
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
