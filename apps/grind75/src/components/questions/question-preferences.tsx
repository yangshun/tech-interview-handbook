import { Dialog } from '@base-ui/react/dialog';
import { Slider } from '@base-ui/react/slider';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { useId, useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';
import { formatTitle } from './format-title';
import QuestionDifficultyLabel from './question-difficulty-label';
import type { QuestionDifficulty, QuestionTopic } from './question-ranker';

type Props = Readonly<{
  progress: ReactNode;
  allTopics: Set<QuestionTopic>;
  topics: Set<QuestionTopic>;
  setTopics: (values: Set<QuestionTopic>) => void;
  difficulties: Set<QuestionDifficulty>;
  setDifficulties: (values: Set<QuestionDifficulty>) => void;
  hoursPerWeek: number;
  willIgnorePreferences: boolean;
  weeks: number;
  setHoursPerWeek: (hours: number) => void;
  setWeeks: (weeks: number) => void;
}>;

const DIFFICULTIES: ReadonlyArray<QuestionDifficulty> = [
  'Easy',
  'Medium',
  'Hard',
];

const legendClassname = 'text-[0.9375rem] font-bold tracking-[-0.025em]';

function PreferenceSlider({
  label,
  max,
  value,
  setValue,
}: Readonly<{
  label: string;
  max: number;
  value: number;
  setValue: (value: number) => void;
}>) {
  const labelId = useId();

  return (
    <div>
      <div id={labelId} className="text-[0.8125rem] font-[620]">
        {label}
      </div>
      <Slider.Root
        aria-labelledby={labelId}
        max={max}
        step={1}
        value={value}
        onValueChange={(nextValue) => setValue(nextValue)}>
        <Slider.Control className="flex h-8 touch-none items-center px-2">
          <Slider.Track className="h-1.5 w-full rounded-full bg-track">
            <Slider.Indicator className="rounded-full bg-primary" />
            <Slider.Thumb className="size-5 rounded-md border-2 border-outline bg-primary shadow-[1.5px_1.5px_0_var(--outline)] hover:bg-primary-dark has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  );
}

function toggled<T>(values: Set<T>, value: T): Set<T> {
  const newValues = new Set(values);
  if (!newValues.delete(value)) {
    newValues.add(value);
  }
  return newValues;
}

function TopicsModal({
  allTopics,
  initialTopics,
  submitTopics,
  isOpen,
  onClose,
}: Readonly<{
  allTopics: Set<QuestionTopic>;
  initialTopics: Set<QuestionTopic>;
  submitTopics: (values: Set<QuestionTopic>) => void;
  isOpen: boolean;
  onClose: () => void;
}>) {
  const [topics, setTopics] = useState<Set<QuestionTopic>>(initialTopics);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-10 bg-black/60" />
        <Dialog.Viewport className="fixed inset-0 z-10 flex overflow-y-auto p-4">
          <Dialog.Popup className="m-auto w-full max-w-md rounded-2xl border-2 border-outline bg-page p-5 text-ink shadow-[4px_4px_0_var(--outline)] sm:p-6">
            <Dialog.Title className="text-xl font-bold tracking-[-0.04em]">
              <span className="marker">Select topics</span>
            </Dialog.Title>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
              {Array.from(allTopics)
                .sort()
                .map((topic) => (
                  <label
                    className="flex items-center gap-2.5 py-1 text-sm font-[550]"
                    key={topic}>
                    <input
                      name={topic}
                      type="checkbox"
                      className="size-4.5 shrink-0"
                      checked={topics.has(topic)}
                      onChange={() => setTopics(toggled(topics, topic))}
                    />
                    {formatTitle(topic)}
                  </label>
                ))}
            </div>
            <div className="mt-6 flex gap-2">
              <button
                type="button"
                className="control"
                onClick={() => {
                  setTopics(allTopics);
                }}>
                Select all
              </button>
              <button
                type="button"
                className="control"
                onClick={() => {
                  setTopics(new Set());
                }}>
                Clear all
              </button>
              <button
                type="button"
                className="button ml-auto"
                onClick={() => {
                  submitTopics(topics);
                  onClose();
                }}>
                Done
              </button>
            </div>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function topicsSummary(selected: number, total: number): string {
  if (selected === 0) {
    return 'No topics selected';
  }
  if (selected === total) {
    return 'All topics selected';
  }
  return `${selected} topic${selected !== 1 ? 's' : ''} selected`;
}

export default function QuestionPreferences({
  progress,
  allTopics,
  topics,
  setTopics,
  difficulties,
  setDifficulties,
  hoursPerWeek,
  weeks,
  willIgnorePreferences,
  setHoursPerWeek,
  setWeeks,
}: Props) {
  const preferencesId = useId();
  const [openTopicsModal, setOpenTopicsModal] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 xl:py-6">
      <div className="flex items-center gap-4">
        <div className="min-h-10 grow">{progress}</div>
        <button
          type="button"
          className="control lg:hidden"
          aria-expanded={isExpanded}
          aria-controls={preferencesId}
          onClick={() => setIsExpanded(!isExpanded)}>
          Preferences
          <RiArrowDownSLine
            className={clsx('text-lg', isExpanded && 'rotate-180')}
            aria-hidden="true"
          />
        </button>
      </div>
      <div
        id={preferencesId}
        className={clsx('space-y-4', !isExpanded && 'hidden lg:block')}>
        <p className="text-[0.8125rem] leading-normal text-muted">
          Indicate your preferences and we will recommend the best LeetCode
          questions for you to practice.
        </p>
        {willIgnorePreferences && (
          <p className="rounded-xl bg-[#fff0be] px-3 py-2.5 text-[0.8125rem] leading-normal text-[#62530b]">
            Preferences will be ignored since you have selected to &quot;View
            All Questions&quot;
          </p>
        )}
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-3 xl:grid-cols-1">
          <fieldset>
            <legend className={legendClassname}>Schedule</legend>
            <div className="mt-2 space-y-1">
              <PreferenceSlider
                label={`${weeks} week${weeks !== 1 ? 's' : ''}`}
                max={26}
                value={weeks}
                setValue={setWeeks}
              />
              <PreferenceSlider
                label={`${hoursPerWeek} hour${hoursPerWeek !== 1 ? 's' : ''} per week`}
                max={40}
                value={hoursPerWeek}
                setValue={setHoursPerWeek}
              />
            </div>
          </fieldset>
          <fieldset>
            <legend className={legendClassname}>Difficulty</legend>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 sm:block">
              {DIFFICULTIES.map((difficulty) => (
                <label
                  className="flex w-fit items-center gap-2.5 py-1"
                  key={difficulty}>
                  <input
                    name={difficulty}
                    type="checkbox"
                    className="size-4.5"
                    checked={difficulties.has(difficulty)}
                    onChange={() =>
                      setDifficulties(toggled(difficulties, difficulty))
                    }
                  />
                  <QuestionDifficultyLabel value={difficulty} />
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className={legendClassname}>Topics</legend>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] font-[550]">
              {topicsSummary(topics.size, allTopics.size)}
              <button
                type="button"
                className="control"
                aria-label="Change topics"
                onClick={() => {
                  setOpenTopicsModal(true);
                }}>
                Change
              </button>
            </div>
            <TopicsModal
              key={`${openTopicsModal}-${Array.from(topics).sort().join('|')}`}
              isOpen={openTopicsModal}
              onClose={() => {
                setOpenTopicsModal(false);
              }}
              allTopics={allTopics}
              initialTopics={topics}
              submitTopics={setTopics}
            />
          </fieldset>
        </div>
      </div>
    </div>
  );
}
