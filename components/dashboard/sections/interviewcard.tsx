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
      className="group block bg-[#0E0E10] bg-gradient-to-br from-[#FF5000]/8 to-[#FF5000]/0 border border-white/[0.07] rounded-xl p-4 hover:border-[#FF5000]/30 transition-all">
      <div className="flex items-center gap-4">
        {avgRating !== null ? (
          <div className="shrink-0 w-14 h-14 rounded-xl bg-[#FF5000]/10 border border-[#FF5000]/20 flex flex-col items-center justify-center">
            <span className="text-lg font-bold leading-none text-[#FF5101]">
              {avgRating.toFixed(1)}
            </span>
            <span className="text-[10px] text-white/40 leading-none mt-0.5">
              /10
            </span>
          </div>
        ) : (
          <div className="shrink-0 w-14 h-14 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
            <span className="text-white/30 text-[10px] text-center leading-tight px-1">
              not
              <br />
              rated
            </span>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-white font-medium text-sm truncate max-w-full">
              {jobPosition}
            </span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${
                completed
                  ? 'bg-[#FF5000]/10 text-[#FF6A24] border-[#FF5000]/20'
                  : 'bg-white/5 text-white/50 border-white/[0.07]'
              }`}>
              {completed ? 'Completed' : 'In progress'}
            </span>
          </div>

          <p
            className="text-white/30 text-xs mb-1.5 truncate"
            suppressHydrationWarning>
            {jobExperience} · {formatRelativeDate(createdAt)} ·{' '}
            {questionCount > 0
              ? `${answeredCount}/${questionCount} answered`
              : 'no questions'}
          </p>

          <div className="hidden sm:flex flex-wrap gap-1.5">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] bg-white/5 text-white/50 px-2 py-0.5 rounded-full border border-white/[0.07]">
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-[10px] text-white/30 px-1.5 py-0.5">
                +{tags.length - 3} more
              </span>
            )}
          </div>
        </div>

        <ArrowRight
          size={16}
          className="shrink-0 text-white/20 group-hover:text-[#FF5000] transition-colors"
        />
      </div>
    </Link>
  );
}
