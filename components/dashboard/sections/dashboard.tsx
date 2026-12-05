'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { HeaderStrip } from './headerstrip';
import { StatTiles } from './statstiles';
import { TabBar } from './tabbar';
import { InterviewCard } from './interviewcard';
import { RightRail } from './rightrail';
import { EmptyState } from './emptystate';
import { useInterviewModal } from '@/app/context/interview-modal-context';
import { useUser } from '@clerk/nextjs';
import { Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import type { Interview, SessionStat, OverallStats, Tab } from '../utils/session';

const JobDetailsModal = dynamic(
  () => import('@/components/homepage/modal/jobdetailsmodal'),
  { ssr: false }
);

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'history', label: 'History' },
  { id: 'skills', label: 'Skills' },
];

type HistoryFilter = 'all' | 'completed' | 'pending';

const HISTORY_FILTERS: { id: HistoryFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'In progress' },
];

interface DashboardProps {
  interviewList: Interview[];
  sessionStats: Record<string, SessionStat>;
  overallStats: OverallStats;
}

export default function Dashboard({
  interviewList,
  sessionStats,
  overallStats,
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>('all');
  const { isOpen, closeModal, handleStartInterview, loading } = useInterviewModal();
  const { user } = useUser();
  const displayGreeting = user?.firstName ? `${user.firstName}` : 'Candidate';

  const { totalSessions } = overallStats;
  const latestSessionDate = interviewList[0]?.createdAt;
  const recentSessions = interviewList.slice(0, 3);

  const historyFilterCounts: Record<HistoryFilter, number> = {
    all: interviewList.length,
    completed: interviewList.filter((inv) => inv.status === 'completed').length,
    pending: interviewList.filter((inv) => inv.status !== 'completed').length,
  };

  const filteredSessions = interviewList.filter((inv) =>
    historyFilter === 'completed'
      ? inv.status === 'completed'
      : historyFilter === 'pending'
        ? inv.status !== 'completed'
        : true
  );

  return (
    <main className="relative">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64"
        style={{
          background:
            'radial-gradient(60% 100% at 50% 0%, rgba(255,80,0,0.06) 0%, transparent 100%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 pb-10 space-y-4">
        <HeaderStrip
          userName={displayGreeting}
          stats={overallStats}
          latestSessionDate={latestSessionDate}
        />

        {totalSessions > 0 && (
          <StatTiles stats={overallStats} latestSessionDate={latestSessionDate} />
        )}

        <div className="pt-2">
          <TabBar
            tabs={TABS.map((tab) =>
              tab.id === 'history'
                ? { ...tab, count: totalSessions }
                : tab
            )}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 space-y-3 min-w-0">
                <h2 className="text-xs font-medium text-white/40 uppercase tracking-widest mb-3">
                  Recent sessions
                </h2>
                {recentSessions.length === 0 ? (
                  <EmptyState
                    icon={<Briefcase size={20} />}
                    title="No interviews yet"
                    description="Create your first mock interview to practice role-specific questions with AI-powered feedback."
                    actions={
                      <NewInterviewButton />
                    }
                  />
                ) : (
                  <>
                    {recentSessions.map((inv) => (
                      <InterviewCard
                        key={inv.id}
                        interview={inv}
                        stat={sessionStats[inv.mockId]}
                      />
                    ))}
                    {totalSessions > recentSessions.length && (
                      <button
                        onClick={() => setActiveTab('history')}
                        className="flex items-center gap-1.5 w-fit text-sm text-[#FF6A24] hover:text-[#FF5000] transition-colors px-1 py-2">
                        View all {totalSessions} sessions
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </>
                )}
              </div>

              {recentSessions.length > 0 && (
                <div className="min-w-0">
                  <h2 className="hidden lg:block text-xs font-medium text-white/40 uppercase tracking-widest mb-3">
                    Insights
                  </h2>
                  <RightRail
                    stats={overallStats}
                    sessions={interviewList}
                    sessionStats={sessionStats}
                  />
                </div>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 mb-1">
                <h2 className="text-xs font-medium text-white/40 uppercase tracking-widest">
                  All sessions
                </h2>
                <div className="flex gap-1 bg-white/[0.04] border border-white/[0.06] rounded-lg p-0.5">
                  {HISTORY_FILTERS.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setHistoryFilter(filter.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                        historyFilter === filter.id
                          ? 'bg-[#FF5000]/15 text-[#FF6A24]'
                          : 'text-white/40 hover:text-white/70'
                      }`}>
                      {filter.label}
                      <span className="ml-1.5 text-white/30">
                        {historyFilterCounts[filter.id]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {filteredSessions.length === 0 ? (
                <EmptyState
                  icon={<Briefcase size={20} />}
                  title={
                    historyFilter === 'completed'
                      ? 'No completed sessions yet'
                      : 'No sessions in progress'
                  }
                  description={
                    historyFilter === 'completed'
                      ? 'Finish a mock interview and your completed sessions will be listed here.'
                      : 'Start a new mock interview and it will appear here while in progress.'
                  }
                  actions={
                    historyFilter === 'completed' ? undefined : (
                      <NewInterviewButton />
                    )
                  }
                />
              ) : (
                filteredSessions.map((inv) => (
                  <InterviewCard
                    key={inv.id}
                    interview={inv}
                    stat={sessionStats[inv.mockId]}
                  />
                ))
              )}
            </div>
          )}

          {activeTab === 'skills' && (
            <EmptyState
              icon={<Sparkles size={20} />}
              title="No skill-level insights yet"
              description="Skill breakdowns aren't available yet — interviews don't currently capture per-skill ratings. Completed sessions and their feedback remain available in the History tab."
              actions={
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => setActiveTab('history')}
                    className="border border-white/[0.1] bg-white/[0.04] hover:bg-white/[0.08] transition-colors text-white text-sm font-medium px-4 py-2.5 rounded-xl">
                    View history
                  </button>
                  <NewInterviewButton />
                </div>
              }
            />
          )}
        </div>
      </div>

      <JobDetailsModal
        open={isOpen}
        onClose={closeModal}
        onSubmit={handleStartInterview}
        loading={loading}
      />
    </main>
  );
}

function NewInterviewButton() {
  const { openModal } = useInterviewModal();
  return (
    <button
      onClick={openModal}
      className="bg-[#FF5000] hover:bg-[#FF6A24] transition-colors text-white text-sm font-medium px-5 py-2.5 rounded-xl">
      New Interview
    </button>
  );
}
