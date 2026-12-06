import { ChevronDown } from 'lucide-react';

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: FaqItemProps) {
  const answerId = `faq-answer-${question.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-warm-line bg-warm-card">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors duration-150 hover:bg-warm-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
        <span className="text-title-md font-semibold text-charcoal">{question}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-warm-muted transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {/* grid-rows trick animates to the content's natural height */}
      <div
        role="region"
        id={answerId}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows] duration-200 ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}>
        <div className="overflow-hidden">
          <div className="border-t border-warm-line px-6 pt-1 pb-6">
            <p className="pt-3 text-body-md text-warm-muted">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
