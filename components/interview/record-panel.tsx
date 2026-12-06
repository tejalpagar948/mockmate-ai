"use client";

import { Mic, ChevronLeft, ChevronRight, Square, Loader2 } from "lucide-react";
import NavControlButton from "./nav-control-button";

interface RecordPanelProps {
    isRecording: boolean;
    isSubmittingAnswer: boolean;
    seconds: number;
    userAnswer: string;
    interimResult: string | undefined;
    onRecord: () => void;
    onPrevious: () => void;
    onNext: () => void;
    onEndInterview: () => void;
    hasPrevious: boolean;
    hasNext: boolean;
    // isPending: boolean;
}

export default function RecordPanel({
    isRecording,
    isSubmittingAnswer,
    seconds,
    userAnswer,
    interimResult,
    onRecord,
    onPrevious,
    onNext,
    onEndInterview,
    hasPrevious,
    hasNext,
    // isPending
}: RecordPanelProps) {

    const buttonLabel = (() => {
        if (isSubmittingAnswer) return "Analyzing your response";
        if (isRecording) return "Stop Recording";
        if (userAnswer.length > 0) return "Re-record Answer";
        return "Record Answer";
    })();

    return (
        <>
            <button
                type="button"
                onClick={onRecord}
                disabled={isSubmittingAnswer}
                className={`flex items-center justify-center gap-2 rounded-xl py-3.5 text-label-lg font-semibold transition-colors disabled:cursor-wait disabled:opacity-70 ${isRecording
                    ? "border border-accent bg-charcoal-elevated text-warm-white hover:bg-charcoal"
                    : "bg-accent text-charcoal hover:bg-charcoal hover:text-warm-white"
                    }`}
            >
                <Mic size={17} aria-hidden="true" />
                {buttonLabel}
            </button>

            <div className="rounded-2xl border border-charcoal-line bg-charcoal p-5">
                <div className="mb-3 flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${isRecording ? "animate-pulse bg-accent" : "bg-charcoal-line"}`} aria-hidden="true" />
                    <p className={`font-plex text-label-sm font-semibold uppercase ${isRecording ? "text-accent" : "text-stone-muted"}`}>
                        {isRecording ? "Listening · Live voice stream" : "Your answer will appear here"}
                    </p>
                </div>
                <div className="flex h-8 items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={i}
                            className={`flex-1 rounded-sm transition-all duration-300 ${isRecording ? "bg-accent" : "bg-charcoal-line"
                                }`}
                            style={{
                                height: isRecording
                                    ? `${20 + Math.sin(i * 0.7 + seconds) * 60 + 20}%`
                                    : "15%",
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-3">
                <NavControlButton
                    label="Previous"
                    icon={ChevronLeft}
                    onClick={onPrevious}
                    disabled={!hasPrevious}
                />
                <NavControlButton
                    label="Next"
                    icon={ChevronRight}
                    iconPosition="right"
                    onClick={onNext}
                    disabled={!hasNext}
                />
                <NavControlButton
                    // label={isPending ? "Ending..." : "End Interview"}
                    label="End Interview"
                    // icon={isPending ? Loader2 : Square}
                    icon={Square}
                    onClick={onEndInterview}
                    variant="end"
                    disabled={hasNext}
                />
            </div>
        </>
    );
}