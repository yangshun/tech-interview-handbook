import { useSyncExternalStore } from 'react';

function subscribe() {
  return () => {};
}

// Whether we can render from browser-only data such as localStorage. It's false
// on the server and while hydrating, so that the first render matches the HTML.
export default function useIsBrowser(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
