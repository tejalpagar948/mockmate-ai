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
        <div className="min-h-screen text-white font-sans relative overflow-hidden">
            <main className="relative  w-[90%] md:w-full lg:max-w-6xl mx-auto py-8">
                {/* Session header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-lg font-semibold">
                            {interviewData?.jobPosition}<span className="text-gray-500 font-normal"> at Mockmate AI</span>
                        </h1>
                        <p className="text-sm text-gray-500 mt-0.5">
                            Question {activeQ + 1} of {interviewQuestionAnswers.length}
                        </p>
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 hidden md:flex">
                        <Circle
                            size={8}
                            className={isRecording ? "fill-[#FF5000] text-[#FF5000] animate-pulse" : "fill-gray-600 text-gray-600"}
                        />
                        <span className="text-sm font-medium tabular-nums text-gray-300">{formatTime(seconds)}</span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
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
                        <div className="relative aspect-video rounded-3xl bg-[#040404] border border-white/5 overflow-hidden flex items-center justify-center">
                            {isEnabled ? (
                                <LiveVideo className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex flex-col items-center gap-4">
                                    <WebcamIcon size={64} className="text-white/30" />
                                    <button
                                        onClick={enableCamera}
                                        className="flex items-center gap-2 bg-[#FF5000] hover:bg-[#FF6A24] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                                    >
                                        <Video size={16} />
                                        Enable Camera & Mic
                                    </button>
                                </div>
                            )}

                            {isEnabled && !isReady && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                    <span className="text-xs text-gray-400">Requesting access…</span>
                                </div>
                            )}

                            {isRecording && (
                                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur px-3 py-1.5 rounded-full">
                                    <Circle size={8} className="fill-[#FF5000] text-[#FF5000] animate-pulse" />
                                    <span className="text-xs font-medium">Recording</span>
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
            </main >
        </div >
    );
}
