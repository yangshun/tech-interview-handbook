// The words in our interview prep partner's boxes, one box per page.
// Grind 75's is in its own app, in apps/grind75/src/components/ads/partner-card.tsx.

// False leaves every page as it is without the boxes. Grind 75's isn't affected.
export const PARTNER_BOXES_ARE_LIVE = true;

const REVIEW =
  'Loopstride will teach you each pattern, drill you on similar questions, and bring back the ones you miss until you can solve them on your own.';
const PLAN =
  'People at major companies tell it which topics come up. It’ll drill you on those, skip the rest, and bring back what you miss.';

// Each `alt` tells screen readers what the picture shows.
function points(code, why) {
  return {
    headline: 'See where an interviewer would take points off your code',
    picture: 'code',
    code,
    passes: 'All tests pass',
    label: 'Points off:',
    why,
    alt: `An example. Your code, ${code}, passes all the tests but has points taken off. ${why}`,
    copy: 'Loopstride is built with ex-interviewers. It’ll give you detailed feedback like this on every coding question, then retest you on the ones you miss.',
  };
}

function bug(code, why) {
  return {
    headline: 'Learn to catch what AI gets wrong',
    picture: 'code',
    code,
    note: 'AI wrote this',
    label: 'The bug:',
    why,
    alt: `An example. AI wrote the code ${code}, and it has a bug. ${why}`,
    copy: 'At Meta and Canva, that’s part of the interview. Loopstride will drill you on it, and on your coding and system design rounds.',
  };
}

function back(headline, question) {
  return {
    headline,
    picture: 'days',
    steps: [
      { icon: '×', title: question, note: 'Missed it' },
      { icon: '1', title: 'Back on day 3', note: '1 hint', color: 'yellow' },
      {
        icon: 'check',
        title: 'Back on day 7',
        note: 'On your own',
        color: 'green',
      },
      {
        icon: 'flag',
        title: 'Interview day',
        note: 'Still know it',
        color: 'green',
      },
    ],
    alt: `An example. You miss ${question}. It comes back on day 3, when you need 1 hint, and on day 7, when you solve it on your own. On interview day, you still know it.`,
    copy: REVIEW,
  };
}

function pattern(name, first, second, unseen) {
  return {
    headline: 'Spot the pattern in questions you’ve never seen',
    picture: 'rows',
    isPattern: true,
    rows: [
      { icon: 'check', title: first, note: name, color: 'green' },
      { icon: 'check', title: second, note: name, color: 'green' },
      {
        icon: '?',
        title: unseen,
        tag: 'New to you',
        note: name,
        color: 'yellow',
      },
    ],
    alt: `An example. Three questions share one pattern, ${name}: ${first}, ${second}, and ${unseen}, which is new to you.`,
    copy: 'Loopstride will teach you each pattern, then drill you on questions that use it in new ways, until you can solve them on your own.',
  };
}

function asked(topic, first, second, rare) {
  return {
    headline: `Loopstride knows what companies ask about ${topic}`,
    picture: 'rows',
    rows: [
      { icon: 'check', title: first, note: 'Asked often', color: 'green' },
      { icon: 'check', title: second, note: 'Asked often', color: 'green' },
      { icon: '×', title: rare, note: 'Rarely asked', color: 'skipped' },
    ],
    alt: `An example. Asked often: ${first}, ${second}. Rarely asked, and crossed out: ${rare}.`,
    copy: PLAN,
  };
}

function hint(question, text) {
  return {
    headline: 'Get unstuck without seeing the answer',
    picture: 'hint',
    hintTitle: `${question}: a hint`,
    hint: text,
    answerTitle: 'The answer',
    answer: 'You didn’t need it',
    alt: `An example. A hint for ${question} asks: ${text} You didn’t need the answer.`,
    copy: 'Loopstride will give you one hint at a time until you can solve it, then bring the question back to try without them.',
  };
}

const knows = {
  headline:
    'Loopstride knows what companies ask. Prep for it without the grind.',
  picture: 'rows',
  rows: [
    {
      icon: 'check',
      title: 'Graph traversal',
      note: 'Asked often',
      color: 'green',
    },
    {
      icon: 'check',
      title: 'Reviewing AI’s code',
      note: 'Asked more lately',
      color: 'green',
    },
    {
      icon: '×',
      title: 'Segment trees',
      note: 'Rarely asked',
      color: 'skipped',
    },
  ],
  alt: 'An example. Asked often: Graph traversal. Asked more lately: Reviewing AI’s code. Rarely asked, and crossed out: Segment trees.',
  copy: PLAN,
};

