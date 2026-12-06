import { useRef, type KeyboardEvent } from 'react';
import { BrainCircuit, CircleCheck } from 'lucide-react';
import type { DemoTab } from '../utils/types';
import { DEMO_CONTENT } from '../utils/constants';

interface DemoCardProps {
  activeTab: DemoTab;
  onTabChange: (tab: DemoTab) => void;
}

const TABS: { id: DemoTab; label: string }[] = [
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'technical', label: 'Technical' },
  { id: 'system', label: 'System' },
];

// Tailwind needs literal class names; index = bar height step.
const BAR_HEIGHTS = ['h-1', 'h-1', 'h-2', 'h-3', 'h-4', 'h-5', 'h-6'];

export default function DemoCard({ activeTab, onTabChange }: DemoCardProps) {
  const demo = DEMO_CONTENT[activeTab];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight') next = (index + 1) % TABS.length;
    if (e.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    onTabChange(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="relative flex flex-col">
      {/* Studio console */}
      <div className="overflow-hidden rounded-2xl border border-charcoal-line bg-charcoal-surface">
        {/* Top bar: AI identity + round switcher + recording status */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal-line bg-charcoal px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-md border border-charcoal-line bg-charcoal-elevated text-accent">
              <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-label-md font-semibold text-warm-white">
                AI Interviewer · Staff Panel
              </span>
              <span className="font-plex text-label-sm font-semibold tabular-nums text-stone-muted">
                QUESTION 02 OF 05
              </span>
            </div>
          </div>

          <div className="w-full sm:w-auto">
            <div
              role="tablist"
              aria-label="Interview round preview"
              className="grid grid-cols-3 gap-1 rounded-md border border-charcoal-line bg-charcoal-surface p-1">
              {TABS.map((tab, i) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`hero-tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls="hero-demo-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => onTabChange(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, i)}
                    className={`rounded-md px-4 py-1.5 text-label-md font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      selected
                        ? 'bg-accent text-charcoal'
                        : 'text-stone-muted hover:text-warm-white'
                    }`}>
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-md border border-charcoal-line bg-charcoal-elevated px-3 py-1.5 lg:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
            <span className="font-plex text-label-sm font-semibold tabular-nums text-warm-white">
              REC · 01:14
            </span>
          </div>
        </div>

        {/* Workspace: active prompt + live transcript */}
        <div
          role="tabpanel"
          id="hero-demo-panel"
          aria-labelledby={`hero-tab-${activeTab}`}
          className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
          <div className="flex flex-col gap-4 lg:col-span-5 lg:border-r lg:border-charcoal-line lg:pr-8">
            <span className="font-plex text-label-sm font-semibold uppercase text-accent">
              Active Prompt
            </span>
            <p className="text-pretty font-display text-headline-sm font-semibold text-warm-white">
              &ldquo;{demo.question}&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {demo.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-charcoal-line bg-charcoal px-2.5 py-1 font-plex text-label-sm font-semibold text-stone-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                <span className="font-plex text-label-sm font-semibold uppercase text-accent">
                  {demo.status}
                </span>
              </div>
              {/* Live audio waveform */}
              <div className="flex h-6 items-center gap-1" aria-hidden="true">
                {demo.waveform.map((h, i) => (
                  <span
                    key={i}
                    className={`w-1 animate-pulse rounded-sm ${BAR_HEIGHTS[h]} ${
                      h <= 2 ? 'bg-charcoal-line' : 'bg-accent'
                    }`}
                    style={{ animationDelay: `${i * 120}ms` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-charcoal-line bg-charcoal p-4">
              <p className="text-pretty text-body-lg text-warm-white">
                &ldquo;{demo.answerStart}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating AI coaching signal */}
      <div className="relative z-20 mt-4 flex items-start gap-4 rounded-xl border border-accent bg-charcoal-elevated p-4 lg:-mt-6 lg:mr-8 lg:max-w-lg lg:self-end">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-charcoal">
          <CircleCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-1">
          <span className="font-plex text-label-sm font-semibold uppercase text-accent">
            Live AI Signal · Structure Check
          </span>
          <p className="text-body-sm text-warm-white">{demo.tip}</p>
        </div>
      </div>
    </div>
  );
}
