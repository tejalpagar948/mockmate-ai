"use client"

import { Volume2, Check, ChevronRight } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

interface QuestionCardProps {
    question: string;
    onSkip: () => void;
    isLastQuestion?: boolean;
    userAnswer?: string;
    interimResult?: string;
}

export default function QuestionCard({ question, onSkip, userAnswer, interimResult, isLastQuestion }: QuestionCardProps) {

    const SPEECH_DELAY_MS = 900;

    useEffect(() => {
        if (!question) return;
        window.speechSynthesis.cancel();
        const timer = setTimeout(() => textToSpeech(question), SPEECH_DELAY_MS);
        return () => {
            clearTimeout(timer);
            window.speechSynthesis.cancel();
        };
    }, [question]);

    const textToSpeech = (text: string) => {
        if ('speechSynthesis' in window) {
            const speech = window.speechSynthesis;
            speech.speak(new SpeechSynthesisUtterance(text));
        } else {
            toast.error("Your browser does not support text to speech");
        }
    }

    return (
        <div className="flex flex-col gap-6">
            {/* Active prompt — charcoal studio console */}
            <div className="flex flex-col gap-4 rounded-2xl border border-charcoal-line bg-charcoal-surface p-6 text-warm-white">
                <div className="flex items-start justify-between gap-4">
                    <span className="font-plex text-label-sm font-semibold uppercase text-accent">AI Interviewer · Active prompt</span>
                    <button
                        type="button"
                        aria-label="Read question aloud"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-charcoal-line bg-charcoal-elevated text-stone-muted transition-colors hover:text-warm-white"
                        onClick={() => textToSpeech(question)}>
                        <Volume2 size={15} aria-hidden="true" />
                    </button>
                </div>
                <p className="text-pretty font-display text-headline-sm font-semibold text-warm-white">
                    {question}
                </p>
            </div>

            {/* Coaching signal */}
            <div className="flex items-start gap-4 rounded-xl border border-accent bg-charcoal-elevated p-4">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-charcoal">
                    <Check size={16} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                    <span className="font-plex text-label-sm font-semibold uppercase text-accent">Live AI Signal · Structure Check</span>
                    <p className="text-body-sm text-warm-white">
                        Use STAR: set up the Situation, your Task, the Action you took, and the Result. Tap Record Answer when ready.
                    </p>
                </div>
            </div>

            <div className="min-h-[180px] flex-1 rounded-2xl border border-warm-line bg-warm-card p-6">
                <p className="mb-2 font-plex text-label-sm font-semibold uppercase text-warm-muted">
                    Your answer
                </p>
                <p className="whitespace-pre-wrap text-body-md text-charcoal">
                    {userAnswer || ''}
                    {interimResult && ` ${interimResult}`}
                </p>
            </div>

            {!isLastQuestion && (
                <button
                    type="button"
                    onClick={onSkip}
                    className="ml-auto flex items-center gap-1 text-label-lg font-semibold text-warm-muted transition-colors hover:text-charcoal"
                >
                    Skip to next question
                    <ChevronRight size={15} />
                </button>
            )}
        </div>
    );
}