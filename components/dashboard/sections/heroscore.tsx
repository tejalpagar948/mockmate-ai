// components/dashboard/HeroScore.tsx
"use client"
import Link from 'next/link';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useInterviewModal } from '@/app/context/interview-modal-context';
import { ScoreRing } from './scorering';

interface HeroScoreProps {
  score: number;
  maxScore?: number;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  /** Shows the "Practice again" button, which opens the new-interview modal. */
  showPracticeAgain?: boolean;
}

/** Charcoal report header band used on the feedback page. */
export function HeroScore({
  score,
  maxScore = 10,
  title,
  eyebrow,
  subtitle,
  showPracticeAgain = true,
}: HeroScoreProps) {
  const { openModal } = useInterviewModal();

  return (
    <section className="border-b border-charcoal-line bg-charcoal text-warm-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-label-lg font-semibold text-warm-white/75 transition-colors hover:text-accent">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Dashboard
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-6">
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-charcoal-line bg-charcoal-surface">
              <ScoreRing score={score} max={maxScore} size={64} strokeWidth={5} />
              <div className="absolute flex flex-col items-center">
                <span className="font-plex text-headline-sm font-semibold leading-none tabular-nums text-warm-white">
                  {score}
                </span>
                <span className="font-plex text-label-sm font-semibold leading-none tabular-nums text-warm-white/70">
                  / {maxScore}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              {eyebrow && (
                <span className="font-plex text-label-sm font-semibold uppercase text-accent">
                  {eyebrow}
                </span>
              )}
              <h1 className="font-display text-headline-md font-bold text-warm-white lg:text-headline-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="text-body-md tabular-nums text-warm-white/75">{subtitle}</p>
              )}
            </div>
          </div>

          {showPracticeAgain && (
            <button
              type="button"
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-accent px-6 py-3 text-label-lg font-semibold text-charcoal transition-colors duration-150 hover:bg-warm-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-center">
              <RotateCcw size={16} aria-hidden="true" />
              Practice again
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
