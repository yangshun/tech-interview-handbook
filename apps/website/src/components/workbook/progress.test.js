import { afterEach, beforeEach, expect, test, vi } from 'vite-plus/test';
import { readId } from './progress';

const values = new Map();
const storage = {
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => values.set(key, value),
};
let unsubscribe = null;
let progress = null;
beforeEach(async () => {
  vi.resetModules();
  progress = await import('./progress');
  values.clear();
  vi.stubGlobal(
    'window',
    Object.assign(new EventTarget(), { localStorage: storage }),
  );
  unsubscribe = progress.subscribe(() => {});
});

afterEach(() => {
  unsubscribe();
  vi.unstubAllGlobals();
});

test('reading and review tasks persist separately from Grind 75', () => {
  values.set('1:completedQuestions', '["two-sum"]');
  progress.toggle('task:algorithms/array:window');
  const read = readId('algorithms/array');
  expect(progress.getProgress().completed.has(read)).toBe(false);
  progress.toggle(read);
  unsubscribe();
  unsubscribe = progress.subscribe(() => {});
  expect(progress.getProgress().completed.has(read)).toBe(true);
  progress.toggle(read);
  expect([...progress.getProgress().completed]).toEqual([
    'task:algorithms/array:window',
  ]);
  expect(values.get('1:completedQuestions')).toBe('["two-sum"]');
});

test('syncs other tabs and ignores unrelated storage changes', () => {
  const update = (key) =>
    window.dispatchEvent(Object.assign(new Event('storage'), { key }));
  values.set('tih:workbook:v1', '["read:resume"]');
  update('1:completedQuestions');
  expect(progress.getProgress().completed.size).toBe(0);
  update('tih:workbook:v1');
  expect(progress.getProgress().completed.has(readId('resume'))).toBe(true);
  values.clear();
  update(null);
  expect(progress.getProgress().completed.size).toBe(0);
});

test('blocked storage keeps toggles working for this tab', () => {
  Object.defineProperty(window, 'localStorage', {
    get() {
      throw new Error('Blocked');
    },
  });
  progress.toggle('task:resume:proof');
  expect(progress.getProgress().temporary).toBe(true);
  expect(progress.getProgress().completed.has('task:resume:proof')).toBe(true);
  progress.toggle('task:resume:proof');
  expect(progress.getProgress().completed.size).toBe(0);
});
