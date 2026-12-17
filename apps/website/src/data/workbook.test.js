import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, posix, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vite-plus/test';
import { guides } from './workbook';

const contents = fileURLToPath(new URL('../../contents/', import.meta.url));

test('every published guide has exactly one workbook entry', () => {
  const ids = readdirSync(contents, { recursive: true })
    .filter(
      (file) =>
        /\.mdx?$/.test(file) &&
        !file.split(sep).some((segment) => segment.startsWith('_')),
    )
    .map((file) => {
      const source = readFileSync(join(contents, file), 'utf8');
      const id = source.match(/^id:\s*(\S+)/m)?.[1];
      expect(id, file).toBeTruthy();
      return posix.join(dirname(file).split(sep).join('/'), id);
    });
  expect(Object.keys(guides).sort()).toEqual(ids.sort());
});

test('exercises have distinct prompts, hints, answers and review tasks', () => {
  const prompts = new Set();
  for (const [id, guide] of Object.entries(guides)) {
    const { prompt, hint, answer, tasks } = guide;
    expect(prompts.has(prompt), id).toBe(false);
    prompts.add(prompt);
    expect(Object.keys(tasks).length, id).toBeGreaterThan(0);
    const parts = [prompt, hint, answer, ...Object.values(tasks)];
    for (const part of parts) {
      expect(part, id).toMatch(/\S/);
    }
    expect(new Set(parts).size, id).toBe(parts.length);
  }
});
