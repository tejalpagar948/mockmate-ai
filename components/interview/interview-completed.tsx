"use client";

import { Check, FileBarChart2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useInterview } from "@/app/context/interview-data-context";

interface InterviewCompletedProps {
    role?: string;
    totalQuestions?: number;
    duration?: string;
    interviewId: string;
}

export default function InterviewCompleted({
    role,
    totalQuestions = 5,
    duration = "12m 40s",
    interviewId,
}: InterviewCompletedProps) {
    const router = useRouter();
    const { interviewData } = useInterview();
    
    const displayRole = role || interviewData?.jobPosition || "Frontend developer";


    const handleViewFeedback = () => {
        router.push(`/dashboard/interview/${interviewId}/feedback`);
    };

    return (
        <div className="flex flex-1 items-center justify-center px-6 py-12">
            <div className="flex w-full max-w-lg flex-col items-center gap-6 rounded-2xl border border-warm-line bg-warm-card px-8 py-12 text-center">
                {/* Success icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-success-soft text-success-ink">
                    <Check className="h-8 w-8" strokeWidth={2.5} aria-hidden="true" />
                </div>

                {/* Heading */}
                <div>
                    <span className="font-plex text-label-sm font-semibold uppercase text-success">Interview complete</span>
                    <h1 className="mt-1 mb-2 font-display text-headline-md font-bold text-charcoal">
                        Interview completed
                    </h1>
                    <p className="mx-auto max-w-sm text-body-md text-warm-muted">
                        Great job! You answered all {totalQuestions} questions. Your
                        responses are being analyzed to generate a detailed performance
                        report.
                    </p>
                </div>

                {/* Summary strip */}
                <div className="flex w-full justify-between gap-4 rounded-xl border border-warm-line bg-warm-white px-5 py-4">
                    <div className="text-left">
                        <p className="mb-1 font-plex text-label-sm font-semibold uppercase text-warm-muted">Role</p>
                        <p className="text-label-lg font-semibold text-charcoal">{displayRole}</p>
                    </div>
                    <div className="text-left">
                        <p className="mb-1 font-plex text-label-sm font-semibold uppercase text-warm-muted">Questions</p>
                        <p className="text-label-lg font-semibold text-charcoal">
                            {totalQuestions} of {totalQuestions}
                        </p>
                    </div>
                    <div className="text-left">
                        <p className="mb-1 font-plex text-label-sm font-semibold uppercase text-warm-muted">Duration</p>
                        <p className="text-label-lg font-semibold text-charcoal">{duration}</p>
                    </div>
                </div>

                {/* CTA */}
                <button
                    onClick={handleViewFeedback}
                    type="button"
                    className="mt-1 inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-label-lg font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-warm-white"
                >
                    <FileBarChart2 className="h-[18px] w-[18px]" aria-hidden="true" />
                    View feedback
                </button>

                <p className="-mt-1 text-body-sm text-warm-muted">
                    Your feedback report will be ready in a few seconds.
                </p>
            </div>
        </div>
    );
}