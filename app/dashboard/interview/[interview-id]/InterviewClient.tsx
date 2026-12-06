"use client";

import { useWebcam } from "@/app/context/webcam-context";
import { Video, WebcamIcon, ShieldCheck, Briefcase, FileText, Clock, ArrowRight } from "lucide-react";
import LiveVideo from "@/components/interview/live-video";
import Link from "next/link";
import { useInterview } from "@/app/context/interview-data-context";
import InterviewCompleted from "@/components/interview/interview-completed";
import PageHeader from "@/components/common/page-header";

export default function InterviewClient() {
  const { interviewData, interviewId } = useInterview();
  const { isEnabled, isReady, enableCamera } = useWebcam();

  if (interviewData?.status === 'completed') {
    return (
      <InterviewCompleted interviewId={interviewId} />
    );
  }

  if (!interviewData) {
    return (
      <div className="flex flex-1 items-center justify-center px-6 py-24">
        <p className="font-plex text-label-sm font-semibold uppercase text-warm-muted">
          Interview not found.
        </p>
      </div>
    );
  }

  const { jobPosition, jobDesc, jobExperience } = interviewData;

  const details = [
    { icon: Briefcase, label: "Job role / position", value: jobPosition },
    { icon: FileText, label: "Job description / tech stack", value: jobDesc },
    { icon: Clock, label: "Years of experience", value: jobExperience },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Interview setup"
        title="Let's Get Started"
        description="Check your role details, turn on your camera and mic, then start when you're ready."
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 px-6 py-8 lg:grid-cols-2">
        {/* Left column — role details */}
        <div className="flex flex-col gap-4">
          <article className="flex flex-col gap-6 rounded-2xl border border-warm-line bg-warm-card p-6 sm:p-8">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col gap-1">
                <span className="flex items-center gap-2 font-plex text-label-sm font-semibold uppercase text-accent-deep">
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </span>
                <p className="text-body-lg font-semibold text-charcoal">{value}</p>
              </div>
            ))}
          </article>

          <div className="flex items-start gap-4 rounded-xl border border-accent bg-charcoal-elevated p-4 text-warm-white">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent text-charcoal">
              <ShieldCheck size={16} aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-plex text-label-sm font-semibold uppercase text-accent">
                Before you start
              </span>
              <p className="text-body-sm text-warm-white">
                Enable your video, webcam, and microphone to start your AI-generated mock
                interview. It has 5 questions you can answer, and at the end you&apos;ll get a
                report based on your answers.
              </p>
              <p className="text-body-sm text-stone-muted">
                NOTE: We never record your video. Webcam access can be disabled at any
                time if you want.
              </p>
            </div>
          </div>
        </div>

        {/* Right column — camera */}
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
          </div>

          {/* Start button — located below the camera, only visible when ready */}
          {isReady && (
            <Link
              href={`/dashboard/interview/${interviewId}/start`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-label-lg font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-warm-white"
            >
              Start Interview
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
