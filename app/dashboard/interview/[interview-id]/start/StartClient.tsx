"use client";

import { useInterview } from "@/app/context/interview-data-context";
import { useWebcam } from "@/app/context/webcam-context";
import { useState, useRef, useEffect, useMemo } from "react";
import { Circle, Video, WebcamIcon } from "lucide-react";
import QuestionTabs from "@/components/interview/question-tabs";
import QuestionCard from "@/components/interview/question-card";
import LiveVideo from "@/components/interview/live-video";
import useSpeechToText from 'react-hook-speech-to-text';
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import RecordPanel from "@/components/interview/record-panel";
import { useRouter } from "next/navigation";
import { saveAnswerAction, updateInterviewStatusAction, generateFeedbackAction } from "@/app/actions";
import GlobalLoader from "@/components/loader/global-loader";

interface InterviewQuestionAnswers {
    question: string;
    answer: string;
}

export default function StartClient() {
    const { interviewData, loading, interviewId } = useInterview();
    const { isEnabled, isReady, enableCamera, disableCamera } = useWebcam();
    const [activeQ, setActiveQ] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [userAnswer, setUserAnswer] = useState<string>("");
    const { user } = useUser();
    const [isSubmittingAnswer, setIsSubmittingAnswer] = useState(false);
    const router = useRouter();
    const [savedAnswerIds, setSavedAnswerIds] = useState<{ [key: number]: number }>({});
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const [isEndingInterview, setIsEndingInterview] = useState(false);
    const [pendingSubmit, setPendingSubmit] = useState(false);

    const {
        error,
        interimResult,
        isRecording,
        results,
        setResults,
        startSpeechToText,
        stopSpeechToText,
    } = useSpeechToText({
        continuous: true,
        useLegacyResults: false
    });

    const interviewQuestionAnswers = useMemo<InterviewQuestionAnswers[]>(() => {
        if (!interviewData?.jsonMockResp) return [];

        try {
            const parsed = JSON.parse(interviewData.jsonMockResp);

            return parsed.questions.map((item: any) => ({
                question: item.question,
                answer: item.answer,
            }));
        } catch (error) {
            console.error("Failed to parse interview questions:", error);
            return [];
        }
    }, [interviewData]);

    const interviewQuestion = interviewQuestionAnswers[activeQ]?.question ?? "";

    useEffect(() => {
        if (isRecording) {
            timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isRecording]);

    useEffect(() => {
        const answer = results
            .map((result) => typeof result === "string" ? result : result.transcript)
            .join(" ");

        setUserAnswer(answer);
    }, [results]);

    useEffect(() => {
        if (!pendingSubmit || isRecording) return;

        const timer = setTimeout(() => {
            const combinedAnswer = userAnswer.trim();

            if (combinedAnswer.length < 10) {
                toast.error("Answer too short. Please record at least a few sentences.");
                setPendingSubmit(false);
                return;
            }

            (async () => {
                setIsSubmittingAnswer(true);
                try {
                    const saveJson = await saveAnswerAction({
                        mockIdRef: interviewId,
                        question: interviewQuestion,
                        correctAnswer: interviewQuestionAnswers[activeQ]?.answer,
                        userAnswer: combinedAnswer,
                        existingAnswerId: savedAnswerIds[activeQ] ?? null
                    });

                    if (!saveJson || !saveJson.success) {
                        toast.error("Couldn't save your answer. Please try again.");
                        return;
                    }

                    const wasUpdate = Boolean(savedAnswerIds[activeQ]);
                    setSavedAnswerIds(prev => ({ ...prev, [activeQ]: saveJson.id }));
                    toast.success(wasUpdate ? "Answer updated!" : "Answer saved!");
                } catch (err) {
                    console.error("handleRecord error:", err);
                    toast.error("Something went wrong while saving your answer.");
                } finally {
                    setIsSubmittingAnswer(false);
                    setPendingSubmit(false);
                }
            })();
        }, 400);

        return () => clearTimeout(timer);
    }, [pendingSubmit, isRecording, userAnswer, interviewId, interviewQuestion, interviewQuestionAnswers, activeQ, savedAnswerIds]);

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60).toString().padStart(2, "0");
        const sec = (s % 60).toString().padStart(2, "0");
        return `${m}:${sec}`;
    };

    const handleQuestionChange = (i: number) => {
        if (isRecording) stopSpeechToText();
        setActiveQ(i);
        setSeconds(0);
    };

    const handlePrevious = () => {
        if (isRecording) stopSpeechToText();
        setActiveQ((i) => Math.max(i - 1, 0));
        setSeconds(0);
    };

    const handleSkip = () => {
        setUserAnswer('');
        setSeconds(0);
        if (isRecording) stopSpeechToText();
        setActiveQ((i) => Math.min(i + 1, interviewQuestionAnswers.length - 1));
    };

    if (loading || isEndingInterview) {
        return <GlobalLoader />;
    }

    const handleEndInterview = async () => {
        setIsEndingInterview(true);

        try {
            if (isRecording) {
                stopSpeechToText();
            }

            disableCamera();
            await generateFeedbackAction(interviewId);
            await updateInterviewStatusAction({
                mockId: interviewId,
                status: "completed",
            });
            router.push(`/dashboard/interview/${interviewId}/feedback`);
        } catch (error) {
            console.error(error);
            toast.error("Failed to end interview. Please try again.");
            setIsEndingInterview(false);
        }
    };

    const handleRecord = () => {
        if (isRecording) {
            stopSpeechToText();
            setPendingSubmit(true);
        } else {
            setResults([]);
            setUserAnswer("");
            startSpeechToText();
        }
    };

    return (
        <>
            {/* Session header band */}
            <section className="border-b border-charcoal-line bg-charcoal text-warm-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6">
                    <div className="flex min-w-0 flex-col gap-1">
                        <span className="font-plex text-label-sm font-semibold uppercase tabular-nums text-accent">
                            Question {String(activeQ + 1).padStart(2, "0")} of {String(interviewQuestionAnswers.length).padStart(2, "0")}
                        </span>
                        <h1 className="truncate font-display text-headline-sm font-semibold text-warm-white sm:text-headline-md">
                            {interviewData?.jobPosition}
                            <span className="font-normal text-stone-muted"> at Mock Mate AI</span>
                        </h1>
                    </div>
                    <div className="hidden shrink-0 items-center gap-2 rounded-md border border-charcoal-line bg-charcoal-elevated px-3 py-1.5 md:flex">
                        <Circle
                            size={8}
                            aria-hidden="true"
                            className={isRecording ? "animate-pulse fill-accent text-accent" : "fill-stone-muted text-stone-muted"}
                        />
                        <span className="font-plex text-label-sm font-semibold tabular-nums text-warm-white">
                            {isRecording ? "REC" : "IDLE"} · {formatTime(seconds)}
                        </span>
                    </div>
                </div>
            </section>

            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 px-6 py-8 lg:grid-cols-2">
                {/* Left column */}
                <div className="flex flex-col gap-6">
                    <QuestionTabs
                        questions={interviewQuestionAnswers}
                        activeQ={activeQ}
                        onQuestionChange={handleQuestionChange}
                    />
                    <QuestionCard
                        question={interviewQuestion}
                        onSkip={handleSkip}
                        userAnswer={userAnswer}
                        interimResult={interimResult}
                        isLastQuestion={activeQ === interviewQuestionAnswers.length - 1}
                    />
                </div>

                {/* Right column — video + record */}
                <div className="flex flex-col gap-4">
                    <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-charcoal-line bg-charcoal">
                        {isEnabled ? (
                            <LiveVideo className="h-full w-full object-cover" />
                        ) : (
                            <div className="flex flex-col items-center gap-4">
                                <WebcamIcon size={56} className="text-stone-muted/60" aria-hidden="true" />
                                <button
                                    type="button"
                                    onClick={enableCamera}
                                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-label-lg font-semibold text-charcoal transition-colors hover:bg-warm-white"
                                >
                                    <Video size={16} aria-hidden="true" />
                                    Enable Camera & Mic
                                </button>
                            </div>
                        )}

                        {isEnabled && !isReady && (
                            <div className="absolute inset-0 flex items-center justify-center bg-charcoal/60">
                                <span className="font-plex text-label-sm font-semibold uppercase text-stone-muted">Requesting access…</span>
                            </div>
                        )}

                        {isRecording && (
                            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-md bg-charcoal/80 px-3 py-1.5 backdrop-blur">
                                <Circle size={8} className="animate-pulse fill-accent text-accent" aria-hidden="true" />
                                <span className="font-plex text-label-sm font-semibold uppercase text-warm-white">Recording</span>
                            </div>
                        )}
                    </div>

                    <RecordPanel
                        isRecording={isRecording}
                        isSubmittingAnswer={isSubmittingAnswer}
                        seconds={seconds}
                        userAnswer={userAnswer}
                        interimResult={interimResult}
                        onRecord={handleRecord}
                        onPrevious={handlePrevious}
                        onNext={handleSkip}
                        onEndInterview={handleEndInterview}
                        hasPrevious={activeQ > 0}
                        hasNext={activeQ < interviewQuestionAnswers.length - 1}
                    />
                </div>
            </div>
        </>
    );
}
