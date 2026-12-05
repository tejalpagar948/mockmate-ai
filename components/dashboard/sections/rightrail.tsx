// components/dashboard/RightRail.tsx
"use client"

import Link from 'next/link';
import { useInterviewModal } from '@/app/context/interview-modal-context';
import { MiniBar } from './minibar';
import { PlayCircle, ArrowRight, Sparkles } from 'lucide-react';
import type { Interview, OverallStats, SessionStat } from '../utils/session';

interface RightRailProps {
  stats: OverallStats;
  sessions: Interview[];
  sessionStats: Record<string, SessionStat>;
}

export function RightRail({ stats, sessions, sessionStats }: RightRailProps) {
  const { openModal } = useInterviewModal();
  const { completedSessions, totalSessions, answeredCount, totalQuestions, avgRating } =
    stats;

  const pendingSession = sessions.find(
    (session) => session.status !== 'completed'
  );

  const answeredPct = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-[#0E0E10] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 border border-white/[0.07] rounded-xl p-5">
        <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">
          Prep snapshot
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/50">Sessions completed</span>
            <span className="text-white font-medium">
              {completedSessions}
              <span className="text-white/30"> / {totalSessions}</span>
            </span>
          </div>
          <MiniBar value={totalSessions > 0 ? (completedSessions / totalSessions) * 100 : 0} />

          <div className="flex items-center justify-between text-sm">
            <span className="text-white/50">Questions answered</span>
            <span className="text-white font-medium">
              {answeredCount}
              <span className="text-white/30"> / {totalQuestions}</span>
            </span>
          </div>
          <MiniBar value={answeredPct} />

          <div className="flex items-center justify-between text-sm">
            <span className="text-white/50">Average rating</span>
            {avgRating !== null ? (
              <span className="text-[#FF5101] font-bold">{avgRating.toFixed(1)}/10</span>
            ) : (
              <span className="text-white/30 text-xs">No ratings yet</span>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#0E0E10] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 border border-white/[0.07] rounded-xl p-5">
        <h3 className="text-sm font-medium text-white/40 uppercase tracking-widest mb-4">
          {pendingSession ? 'Continue practicing' : 'Next step'}
        </h3>

        {pendingSession ? (
          <>
            <p className="text-white text-sm font-medium mb-1">
              {pendingSession.jobPosition}
            </p>
            <p className="text-white/30 text-xs mb-4">
              {pendingSession.jobExperience} ·{' '}
              {sessionStats[pendingSession.mockId]?.answeredCount ?? 0} of{' '}
              {sessionStats[pendingSession.mockId]?.questionCount ?? 0} questions answered
            </p>
            <Link
              href={`/dashboard/interview/${pendingSession.mockId}/start`}
              className="flex items-center justify-center gap-2 w-full bg-[#FF5000] hover:bg-[#FF6A24] transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-xl">
              <PlayCircle size={15} />
              Resume interview
            </Link>
          </>
        ) : sessions.length == 0 ? (
          <>
            <p className="text-white/40 text-xs leading-relaxed mb-4">
              Create your first mock interview to start practicing with realistic
              questions and AI feedback.
            </p>
            <button
              onClick={openModal}
              className="flex items-center justify-center gap-2 w-full bg-[#FF5000] hover:bg-[#FF6A24] transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-xl">
              Start first interview
              <ArrowRight size={15} />
            </button>
          </>
        ) : (
          <>
            <p className="text-white/40 text-xs leading-relaxed mb-4">
              All sessions are complete. Run a new interview to keep practicing.
            </p>
            <button
              onClick={openModal}
              className="flex items-center justify-center gap-2 w-full border border-[#FF5000]/30 bg-[#FF5000]/10 hover:bg-[#FF5000]/20 transition-colors text-[#FF6A24] text-sm font-medium px-4 py-2.5 rounded-xl">
              <Sparkles size={15} />
              New Interview
            </button>
          </>
        )}
      </div>
    </div>
  );
}
