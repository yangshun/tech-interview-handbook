import Questions from '../../data/questions-list.json';
import type { QuestionsOrder } from './question-list';

export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';
export type QuestionTopic =
  | 'array'
  | 'binary'
  | 'binary-search'
  | 'binary-search-tree'
  | 'binary-tree'
  | 'dynamic-programming'
  | 'graph'
  | 'hash-table'
  | 'heap'
  | 'linked-list'
  | 'math'
  | 'matrix'
  | 'queue'
  | 'recursion'
  | 'stack'
  | 'string'
  | 'trie';

export type Question = Readonly<{
  id: number;
  slug: string;
  title: string;
  url: string;
  topic: QuestionTopic;
  routines: ReadonlyArray<string>;
  duration: number;
  epi: number | null;
  difficulty: QuestionDifficulty;
  premium: boolean;
  frequency: number;
  likes: number;
  leetCodeScore: number;
  priority: number;
}>;

const DURATION_MULTIPLIER = 1.96;

// Lower values come first.
const DIFFICULTY_RANKING: Record<QuestionDifficulty, number> = {
  Easy: 0,
  Medium: 1,
  Hard: 2,
};

// Lower values are more important.
const TOPIC_RANKING: Record<QuestionTopic, number> = {
  array: 0,
  string: 1,
  matrix: 2,
  'binary-search': 3,
  graph: 4,
  'binary-search-tree': 5,
  'binary-tree': 6,
  'hash-table': 10,
  recursion: 11,
  'linked-list': 12,
  stack: 13,
  queue: 14,
  heap: 15,
  trie: 16,
  'dynamic-programming': 20,
  binary: 21,
  math: 22,
};

export function orderQuestionsBy(
  questions: ReadonlyArray<Question>,
  order: QuestionsOrder,
): ReadonlyArray<Question> {
  return [...questions].sort((a, b) => {
    switch (order) {
      case 'all_rounded':
        return a.priority - b.priority;
      case 'topics':
        return TOPIC_RANKING[a.topic] - TOPIC_RANKING[b.topic];
      case 'difficulty':
        return (
          DIFFICULTY_RANKING[a.difficulty] - DIFFICULTY_RANKING[b.difficulty]
        );
    }
  });
}

export function suggestQuestionsBasedOnPreferences(
  durationInMinutes: number,
  difficulties: Set<QuestionDifficulty>,
  topics: Set<string>,
): ReadonlyArray<Question> {
  const sortedQuestions = orderQuestionsBy(
    Questions as Array<Question>,
    'all_rounded',
  );

  let remainingTime = durationInMinutes;
  const suggestions = [];

  for (let i = 0; i < sortedQuestions.length; i++) {
    const question = sortedQuestions[i];
    if (!difficulties.has(question.difficulty)) {
      continue;
    }

    if (!topics.has(question.topic)) {
      continue;
    }

    remainingTime -= question.duration * DURATION_MULTIPLIER;
    if (remainingTime < 0) {
      break;
    }

    suggestions.push(question);
  }

  return suggestions;
}

type DifficultyGroups = Record<QuestionDifficulty, ReadonlyArray<Question>>;

export function groupByDifficulty(
  questions: ReadonlyArray<Question>,
): DifficultyGroups {
  const difficulties: Record<QuestionDifficulty, Array<Question>> = {
    Easy: [],
    Medium: [],
    Hard: [],
  };
  questions.forEach((question) => {
    difficulties[question.difficulty].push(question);
  });

  return { ...difficulties };
}

export function groupByWeeks(
  questions: ReadonlyArray<Question>,
  maxWeeks: number,
  hoursPerWeek: number,
): Record<string, ReadonlyArray<Question>> {
  const allowedMinutesPerWeek = hoursPerWeek * 60;
  let currentWeek = 1;
  let currentMinutesPerWeek = 0;
  const weeks: Record<string, Array<Question>> = {
    [`Week ${currentWeek}`]: [],
  };
  questions.forEach((question) => {
    const fullDuration = question.duration * DURATION_MULTIPLIER;
    if (
      currentWeek < maxWeeks &&
      currentMinutesPerWeek + fullDuration > allowedMinutesPerWeek
    ) {
      currentWeek += 1;
      currentMinutesPerWeek = 0;
      weeks[`Week ${currentWeek}`] = [];
    }

    weeks[`Week ${currentWeek}`].push(question);
    currentMinutesPerWeek += fullDuration;
  });

  return sortGroupedQuestionsByDifficulty(weeks);
}

export function groupByTopics(
  questions: ReadonlyArray<Question>,
): Record<string, ReadonlyArray<Question>> {
  const topics: Record<string, Array<Question>> = {};
  questions.forEach((question) => {
    const { topic } = question;
    if (!topics.hasOwnProperty(topic)) {
      topics[topic] = [];
    }

    topics[topic].push(question);
  });

  return sortGroupedQuestionsByDifficulty(topics);
}

function sortGroupedQuestionsByDifficulty(
  grouped: Record<string, ReadonlyArray<Question>>,
): Record<string, ReadonlyArray<Question>> {
  Object.keys(grouped).forEach((group) => {
    orderQuestionsBy(grouped[group], 'difficulty');
  });

  return grouped;
}

export function totalDuration(questions: ReadonlyArray<Question>): number {
  return Math.ceil(
    questions.reduce(
      (acc, question) => question.duration * DURATION_MULTIPLIER + acc,
      0,
    ),
  );
}
