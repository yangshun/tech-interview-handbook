import useSavedValue from './use-saved-value';

// The slugs of the questions marked as complete.
export default function useCompletedQuestions() {
  return useSavedValue<ReadonlyArray<string>>('1:completedQuestions', []);
}
