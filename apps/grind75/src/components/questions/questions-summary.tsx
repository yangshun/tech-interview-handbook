import Link from 'next/link';
import type { ReactNode } from 'react';
import QuestionDifficultyLabel from './question-difficulty-label';
import type { Question, QuestionDifficulty } from './question-ranker';
import {
  groupByDifficulty,
  groupByTopics,
  totalDuration,
} from './question-ranker';
import QuestionTopicLabel from './question-topic-label';

type Props = Readonly<{
  questions: ReadonlyArray<Question>;
  scheduleHours: number;
}>;

function Section({
  title,
  children,
}: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <section className="space-y-2 p-5">
      <h3 className="font-bold tracking-[-0.02em]">{title}</h3>
      {children}
    </section>
  );
}

export default function QuestionsSummary({ questions, scheduleHours }: Props) {
  const hours = Math.ceil(totalDuration(questions) / 60);

  return (
    <div className="@container">
      <h2 className="sr-only">Questions Summary</h2>
      <div className="grid divide-y rounded-2xl border bg-page @2xl:grid-cols-[1fr_8.5rem_1.9fr] @2xl:divide-x @2xl:divide-y-0">
        <Section title="Time needed">
          <p className="text-3xl leading-tight font-[760] tracking-[-0.045em]">
            {hours} hour{hours !== 1 && 's'}
          </p>
          <p className="text-[0.8125rem] font-[620]">
            {hours <= scheduleHours ? (
              <span className="text-done">Fits into your schedule.</span>
            ) : (
              <span className="text-over">
                Doesn&apos;t fit into your schedule of {scheduleHours} hours.
              </span>
            )}
          </p>
          <p className="text-xs leading-normal text-muted">
            A conservative estimate for an average person, with as much time to
            check each answer as to solve the question.
          </p>
        </Section>
        <Section title="Difficulty">
          <ul className="flex flex-wrap gap-1.5 @2xl:flex-col @2xl:items-start">
            {Object.entries(groupByDifficulty(questions)).map(
              ([difficulty, group]) => (
                <li key={difficulty}>
                  <QuestionDifficultyLabel
                    value={difficulty as QuestionDifficulty}>
                    {difficulty}: {group.length}
                  </QuestionDifficultyLabel>
                </li>
              ),
            )}
          </ul>
        </Section>
        <Section title="Topics">
          <ul className="flex flex-wrap gap-1.5">
            {Object.entries(groupByTopics(questions))
              .sort(([topicA], [topicB]) => topicA.localeCompare(topicB))
              .map(([topic, group]) => (
                <li key={topic}>
                  <QuestionTopicLabel topic={topic}>
                    : {group.length}
                  </QuestionTopicLabel>
                </li>
              ))}
          </ul>
          <p className="pt-1 text-xs leading-normal text-muted">
            Need study resources? Check out{' '}
            <Link
              className="text-link"
              href="https://www.techinterviewhandbook.org/algorithms/study-cheatsheet/">
              Tech Interview Handbook&apos;s algorithm study cheatsheets
            </Link>
            .
          </p>
        </Section>
      </div>
    </div>
  );
}
