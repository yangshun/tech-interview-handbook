import clsx from 'clsx';
import { useId, useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import { formatTitle } from './format-title';
import QuestionCompletionProgressBar from './question-completion-progress-bar';
import QuestionItem from './question-item';
import type { Question } from './question-ranker';

export const questionListClassname =
  'divide-y divide-dashed border-b-2 border-dotted';

export default function QuestionGroup({
  title: slug,
  questions,
  completedQuestions,
  showTopics,
  toggleComplete,
}: Readonly<{
  title: string;
  questions: ReadonlyArray<Question>;
  completedQuestions: ReadonlyArray<string>;
  showTopics: boolean;
  toggleComplete: (question: Question, completed: boolean) => void;
}>) {
  const listId = useId();
  const title = formatTitle(slug);
  const completed = questions.reduce(
    (acc, question) =>
      acc + (completedQuestions.includes(question.slug) ? 1 : 0),
    0,
  );
  const completedAllInGroup = completed === questions.length;
  const [isExpanded, setIsExpanded] = useState(!completedAllInGroup);

  return (
    <section>
      {/* It stays in view as the questions scroll, below the toolbar if that does.
          They overlap by a pixel, or zooming can open a gap between them. */}
      <div className="z-[1] flex items-center gap-4 border-b bg-desk md:sticky md:-top-px lg:top-15.5">
        <h2 className="grow text-xl font-bold tracking-[-0.04em] sm:text-2xl">
          <button
            className="flex w-full items-center gap-3 py-3 text-left"
            aria-expanded={isExpanded}
            aria-controls={listId}
            type="button"
            onClick={() => {
              setIsExpanded(!isExpanded);
            }}>
            <span className="marker">{title}</span>
            <span
              className={clsx(
                'ml-auto text-[0.8125rem] font-[620] tracking-normal whitespace-nowrap tabular-nums',
                completedAllInGroup ? 'text-done' : 'text-muted',
              )}>
              {completed} / {questions.length}
              {completedAllInGroup && ' done'}
            </span>
            <span className="w-20 sm:w-36">
              <QuestionCompletionProgressBar
                label={`${title} completed`}
                completed={completed}
                total={questions.length}
              />
            </span>
            <RiArrowDownSLine
              className={clsx('shrink-0', isExpanded && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
        </h2>
      </div>
      <ul id={listId} className={questionListClassname} hidden={!isExpanded}>
        {questions.map((question, index) => (
          <QuestionItem
            key={question.slug}
            index={index + 1}
            question={question}
            showTopics={showTopics}
            isCompleted={completedQuestions.includes(question.slug)}
            setIsCompleted={(isCompleted: boolean) => {
              toggleComplete(question, isCompleted);
            }}
          />
        ))}
      </ul>
    </section>
  );
}
