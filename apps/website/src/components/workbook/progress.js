import { useSyncExternalStore } from 'react';

// Only explicit workbook choices are saved. The scroll meter is independent.
const key = 'tih:workbook:v1';
const empty = { completed: new Set(), temporary: false };
const listeners = new Set();
let state = null;

export function readId(guide) {
  return 'read:' + guide;
}

function load() {
  try {
    const ids = JSON.parse(window.localStorage.getItem(key));
    if (Array.isArray(ids) && ids.every((id) => typeof id === 'string')) {
      return { completed: new Set(ids), temporary: false };
    }
    return empty;
  } catch (error) {
    // A malformed entry can be replaced on the next deliberate change.
    return error instanceof SyntaxError ? empty : { ...empty, temporary: true };
  }
}

export function getProgress() {
  return (state ??= load());
}

function notify(next) {
  state = next;
  listeners.forEach((listener) => listener());
}

function onStorage(event) {
  if ((event.key === key || event.key === null) && !state?.temporary) {
    notify(load());
  }
}

export function subscribe(listener) {
  if (!listeners.size) {
    window.addEventListener('storage', onStorage);
    if (!state?.temporary) {
      state = load();
    }
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, getProgress, () => empty);
}

export function toggle(id) {
  const current = getProgress();
  const completed = new Set(current.completed);
  if (completed.has(id)) {
    completed.delete(id);
  } else {
    completed.add(id);
  }
  let temporary = false;
  try {
    window.localStorage.setItem(key, JSON.stringify([...completed]));
  } catch {
    temporary = true;
  }
  notify({ completed, temporary });
}
