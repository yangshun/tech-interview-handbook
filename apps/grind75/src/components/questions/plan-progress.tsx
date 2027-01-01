import useCompletedQuestions from '../hooks/use-completed-questions';
import QuestionCompletionProgressBar from './question-completion-progress-bar';
import type { Question } from './question-ranker';

export default function PlanProgress({
  questions,
}: Readonly<{ questions: ReadonlyArray<Question> }>) {
  const [completedQuestions] = useCompletedQuestions();
  const completed = questions.filter(({ slug }) =>
    completedQuestions.includes(slug),
  ).length;

  return (
    <div className="space-y-2.5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-bold tracking-[-0.04em] max-sm:sr-only">
          Your plan
        </h2>
        <span className="text-[0.8125rem] whitespace-nowrap text-muted tabular-nums max-sm:font-[620] max-sm:text-ink">
          {completed} / {questions.length} done
        </span>
      </div>
      <QuestionCompletionProgressBar
        label="Questions completed"
        completed={completed}
        total={questions.length}
      />
    </div>
  );
}
