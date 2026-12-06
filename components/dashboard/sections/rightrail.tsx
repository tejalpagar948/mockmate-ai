// components/dashboard/RightRail.tsx
"use client"

import Link from 'next/link';
import { useInterviewModal } from '@/app/context/interview-modal-context';
import { MiniBar } from './minibar';
import { PlayCircle, ArrowRight, Mic } from 'lucide-react';
import type { Interview, OverallStats, SessionStat } from '../utils/session';

interface RightRailProps {
  stats: OverallStats;
  sessions: Interview[];
  sessionStats: Record<string, SessionStat>;
}

const actionClass =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-label-lg font-semibold text-charcoal transition-colors duration-150 hover:bg-warm-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

export function RightRail({ stats, sessions, sessionStats }: RightRailProps) {
  const { openModal } = useInterviewModal();
  const { completedSessions, totalSessions, answeredCount, totalQuestions, avgRating } =
    stats;

  const pendingSession = sessions.find(
    (session) => session.status !== 'completed'
  );

  const answeredPct = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Prep snapshot */}
      <article className="flex flex-col gap-4 rounded-2xl border border-warm-line bg-warm-card p-6">
        <h3 className="font-plex text-label-sm font-semibold uppercase text-warm-muted">
          Prep snapshot
        </h3>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-body-md text-charcoal">Sessions completed</span>
              <span className="font-plex text-label-md font-semibold tabular-nums text-charcoal">
                {completedSessions} / {totalSessions}
              </span>
            </div>
            <MiniBar value={totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0} />
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="text-body-md text-charcoal">Questions answered</span>
              <span className="font-plex text-label-md font-semibold tabular-nums text-charcoal">
                {answeredCount} / {totalQuestions}
              </span>
            </div>
            <MiniBar value={answeredPct} />
          </div>

          <div className="flex items-center justify-between border-t border-warm-line pt-2">
            <span className="text-body-md text-charcoal">Average rating</span>
            {avgRating !== null ? (
              <span className="font-plex text-label-lg font-semibold tabular-nums text-accent-deep">
                {avgRating.toFixed(1)}/10
              </span>
            ) : (
              <span className="text-body-sm text-warm-muted">No ratings yet</span>
            )}
          </div>
        </div>
      </article>

      {/* Continue practicing / next step */}
      <article className="flex flex-col gap-4 rounded-2xl border border-charcoal-line bg-charcoal p-6 text-warm-white">
        <header className="flex flex-col gap-1">
          <span className="font-plex text-label-sm font-semibold uppercase text-accent">
            {pendingSession ? 'Continue practicing' : 'Next step'}
          </span>
          {pendingSession ? (
            <>
              <h3 className="font-display text-title-lg font-semibold text-warm-white">
                {pendingSession.jobPosition}
              </h3>
              <p className="text-body-sm tabular-nums text-warm-white/75">
                {pendingSession.jobExperience} ·{' '}
                {sessionStats[pendingSession.mockId]?.answeredCount ?? 0} of{' '}
                {sessionStats[pendingSession.mockId]?.questionCount ?? 0} questions answered
              </p>
            </>
          ) : (
            <p className="text-body-sm text-warm-white/75">
              {sessions.length === 0
                ? 'Create your first mock interview to start practicing with realistic questions and AI feedback.'
                : 'All sessions are complete. Run a new interview to keep practicing.'}
            </p>
          )}
        </header>

        {pendingSession ? (
          <Link
            href={`/dashboard/interview/${pendingSession.mockId}/start`}
            className={actionClass}>
            <PlayCircle size={16} aria-hidden="true" />
            Resume interview
          </Link>
        ) : sessions.length === 0 ? (
          <button type="button" onClick={openModal} className={actionClass}>
            Start first interview
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" onClick={openModal} className={actionClass}>
            <Mic size={16} aria-hidden="true" />
            New Interview
          </button>
        )}
      </article>
    </div>
  );
}
