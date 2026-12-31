import { FaceFrownIcon } from '@heroicons/react/24/outline';
import { InformationCircleIcon } from '@heroicons/react/24/solid';
import { useLocalStorage } from 'usehooks-ts';

import type { QuestionDifficulty, Question } from './question-ranker';
import {
  groupByDifficulty,
  groupByTopics,
  groupByWeeks,
  totalDuration,
} from './question-ranker';
import Link from 'next/link';
import { upperFirst } from 'lodash-es';
import useCompletedQuestions from '../hooks/use-completed-questions';
import QuestionDifficultyLabel from './question-difficulty-label';

import Questions from '../../data/questions-list.json';
import QuestionItem from './question-item';
import QuestionGroup from './question-group';
import QuestionCompletionProgressBar from './question-completion-progress-bar';

type Props = Readonly<{
  allQuestionsSelected: boolean;
  questionsMode: QuestionsMode;
  setQuestionsMode: (mode: QuestionsMode) => void;
  questionsOrder: QuestionsOrder;
  setQuestionsOrder: (order: QuestionsOrder) => void;
  questionsGrouping: QuestionsGrouping;
  setQuestionsGrouping: (grouping: QuestionsGrouping) => void;
  questions: ReadonlyArray<Question>;
  hoursPerWeek: number;
  weeks: number;
}>;

export type QuestionsMode = 'preferences' | 'all';
export type QuestionsOrder = 'all_rounded' | 'topics' | 'difficulty';
export type QuestionsGrouping = 'none' | 'topics' | 'difficulty' | 'weeks';

const QUESTIONS_MODE_OPTIONS: ReadonlyArray<{
  label: string;
  value: QuestionsMode;
}> = [
  {
    label: 'Based on Preferences',
    value: 'preferences',
  },
  {
    label: 'View All Questions',
    value: 'all',
  },
];

const QUESTIONS_ORDER_OPTIONS: ReadonlyArray<{
  label: string;
  value: QuestionsOrder;
}> = [
  {
    label: 'All Rounded',
    value: 'all_rounded',
  },
  {
    label: 'Order by Difficulty',
    value: 'difficulty',
  },
  {
    label: 'Order by Topics',
    value: 'topics',
  },
];

const QUESTION_GROUPING_OPTIONS: ReadonlyArray<{
  label: string;
  value: QuestionsGrouping;
}> = [
  {
    label: 'No Grouping',
    value: 'none',
  },
  {
    label: 'Group by Weeks',
    value: 'weeks',
  },
  {
    label: 'Group by Topics',
    value: 'topics',
  },
  {
    label: 'Group by Difficulty',
    value: 'difficulty',
  },
];

