'use client';

import type {
  QuestionDifficulty,
  Question,
  QuestionTopic,
} from './question-ranker';
import {
  orderQuestionsBy,
  suggestQuestionsBasedOnPreferences,
} from './question-ranker';
import PlanProgress from './plan-progress';
import QuestionPreferences from './question-preferences';
import type {
  QuestionsGrouping,
  QuestionsMode,
  QuestionsOrder,
} from './question-list';
import QuestionList from './question-list';
import Questions from '../../data/questions-list.json';
import SidebarAd from '../ads/sidebar-ad';
import useIsBrowser from '../hooks/use-is-browser';
import useQueryParam from '../hooks/use-query-param';
import isEqual from 'lodash-es/isEqual';
import { useSearchParams } from 'next/navigation';

const INITIAL_DIFFICULTIES: Set<QuestionDifficulty> =
  new Set<QuestionDifficulty>(['Easy', 'Medium', 'Hard']);

const ALL_TOPICS: Set<QuestionTopic> = new Set<QuestionTopic>(
  (Questions as ReadonlyArray<Question>).map((question) => question.topic),
);

export type Query = Readonly<{
  weeks: number | null;
  hours: number | null;
  difficulty: ReadonlyArray<QuestionDifficulty> | null;
  topics: ReadonlyArray<QuestionTopic> | null;
  mode: QuestionsMode | null;
  order: QuestionsOrder | null;
  grouping: QuestionsGrouping | null;
}>;

function useRouterQuery(): Query {
  const searchParams = useSearchParams();

  return {
    weeks:
      searchParams?.get('weeks') != null
        ? Number(searchParams?.get('weeks'))
        : null,
    hours:
      searchParams?.get('hours') != null
        ? Number(searchParams?.get('hours'))
        : null,
    difficulty:
      searchParams?.getAll('difficulty') != null &&
      searchParams?.getAll('difficulty').length > 0
        ? (searchParams?.getAll(
            'difficulty',
          ) as ReadonlyArray<QuestionDifficulty>)
        : null,
    topics:
      searchParams?.getAll('topics') != null &&
      searchParams?.getAll('topics').length > 0
        ? (searchParams?.getAll('topics') as ReadonlyArray<QuestionTopic>)
        : null,
    mode:
      searchParams?.get('mode') != null
        ? (searchParams?.get('mode') as QuestionsMode)
        : null,
    order:
      searchParams?.get('order') != null
        ? (searchParams?.get('order') as QuestionsOrder)
        : null,
    grouping:
      searchParams?.get('grouping') != null
        ? (searchParams?.get('grouping') as QuestionsGrouping)
        : null,
  };
}

export default function QuestionsPage() {
  const query = useRouterQuery();
  const isBrowser = useIsBrowser();
  const [questionsMode, setQuestionsMode] = useQueryParam<QuestionsMode>(
    query.mode ?? 'preferences',
    'mode',
  );
  const [questionsOrder, setQuestionsOrder] = useQueryParam<QuestionsOrder>(
    query.order ?? 'difficulty',
    'order',
  );
  const [questionsGrouping, setQuestionsGrouping] =
    useQueryParam<QuestionsGrouping>(query.grouping ?? 'weeks', 'grouping');
  const [topics, setTopics] = useQueryParam<Set<QuestionTopic>>(
    query.topics == null ? ALL_TOPICS : new Set(query.topics),
    'topics',
    (searchParams, value) => {
      const paramValues = searchParams?.getAll('topics');
      if (paramValues.length === 0 && value.size === 0) {
        return true;
      }
      const setFromQueryParams = new Set(paramValues);
      return isEqual(setFromQueryParams, value);
    },
  );
  const [difficulties, setDifficulties] = useQueryParam<
    Set<QuestionDifficulty>
  >(
    query.difficulty == null ? INITIAL_DIFFICULTIES : new Set(query.difficulty),
    'difficulty',
    (searchParams, value) => {
      const paramValues = searchParams?.getAll('difficulty');
      if (paramValues.length === 0 && value.size === 0) {
        return true;
      }
      const setFromQueryParams = new Set(paramValues);
      return isEqual(setFromQueryParams, value);
    },
  );
  const [weeks, setWeeks] = useQueryParam<number>(
    query.weeks ?? 8,
    'weeks',
    (searchParams, value) => +(searchParams.get('weeks') as string) === value,
  );
  const [hoursPerWeek, setHoursPerWeek] = useQueryParam<number>(
    query.hours ?? 8,
    'hours',
    (searchParams, value) => +(searchParams.get('hours') as string) === value,
  );
  const totalDurationInHours = hoursPerWeek * weeks;
  const totalDurationInMinutes = totalDurationInHours * 60;

  const questions =
    questionsMode === 'all'
      ? (Questions as ReadonlyArray<Question>)
      : suggestQuestionsBasedOnPreferences(
          totalDurationInMinutes,
          difficulties,
          topics,
        );

  const orderedQuestions = orderQuestionsBy(questions, questionsOrder);

  return (
    <div className="xl:flex">
      <div className="border-b bg-sidebar xl:w-70 xl:shrink-0 xl:border-b-0">
        <div className="xl:sticky xl:top-0 xl:max-h-screen xl:overflow-y-auto">
          <QuestionPreferences
            // Saved progress is in localStorage.
            progress={
              isBrowser && <PlanProgress questions={orderedQuestions} />
            }
            allTopics={ALL_TOPICS}
            topics={topics}
            setTopics={setTopics}
            difficulties={difficulties}
            setDifficulties={setDifficulties}
            hoursPerWeek={hoursPerWeek}
            weeks={weeks}
            willIgnorePreferences={questionsMode === 'all'}
            setHoursPerWeek={setHoursPerWeek}
            setWeeks={setWeeks}
          />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl min-w-0 grow gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <main className="min-w-0 grow pt-6 pb-16">
          {isBrowser && (
            <QuestionList
              allQuestionsSelected={Questions.length === questions.length}
              questions={orderedQuestions}
              questionsMode={questionsMode}
              setQuestionsMode={setQuestionsMode}
              questionsOrder={questionsOrder}
              setQuestionsOrder={setQuestionsOrder}
              questionsGrouping={questionsGrouping}
              setQuestionsGrouping={setQuestionsGrouping}
              hoursPerWeek={hoursPerWeek}
              weeks={weeks}
            />
          )}
        </main>
        <aside className="hidden w-44 shrink-0 md:block lg:w-52 min-[90rem]:w-58">
          <div className="sticky top-0">
            <SidebarAd position="sidebar" />
          </div>
        </aside>
      </div>
    </div>
  );
}
