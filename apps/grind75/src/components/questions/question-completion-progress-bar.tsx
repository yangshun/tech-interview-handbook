import clsx from 'clsx';

type Props = Readonly<{
  completed: number;
  total: number;
}>;

export default function QuestionCompletionProgressBar({
  completed,
  total,
}: Props) {
  if (total === 0) {
    return null;
  }

  return (
    <div className={clsx('h-3 w-full')}>
      <div className="bg-gray-300 relative grow rounded-lg w-full h-full overflow-clip">
        <div
          className="bg-emerald-500 h-full w-full origin-left transition-transform duration-500"
          role="progressbar"
          aria-valuenow={completed}
          aria-valuemin={0}
          aria-valuemax={total}
          style={{ transform: `scaleX(${completed / total})` }}
        />
      </div>
    </div>
  );
}
