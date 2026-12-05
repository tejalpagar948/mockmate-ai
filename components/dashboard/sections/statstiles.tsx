// components/dashboard/StatTiles.tsx
"use client"

import { MiniBar } from './minibar';
import { formatRelativeDate } from '../utils/format';
import type { OverallStats } from '../utils/session';

interface StatTilesProps {
  stats: OverallStats;
  latestSessionDate?: Date;
}

interface Tile {
  label: string;
  value: string;
  hint: string;
  bar: number | null;
}

export function StatTiles({ stats, latestSessionDate }: StatTilesProps) {
  const {
    totalSessions,
    completedSessions,
    totalQuestions,
    answeredCount,
    ratedCount,
    avgRating,
  } = stats;

  const completionPct =
    totalSessions > 0 ? (completedSessions / totalSessions) * 100 : null;
  const answeredPct =
    totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : null;

  const tiles: Tile[] = [
    {
      label: 'Average rating',
      value: avgRating !== null ? avgRating.toFixed(1) : '—',
      hint:
        ratedCount > 0
          ? `out of 10 · ${ratedCount} rated answer${ratedCount === 1 ? '' : 's'}`
          : 'no rated answers yet',
      bar: avgRating !== null ? (avgRating / 10) * 100 : null,
    },
    {
      label: 'Completed sessions',
      value: `${completedSessions}/${totalSessions}`,
      hint:
        totalSessions > 0
          ? `${totalSessions - completedSessions} in progress`
          : 'no sessions yet',
      bar: completionPct,
    },
    {
      label: 'Questions answered',
      value: `${answeredCount}/${totalQuestions}`,
      hint: totalSessions > 0 ? 'across all sessions' : 'no sessions yet',
      bar: answeredPct,
    },
    {
      label: 'Latest practice',
      value: latestSessionDate ? formatRelativeDate(latestSessionDate) : 'Never',
      hint: latestSessionDate ? 'most recent session' : 'start a session',
      bar: null,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {tiles.map((tile) => (
        <div
          key={tile.label}
          className="bg-[#0E0E10] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 border border-white/[0.07] rounded-xl p-4">
          <p className="text-white/40 text-[11px] font-medium uppercase tracking-wider mb-2">
            {tile.label}
          </p>
          <p
            className="text-xl font-semibold text-white mb-0.5"
            suppressHydrationWarning>
            {tile.value}
          </p>
          <p
            className="text-[11px] text-white/30 mb-3"
            suppressHydrationWarning>
            {tile.hint}
          </p>
          {tile.bar !== null ? (
            <MiniBar value={tile.bar} />
          ) : (
            <div className="w-full bg-white/5 rounded-full h-1.5 mt-1" />
          )}
        </div>
      ))}
    </div>
  );
}
