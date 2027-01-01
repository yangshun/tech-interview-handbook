import clsx from 'clsx';
import Link from 'next/link';
import { RiArrowDownSLine, RiCheckLine } from 'react-icons/ri';
import Questions from '../../data/questions-list.json';
import art from '../../images/grind-75.svg';
import useCompletedQuestions from '../hooks/use-completed-questions';
import useSavedValue from '../hooks/use-saved-value';
import PageHero from '../layouts/page-hero';
import QuestionGroup, { questionListClassname } from './question-group';
import QuestionItem from './question-item';
import type { Question } from './question-ranker';
import {
  groupByDifficulty,
  groupByTopics,
  groupByWeeks,
} from './question-ranker';
import QuestionsSummary from './questions-summary';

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
    <p className="rounded-xl bg-primary/10 px-4 py-3 text-[0.9375rem]">
      You are being shown all {allQuestionsLength} recommended questions.{' '}
      <Link className="text-link" href="/faq">
        Why are there only {Questions.length} questions?
      </Link>
    </p>
  );
}

function EmptyResults() {
  return (
    <PageHero label="Study plan" title="No questions to recommend" art={art}>
      <p className="mt-2">Change your question preferences.</p>
    </PageHero>
  );
}

function ToolbarSelect<T extends string>({
  id,
  label,
  options,
  value,
  onChange,
}: Readonly<{
  id: string;
  label: string;
  options: ReadonlyArray<{ label: string; value: T }>;
  value: T;
  onChange: (value: T) => void;
}>) {
  return (
    <div className="relative min-w-0 max-lg:grow">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        name={id}
        className="control w-full appearance-none pr-8 text-ellipsis"
        value={value}
        onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <RiArrowDownSLine
        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-lg"
        aria-hidden="true"
      />
    </div>
  );
}

function plural(count: number, noun: string) {
  return `${count} ${noun}${count !== 1 ? 's' : ''}`;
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
  const [showTopics, setShowTopics] = useSavedValue<boolean>(
    '1:showTopics',
    false,
  );
  const [completedQuestions, setCompletedQuestions] = useCompletedQuestions();

  if (questions.length === 0) {
    return <EmptyResults />;
  }

  const showAllQuestions = questionsMode === 'all';
  const questionGroups = (() => {
    switch (questionsGrouping) {
      case 'difficulty':
        return groupByDifficulty(questions);
      case 'weeks':
        return groupByWeeks(questions, weeks, hoursPerWeek);
      case 'topics':
      default:
        return groupByTopics(questions);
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

  return (
    <div className="space-y-6">
      <PageHero
        label="Study plan"
        detail={
          showAllQuestions
            ? 'All questions'
            : `${plural(weeks, 'week')}, ${plural(hoursPerWeek, 'hour')} per week`
        }
        title={
          <>
            Grind {showAllQuestions && 'all '}
            {plural(questions.length, 'question')}
          </>
        }
        art={art}>
        <p className="mt-3 max-w-md text-[0.9375rem] leading-normal text-pretty">
          Customize LeetCode study plans according to your needs. You are
          recommended to work on the questions in order.{' '}
          <Link className="text-link whitespace-nowrap" href="/faq">
            Find out why
          </Link>
          .
        </p>
      </PageHero>
      {allQuestionsSelected && <Alert allQuestionsLength={questions.length} />}
      <QuestionsSummary
        questions={questions}
        scheduleHours={hoursPerWeek * weeks}
      />
      <div>
        <div className="z-10 flex flex-wrap items-center gap-2 bg-desk py-3 lg:sticky lg:-top-px lg:h-16 lg:flex-nowrap">
          <ToolbarSelect
            id="questions_mode"
            label="Viewing Mode"
            options={QUESTIONS_MODE_OPTIONS}
            value={questionsMode}
            onChange={setQuestionsMode}
          />
          <ToolbarSelect
            id="questions_order"
            label="Questions Order"
            options={QUESTIONS_ORDER_OPTIONS}
            value={questionsOrder}
            onChange={setQuestionsOrder}
          />
          <ToolbarSelect
            id="questions_grouping"
            label="Questions Grouping"
            options={QUESTION_GROUPING_OPTIONS}
            value={questionsGrouping}
            onChange={setQuestionsGrouping}
          />
          <button
            className={clsx(
              'control max-lg:grow lg:ml-auto',
              showTopics && 'bg-done/9 text-done',
            )}
            type="button"
            aria-pressed={showTopics}
            onClick={() => setShowTopics(!showTopics)}>
            {showTopics && (
              <RiCheckLine className="text-base" aria-hidden="true" />
            )}
            Show topics
          </button>
        </div>
        {questionsGrouping === 'none' ? (
          <ul className={clsx(questionListClassname, 'border-t')}>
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
        ) : (
          <div className="space-y-8">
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
