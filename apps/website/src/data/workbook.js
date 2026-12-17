export const guides = {
  'algorithms/array': {
    tasks: {
      window: 'Trace a sliding window across an array by hand.',
      bounds: 'Check the first and last possible window.',
      practice: 'Solve one essential question and explain its space cost.',
    },
    prompt:
      'Which three consecutive values in [4, 1, 2, 7, 1] have the largest sum? How would you find them in one pass?',
    hint: 'When a window moves one place to the right, which two values change its sum?',
    answer:
      'The sums are 7, 10, and 10. Keep the first maximum, [1, 2, 7], or return [2, 7, 1] if ties are allowed. Subtract the outgoing value and add the incoming value on each move. Tracking the best sum and its start takes O(n) time and O(1) extra space.',
  },

  'algorithms/study-cheatsheet': {
    prompt:
      'You have five hours and have never practiced coding interviews. Which two high-priority topics from this guide could you fit in?',
    hint: 'Find two study estimates that add up to five hours.',
    answer:
      'Try Array for two hours and String for three. Start with an array traversal, then reuse the same indexing skills on a string. Save a few minutes at the end of each session to explain one solution aloud.',
    tasks: {
      plan: 'Choose two topics that fit your schedule.',
      practice: 'Pick an essential problem for each topic.',
      review: 'Set a date to retry the harder problem.',
    },
  },
  'algorithms/string': {
    prompt:
      'You can delete at most one character from “abca”. Can you make it a palindrome without building every possible substring?',
    hint: 'Move inward from both ends until you see the first mismatch.',
    answer:
      'The outer a’s match. At b and c, try skipping either side and check the remaining range. Both “aca” and “aba” work. At most two more scans are needed, so the time is O(n) with O(1) extra space using indices.',
    tasks: {
      trace: 'Trace both possible skips at the first mismatch.',
      counterexample: 'Try a case where skipping the left character fails.',
      bounds: 'Test the empty string and an even-length palindrome.',
    },
  },
  'algorithms/hash-table': {
    prompt: 'A pair must add to 6. Why should [3] fail but [3, 3] succeed?',
    hint: 'Can a lookup accidentally find the very element you just inserted?',
    answer:
      'Look for 6 minus the current value before inserting its index. At index 0, the map is empty. At index 1, the earlier 3 supplies a distinct index. A single 3 never matches itself.',
    tasks: {
      order: 'Explain why lookup comes before insertion.',
      duplicates: 'Test duplicate and negative values.',
      cost: 'Compare a map with a scan of every pair.',
    },
  },
  'algorithms/recursion': {
    prompt:
      'A robot can climb one or two steps at a time. Draw the calls for four steps. Which subproblem would you cache first?',
    hint: 'Think about the number of ways to finish from two steps away.',
    answer:
      'Let f(n) count the ways to climb n steps. With f(0) = f(1) = 1, f(4) calls f(3) and f(2). Both branches need f(2), so store its result, 2. The final count is 3 + 2 = 5.',
    tasks: {
      base: 'Explain why the empty climb counts once.',
      calls: 'Draw the call tree and circle repeated work.',
      cache: 'Add memoization and count distinct arguments.',
    },
  },
  'algorithms/sorting-searching': {
    prompt:
      'Find the first 4 in [1, 4, 4, 4, 8] using binary search. What should happen when the middle value equals 4?',
    hint: 'Keep the match in the search for the left boundary.',
    answer:
      'Search the half-open range [0, 5). For any value at least 4, move the right boundary to the middle index. Otherwise move the left boundary past it. The boundaries meet at index 1. Check that the index exists and holds 4 before returning it.',
    tasks: {
      range: 'State whether the upper bound is inclusive.',
      duplicates: 'Find the first and last match in a run.',
      missing: 'Try a target larger than every value.',
    },
  },
  'algorithms/matrix': {
    prompt:
      'A 3 × 4 matrix is stored one row at a time. Which cell holds the value at zero-based index 9?',
    hint: 'How many complete rows fit before that index?',
    answer:
      'Each row has four cells. Dividing 9 by 4 gives two complete rows and a remainder of 1, so the cell is (2, 1). Convert it back with 2 × 4 + 1 = 9.',
    tasks: {
      width: 'Explain why the divisor is the number of columns.',
      corners: 'Check indices 0 and 11.',
      inverse: 'Convert a coordinate to a flat index and back.',
    },
  },
  'algorithms/linked-list': {
    prompt:
      'Reverse A → B → C in place. Just before changing A’s next pointer, what must you save?',
    hint: 'Which node would become unreachable after the assignment?',
    answer:
      'Save B. Point A at the previous node, initially null. Move the previous pointer to A and the current pointer to the saved B. Repeating those steps gives C → B → A, with A pointing to null.',
    tasks: {
      trace: 'Draw all three pointers after each update.',
      edge: 'Trace an empty list and a single node.',
      space: 'Explain why the extra space stays constant.',
    },
  },
  'algorithms/queue': {
    prompt:
      'A queue receives A, B, and C. Remove one item, add D, then remove two more. What remains?',
    hint: 'Label the end where items enter and the end where they leave.',
    answer:
      'Remove A first. Adding D leaves B, C, D in that order. Removing B and C leaves D. A deque or a circular buffer lets the front advance without shifting every item.',
    tasks: {
      order: 'Trace enqueue and dequeue operations in order.',
      empty: 'Decide what an empty dequeue should do.',
      cost: 'Check the cost of removing the front item in your language.',
    },
  },
  'algorithms/stack': {
    prompt:
      'Why does “([)]” fail a balanced-brackets check even though each opening symbol has a closing symbol?',
    hint: 'Which opening symbol must the first closing parenthesis match?',
    answer:
      'Push “(” and then “[”. The next symbol is “)”, which cannot close the “[” on top. Reject immediately. A valid input must also leave the stack empty at the end.',
    tasks: {
      match: 'Trace a valid nested pair and a crossed pair.',
      underflow: 'Try a string that begins with a closing bracket.',
      finish: 'Check for leftover opening brackets.',
    },
  },
  'algorithms/tree': {
    prompt:
      'You need the leaf nearest the root in a binary tree. Which traversal lets you stop at the first leaf you visit?',
    hint: 'Consider the order in which nodes at different depths leave a queue.',
    answer:
      'Use breadth-first search. Enqueue the root and visit nodes one level at a time. The first node with no children is at the minimum depth. A node with one missing child is not a leaf.',
    tasks: {
      leaf: 'State the leaf condition precisely.',
      trace: 'Trace a tree with a shallow leaf and a deep branch.',
      space: 'Compare queue size on wide and narrow trees.',
    },
  },
  'algorithms/graph': {
    prompt:
      'Courses A and B must both precede C, and C must precede D. How can you generate a valid order and detect an impossible schedule?',
    hint: 'Count each course’s unmet prerequisites.',
    answer:
      'Start with A and B in a queue. Removing each one reduces C’s count. Once both are done, enqueue C, then D. If the queue runs dry before all courses are processed, a cycle remains. Adding D as a prerequisite of A creates one.',
    tasks: {
      edges: 'Draw arrows from prerequisites to dependents.',
      queue: 'Track the zero-indegree queue after each step.',
      cycle: 'Add a cycle and explain why processing stops.',
    },
  },
  'algorithms/heap': {
    prompt:
      'Keep only the three largest values seen in the stream 5, 1, 9, 2, 7. Which value should be at the root after the last item?',
    hint: 'The root should be the easiest of the retained values to evict.',
    answer:
      'Use a min-heap of size three. The first three values have minimum 1. Replace 1 with 2, then 2 with 7. The heap retains 5, 7, and 9, with 5 at the root.',
    tasks: {
      choice: 'Explain why the smallest retained value belongs on top.',
      trace: 'Trace a new value below the current minimum.',
      cost: 'Derive the time and space costs for a stream of n items and a heap of size k.',
    },
  },
  'algorithms/trie': {
    prompt:
      'Insert “car”, “cart”, and “cat” into a trie. How can you tell that “car” is a word but “ca” is only a prefix?',
    hint: 'A valid word can still have children.',
    answer:
      'Both searches reach a node. Mark the r in “car” as a word ending even though it has a t child. Leave the a unmarked. Prefix lookup checks for a path, while word lookup also checks its end marker.',
    tasks: {
      draw: 'Draw the shared prefix only once.',
      end: 'Mark each word ending.',
      remove: 'Remove “car” without losing “cart”.',
    },
  },
  'algorithms/interval': {
    prompt:
      'Merge the closed intervals [5, 7], [1, 3], and [3, 6]. Would the first merge change if touching endpoints did not count as overlap?',
    hint: 'Sort by start time and compare the next start with the current end.',
    answer:
      'In sorted order, [1, 3] and [3, 6] share 3. Their union reaches 6, so [5, 7] extends it to [1, 7]. With a strict overlap rule, [1, 3] stays separate and the others merge into [3, 7].',
    tasks: {
      rule: 'Clarify whether intervals include their endpoints.',
      sort: 'Sort an unsorted example by start.',
      nested: 'Merge a contained interval without shrinking the outer one.',
    },
  },
  'algorithms/dynamic-programming': {
    prompt:
      'You can take values from [2, 7, 9, 3, 1] but may not take adjacent values. What is the largest possible total?',
    hint: 'For each new value, compare skipping it with taking it plus the best total from two positions back.',
    answer:
      'The best totals for successive prefixes are 2, 7, 11, 11, and 12. The last total uses 2 + 9 + 1. Only the two preceding totals are needed to compute the next one.',
    tasks: {
      state: 'Define the state for the first i values.',
      transition: 'Write the take and skip cases.',
      space: 'Reduce a full table to two running totals.',
    },
  },
  'algorithms/binary': {
    prompt:
      'How many set bits are in 101100₂? Count them without inspecting every bit position.',
    hint: 'Subtracting one flips the lowest set bit and all bits to its right.',
    answer:
      'Repeatedly replace n with n AND (n − 1). The values become 101000₂, 100000₂, then zero. Each step clears one set bit, so the count is three.',
    tasks: {
      bits: 'Write the subtraction and AND for one iteration.',
      zero: 'Check what happens for zero.',
      width: 'Explain why signed values may need a fixed bit width.',
    },
  },
  'algorithms/math': {
    prompt:
      'Compute x¹³ using repeated squaring. Which powers do you need to multiply together?',
    hint: 'Write 13 as a sum of distinct powers of two.',
    answer:
      '13 = 8 + 4 + 1. Square x to get x², then x⁴ and x⁸. Multiply x⁸, x⁴, and x. Halving the exponent at each step takes O(log n) multiplications for positive n.',
    tasks: {
      trace: 'Trace the odd and even exponent cases.',
      base: 'Handle exponent zero for a nonzero base.',
      limits: 'Discuss overflow or precision in your language.',
    },
  },
  'algorithms/geometry': {
    prompt:
      'Which point is closer to the origin, (3, 4) or (1, 5)? Can you decide without taking a square root?',
    hint: 'Compare the squares of the distances.',
    answer:
      'The squared distances are 9 + 16 = 25 and 1 + 25 = 26. The first point is closer. Taking square roots preserves this ordering because both values are nonnegative.',
    tasks: {
      compare: 'Compare distances from a point other than the origin.',
      ties: 'Decide how to handle equal distances.',
      range: 'Check whether squaring a coordinate could overflow.',
    },
  },
  'algorithms/oop': {
    prompt:
      'A library owns two copies of the same book. How would you let two readers borrow it while preventing a third checkout?',
    hint: 'Separate information about a title from the identity of a physical copy.',
    answer:
      'Store the title and author on Book. Give each Copy a unique barcode and a reference to its Book. A Loan links one Copy to one reader. Allow only one active loan per copy, so a third checkout must wait for a return.',
    tasks: {
      model: 'Sketch the relationships among Book, Copy, and Loan.',
      rule: 'State the condition that prevents double checkout.',
      return: 'Walk through a return followed by a new loan.',
    },
  },

  'software-engineering-interview-guide': {
    prompt:
      'Your first interview is in ten days. The invitation only says “technical screen”. What would you do before blocking out study time?',
    hint: 'Which detail in the recruiter’s reply could change your entire schedule?',
    answer:
      'I’d ask about the format, duration, tools and allowed languages. For a live coding screen I’d pick my strongest supported language, do a timed diagnostic, work on the gaps and reserve a day for a mock interview.',
    tasks: {
      format: 'Confirm the next round and its format.',
      tools: 'Try the interview environment with your chosen language.',
      mock: 'Schedule a mock with time left to act on feedback.',
    },
  },
  landscape: {
    prompt:
      'A small company offers immediate product ownership. A larger one offers a rotation with a mentor. How would you compare these as first jobs?',
    hint: 'Imagine getting stuck on your first assignment at each company.',
    answer:
      'I want to ship a feature and learn to make design decisions. I’d ask each team for a recent new hire’s first project, who reviewed the design and how often they got feedback. Those details would help me weigh ownership against support.',
    tasks: {
      priorities: 'Rank your first two learning goals.',
      teams: 'Identify teams that could meet those goals.',
      check: 'Write a question that tests one assumption about company size.',
    },
  },
  'interview-formats-top-companies': {
    prompt:
      'One company schedules a pair programming round and another sends a take-home project. How would you adapt your next two practice sessions?',
    hint: 'Think about what each interviewer will actually see.',
    answer:
      'For pairing, solve a small problem out loud with a partner who suggests a change halfway through. For the take-home, set a time limit, build a narrow working version, add tests and write setup instructions. Confirm the current rules with both recruiters.',
    tasks: {
      stages: 'List each round in your upcoming interview.',
      clarify: 'Confirm the time limit and allowed resources.',
      rehearse: 'Rehearse in the same format as the next round.',
    },
  },
  'programming-languages-for-coding-interviews': {
    prompt:
      'You write Java every day but heard Python is faster in interviews. How would you decide which one to use next week?',
    hint: 'Time the same task twice, including tests and debugging.',
    answer:
      'If both are allowed, I’d implement a frequency counter and a queue traversal in each without autocomplete. If I keep looking up Python APIs but can finish and explain the Java version on time, I’ll use Java.',
    tasks: {
      allowed: 'Check the languages the team accepts.',
      library: 'Practice maps, sorting, queues and heaps from memory.',
      trial: 'Compare two timed solutions and count corrections.',
    },
  },
  'coding-interview-prep': {
    prompt:
      'You can solve most easy problems alone but freeze during live coding. How should your next three sessions change?',
    hint: 'Separate finding a solution from explaining it under observation.',
    answer:
      'First record a walkthrough of a familiar problem. Next have a friend interrupt with questions while I code. Finally try a fresh problem in a timed mock and ask where my explanation became hard to follow.',
    tasks: {
      diagnose: 'Identify the point where you usually stall.',
      explain: 'Explain a solution aloud before writing it.',
      repeat: 'Repeat a timed attempt after getting feedback.',
    },
  },
  'coding-interview-study-plan': {
    prompt:
      'You finished the first week’s reading but skipped the practice. How would you adjust next week without losing the rest of the plan?',
    hint: 'Start with the skill you have the least evidence you can use.',
    answer:
      'I’d try one missed problem cold, then use its mistakes to pick the next review session. I’d keep one slot for the new topic and defer optional reading until I can solve the missed problem again unaided.',
    tasks: {
      schedule: 'Reserve specific study sessions this week.',
      cold: 'Attempt a scheduled problem without notes.',
      review: 'Book a second attempt for one missed problem.',
    },
  },
  'best-practice-questions': {
    prompt:
      'You recognized Two Sum immediately and typed a memorized answer. What follow-up would tell you whether you understand it?',
    hint: 'Change one assumption about the input.',
    answer:
      'Ask for a solution when the input is sorted and extra space is limited. Start at opposite ends. If the sum is too small, discard the smaller end, since even its largest possible partner falls short. Reverse that reasoning when the sum is too large.',
    tasks: {
      attempt: 'Try a question from the current week under a timer.',
      variation: 'Change a constraint and adapt the solution.',
      explain: 'Explain why a discarded candidate can never work.',
    },
  },
  'best-coding-interview-courses': {
    prompt:
      'You already know basic syntax but struggle to recognize graph problems. How would you evaluate a course before committing a weekend?',
    hint: 'Decide what you should be able to do after one lesson.',
    answer:
      'I’d sample a traversal lesson, then try an unfamiliar region-counting problem without looking at the solution. I’d favor material that helps me define neighbors and track visited cells over another introduction to language syntax.',
    tasks: {
      gap: 'Name one skill the course needs to teach.',
      sample: 'Inspect a sample lesson and its exercises.',
      transfer: 'Apply the technique to a different problem unaided.',
    },
  },
  'coding-interview-techniques': {
    prompt:
      'You’re asked to find a duplicate in an unsorted list. How would you get from checking every pair to a faster approach?',
    hint: 'What fact about the items you have passed would be useful at the next item?',
    answer:
      'Draw [7, 2, 5, 2]. Instead of rescanning earlier positions, keep a set of values already seen. The second 2 is in the set. With expected constant-time lookups, the scan takes O(n) expected time and O(n) extra space.',
    tasks: {
      draw: 'Trace a small example by hand.',
      work: 'Identify the repeated work in the first solution.',
      tradeoff: 'Explain the extra memory cost and a lower-memory alternative.',
    },
  },
  'coding-interview-cheatsheet': {
    prompt:
      '“Return the largest value in a list.” What would you say before coding and what would you test at the end?',
    hint: 'Consider a list for which initializing the best value to zero would fail.',
    answer:
      'I’d ask what to return for an empty list and confirm that negatives are allowed. For nonempty input I’d start with the first value and scan once. I’d test a single element, all negatives, repeated maxima and the agreed empty case.',
    tasks: {
      before: 'Check the editor and call setup.',
      during: 'Restate the problem and confirm assumptions.',
      after: 'Walk through boundary cases and state complexity.',
    },
  },
  'coding-interview-rubrics': {
    prompt:
      'A candidate writes a correct linear solution silently and stops. As a reviewer, what evidence is still missing?',
    hint: 'Evaluate communication and testing separately from the final code.',
    answer:
      'I can inspect the implementation, but I haven’t heard why the approach works or seen a test. I’d ask the candidate to trace a boundary case, justify the main invariant and compare their solution to a simpler one.',
    tasks: {
      score: 'Evaluate a recording against all four criteria.',
      evidence: 'Quote one observed behavior for each rating.',
      target: 'Choose one behavior to practice in your next mock.',
    },
  },
  'interviewer-cheatsheet': {
    prompt:
      'A candidate has a working brute-force solution and has been stuck for five minutes. How could you offer a useful hint fairly?',
    hint: 'Prepare a small, repeatable prompt that leaves the next decision to the candidate.',
    answer:
      'I’d ask them to trace one example and point out work they repeat. I’d allow time for an answer before giving a more specific hint. In my notes I’d record the prompt and what they solved independently afterward.',
    tasks: {
      prepare: 'Prepare more than one viable approach.',
      hints: 'Write two hints in increasing order of specificity.',
      feedback: 'Record observations separately from your assessment.',
    },
  },
  'mock-interviews': {
    prompt:
      'Your mock interviewer says “communicate more”. What would you ask before leaving the call?',
    hint: 'Turn the feedback into something a partner can observe next time.',
    answer:
      '“Where did you first lose track of my thinking? Could I replay that minute now?” If the gap was a sudden change of approach, I’d practice naming the failing case and explaining the switch before editing my code.',
    tasks: {
      brief: 'Give your partner one behavior to watch.',
      moment: 'Ask for a specific example from the session.',
      retry: 'Replay that moment and get a second assessment.',
    },
  },
  'system-design': {
    prompt:
      'A prompt says “design a chat app”. What would you clarify before drawing components?',
    hint: 'A data model and a system that delivers messages solve different parts of the prompt.',
    answer:
      'I’d ask whether to focus on API and object design or the distributed system. For the latter I’d clarify group sizes, peak traffic, delivery order and offline history. For one-to-one chat I’d trace a send, a durable write and a recipient reconnect before discussing scale.',
    tasks: {
      scope: 'Agree on the type of design and one core flow.',
      requirements: 'List a scale assumption and a reliability requirement.',
      failure: 'Trace a failure and explain the recovery trade-off.',
    },
  },
  'behavioral-interview': {
    prompt:
      'Turn “I helped us recover from a missed deadline” into a short STAR answer. What belongs in the action step?',
    hint: 'Describe one decision you personally made and what changed because of it.',
    answer:
      'Our data import slipped a week, putting a customer demo at risk. I owned the recovery plan. I split the import into batches and arranged a daily check with support. We demoed the first batch on Friday and imported the rest the following week.',
    tasks: {
      situation: 'Give just enough context to understand the stakes.',
      action: 'Name your responsibility and two actions you took.',
      result: 'Close with the outcome and what you learned.',
    },
  },
  'behavioral-interview-questions': {
    prompt:
      'Pick a conflict question and a failure question from the list. Could one project answer both without repeating the same response?',
    hint: 'Keep the facts fixed and change which decision you explore.',
    answer:
      'For conflict I’d describe how a teammate and I compared two rollout plans and agreed on a pilot. For failure I’d explain why the same pilot missed a device type, the impact on those users and how I changed the test matrix.',
    tasks: {
      choose: 'Choose two questions that test different skills.',
      match: 'Match each question to a specific moment in a real project.',
      rehearse: 'Practice both answers in random order.',
    },
  },
  'behavioral-interview-rubrics': {
    prompt:
      'A candidate says “I convinced the team my solution was better.” What follow-up would reveal empathy and conflict resolution?',
    hint: 'Listen for what the other person cared about and whether it changed the decision.',
    answer:
      'I’d ask, “What was the strongest objection, and what changed in your proposal after hearing it?” A concrete answer might describe adding a rollback step after an on-call engineer explained the risk of a failed release.',
    tasks: {
      signal: 'Identify the skill behind a behavioral question.',
      evidence: 'Underline an action demonstrating that skill.',
      probe: 'Prepare for a follow-up about another person’s perspective.',
    },
  },
  'behavioral-interview-senior-candidates': {
    prompt:
      'You led a migration across three teams. How would you show senior-level judgment in the first minute without reciting the architecture?',
    hint: 'Lead with a decision that required alignment and had a real downside.',
    answer:
      'Three teams needed to retire an aging API before peak season. I proposed running both versions for a month so each team could migrate independently. I negotiated a cutoff and assigned owners for the extra monitoring. All three moved before the freeze, at the cost of a month of dual maintenance.',
    tasks: {
      stakes: 'State the stakes and the scope of your responsibility.',
      tradeoff: 'Explain one rejected option and who disagreed.',
      probe: 'Prepare evidence for a follow-up on impact.',
    },
  },
  resume: {
    prompt:
      'Rewrite “Worked on reports” using these facts. You wrote a Python job, five analysts used it and weekly preparation fell from two hours to 15 minutes.',
    hint: 'Begin with what you built and end with a measured change.',
    answer:
      'Automated weekly reporting for five analysts with a Python job, cutting preparation time from two hours to 15 minutes. I’d keep the measurement in those units unless I knew whether the time applied per analyst or to the whole team.',
    tasks: {
      verbs: 'Lead one bullet with a concrete action.',
      proof: 'Verify the source of every number in that bullet.',
      text: 'Copy the résumé into plain text and check the reading order.',
    },
  },
  'resume-overview': {
    prompt:
      'A recruiter has ten seconds to spot your backend experience. What should they be able to find near the top of your résumé?',
    hint: 'Compare your first few lines to the job’s required skills.',
    answer:
      'I’d make my latest relevant role easy to scan and lead it with the API I built, the language I used and a verified result. I’d ask someone to skim the page for ten seconds and tell me what role they think I’m applying for.',
    tasks: {
      match: 'Extract the essential skills from one job listing.',
      scan: 'Ask someone to skim your résumé for ten seconds.',
      revise: 'Move one overlooked piece of relevant experience higher.',
    },
  },
  'self-introduction': {
    prompt:
      'Introduce yourself for a developer tools role using one past project, your current focus and a reason to join the team.',
    hint: 'Choose one thread the interviewer can follow up on.',
    answer:
      'I’m a backend engineer who likes improving the tools my teammates use. Last year I built a test runner that made flaky tests easier to reproduce. I now work on CI reliability, and I’d love to bring that experience to your team’s local development tools.',
    tasks: {
      role: 'Choose one project that fits the role.',
      link: 'Connect your recent work to the team’s needs.',
      record: 'Record the pitch and trim details that distract from it.',
    },
  },
  'final-questions': {
    prompt:
      'You want to know whether engineers can influence the roadmap. How would you ask without getting a simple yes or no?',
    hint: 'Ask for the last time something actually changed.',
    answer:
      '“Can you walk me through a recent roadmap change that started with an engineer’s suggestion?” I’d follow up with “What work did the team decide to delay to make room for it?”',
    tasks: {
      priority: 'Pick a topic that could affect your decision.',
      example: 'Write a question that asks for a recent example.',
      audience: 'Choose who is best placed to answer it.',
    },
  },
  'career-growth': {
    prompt:
      'You want to improve design reviews but keep collecting unread articles. How could one resource from this page change your next review?',
    hint: 'Pick a behavior you can try this week and someone who can observe it.',
    answer:
      'I’d read one piece on technical decisions and try writing down the strongest alternative before giving feedback. After two reviews I’d ask the authors whether that made my comments more useful.',
    tasks: {
      skill: 'Choose one skill to work on this month.',
      resource: 'Pick one relevant book, article or talk.',
      feedback: 'Try an idea at work and ask a colleague for feedback.',
    },
  },
  'engineering-levels': {
    prompt:
      'Two engineers both delivered a new service. One implemented a specified component and the other resolved conflicting requirements across teams. What evidence helps distinguish their scope?',
    hint: 'Look at who defined the problem and who depended on the decision.',
    answer:
      'I’d ask who set the direction, what ambiguity each engineer resolved and how others used their work. Negotiating a shared contract shows broader influence. I’d look for repeated examples and compare them with the company’s ladder before inferring a level.',
    tasks: {
      scope: 'Describe the scope of a recent project.',
      autonomy: 'Identify a decision you made independently.',
      ladder: 'Compare your evidence with the next level’s expectations.',
    },
  },
  'choosing-between-companies': {
    prompt:
      'One offer has higher pay and the other promises faster growth. How could you compare them without taking either promise at face value?',
    hint: 'Decide which conditions are essential before assigning weights.',
    answer:
      'I’d check that both meet my minimum requirements, then compare pay, mentorship and project ownership. I’d ask each manager how a recent hire earned more scope. If the answer changes my ranking, I’d investigate that point before choosing.',
    tasks: {
      needs: 'List your nonnegotiable conditions.',
      weights: 'Rank three factors before scoring the offers.',
      unknown: 'Verify the assumption most likely to change the decision.',
    },
  },
  'understanding-compensation': {
    prompt:
      'An offer includes a $120,000 annual base, a one-time $10,000 signing bonus and a $40,000 stock grant vesting evenly over four years. What changes after year one?',
    hint: 'Separate recurring cash from one-time cash and scheduled vesting.',
    answer:
      'Assuming a full year of work, the bonus paid in year one and unchanged share value, each year vests $10,000 in stock. That totals $140,000 in year one and $130,000 in year two before taxes. The stock’s actual value can change.',
    tasks: {
      cash: 'Separate base pay from one-time and conditional bonuses.',
      vesting: 'Plot the vesting dates for a sample grant.',
      compare: 'Compare year one with year two under stated assumptions.',
    },
  },
  negotiation: {
    prompt:
      'A recruiter says the base salary is fixed. You still like the role and would lose a bonus by leaving your current job. What could you ask?',
    hint: 'Explain the specific gap and suggest one alternative the recruiter can discuss.',
    answer:
      '“I’m excited about the team. Starting in June would mean giving up my annual bonus. Is there room for a signing bonus to cover that gap, or could we discuss a later start date?”',
    tasks: {
      priority: 'Decide which part of the offer matters most.',
      reason: 'Write a specific and truthful reason for your request.',
      alternate: 'Practice a reply if the first option is unavailable.',
    },
  },
  'negotiation-rules': {
    prompt:
      'A recruiter gives a verbal offer on Friday and asks for a decision by Monday. How would you respond if another interview ends on Wednesday?',
    hint: 'Show interest, ask for written details and propose a specific timeline.',
    answer:
      '“Thank you, I’m excited about the role. Could you send the full offer in writing? I have a final interview on Wednesday and would like to finish that process. Would it work if I got back to you Thursday afternoon?”',
    tasks: {
      terms: 'Request a written breakdown of the offer.',
      timing: 'Confirm the deadline and propose a realistic decision date.',
      interest: 'Name a concrete reason you are excited about the role.',
    },
  },
};