export const words = {
  partner: 'Loopstride',
  partnerIs: ', our interview prep partner',
  button: 'Join the waitlist',
  example: 'Example',
};

export const homeBox = {
  headline: 'You don’t have to study it all. Just what companies ask now.',
  copy: 'People at major companies tell Loopstride what comes up. It’ll plan your study around that, then drill you until it sticks.',
  footnote: 'You’ll get in before everyone else.',
  alt: 'An example. Someone inside a company says: We hand you code AI wrote and ask what’s wrong with it. Your study plan gains a new step, Find the bug in AI’s code, and leaves out red-black trees, which are rarely asked.',
  quote: 'We hand you code AI wrote and ask what’s wrong with it.',
  planTitle: 'Your study plan',
  kept: 'Sliding window',
  skipped: 'Red-black trees',
  skippedNote: 'Rarely asked',
  added: 'Find the bug in AI’s code',
  addedNote: 'New',
};

export const guideBoxes = {
  array: points('nums.sort()', 'It changes the caller’s own list.'),
  queue: points(
    'self.hits.append(now)',
    'Old hits never leave, so it keeps getting slower.',
  ),
  math: points(
    'while (r + 1) * (r + 1) <= x:',
    'Up to 46,340 steps. Binary search needs 31.',
  ),
  rubrics: points(
    'if target - x in rest:',
    'It rereads the list for every number.',
  ),
  'sorting-searching': bug(
    'while lo < hi:',
    'It never checks the last number left.',
  ),
  tree: bug(
    'if l and l.val >= node.val:',
    'It only compares a node with its children.',
  ),
  trie: bug('return True', 'Add “apple”, and it says “app” is there too.'),
  string: back('Still know strings on interview day', 'Group Anagrams'),
  interval: back('Still know intervals on interview day', 'Meeting Rooms II'),
  heap: back('Still know heaps on interview day', 'Top K Frequent'),
  blind75: back(
    'Solve all 75, and still know them on interview day',
    'Word Break',
  ),
  'study-plan': back('Still know week 1 when you get to week 12', 'Subsets'),
  recursion: pattern('Backtracking', 'Subsets', 'Permutations', 'Word Search'),
  'linked-list': pattern(
    'Fast and slow pointers',
    'Linked List Cycle',
    'Middle of the List',
    'Happy Number',
  ),
  binary: pattern(
    'XOR to cancel pairs',
    'Single Number',
    'Missing Number',
    'Find the Difference',
  ),
  matrix: asked(
    'matrices',
    'Spiral order',
    'Rotating in place',
    'Strassen’s algorithm',
  ),
  graph: asked(
    'graphs',
    'Breadth-first search',
    'Topological sort',
    'Floyd-Warshall',
  ),
  geometry: asked(
    'geometry',
    'Overlapping rectangles',
    'Closest points',
    'Convex hulls',
  ),
  'hash-table': hint(
    'Group Anagrams',
    'What do “eat”, “tea” and “ate” have in common?',
  ),
  stack: hint(
    'Daily Temperatures',
    'Which days are still waiting for a warmer one?',
  ),
  'dynamic-programming': hint(
    'Coin Change',
    'If your last coin is a 3, what’s left to make?',
  ),
  'coding-prep': knows,
  cheatsheet: knows,
  behavioral: {
    headline:
      'Behavioral is one round. Loopstride will get you ready for the others.',
    picture: 'rows',
    rows: [
      { icon: '1', title: 'Coding', note: '6 patterns this week' },
      { icon: '2', title: 'System design', note: '1 question this week' },
      { icon: '3', title: 'Reviewing AI’s code', note: 'Asked more lately' },
    ],
    alt: 'An example. Three other rounds to prepare for: Coding, with 6 patterns this week. System design, with 1 question this week. Reviewing AI’s code, which is asked more lately.',
    copy: 'People at major companies tell it what each round covers. It’ll drill you on that and leave out the rest.',
  },
};
