// components/dashboard/HeaderStrip.tsx
"use client"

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

  const { totalSessions, completedSessions, avgRating } = stats;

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
    <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 bg-[#0E0E10] px-5 py-5 sm:px-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-white/50 text-sm mb-1">Welcome back,</p>
          <h1 className="text-xl sm:text-2xl font-semibold text-white truncate mb-1">
            {userName}
          </h1>
          <p
            className="text-white/40 text-xs sm:text-sm"
            suppressHydrationWarning>
            {statusLine}
          </p>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 md:shrink-0">
          <div className="relative flex items-center justify-center">
            <ScoreRing score={avgRating} max={10} size={72} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {avgRating !== null ? (
                <>
                  <span className="text-lg font-bold text-[#FF5101] leading-none">
                    {avgRating.toFixed(1)}
                  </span>
                  <span className="text-white/40 text-[10px] mt-1">/ 10 avg</span>
                </>
              ) : (
                <span className="text-white/40 text-[10px] px-3 text-center leading-tight">
                  no ratings yet
                </span>
              )}
            </div>
          </div>

          <button
            onClick={openModal}
            className="bg-[#FF5000] hover:bg-[#FF6A24] transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-xl flex items-center gap-2 shrink-0">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            New Interview
          </button>
        </div>
      </div>
    </div>
  );
}
