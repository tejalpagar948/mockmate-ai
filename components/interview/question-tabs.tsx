"use client"

interface Question {
    question: string;
    answer: string;
}

interface QuestionTabsProps {
    questions: Question[];
    activeQ: number;
    onQuestionChange: (index: number) => void;
}

export default function QuestionTabs({ questions, activeQ, onQuestionChange }: QuestionTabsProps) {
    return (
        <div className="inline-flex max-w-full flex-wrap gap-1 self-start rounded-2xl border border-warm-line bg-warm-stone p-1">
            {questions.map((item, i) => (
                <button
                    key={i}
                    type="button"
                    onClick={() => onQuestionChange(i)}
                    aria-pressed={i === activeQ}
                    className={`rounded-xl px-3.5 py-2 text-label-lg font-semibold transition-colors ${i === activeQ
                        ? "bg-charcoal text-warm-white"
                        : "text-warm-muted hover:text-charcoal"
                        }`}
                >
                    Question {i + 1}
                </button>
            ))}
        </div>
    );
}