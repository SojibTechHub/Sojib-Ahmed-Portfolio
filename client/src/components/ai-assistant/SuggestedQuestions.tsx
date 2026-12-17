export const SUGGESTED_QUESTIONS = [
  'Who is Sojib?',
  'Tell me about his 10 flagship projects.',
  'What is ShopX BD Enterprise?',
  'Tell me about FoodFlow & SkillForge.',
  'What verified internships & certificates does he have?',
  'Where can I get his Resume?',
  'How can I contact him on WhatsApp?',
  'What technologies does he know?',
] as const;

interface SuggestedQuestionsProps {
  questions?: readonly string[];
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export function SuggestedQuestions({
  questions = SUGGESTED_QUESTIONS,
  onSelect,
  disabled = false,
}: SuggestedQuestionsProps) {
  return (
    <section aria-label="Suggested questions" className="mb-4">
      <p className="mb-2.5 px-0.5 text-xs font-medium text-secondary">
        Suggested questions
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(question)}
            className="rounded-full border border-border bg-surface px-3 py-2 text-left text-xs leading-4 text-secondary outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>
    </section>
  );
}
