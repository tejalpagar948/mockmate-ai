// components/dashboard/InterviewCard.tsx
"use client"
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { formatRelativeDate } from '../utils/format';
import type { Interview, SessionStat } from '../utils/session';

interface InterviewCardProps {
  interview: Interview;
  stat?: SessionStat;
}

export function InterviewCard({ interview, stat }: InterviewCardProps) {
  const { jobPosition, jobExperience, createdAt, jobDesc, status, mockId } =
    interview;

  const completed = status === 'completed';
  const questionCount = stat?.questionCount ?? 0;
  const answeredCount = stat?.answeredCount ?? 0;
  const avgRating = stat?.avgRating ?? null;

  const tags = Array.from(
    new Map(
      jobDesc
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)
        .map((tag) => [tag.toLowerCase(), tag])
    ).values()
  );

  const href = completed
    ? `/dashboard/interview/${mockId}/feedback`
    : `/dashboard/interview/${mockId}`;

  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-warm-line bg-warm-card p-5 transition-colors duration-150 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-6">
      <div className="flex min-w-0 items-center gap-4">
        {avgRating !== null ? (
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
            <span className="font-plex text-title-md font-semibold leading-none tabular-nums">
              {avgRating.toFixed(1)}
            </span>
            <span className="font-plex text-label-sm font-semibold leading-none">/10</span>
          </div>
        ) : (
          <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-warm-stone text-warm-muted">
            <span className="text-center font-plex text-label-sm font-semibold leading-tight">
              not
              <br />
              rated
            </span>
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="max-w-full truncate font-display text-title-md font-semibold text-charcoal">
              {jobPosition}
            </h3>
            <span
              className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-label-md font-semibold ${
                completed
                  ? 'bg-success-soft text-success-ink'
                  : 'bg-warning-soft text-warning-ink'
              }`}>
              {completed ? 'Completed' : 'In progress'}
            </span>
          </div>

          <p className="truncate text-body-sm tabular-nums text-warm-muted" suppressHydrationWarning>
            {jobExperience} · {formatRelativeDate(createdAt)} ·{' '}
            {questionCount > 0
              ? `${answeredCount}/${questionCount} answered`
              : 'no questions'}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-warm-stone px-2 py-0.5 font-plex text-label-sm font-semibold text-charcoal">
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="rounded-md bg-warm-stone px-2 py-0.5 font-plex text-label-sm font-semibold tabular-nums text-charcoal">
                  +{tags.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <ArrowRight
        size={20}
        className="shrink-0 text-warm-muted transition-colors group-hover:text-accent"
        aria-hidden="true"
      />
    </Link>
  );
}
