import { CheckCircleIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import upperFirst from 'lodash-es/upperFirst';
import QuestionDifficultyLabel from './question-difficulty-label';
import type { Question, QuestionDifficulty } from './question-ranker';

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
    <div
      className={clsx(
        'flex items-center text-sm font-medium text-gray-90 px-4 md:px-6 py-4 gap-x-6 text-gray-600',
        isCompleted && 'bg-emerald-50',
      )}
      role="listitem">
      <div className="shrink-0 text-xl w-8 text-center">{index}</div>
      <div className="grow">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <a
              className={clsx('text-indigo-600 text-base hover:underline')}
              href={question.url}
              target="_blank"
              rel="noopener noreferrer">
              {question.title}
            </a>
            {question.premium && (
              <LockClosedIcon
                aria-label="LeetCode Premium question"
                className="inline h-5 w-5 text-amber-500"
              />
            )}
          </div>
        </div>
        <div className="flex gap-x-2">
          <QuestionDifficultyLabel
            value={question.difficulty as QuestionDifficulty}
          />
          <span className="not-sr-only">&middot;</span>
          <span>{question.duration} mins</span>
          {showTopics && (
            <>
              <span className="not-sr-only">&middot;</span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                {question.topic.split('-').map(upperFirst).join(' ')}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="shrink">
        <button
          aria-label={`Mark ${question.title} as ${
            isCompleted ? 'incomplete' : 'complete'
          }`}
          className={clsx(
            'inline-flex items-center border border-transparent p-0 rounded-full focus:outline-hidden focus:ring-2 focus:ring-offset-1',
            isCompleted
              ? 'text-emerald-500 hover:text-emerald-600 focus:ring-emerald-500'
              : 'text-gray-300  hover:text-gray-400 focus:ring-gray-300',
          )}
          type="button"
          onClick={() => {
            setIsCompleted(!isCompleted);
          }}>
          <CheckCircleIcon className="h-8 w-8" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
