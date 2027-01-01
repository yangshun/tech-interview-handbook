import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

type Props = Readonly<{
  label: string;
  detail?: ReactNode;
  title: ReactNode;
  art: StaticImageData;
  children?: ReactNode;
}>;

// Opens every page. Like the hero on the website's home page, it has no box.
export default function PageHero({
  label,
  detail,
  title,
  art,
  children,
}: Props) {
  return (
    <header className="@container flex items-center justify-between gap-6 py-2 sm:py-4">
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[0.8125rem] font-semibold">
          <span className="rounded-md bg-[#262337] px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.09em] text-white uppercase dark:bg-[#e6e5ff] dark:text-[#252239]">
            {label}
          </span>
          {detail}
        </p>
        <h1 className="mt-3 text-[clamp(1.625rem,6.5cqi,2.875rem)] leading-[1.08] font-[780] tracking-[-0.048em] text-balance">
          {title}
        </h1>
        {children}
      </div>
      <img
        className="h-auto w-[28%] max-w-52 shrink-0 dark:drop-shadow-[1px_2px_0_rgb(255_255_255/50%)]"
        src={art.src}
        width={art.width}
        height={art.height}
        alt=""
      />
    </header>
  );
}
