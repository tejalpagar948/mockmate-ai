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
import { Briefcase, Sparkles, ArrowRight, Mic } from 'lucide-react';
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

const SECTION_LABEL = 'font-plex text-label-sm font-semibold uppercase text-warm-muted';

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
    <div className="flex flex-col">
      <HeaderStrip
        userName={displayGreeting}
        stats={overallStats}
        latestSessionDate={latestSessionDate}
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
        {totalSessions > 0 && (
          <StatTiles stats={overallStats} latestSessionDate={latestSessionDate} />
        )}

        <div>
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
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="flex min-w-0 flex-col gap-4 lg:col-span-8">
                <div className="flex items-center justify-between gap-4">
                  <h2 className={SECTION_LABEL}>Recent sessions</h2>
                  {totalSessions > recentSessions.length && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('history')}
                      className="inline-flex items-center gap-1 text-label-md font-semibold tabular-nums text-accent-deep hover:underline">
                      View all {totalSessions} sessions
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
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
                  <div className="flex flex-col gap-2">
                    {recentSessions.map((inv) => (
                      <InterviewCard
                        key={inv.id}
                        interview={inv}
                        stat={sessionStats[inv.mockId]}
                      />
                    ))}
                  </div>
                )}
              </div>

              {recentSessions.length > 0 && (
                <aside className="flex min-w-0 flex-col gap-4 lg:col-span-4">
                  <h2 className={SECTION_LABEL}>Insights</h2>
                  <RightRail
                    stats={overallStats}
                    sessions={interviewList}
                    sessionStats={sessionStats}
                  />
                </aside>
              )}
            </div>
          )}

          {activeTab === 'history' && (
            <div className="flex flex-col gap-2">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <h2 className={SECTION_LABEL}>All sessions</h2>
                <div className="flex gap-1 rounded-xl border border-warm-line bg-warm-stone p-1">
                  {HISTORY_FILTERS.map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={historyFilter === filter.id}
                      onClick={() => setHistoryFilter(filter.id)}
                      className={`rounded-lg px-3 py-1 text-label-md font-semibold transition-colors ${
                        historyFilter === filter.id
                          ? 'bg-warm-card text-charcoal shadow-sm'
                          : 'text-warm-muted hover:text-charcoal'
                      }`}>
                      {filter.label}
                      <span className="ml-1.5 font-plex tabular-nums text-warm-muted">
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
                    type="button"
                    onClick={() => setActiveTab('history')}
                    className="rounded-xl border border-warm-line bg-warm-card px-4 py-2.5 text-label-lg font-semibold text-charcoal transition-colors hover:border-charcoal">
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
    </div>
  );
}

function NewInterviewButton() {
  const { openModal } = useInterviewModal();
  return (
    <button
      type="button"
      onClick={openModal}
      className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-label-lg font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-warm-white">
      <Mic size={16} aria-hidden="true" />
      New Interview
    </button>
  );
}
