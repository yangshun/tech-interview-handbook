import { useLocalStorage } from 'usehooks-ts';

// The slugs of the questions marked as complete.
export default function useCompletedQuestions() {
  return useLocalStorage<ReadonlyArray<string>>('1:completedQuestions', []);
}
