'use client';

import { Mic } from 'lucide-react';
import { useInterviewModal } from '@/app/context/interview-modal-context';

export default function CtaSection() {
  const { openModal } = useInterviewModal();

  return (
    <section className="relative border-t border-charcoal-line bg-charcoal py-20 text-warm-white">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <h2 className="text-balance font-display text-headline-md font-bold text-warm-white lg:text-headline-lg">
          Your next interview starts here.
        </h2>
        <p className="max-w-xl text-pretty text-body-lg text-stone-muted">
          Run your first mock interview free — no credit card, no scheduling,
          just you and the AI interviewer.
        </p>
        <button
          type="button"
          onClick={openModal}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-8 py-3 text-label-lg font-semibold text-charcoal transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal">
          <Mic className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
          Start Free Interview
        </button>
      </div>
    </section>
  );
}
