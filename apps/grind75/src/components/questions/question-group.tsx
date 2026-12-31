import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { upperFirst } from 'lodash-es';
import { useState } from 'react';
import QuestionCompletionProgressBar from './question-completion-progress-bar';
import QuestionItem from './question-item';
import type { Question } from './question-ranker';

export default function QuestionGroup({
  title,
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
  const completed = questions.reduce(
    (acc, question) =>
      acc + (completedQuestions.includes(question.slug) ? 1 : 0),
    0,
  );
  const completedAllInGroup = completed === questions.length;
  const [isExpanded, setIsExpanded] = useState(!completedAllInGroup);

  return (
    <div className="bg-white" key={title}>
      <button
        className={clsx(
          'w-full flex items-center justify-between md:sticky md:top-16 bg-white border border-gray-300 font-semibold text-base md:text-lg text-black px-4 md:px-6 py-4 space-x-6',
        )}
        aria-label={`${isExpanded ? 'Close' : 'Expand'} ${title} section`}
        type="button"
        onClick={() => {
          setIsExpanded(!isExpanded);
        }}>
        <div className="flex items-center space-x-2 shrink-0">
          <h2>{title.split('-').map(upperFirst).join(' ')}</h2>
          {completedAllInGroup && (
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 uppercase">
              Completed
            </span>
          )}
        </div>
        <div className="flex space-x-4 items-center grow md:grow-0 min-w-[50%]">
          <div
            className={clsx('text-sm shrink-0', {
              'text-emerald-500': completedAllInGroup,
            })}>
            {completed} / {questions.length}
          </div>
          <div className="grow">
            <QuestionCompletionProgressBar
              completed={completed}
              total={questions.length}
            />
          </div>
          <span
            className={clsx(
              'inline-flex items-center border border-transparent p-1 rounded-full focus:outline-hidden focus:ring-2 focus:ring-offset-1',
              'text-slate-500 hover:text-slate-600 focus:ring-slate-500',
            )}>
            {isExpanded ? (
              <ChevronUpIcon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <ChevronDownIcon className="h-6 w-6" aria-hidden="true" />
            )}
          </span>
        </div>
      </button>
      {isExpanded && (
        <div
          className="border-x border-b border-gray-300 divide-y divide-gray-300"
          role="list">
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
        </div>
      )}
    </div>
  );
}
