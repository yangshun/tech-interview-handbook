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
        'inline-block rounded-[0.4rem] px-[0.4375rem] py-[0.2rem] text-xs leading-[1.2] font-[650] whitespace-nowrap',
        value === 'Easy' && 'bg-[#cef5e8] text-[#116849]',
        value === 'Medium' && 'bg-[#fff0be] text-[#62530b]',
        value === 'Hard' && 'bg-[#ffe0e9] text-[#9c274f]',
      )}>
      {children ?? value}
    </span>
  );
}
