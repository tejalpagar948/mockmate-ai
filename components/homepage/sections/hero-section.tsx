'use client';

import { useState } from 'react';
import { ArrowRight, Mic } from 'lucide-react';
import DemoCard from '../elements/democard';
import type { DemoTab } from '../utils/types';
import { useInterviewModal } from '@/app/context/interview-modal-context';

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('behavioral');
  const { openModal } = useInterviewModal();

  return (
    <section className="relative overflow-hidden border-b border-charcoal-line bg-charcoal pt-12 pb-20 text-warm-white">
      {/* Soft accent glow in place of the design's photographic backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_0%,rgba(255,107,53,0.10),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6">
        {/* Asymmetric headline + supporting action row */}
        <div className="grid grid-cols-1 items-end gap-6 pt-4 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 self-start">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />
              <span className="font-plex text-label-sm font-semibold uppercase text-accent">
                AI Interview Studio · 24/7 Voice
              </span>
            </div>

            <h1 className="text-balance font-display text-display-sm font-bold text-warm-white lg:text-display-lg">
              Think clearly.
              <br />
              Speak <span className="text-accent">confidently.</span>
            </h1>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5 lg:pb-1">
            <p className="max-w-prose text-pretty text-body-lg text-stone-muted">
              Practice real interviews with an AI interviewer that listens,
              challenges, and helps you improve.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-label-lg font-semibold text-charcoal transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal">
                <Mic className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                Start Free Interview
              </button>
              <a
                href="#faq"
                className="inline-flex items-center justify-center gap-1 rounded-md border border-charcoal-line px-4 py-3 text-label-lg font-semibold text-warm-white transition-colors duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                Common questions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <DemoCard activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </section>
  );
}
