import React from 'react';

import { PracticeProblem } from '@site/src/components/workbook/questions';
import { useProgress } from '@site/src/components/workbook/progress';
import QuestionGroups from './QuestionGroups.json';

export default function QuestionList() {
  const { completed } = useProgress();
  const problems = Object.values(QuestionGroups).flat();
  const count = problems.filter((q) =>
    completed.has('problem:' + q.slug),
  ).length;
  return (
    <div className="padding-vert--lg">
      <strong>
        {count} of {problems.length} problems completed
      </strong>
      <progress
        aria-label="Study plan problems completed"
        value={count}
        max={problems.length}
      />
      {Object.entries(QuestionGroups).map(
        ([sectionTitle, questions], index) => (
          <div className="margin-bottom--lg" key={sectionTitle}>
            <h4>Week {index + 5}</h4>
            <ul className="book-exercises">
              {questions.map((question) => (
                <li key={question.slug}>
                  <PracticeProblem {...question} />
                </li>
              ))}
            </ul>
          </div>
        ),
      )}
    </div>
  );
}
