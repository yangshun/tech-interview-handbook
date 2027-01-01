import clsx from 'clsx';

type Props = Readonly<{
  label: string;
  completed: number;
  total: number;
}>;

export default function QuestionCompletionProgressBar({
  label,
  completed,
  total,
}: Props) {
  if (total === 0) {
    return null;
  }

  return (
    <div
      className="h-1.5 w-full overflow-clip rounded-full bg-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={completed}
      aria-valuemin={0}
      aria-valuemax={total}>
      <div
        className={clsx(
          'h-full origin-left rounded-full transition-transform duration-500 motion-reduce:transition-none',
          completed === total ? 'bg-done' : 'bg-primary',
        )}
        style={{ transform: `scaleX(${completed / total})` }}
      />
    </div>
  );
}
