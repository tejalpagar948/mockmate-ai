"use client";

import { useState } from "react";
import { ChevronDown, TrendingUp, TrendingDown } from "lucide-react";

export interface FeedbackItem {
    id: number;
    question: string;
    userAnswer: string;
    correctAnswer: string;
    rating: number;
    feedback: string;
}

interface FeedbackDetailsProps {
    feedbackList: FeedbackItem[];
    bestQuestion: FeedbackItem | null;
    weakestQuestion: FeedbackItem | null;
}

// Rating badge colours: green = strong, amber = okay, red = weak.
const badgeTone = (rating: number) => {
    if (rating >= 8) return "bg-success-soft text-success-ink";
    if (rating >= 5) return "bg-warning-soft text-warning-ink";
    return "bg-error-soft text-error-ink";
};

const LABEL = "font-plex text-label-sm font-semibold uppercase";

export default function FeedbackDetails({
    feedbackList,
    bestQuestion,
    weakestQuestion,
}: FeedbackDetailsProps) {
    // The first question starts expanded, as in the report design.
    const [expandedId, setExpandedId] = useState<number | null>(
        feedbackList[0]?.id ?? null
    );

    const toggleExpand = (id: number) => {
        setExpandedId((prev) => (prev === id ? null : id));
    };

    const highlightCard =
        "flex h-full flex-col gap-2 rounded-2xl border border-warm-line bg-warm-card p-6 text-left transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
            {(bestQuestion || weakestQuestion) && (
                <section aria-label="Performance highlights" className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
                    {bestQuestion && (
                        <button type="button" onClick={() => setExpandedId(bestQuestion.id)} className={highlightCard}>
                            <span className="flex items-center gap-1">
                                <TrendingUp size={16} className="text-success" aria-hidden="true" />
                                <span className={`${LABEL} text-success`}>Strongest answer</span>
                            </span>
                            <span className="line-clamp-2 text-body-md text-charcoal">
                                {bestQuestion.question}
                            </span>
                        </button>
                    )}
                    {weakestQuestion && (
                        <button type="button" onClick={() => setExpandedId(weakestQuestion.id)} className={highlightCard}>
                            <span className="flex items-center gap-1">
                                <TrendingDown size={16} className="text-warning" aria-hidden="true" />
                                <span className={`${LABEL} text-warning`}>Needs improvement</span>
                            </span>
                            <span className="line-clamp-2 text-body-md text-charcoal">
                                {weakestQuestion.question}
                            </span>
                        </button>
                    )}
                </section>
            )}

            <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h2 className={`${LABEL} text-warm-muted`}>All questions</h2>
                    <span className={`${LABEL} tabular-nums text-warm-muted`}>
                        {feedbackList.length} reviewed
                    </span>
                </div>

                {feedbackList.length === 0 ? (
                    <p className="rounded-2xl border border-warm-line bg-warm-card p-6 text-body-md text-warm-muted">
                        No answers were recorded for this interview.
                    </p>
                ) : (
                    <div className="flex flex-col gap-2">
                        {feedbackList.map((item) => {
                            const isOpen = expandedId === item.id;
                            const panelId = `feedback-panel-${item.id}`;
                            return (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-2xl border border-warm-line bg-warm-card">
                                    <button
                                        type="button"
                                        onClick={() => toggleExpand(item.id)}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-warm-stone/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                                        <span className="flex min-w-0 items-center gap-4">
                                            <span
                                                className={`flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl ${badgeTone(item.rating)}`}>
                                                <span className="font-plex text-title-md font-semibold leading-none tabular-nums">
                                                    {item.rating}
                                                </span>
                                                <span className="font-plex text-label-sm font-semibold leading-none">/10</span>
                                            </span>
                                            <span className="font-display text-title-md font-semibold text-charcoal">
                                                {item.question}
                                            </span>
                                        </span>
                                        <ChevronDown
                                            size={20}
                                            aria-hidden="true"
                                            className={`shrink-0 text-warm-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {isOpen && (
                                        <div
                                            id={panelId}
                                            className="flex flex-col gap-4 border-t border-warm-line bg-warm-stone/50 px-6 pt-4 pb-6">
                                            <div className="flex flex-col gap-2">
                                                <span className={`${LABEL} text-accent-deep`}>AI Feedback</span>
                                                <p className="text-body-md text-warm-muted">
                                                    {item.feedback || "Feedback is not available for this answer yet."}
                                                </p>
                                            </div>
                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                <div className="flex flex-col gap-2 rounded-xl border border-warm-line bg-warm-card p-4">
                                                    <span className={`${LABEL} text-warm-muted`}>Your answer</span>
                                                    <p className="text-body-md text-charcoal">
                                                        {item.userAnswer || "No answer recorded."}
                                                    </p>
                                                </div>
                                                <div className="flex flex-col gap-2 rounded-xl border border-warm-line bg-warm-card p-4">
                                                    <span className={`${LABEL} text-warm-muted`}>Correct answer</span>
                                                    <p className="text-body-md text-charcoal">{item.correctAnswer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
