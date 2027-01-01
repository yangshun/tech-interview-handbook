import clsx from 'clsx';
import { RiLockLine } from 'react-icons/ri';
import QuestionDifficultyLabel from './question-difficulty-label';
import type { Question, QuestionDifficulty } from './question-ranker';
import QuestionTopicLabel from './question-topic-label';

export default function QuestionItem({
  index,
  question,
  showTopics,
  isCompleted,
  setIsCompleted,
}: Readonly<{
  index: number;
  question: Question;
  showTopics: boolean;
  isCompleted: boolean;
  setIsCompleted: (completed: boolean) => void;
}>) {
  return (
    <li
      className={clsx(
        'flex items-baseline gap-1.5 px-1.5 text-[0.9375rem] sm:gap-2.5',
        isCompleted && 'bg-done/7',
      )}>
      <label className="-ml-1.5 self-stretch py-3.5 pr-1 pl-1.5">
        <input
          type="checkbox"
          className="size-4.5 translate-y-[0.2rem]"
          aria-label={`Completed ${question.title}`}
          checked={isCompleted}
          onChange={(event) => setIsCompleted(event.target.checked)}
        />
      </label>
      <span className="w-5 shrink-0 text-right text-[0.8125rem] text-muted tabular-nums">
        {index}
      </span>
      <div className="flex min-w-0 grow items-baseline justify-between gap-3 py-3.5">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <a
            className="text-link"
            href={question.url}
            target="_blank"
            rel="noopener noreferrer">
            {question.title}
          </a>
          {question.premium && (
            <span
              className="text-xs font-[550] whitespace-nowrap text-muted"
              title="LeetCode Premium question">
              <RiLockLine
                className="mr-1 inline size-3.5 align-[-0.125rem]"
                aria-hidden="true"
              />
              Premium
            </span>
          )}
          {showTopics && <QuestionTopicLabel topic={question.topic} />}
        </div>
        <div className="flex shrink-0 flex-col-reverse items-end gap-x-3.5 gap-y-1 sm:flex-row sm:items-baseline">
          <span className="text-[0.8125rem] whitespace-nowrap text-muted tabular-nums">
            {question.duration} min
          </span>
          <span className="flex justify-end sm:w-14">
            <QuestionDifficultyLabel
              value={question.difficulty as QuestionDifficulty}
            />
          </span>
        </div>
      </div>
    </li>
  );
}
