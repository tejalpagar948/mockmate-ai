'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Briefcase,
  Sparkles,
  Clock,
  ArrowRight,
  LoaderCircle,
} from 'lucide-react';

/**
 * JobDetailsModal — "Tell us more about the job you're interviewing for"
 */

export interface JobDetails {
  jobPosition: string;
  skills: string;
  yearsOfExperience: string;
}

interface JobDetailsModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (details: JobDetails) => void;
  loading: boolean;
}

const experienceOptions = [
  '0-1 years',
  '1-3 years',
  '3-5 years',
  '5-8 years',
  '8+ years',
];

export default function JobDetailsModal({
  open,
  onClose,
  onSubmit,
  loading,
}: JobDetailsModalProps) {
  // Store form values
  const [jobPosition, setJobPosition] = useState('');
  const [skills, setSkills] = useState('');
  const [yearsOfExperience, setYearsOfExperience] = useState('');

  const isValid =
    jobPosition.trim() && skills.trim() && yearsOfExperience.trim();

  const handleSubmit = () => {
    if (!isValid) return;

    onSubmit({
      jobPosition: jobPosition.trim(),
      skills: skills.trim(),
      yearsOfExperience: yearsOfExperience.trim(),
    });
  };

  const modalRef = useRef<HTMLDivElement>(null);

  // Escape key listener
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  // Focus trap listener
  useEffect(() => {
    if (!open) return;
    const container = modalRef.current;
    if (!container) return;

    const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusableElements = container.querySelectorAll(focusableSelector);
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    // Auto-focus the first element when opening
    setTimeout(() => {
      firstElement.focus();
    }, 50);

    const handleTabKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    container.addEventListener('keydown', handleTabKeyDown);
    return () => {
      container.removeEventListener('keydown', handleTabKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-4">
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-charcoal/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* modal */}
      <div className="relative flex h-full w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-charcoal-line bg-charcoal-surface text-warm-white shadow-2xl shadow-black/50 sm:max-h-[85vh]">

        {/* header */}
        <div className="relative flex shrink-0 items-start justify-between border-b border-charcoal-line bg-charcoal p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-accent/60 bg-charcoal-elevated text-accent">
              <Sparkles className="h-5 w-5" />
            </span>

            <div>
              <h2 className="font-display text-headline-sm font-semibold text-warm-white">
                Tell us about the job
              </h2>

              <p className="mt-1 hidden text-body-md text-stone-muted md:block">
                We&apos;ll tailor your mock interview to match the role.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-stone-muted transition-colors hover:bg-charcoal-elevated hover:text-warm-white"
            aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* body */}
        <div className="custom-scrollbar relative space-y-5 overflow-y-auto p-6">
          {/* Job position */}
          <div>
            <label
              htmlFor="jobPosition"
              className="mb-2 flex items-center gap-2 text-label-lg font-semibold text-warm-white">
              <Briefcase className="h-4 w-4 text-accent" />
              Job position
            </label>

            <input
              id="jobPosition"
              type="text"
              value={jobPosition}
              onChange={(e) => setJobPosition(e.target.value)}
              placeholder="e.g. Frontend Engineer at Google"
              className="w-full rounded-md border border-charcoal-line bg-charcoal px-4 py-3 text-body-md text-warm-white placeholder:text-stone-muted/70 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
          </div>

          {/* Skills */}

          <div>
            <label
              htmlFor="skills"
              className="mb-2 flex items-center gap-2 text-label-lg font-semibold text-warm-white">
              <Sparkles className="h-4 w-4 text-accent" />
              Your skills
            </label>

            <textarea
              id="skills"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. React, TypeScript, System Design, REST APIs"
              rows={3}
              className="w-full resize-none rounded-md border border-charcoal-line bg-charcoal px-4 py-3 text-body-md text-warm-white placeholder:text-stone-muted/70 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
            />

            <p className="mt-1.5 text-body-sm text-stone-muted">
              Separate skills with commas — we&apos;ll match questions to these.
            </p>
          </div>

          {/* Experience */}

          <div>
            <label
              htmlFor="customYearsExperience"
              className="mb-2 flex items-center gap-2 text-label-lg font-semibold text-warm-white">
              <Clock className="h-4 w-4 text-accent" />
              Years of experience
            </label>

            <div className="flex flex-wrap gap-2">
              {experienceOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setYearsOfExperience(option)}
                  className={`rounded-md border px-3.5 py-2 text-label-lg font-semibold transition-colors ${yearsOfExperience === option
                    ? 'border-accent bg-accent text-charcoal'
                    : 'border-charcoal-line bg-charcoal text-stone-muted hover:border-stone-muted hover:text-warm-white'
                    }`}>
                  {option}
                </button>
              ))}
            </div>

            <input
              id="customYearsExperience"
              type="text"
              value={yearsOfExperience}
              onChange={(e) => setYearsOfExperience(e.target.value)}
              placeholder="Or type your own, e.g. 6 years"
              className="mt-3 w-full rounded-md border border-charcoal-line bg-charcoal px-4 py-3 text-body-md text-warm-white placeholder:text-stone-muted/70 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/25"
            />
          </div>
        </div>

        {/* footer */}

        <div className="relative flex shrink-0 items-center justify-end gap-3 border-t border-charcoal-line bg-charcoal p-6">
          <button
            onClick={onClose}
            className="rounded-md border border-charcoal-line px-5 py-2.5 text-label-lg font-semibold text-warm-white transition-colors hover:border-stone-muted">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={!isValid || loading}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-label-lg font-semibold text-charcoal transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40">
            {loading ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" />
                Generating from AI
              </>
            ) : (
              <>
                Start interview
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
