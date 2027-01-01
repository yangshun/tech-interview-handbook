import isEqual from 'lodash-es/isEqual';
import { useSearchParams } from 'next/navigation';
import Questions from '../../data/questions-list.json';
import useQueryParam from '../hooks/use-query-param';
import type {
  QuestionsGrouping,
  QuestionsMode,
  QuestionsOrder,
} from './question-list';
import type {
  Question,
  QuestionDifficulty,
  QuestionTopic,
} from './question-ranker';

const INITIAL_DIFFICULTIES: Set<QuestionDifficulty> =
  new Set<QuestionDifficulty>(['Easy', 'Medium', 'Hard']);

export const ALL_TOPICS: Set<QuestionTopic> = new Set<QuestionTopic>(
  (Questions as ReadonlyArray<Question>).map((question) => question.topic),
);

export type PlanSettings = Readonly<{
  mode: QuestionsMode;
  setMode: (mode: QuestionsMode) => void;
  order: QuestionsOrder;
  setOrder: (order: QuestionsOrder) => void;
  grouping: QuestionsGrouping;
  setGrouping: (grouping: QuestionsGrouping) => void;
  topics: Set<QuestionTopic>;
  setTopics: (topics: Set<QuestionTopic>) => void;
  difficulties: Set<QuestionDifficulty>;
  setDifficulties: (difficulties: Set<QuestionDifficulty>) => void;
  weeks: number;
  setWeeks: (weeks: number) => void;
  hoursPerWeek: number;
  setHoursPerWeek: (hours: number) => void;
}>;

function noop() {}

export const DEFAULT_PLAN_SETTINGS: PlanSettings = {
  mode: 'preferences',
  setMode: noop,
  order: 'difficulty',
  setOrder: noop,
  grouping: 'weeks',
  setGrouping: noop,
  topics: ALL_TOPICS,
  setTopics: noop,
  difficulties: INITIAL_DIFFICULTIES,
  setDifficulties: noop,
  weeks: 8,
  setWeeks: noop,
  hoursPerWeek: 8,
  setHoursPerWeek: noop,
};

type Query = Readonly<{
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

// The settings in the page's URL. saved-plan-script.tsx lists their names too.
export default function usePlanSettings(): PlanSettings {
  const query = useRouterQuery();
  const [mode, setMode] = useQueryParam<QuestionsMode>(
    query.mode ?? DEFAULT_PLAN_SETTINGS.mode,
    'mode',
  );
  const [order, setOrder] = useQueryParam<QuestionsOrder>(
    query.order ?? DEFAULT_PLAN_SETTINGS.order,
    'order',
  );
  const [grouping, setGrouping] = useQueryParam<QuestionsGrouping>(
    query.grouping ?? DEFAULT_PLAN_SETTINGS.grouping,
    'grouping',
  );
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
    query.weeks ?? DEFAULT_PLAN_SETTINGS.weeks,
    'weeks',
    (searchParams, value) => +(searchParams.get('weeks') as string) === value,
  );
  const [hoursPerWeek, setHoursPerWeek] = useQueryParam<number>(
    query.hours ?? DEFAULT_PLAN_SETTINGS.hoursPerWeek,
    'hours',
    (searchParams, value) => +(searchParams.get('hours') as string) === value,
  );

  return {
    mode,
    setMode,
    order,
    setOrder,
    grouping,
    setGrouping,
    topics,
    setTopics,
    difficulties,
    setDifficulties,
    weeks,
    setWeeks,
    hoursPerWeek,
    setHoursPerWeek,
  };
}