function Alert({
  allQuestionsLength,
}: Readonly<{
  allQuestionsLength: number;
}>) {
  return (
    <div className="rounded-md bg-yellow-50 p-4">
      <div className="flex">
        <div className="shrink-0">
          <InformationCircleIcon
            className="h-5 w-5 text-yellow-400"
            aria-hidden="true"
          />
        </div>
        <div className="ml-3 flex-1 md:flex md:justify-between">
          <p className="text-sm text-yellow-700">
            You are being shown all {allQuestionsLength} recommended questions.{' '}
            <Link className="text-yellow-600 underline font-medium" href="/faq">
              Why are there only {Questions.length} questions?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function EmptyResults() {
  return (
    <div className="text-center py-1">
      <FaceFrownIcon
        aria-hidden={true}
        className="mx-auto h-12 w-12 text-gray-400"
      />
      <h3 className="mt-2 text-sm font-medium text-gray-900">
        No questions to recommend
      </h3>
      <p className="mt-1 text-sm text-gray-500">
        Change your question preferences.
      </p>
    </div>
  );
}

export default function QuestionList({
  allQuestionsSelected,
  questions,
  hoursPerWeek,
  weeks,
  questionsMode,
  setQuestionsMode,
  questionsOrder,
  setQuestionsOrder,
  questionsGrouping,
  setQuestionsGrouping,
}: Props) {
  const [showTopics, setShowTopics] = useLocalStorage<boolean>(
    '1:showTopics',
    false,
  );

  const questionsGroupedByDifficulty = groupByDifficulty(questions);
  const questionsGroupedByTopics = groupByTopics(questions);
  const questionsDuration = totalDuration(questions);
  const questionsDurationHours = Math.ceil(questionsDuration / 60);
  const scheduleAvailabilityHours = hoursPerWeek * weeks;

  const [completedQuestions, setCompletedQuestions] = useCompletedQuestions();

  if (questions.length === 0) {
    return <EmptyResults />;
  }

  const completed = questions.reduce(
    (acc, question) =>
      acc + (completedQuestions.includes(question.slug) ? 1 : 0),
    0,
  );

  const showAllQuestions = questionsMode === 'all';
  const questionGroups = (() => {
    switch (questionsGrouping) {
      case 'difficulty':
        return questionsGroupedByDifficulty;
      case 'weeks':
        return groupByWeeks(questions, weeks, hoursPerWeek);
      case 'topics':
      default:
        return questionsGroupedByTopics;
    }
  })();

  function toggleComplete(question: Question, isCompleted: boolean) {
    if (isCompleted) {
      setCompletedQuestions([...completedQuestions, question.slug]);
    } else {
      setCompletedQuestions(
        completedQuestions.filter((slug) => slug !== question.slug),
      );
    }
  }

  const toolbar = (
    <div className="flex items-center justify-between">
      <div>
        <label htmlFor="questions_mode" className="sr-only">
          Viewing Mode
        </label>
        <select
          id="questions_mode"
          name="questions_mode"
          className="-ml-px pl-3 pr-10 py-2 text-sm font-medium border-gray-300 focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 rounded-l-md"
          value={questionsMode}
          onChange={(event) =>
            setQuestionsMode(event.target.value as QuestionsMode)
          }>
          {QUESTIONS_MODE_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          id="questions_order"
          name="questions_order"
          className="-ml-px pl-3 pr-10 py-2 text-sm font-medium border-gray-300 focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          value={questionsOrder}
          onChange={(event) =>
            setQuestionsOrder(event.target.value as QuestionsOrder)
          }>
          {QUESTIONS_ORDER_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <label htmlFor="questions_grouping" className="sr-only">
          Questions Grouping
        </label>
        <select
          id="questions_grouping"
          name="questions_grouping"
          className="-ml-px pl-3 pr-10 py-2 text-sm font-medium border-gray-300 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-r-md"
          value={questionsGrouping}
          onChange={(event) =>
            setQuestionsGrouping(event.target.value as QuestionsGrouping)
          }>
          {QUESTION_GROUPING_OPTIONS.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <button
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-xs whitespace-nowrap text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
          type="button"
          onClick={() => setShowTopics(!showTopics)}>
          {showTopics ? 'Hide topics' : 'Show topics'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="text-3xl sm:text-5xl font-bold">
          Grind {showAllQuestions && 'all'} {questions.length} question
          {questions.length !== 1 && 's'}
        </div>
        <div className="text-gray-500">
          Customize LeetCode study plans according to your needs. You are
          recommended to work on the questions in order.{' '}
          <Link className="text-indigo-500 hover:underline" href="/faq">
            Find out why
          </Link>
          .
        </div>
      </div>
      {allQuestionsSelected && <Alert allQuestionsLength={questions.length} />}
      <div>
        <div className="border border-gray-300 bg-white">
          <h2 className="text-base md:text-lg border-b border-gray-300 font-semibold text-gray-600 px-4 md:px-6 py-4">
            Questions Summary
          </h2>
          <div className="flex flex-col lg:flex-row">
            <div className="flex lg:block items-center justify-between grow shrink basis-0 border-b lg:border-b-0 lg:border-r border-gray-300 p-4 lg:p-6 space-x-2 lg:space-x-0 lg:space-y-2">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-gray-600 uppercase">
                  Time Needed
                </h3>
                <p className="hidden md:block text-xs text-gray-500">
                  How long doing these questions will take for an average
                  person. It&apos;s a conservative estimate where it is assumed
                  that roughly the same amount of time will be needed to check
                  the answer for each question.
                </p>
              </div>
              <div className="space-y-1 text-right lg:text-left shrink-0">
                <div className="text-sm md:text-xl font-medium">
                  {questionsDurationHours} hour
                  {questionsDurationHours !== 1 && 's'}
                </div>
                <div className="text-xs font-medium">
                  {questionsDurationHours <= scheduleAvailabilityHours ? (
                    <span className="text-green-500">
                      Fits into your schedule.
                    </span>
                  ) : (
                    <span className="text-rose-500">
                      Doesn&apos;t fit into your schedule of{' '}
                      {scheduleAvailabilityHours} hours.
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex lg:block items-center justify-between grow shrink basis-0 border-b lg:border-b-0 lg:border-r border-gray-300 p-4 lg:p-6 space-x-2 lg:space-x-0 lg:space-y-2">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-gray-600 uppercase">
                  Difficulty
                </h3>
                <p className="hidden md:block text-xs text-gray-500">
                  Questions grouped by difficulty
                </p>
              </div>
              <div className="flex justify-end md:justify-start space-x-4 md:space-x-8">
                {Object.entries(questionsGroupedByDifficulty).map(
                  ([difficulty, questions]) => (
                    <div
                      className="text-sm md:text-sm font-medium"
                      key={difficulty}>
                      <QuestionDifficultyLabel
                        value={difficulty as QuestionDifficulty}>
                        {difficulty}: {questions.length}
                      </QuestionDifficultyLabel>
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="grow shrink basis-0 p-4 lg:p-6 space-y-2">
              <div className="flex lg:block items-center justify-between space-x-2 lg:space-x-0 lg:space-y-2">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-gray-600 uppercase">
                    Topics
                  </h3>
                  <p className="hidden md:block text-xs text-gray-500">
                    Questions grouped by topics
                  </p>
                </div>
                <div className="flex flex-wrap justify-end md:justify-start">
                  {Object.entries(questionsGroupedByTopics)
                    .sort(([topicA], [topicB]) => topicA.localeCompare(topicB))
                    .map(
                      ([topic, questions]: [
                        string,
                        ReadonlyArray<Question>,
                      ]) => (
                        <span
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 ml-1 md:ml-0 md:mr-1 mb-1"
                          key={topic}>
                          {topic.split('-').map(upperFirst).join(' ')}:{' '}
                          {questions.length}
                        </span>
                      ),
                    )}
                </div>
              </div>
              <div className="text-xs">
                Need study resources? Check out{' '}
                <Link
                  className="text-indigo-500 hover:underline"
                  href="https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/">
                  Tech Interview Handbook's algorithm study cheatsheets.
                </Link>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-base md:text-lg border-t border-gray-300 font-semibold text-gray-600 px-4 md:px-6 py-4">
            <h3 className="text-sm font-semibold text-gray-600 uppercase">
              Completed {completed} / {questions.length}
            </h3>
            <div className="grow">
              <QuestionCompletionProgressBar
                completed={completed}
                total={questions.length}
              />
            </div>
          </div>
        </div>
        <div className="bg-gray-50 md:sticky md:top-0 py-4 z-10">{toolbar}</div>
        {questionsGrouping === 'none' ? (
          <div
            className="bg-white border border-gray-300 divide-y divide-gray-300"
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
        ) : (
          <div className="space-y-4">
            {Object.entries(questionGroups).map(([title, questions]) => (
              <QuestionGroup
                key={title}
                title={title}
                showTopics={showTopics}
                questions={questions}
                completedQuestions={completedQuestions}
                toggleComplete={toggleComplete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
