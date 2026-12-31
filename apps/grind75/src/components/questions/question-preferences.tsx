import { Dialog } from '@base-ui/react/dialog';
import { Slider } from '@base-ui/react/slider';
import { useState } from 'react';

import QuestionDifficultyLabel from './question-difficulty-label';
import type { QuestionDifficulty, QuestionTopic } from './question-ranker';
import { upperFirst } from 'lodash-es';
import clsx from 'clsx';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

type Props = Readonly<{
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

function PreferenceSlider({
  id,
  label,
  max,
  value,
  setValue,
}: Readonly<{
  id: string;
  label: string;
  max: number;
  value: number;
  setValue: (value: number) => void;
}>) {
  return (
    <div className="space-y-1 grow shrink basis-0">
      <div>
        <label className="text-xs" htmlFor={id}>
          {label}
        </label>
      </div>
      <div>
        <Slider.Root
          aria-labelledby={id}
          className="relative flex items-center w-full h-4"
          id={id}
          max={max}
          step={1}
          value={value}
          onValueChange={(nextValue) => setValue(nextValue)}>
          <Slider.Control className="relative grow rounded-xl touch-none">
            <Slider.Track className="bg-gray-300 relative w-full h-2 rounded-sm">
              <Slider.Indicator className="absolute bg-indigo-600 rounded-sm h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-5 h-5 bg-indigo-600 shadow-xs rounded-xl hover:bg-indigo-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" />
          </Slider.Control>
        </Slider.Root>
      </div>
    </div>
  );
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
        <Dialog.Backdrop className="fixed inset-0 z-10 bg-black/75" />
        <Dialog.Viewport className="fixed inset-0 z-10 flex w-screen items-center justify-center overflow-y-auto p-4">
          <Dialog.Popup className="relative inline-block w-full rounded-lg bg-white px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl sm:my-8 sm:max-w-sm sm:p-6">
            <div>
              <div className="text-center">
                <Dialog.Title className="mb-3 text-lg leading-6 font-medium text-gray-900">
                  Select Topics
                </Dialog.Title>
                <div className="mt-2">
                  <div className="text-sm text-gray-500 space-y-1">
                    {Array.from(allTopics)
                      .sort()
                      .map((topic) => (
                        <div className="relative flex items-start" key={topic}>
                          <div className="flex items-center h-5">
                            <input
                              id={topic}
                              name={topic}
                              type="checkbox"
                              className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded-sm"
                              checked={topics.has(topic)}
                              onChange={() => {
                                const newTopics = new Set(topics);
                                if (newTopics.has(topic)) {
                                  newTopics.delete(topic);
                                  setTopics(newTopics);
                                } else {
                                  setTopics(newTopics.add(topic));
                                }
                              }}
                            />
                          </div>
                          <div className="ml-3 text-sm">
                            <label
                              htmlFor={topic}
                              className="font-medium text-gray-700">
                              {topic.split('-').map(upperFirst).join(' ')}
                            </label>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-5 sm:mt-6 space-y-2">
              <div className="relative z-0 flex shadow-xs rounded-md">
                <button
                  type="button"
                  className="relative inline-flex grow justify-center items-center px-2.5 py-1.5 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  onClick={() => {
                    setTopics(allTopics);
                  }}>
                  Select all
                </button>
                <button
                  type="button"
                  className="-ml-px relative inline-flex grow justify-center items-center px-2.5 py-1.5 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:z-10 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  onClick={() => {
                    setTopics(new Set());
                  }}>
                  Clear all
                </button>
              </div>
              <button
                type="button"
                className="inline-flex justify-center w-full items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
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

export default function QuestionPreferences({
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
  const [openTopicsModal, setOpenTopicsModal] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <button
        type="button"
        className={clsx(
          'text-xs w-full flex justify-between bg-indigo-600 text-white px-4 py-4 sm:px-6 lg:px-8',
          !isExpanded ? 'lg:hidden' : 'hidden',
        )}
        onClick={() => setIsExpanded(true)}>
        <div>Change question preferences</div>
        <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      <div className={clsx(!isExpanded && 'hidden lg:block')}>
        <div className="text-xs flex items-center justify-between bg-indigo-600 text-white px-4 py-4 sm:px-6 lg:px-8">
          <div>
            Indicate your preferences and we will recommend the best LeetCode
            questions for you to practice.
          </div>
          <button
            type="button"
            className={clsx(
              'h-4 w-4 lg:hidden shrink-0 inline-flex items-center border border-transparent py-1 rounded-full focus:outline-hidden focus:ring-2 focus:ring-offset-1',
              'text-white hover:text-white focus:ring-white',
            )}
            onClick={() => setIsExpanded(false)}>
            <ChevronUpIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {willIgnorePreferences && (
          <div className="text-xs bg-yellow-400 text-gray-900 px-4 py-4 sm:px-6 lg:px-8">
            Preferences will be ignored since you have selected to &quot;View
            All Questions&quot;
          </div>
        )}
        <div className="sm:flex xl:block">
          <div className="grow shrink basis-0 px-4 py-4 sm:px-6 lg:px-8">
            <fieldset className="space-y-1">
              <legend className="text-xs font-semibold uppercase">
                Schedule
              </legend>
              <div className="flex sm:block sm:space-y-1 space-x-2 sm:space-x-0">
                <PreferenceSlider
                  id="weeks"
                  label={`${weeks} week${weeks !== 1 ? 's' : ''}`}
                  max={26}
                  value={weeks}
                  setValue={setWeeks}
                />
                <PreferenceSlider
                  id="hours"
                  label={`${hoursPerWeek} hour${hoursPerWeek !== 1 ? 's' : ''} per week`}
                  max={40}
                  value={hoursPerWeek}
                  setValue={setHoursPerWeek}
                />
              </div>
            </fieldset>
          </div>
          <div className="grow shrink basis-0 space-y-2 border-t border-gray-300 px-4 py-4 sm:px-6 lg:px-8">
            <fieldset className="space-y-1">
              <legend className="text-xs font-semibold uppercase">
                Difficulty
              </legend>
              <div className="flex sm:block sm:space-y-1">
                {DIFFICULTIES.map((difficulty) => (
                  <div
                    className="relative flex items-start grow shrink basis-0"
                    key={difficulty}>
                    <div className="flex items-center h-5">
                      <input
                        id={difficulty}
                        name={difficulty}
                        type="checkbox"
                        className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300 rounded-sm"
                        checked={difficulties.has(difficulty)}
                        onChange={() => {
                          const newDifficulties = new Set(difficulties);
                          if (newDifficulties.has(difficulty)) {
                            newDifficulties.delete(difficulty);
                            setDifficulties(newDifficulties);
                          } else {
                            setDifficulties(newDifficulties.add(difficulty));
                          }
                        }}
                      />
                    </div>
                    <div className="ml-3 text-sm">
                      <label
                        htmlFor={difficulty}
                        className="font-medium text-gray-700">
                        <QuestionDifficultyLabel
                          value={difficulty as QuestionDifficulty}
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="grow shrink basis-0 space-y-2 border-t border-gray-300 px-4 py-4 sm:px-6 lg:px-8">
            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold uppercase">
                Topics
              </legend>
              <div className="text-xs">
                {(() => {
                  if (topics.size === 0) {
                    return 'No';
                  }

                  if (topics.size === allTopics.size) {
                    return 'All';
                  }

                  return topics.size;
                })()}{' '}
                topic{topics.size > 1 && 's'} selected (
                <button
                  type="button"
                  className="text-indigo-600 hover:underline"
                  onClick={() => {
                    setOpenTopicsModal(true);
                  }}>
                  Change
                </button>
                )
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
    </>
  );
}
