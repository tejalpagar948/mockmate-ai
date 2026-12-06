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
  accent: boolean;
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
      accent: true,
    },
    {
      label: 'Completed sessions',
      value: `${completedSessions}/${totalSessions}`,
      hint:
        totalSessions > 0
          ? `${totalSessions - completedSessions} in progress`
          : 'no sessions yet',
      bar: completionPct,
      accent: false,
    },
    {
      label: 'Questions answered',
      value: `${answeredCount}/${totalQuestions}`,
      hint: totalSessions > 0 ? 'across all sessions' : 'no sessions yet',
      bar: answeredPct,
      accent: false,
    },
    {
      label: 'Latest practice',
      value: latestSessionDate ? formatRelativeDate(latestSessionDate) : 'Never',
      hint: latestSessionDate ? 'most recent session' : 'start a session',
      bar: latestSessionDate ? 100 : null,
      accent: true,
    },
  ];

  return (
    <section aria-label="Key metrics" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {tiles.map((tile) => (
        <article
          key={tile.label}
          className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-warm-line bg-warm-card p-6">
          <header className="flex flex-col gap-1">
            <span
              className={`font-plex text-label-sm font-semibold uppercase ${
                tile.accent ? 'text-accent-deep' : 'text-warm-muted'
              }`}>
              {tile.label}
            </span>
            <p
              className="font-display text-headline-sm font-semibold tabular-nums text-charcoal sm:text-[24px] sm:leading-[30px]"
              suppressHydrationWarning>
              {tile.value}
            </p>
          </header>
          <div className="flex flex-col gap-2">
            <p className="text-body-sm tabular-nums text-warm-muted" suppressHydrationWarning>
              {tile.hint}
            </p>
            <MiniBar value={tile.bar ?? 0} tone={tile.accent ? 'accent' : 'ink'} />
          </div>
        </article>
      ))}
    </section>
  );
}
