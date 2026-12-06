export type DemoTab = 'behavioral' | 'technical' | 'system';

export interface DemoContent {
  question: string;
  answerStart: string;
  tip: string;
  tags: [string, string];
  status: string;
  waveform: number[];
}

export interface BentoFeature {
  icon: React.ElementType;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}