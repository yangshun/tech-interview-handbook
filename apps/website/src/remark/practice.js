const { createHash } = require('node:crypto');
const path = require('node:path');
const { leetcode, systemDesign } = require('../data/practice.json');
const weeks = require('../../contents/_components/QuestionGroups.json');

// The study plan already supplies difficulty for its 75 questions.
const bySlug = Object.fromEntries(
  Object.values(weeks)
    .flat()
    .map((q) => [q.slug, q]),
);

function problemSlug(url) {
  return /^https:\/\/(?:www\.)?leetcode\.com\/problems\/([a-z0-9-]+)(?:[/?#]|$)/.exec(
    url,
  )?.[1];
}

function textOf(node) {
  return node.value ?? node.children?.map(textOf).join('') ?? '';
}

function component(name, props) {
  return {
    type: 'mdxJsxTextElement',
    name,
    attributes: Object.entries(props)
      .filter(([, value]) => value != null && value !== false)
      .map(([key, value]) => ({
        type: 'mdxJsxAttribute',
        name: key,
        value: value === true ? null : value,
      })),
    children: [],
  };
}

function exercises(list) {
  list.ordered = false;
  list.data = { hProperties: { className: 'book-exercises' } };
}

function practiceProblem(link, title, difficulty) {
  const slug = problemSlug(link.url);
  const design =
    /^https:\/\/www\.greatfrontend\.com\/questions\/system-design\/([a-z0-9-]+)/.exec(
      link.url,
    )?.[1];
  if (!slug && !design) {
    return null;
  }
  const info = design ? systemDesign[design] : (bySlug[slug] ?? leetcode[slug]);
  return component('PracticeProblem', {
    slug: design ? 'system-design/' + design : slug,
    url: link.url,
    title: title.replace(/\s*\((?:LeetCode Premium|Premium|Free|Paid)\)$/i, ''),
    difficulty: info?.difficulty ?? difficulty,
    paid:
      info?.paid ??
      (/\((?:LeetCode Premium|Premium|Paid)\)$/i.test(title) || undefined),
  });
}

// Only format practice links. Retain nested category labels and prose.
function markProblems(list) {
  let formatted = false;
  for (const item of list.children) {
    for (const child of item.children) {
      if (child.type === 'list') {
        markProblems(child);
      }
      if (child.type !== 'paragraph' || child.children.length !== 1) {
        continue;
      }
      const [link] = child.children;
      if (link.type !== 'link') {
        continue;
      }
      const problem = practiceProblem(link, textOf(link));
      if (!problem) {
        continue;
      }
      child.children = [problem];
      formatted = true;
    }
  }
  if (formatted) {
    exercises(list);
  }
}

function practiceTable(table) {
  const [header, ...rows] = table.children;
  if (
    header?.children.length !== 3 ||
    textOf(header.children[0]) !== 'Question' ||
    textOf(header.children[2]) !== 'LeetCode'
  ) {
    return table;
  }
  const list = { type: 'list', children: [] };
  for (const row of rows) {
    const [title, difficulty, source] = row.children;
    const link = source?.children.find(
      (node) => node.type === 'link' && problemSlug(node.url),
    );
    if (!link) {
      return table;
    }
    list.children.push({
      type: 'listItem',
      children: [
        {
          type: 'paragraph',
          children: [practiceProblem(link, textOf(title), textOf(difficulty))],
        },
      ],
    });
  }
  exercises(list);
  return list;
}

function markPrompts(list) {
  exercises(list);
  for (const item of list.children) {
    const first = item.children[0];
    const prompt = textOf(first).trim().replace(/\s+/g, ' ');
    // The same question can appear under multiple companies. Reordering or
    // moving a question should not reset a reader's progress.
    const id = createHash('sha256').update(prompt).digest('hex').slice(0, 16);
    first.children.unshift(
      component('WorkbookCheck', {
        id: 'prompt:' + id,
        label: 'Practiced ' + prompt,
      }),
    );
  }
}

module.exports = function practice() {
  return (tree, file) => {
    const { name, dir } = path.parse(file.path);
    const algorithm = path.basename(dir) === 'algorithms';
    let heading = '';
    tree.children = tree.children.map((node) => {
      if (node.type === 'heading') {
        heading = textOf(node);
      }
      if (name === 'best-practice-questions' && node.type === 'table') {
        return practiceTable(node);
      }
      if (node.type !== 'list' || !heading) {
        return node;
      }
      if (
        (algorithm &&
          ['Essential questions', 'Recommended practice questions'].includes(
            heading,
          )) ||
        (name === 'system-design' &&
          heading === 'Front end system design examples')
      ) {
        markProblems(node);
      } else if (
        (algorithm && heading === 'Sample questions') ||
        (name === 'system-design' &&
          heading === 'Back end system design examples') ||
        name === 'behavioral-interview-questions' ||
        name === 'final-questions'
      ) {
        markPrompts(node);
      }
      return node;
    });
  };
};
module.exports.problemSlug = problemSlug;
