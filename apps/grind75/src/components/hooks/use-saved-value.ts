import { useLocalStorage } from 'usehooks-ts';
import useIsBrowser from './use-is-browser';

// A value in localStorage. While hydrating it's the initial one, as in the HTML.
export default function useSavedValue<T>(key: string, initialValue: T) {
  return useLocalStorage<T>(key, initialValue, {
    initializeWithValue: useIsBrowser(),
  });
}
