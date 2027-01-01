'use client';

import clsx from 'clsx';
import Questions from '../../data/questions-list.json';
import SidebarAd from '../ads/sidebar-ad';
import useIsBrowser from '../hooks/use-is-browser';
import PlanBar from './plan-bar';
import PlanProgress from './plan-progress';
import QuestionList from './question-list';
import QuestionPreferences from './question-preferences';
import type { Question } from './question-ranker';
import {
  orderQuestionsBy,
  suggestQuestionsBasedOnPreferences,
} from './question-ranker';
import type { PlanSettings } from './use-plan-settings';
import usePlanSettings, {
  ALL_TOPICS,
  DEFAULT_PLAN_SETTINGS,
} from './use-plan-settings';

function Plan({
  className,
  settings: {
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
  },
}: Readonly<{ className?: string; settings: PlanSettings }>) {
  const questions =
    mode === 'all'
      ? (Questions as ReadonlyArray<Question>)
      : suggestQuestionsBasedOnPreferences(
          hoursPerWeek * weeks * 60,
          difficulties,
          topics,
        );
  const orderedQuestions = orderQuestionsBy(questions, order);

  const progress = <PlanProgress questions={orderedQuestions} />;
  const preferences = (
    <QuestionPreferences
      allTopics={ALL_TOPICS}
      topics={topics}
      setTopics={setTopics}
      difficulties={difficulties}
      setDifficulties={setDifficulties}
      hoursPerWeek={hoursPerWeek}
      weeks={weeks}
      willIgnorePreferences={mode === 'all'}
      setHoursPerWeek={setHoursPerWeek}
      setWeeks={setWeeks}
    />
  );

  return (
    <div className={clsx('xl:flex', className)}>
      <div className="hidden w-70 shrink-0 bg-sidebar xl:block">
        <div className="sticky top-0 max-h-screen space-y-4 overflow-y-auto p-6">
          {progress}
          {preferences}
        </div>
      </div>
      {/* The columns have set widths, so that the first doesn't change when the
          HTML for the second arrives. */}
      <div className="mx-auto grid max-w-7xl min-w-0 grow gap-6 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_11rem] lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-8 lg:px-8 min-[90rem]:grid-cols-[minmax(0,1fr)_14.5rem]">
        <main className="flex min-w-0 flex-col gap-10 pt-6 pb-10 xl:pb-16">
          {/* Before the questions, so that the keyboard gets to it first. */}
          <PlanBar progress={progress} questionCount={orderedQuestions.length}>
            {preferences}
          </PlanBar>
          <QuestionList
            allQuestionsSelected={Questions.length === questions.length}
            questions={orderedQuestions}
            questionsMode={mode}
            setQuestionsMode={setMode}
            questionsOrder={order}
            setQuestionsOrder={setOrder}
            questionsGrouping={grouping}
            setQuestionsGrouping={setGrouping}
            hoursPerWeek={hoursPerWeek}
            weeks={weeks}
          />
        </main>
        <aside className="hidden md:block">
          <div className="sticky top-0">
            <SidebarAd position="sidebar" />
          </div>
        </aside>
      </div>
    </div>
  );
}

function VisitorPlan() {
  return <Plan settings={usePlanSettings()} />;
}

// The page's HTML has the plan that new visitors get, so that it's there from
// the start. For others it's hidden until theirs replaces it.
export default function QuestionsPage() {
  return useIsBrowser() ? (
    <VisitorPlan />
  ) : (
    <Plan
      className="in-data-saved-plan:invisible"
      settings={DEFAULT_PLAN_SETTINGS}
    />
  );
}
