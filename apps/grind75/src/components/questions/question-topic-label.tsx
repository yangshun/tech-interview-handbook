import type { ReactNode } from 'react';
import { formatTitle } from './format-title';

export default function QuestionTopicLabel({
  topic,
  children,
}: Readonly<{ topic: string; children?: ReactNode }>) {
  return (
    <span className="inline-block rounded-[0.4rem] bg-ink/6 px-[0.4375rem] py-[0.2rem] text-xs leading-[1.2] font-[620] whitespace-nowrap dark:bg-ink/12">
      {formatTitle(topic)}
      {children}
    </span>
  );
}
