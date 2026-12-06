// components/dashboard/HeaderStrip.tsx
"use client"

import { Mic } from 'lucide-react';
import { useInterviewModal } from '@/app/context/interview-modal-context';
import { ScoreRing } from './scorering';
import {
  formatRelativeDate,
  formatDate,
} from '../utils/format';
import type { OverallStats } from '../utils/session';

interface HeaderStripProps {
  userName: string;
  stats: OverallStats;
  latestSessionDate?: Date;
}

export function HeaderStrip({ userName, stats, latestSessionDate }: HeaderStripProps) {
  const { openModal } = useInterviewModal();

  const { totalSessions, completedSessions, avgRating, ratedCount } = stats;

  const statusLine =
    totalSessions === 0
      ? 'Start your first mock interview to begin tracking progress.'
      : `${totalSessions} session${totalSessions === 1 ? '' : 's'} · ${completedSessions} completed · last practiced ${
          latestSessionDate
            ? formatRelativeDate(latestSessionDate) === 'Just now'
              ? 'just now'
              : formatDate(latestSessionDate)
            : 'never'
        }`;

  return (
    <section className="border-b border-charcoal-line bg-charcoal text-warm-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="mb-1 inline-flex items-center gap-2 self-start rounded-full border border-charcoal-line bg-charcoal-surface px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="font-plex text-label-sm font-semibold uppercase text-warm-white/90">
              Interview Studio · Active
            </span>
          </div>
          <h1 className="truncate font-display text-headline-md font-bold text-warm-white lg:text-headline-lg">
            Welcome back, <span className="text-accent">{userName}</span>
          </h1>
          <p className="text-body-sm tabular-nums text-warm-white/75" suppressHydrationWarning>
            {statusLine}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 md:shrink-0">
          {/* Average score ring */}
          <div className="flex items-center gap-4 rounded-2xl border border-charcoal-line bg-charcoal-surface px-4 py-2">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <ScoreRing score={avgRating} max={10} size={48} strokeWidth={4} />
              <span className="absolute font-plex text-label-md font-semibold tabular-nums text-warm-white">
                {avgRating !== null ? avgRating.toFixed(1) : '—'}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-label-md font-semibold tabular-nums text-warm-white">
                / 10 avg
              </span>
              <span className="text-body-sm tabular-nums text-warm-white/75">
                {ratedCount > 0
                  ? `${ratedCount} rated answer${ratedCount === 1 ? '' : 's'}`
                  : 'no ratings yet'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={openModal}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-label-lg font-semibold text-charcoal transition-colors duration-150 hover:bg-warm-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <Mic className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            New Interview
          </button>
        </div>
      </div>
    </section>
  );
}
