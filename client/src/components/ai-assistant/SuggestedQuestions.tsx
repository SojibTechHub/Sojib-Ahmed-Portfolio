export const SUGGESTED_QUESTIONS = [
  'Who is Sojib Ahmed?',
  'Explain ShopX BD & FoodFlow architecture',
  'Show Sojib’s Resume & WhatsApp',
  'বাংলায় সোজিবের সেরা প্রজেক্টগুলো বলো',
  'Write a clean React debounce hook',
  'What certificates & internships does he have?',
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
      <p className="mb-2.5 px-0.5 text-[11px] font-mono uppercase tracking-wider text-accent">
        Try asking anything
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(question)}
            className="rounded-xl border border-border/90 bg-[#0b182c]/80 px-3 py-1.5 text-left text-xs leading-4 text-secondary outline-none transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50"
          >
            {question}
          </button>
        ))}
      </div>
    </section>
  );
}
