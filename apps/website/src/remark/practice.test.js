import { expect, test } from 'vite-plus/test';
import QuestionGroups from '../../contents/_components/QuestionGroups.json';
import practice from './practice';

const { problemSlug } = practice;
const url = 'https://leetcode.com/problems/';

test('problem links and study plan entries share the same IDs', () => {
  for (const question of Object.values(QuestionGroups).flat()) {
    expect(problemSlug(question.url)).toBe(question.slug);
  }
  expect(problemSlug(url + 'minimum-window-substring/description/')).toBe(
    'minimum-window-substring',
  );
  expect(problemSlug(url + 'combination-sum-iv/')).not.toBe(
    problemSlug(url + 'combination-sum/'),
  );
  expect(
    problemSlug('https://leetcode.com/problem-list/top-interview-150/'),
  ).toBeUndefined();
});

function paragraph(value, title = 'Example') {
  return {
    type: 'paragraph',
    children: [
      {
        type: 'link',
        url: url + value,
        children: [{ type: 'text', value: title }],
      },
    ],
  };
}
function text(value) {
  return { type: 'paragraph', children: [{ type: 'text', value }] };
}
function heading(value) {
  return { type: 'heading', depth: 2, children: [{ type: 'text', value }] };
}
function propsOf(node) {
  expect(node.type).toBe('mdxJsxTextElement');
  return Object.fromEntries(
    node.attributes.map(({ name, value }) => [name, value ?? true]),
  );
}

function list(...children) {
  return { type: 'list', children: [{ type: 'listItem', children }] };
}

test('only actual problems get a checkbox in nested practice lists', () => {
  const intro = paragraph('two-sum/');
  const parent = text('Binary tree');
  const question = paragraph('invert-binary-tree/');
  const tree = {
    children: [
      list(intro),
      heading('Essential questions'),
      list(parent, list(question)),
    ],
  };
  practice()(tree, { path: 'contents/algorithms/tree.md' });
  expect(intro.children[0].type).toBe('link');
  expect(parent.children[0].type).toBe('text');
  const props = propsOf(question.children[0]);
  expect(props).toMatchObject({
    slug: 'invert-binary-tree',
    difficulty: 'Easy',
  });
  expect(props).not.toHaveProperty('paid');
});

test('a table uses its link even if the displayed title is ambiguous', () => {
  const table = {
    type: 'table',
    children: [
      { children: ['Question', 'Difficulty', 'LeetCode'].map(text) },
      {
        children: [
          text('Combination Sum'),
          text('Medium'),
          paragraph('combination-sum-iv/'),
        ],
      },
    ],
  };
  const tree = { children: [table] };
  practice()(tree, { path: 'contents/best-practice-questions.md' });
  const [questions] = tree.children;
  expect(questions.type).toBe('list');
  expect(propsOf(questions.children[0].children[0].children[0])).toMatchObject({
    slug: 'combination-sum-iv',
    title: 'Combination Sum',
    url: url + 'combination-sum-iv/',
  });
});

test('premium labels stay outside the linked title and other text is preserved', () => {
  const question = paragraph(
    'meeting-rooms/',
    'Meeting Rooms (LeetCode Premium)',
  );
  const explanation = paragraph('two-sum/');
  explanation.children.unshift({ type: 'text', value: 'Read about ' });
  const tree = {
    children: [
      heading('Recommended practice questions'),
      list(question),
      list(explanation),
    ],
  };
  practice()(tree, { path: 'contents/algorithms/interval.md' });
  expect(propsOf(question.children[0])).toMatchObject({
    title: 'Meeting Rooms',
    paid: true,
    difficulty: 'easy',
  });
  expect(explanation.children).toHaveLength(2);
});

test('repeated behavioral questions share progress, including after a reorder', () => {
  const prompt = 'What does "belong anywhere" mean to you?';
  const a = text(prompt);
  const b = text(prompt);
  const other = text('Tell me about a conflict.');
  const tree = {
    children: [
      heading('Common questions'),
      list(a),
      heading('Airbnb'),
      list(other),
      list(b),
    ],
  };
  practice()(tree, { path: 'contents/behavioral-interview-questions.md' });
  const first = propsOf(a.children[0]);
  expect(first.id).toMatch(/^prompt:/);
  expect(first.label).toBe('Practiced ' + prompt);
  expect(first.id).toBe(propsOf(b.children[0]).id);
  expect(first.id).not.toBe(propsOf(other.children[0]).id);
});

test('system design exercises keep resource lists and nested follow-ups intact', () => {
  const prompt = text('Design a URL shortener');
  const followup = text('How does it scale?');
  const other = text('A book');
  const link = {
    type: 'paragraph',
    children: [
      {
        type: 'link',
        url: 'https://www.greatfrontend.com/questions/system-design/autocomplete?format=system-design',
        children: [{ type: 'text', value: 'Autocomplete (Free)' }],
      },
    ],
  };
  const tree = {
    children: [
      heading('Back end system design examples'),
      list(prompt, list(followup)),
      heading('Front end system design examples'),
      list(link),
      heading('Books'),
      list(other),
    ],
  };
  practice()(tree, { path: 'contents/system-design.md' });
  expect(propsOf(prompt.children[0]).id).toMatch(/^prompt:/);
  expect(propsOf(link.children[0])).toMatchObject({
    slug: 'system-design/autocomplete',
    title: 'Autocomplete',
    difficulty: 'medium',
  });
  expect(followup.children).toHaveLength(1);
  expect(other.children).toHaveLength(1);
});
