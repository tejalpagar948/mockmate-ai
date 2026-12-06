import { CodeXml, LibraryBig, TrendingUp, Zap } from 'lucide-react';
import type { DemoContent, DemoTab, BentoFeature, FaqItem } from './types';

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    label: "Questions",
    href: "/#faq",
  },
  {
    label: "Upgrade",
    href: "/dashboard/upgrade",
  },
  {
    label: "How It Works?",
    href: "/#process",
  },
];

export const DEMO_CONTENT: Record<DemoTab, DemoContent> = {
  behavioral: {
    question: "Tell me about a time you disagreed with a teammate's approach.",
    answerStart:
      'In a recent sprint, a teammate wanted to hardcode config values directly into components. I walked them through our environment setup and proposed a typed config module instead...',
    tip: 'Use STAR: set up the Situation, your Task, the Action you took, and quantify the Result.',
    tags: ['Leadership', 'STAR Framework'],
    status: 'Listening · Live Voice Stream',
    waveform: [2, 4, 6, 3, 5, 4, 6, 2, 4, 3],
  },
  technical: {
    question: 'How do you prevent unnecessary re-renders in a large React list?',
    answerStart:
      'I stabilize callbacks with useCallback, virtualize long rows, and keep state local to leaf nodes after profiling with React DevTools...',
    tip: "Mention trade-offs: memoization has a cost, so profile first and explain when you'd reach for virtualization.",
    tags: ['React', 'Performance'],
    status: 'Scoring · Real-Time Analysis',
    waveform: [3, 5, 4, 6, 3, 5, 2, 4, 6, 3],
  },
  system: {
    question: 'Design a real-time voice transcription pipeline with sub-300ms latency.',
    answerStart:
      'I would stream PCM audio chunks over WebSockets to regional edge workers, buffer partial hypotheses, and handle backpressure cleanly...',
    tip: 'Call out scaling bottlenecks early — interviewers want to see you anticipate them.',
    tags: ['Architecture', 'WebSockets'],
    status: 'Listening · Live Voice Stream',
    waveform: [4, 6, 5, 3, 6, 4, 2, 5, 3, 4],
  },
};

export const BENTO_FEATURES: BentoFeature[] = [
  {
    icon: LibraryBig,
    title: 'Role-specific question banks',
    desc: 'Frontend, backend, system design, and DSA — matched to the company and level you are targeting.',
  },
  {
    icon: Zap,
    title: 'Instant answer feedback',
    desc: 'Clarity, structure, and accuracy scored right after you finish speaking.',
  },
  {
    icon: CodeXml,
    title: 'Live coding rounds',
    desc: 'Solve problems in a real editor while the AI asks follow-ups on time and space trade-offs.',
  },
  {
    icon: TrendingUp,
    title: 'Personalized weak-spot tracking',
    desc: 'Your dashboard shows exactly what to practice next, based on past sessions and rated answers.',
  },
];

export const PROCESS_STEPS = [
  { n: '01', title: 'Pick a role', desc: 'Select stack, seniority, and round focus.' },
  { n: '02', title: 'Run the interview', desc: 'Answer out loud with live transcription.' },
  { n: '03', title: 'Get your score', desc: 'Review 1–10 ratings across every question.' },
  { n: '04', title: 'Fix weak spots', desc: 'Target low-scoring topics on your next run.' },
];

export const FAQS: FaqItem[] = [
  {
    q: 'Is Mock Mate AI free to use?',
    a: 'Your first interview is free. After that, you can upgrade for unlimited sessions, detailed scoring history, and advanced system design rounds.',
  },
  {
    q: 'Can I practice with voice, or only typing?',
    a: 'Both voice and text are supported. Speak naturally with real-time speech-to-text transcription or type your response in quiet environments.',
  },
  {
    q: 'Does it cover system design interviews?',
    a: 'Yes. System design rounds test architecture trade-offs, data modeling, caching, and scalability with dynamic AI follow-up questions.',
  },
  {
    q: 'How is my score calculated?',
    a: 'Each answer is evaluated out of 10 on technical accuracy, depth of trade-offs, and communication clarity, then aggregated into your Feedback Report.',
  },
];
