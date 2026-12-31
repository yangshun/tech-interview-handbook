import clsx from 'clsx';
import type { ReactNode } from 'react';

import type { QuestionDifficulty } from './question-ranker';

export default function QuestionDifficultyLabel({
  value,
  children,
}: Readonly<{ children?: ReactNode; value: QuestionDifficulty }>) {
  return (
    <span
      className={clsx(
        value === 'Easy' ? 'text-emerald-500' : null,
        value === 'Medium' ? 'text-yellow-500' : null,
        value === 'Hard' ? 'text-red-500' : null,
      )}>
      {children ?? value}
    </span>
  );
}
