import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import useCompletedQuestions from '../hooks/use-completed-questions';
import {
  FirstVisitHeadline,
  LoopstrideLogo,
  SolvedHeadline,
} from './partner-card-artwork';

type Variant = 'first-visit' | 'solved';

// The cards stay in view as the list scrolls. This one gets the height that the
// others leave, and drops its copy, then its picture, when that's too little.
const copyClassname = '[@container(height<470px)]:hidden';
const pictureClassname =
  '[@container(height<360px)]:hidden @min-[260px]:[@container(height<400px)]:hidden';

const variants = {
  'first-visit': {
    Headline: FirstVisitHeadline,
    Picture: MemoryChart,
    copy: 'You’ll only study what people at major companies say comes up, from coding to system design to AI rounds.',
  },
  solved: {
    Headline: SolvedHeadline,
    Picture: ReviewSchedule,
    copy: 'Loopstride will do the same for system design, and plan it all around what companies ask.',
  },
};

function MemoryChart() {
  return (
    <div
      role="img"
      aria-label="An example. A chart. On your own, what you remember falls away. With a quiz, a drill and a retest, it’s brought back up each time, and is still high at the interview.">
      <svg
        className="h-auto w-full overflow-visible"
        viewBox="0 0 203 92"
        fill="none">
        <path className="stroke-[#292929]" d="M0 91.5h203" />
        <path
          className="stroke-[#292929]"
          d="M26.5 17v74M64.5 15v76M109.5 14v77M199.5 18v73"
          strokeDasharray="3 3"
        />
        <path
          className="stroke-[#808080]"
          d="M26.5 46.8C51.8 66.6 101 77.9 199 83"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          className="stroke-loopstride"
          d="M2 5C5.6 21.9 12.3 35.7 26.5 46.8V6C37 22 49 29 64.5 32V5C78 14 91 18 109.5 20V4C132 7 166 9 199 9"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <g className="fill-black stroke-loopstride" strokeWidth="1.75">
          <circle cx="26.5" cy="6" r="3" />
          <circle cx="64.5" cy="5" r="3" />
          <circle cx="109.5" cy="4" r="3" />
        </g>
        <circle className="fill-loopstride" cx="199" cy="9" r="4" />
      </svg>
      <div className="relative mt-[5px] h-3.5 text-[11px]/[14px] whitespace-nowrap text-neutral-400 @max-[200px]:hidden">
        <span className="absolute left-[13.1%] -translate-x-1/2">Quiz</span>
        <span className="absolute left-[31.8%] -translate-x-1/2">Drill</span>
        <span className="absolute left-[53.9%] -translate-x-1/2">Retest</span>
        <span className="absolute right-0 text-[#ededed]">Interview</span>
      </div>
    </div>
  );
}

const reviews = [
  { when: 'If you miss Word Break', dot: 'border-neutral-500 bg-black' },
  { when: 'Back on day 3', result: '1 hint' },
  { when: 'Back on day 7', result: 'No hints' },
  {
    when: 'Interview day',
    result: 'Still know it',
    dot: 'border-loopstride bg-loopstride',
    // The headline says it too.
    resultClassname: '@max-[215px]:hidden',
  },
];

function ReviewSchedule() {
  return (
    <div
      className="relative @max-[228px]:text-[12px]"
      role="img"
      aria-label="An example. If you miss Word Break, it comes back on day 3, when you need 1 hint, and on day 7, when you need no hints. On interview day, you still know it.">
      <div className="absolute inset-y-3 left-1 border-l border-dashed border-[#454545]" />
      {reviews.map(({ when, result, dot, resultClassname }) => (
        <div
          key={when}
          className="relative flex justify-between py-[3px] pl-[21px] @min-[200px]:whitespace-nowrap">
          <span
            className={clsx(
              'absolute top-[7.5px] left-0 size-[9px] rounded-full border-[1.5px]',
              dot ?? 'border-loopstride bg-black',
            )}
          />
          {when}
          {result && (
            <span
              className={clsx(
                'text-neutral-400 @max-[200px]:hidden',
                resultClassname,
              )}>
              {result}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

// Our interview prep partner's card. It has the partner's own look, so that
// nobody takes it for a part of Grind 75.
export default function PartnerCard() {
  const [completedQuestions] = useCompletedQuestions();
  // Chosen once, so that the card doesn't change as questions are ticked.
  const [variant] = useState<Variant>(
    completedQuestions.length >= 3 ? 'solved' : 'first-visit',
  );
  const { Headline, Picture, copy } = variants[variant];

  const cardRef = useRef<HTMLDivElement>(null);
  const isClicked = useRef(false);
  const eventPrefix = `loopstride_grind75_${variant.replace('-', '_')}`;

  useEffect(() => {
    if (cardRef.current == null) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.5)) {
          observer.disconnect();
          window.gtag?.('event', `${eventPrefix}_view`);
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [eventPrefix]);

  return (
    <section
      className="min-h-0 flex-1 [container-type:size]"
      aria-label="Our interview prep partner"
      data-nosnippet="">
      <div
        ref={cardRef}
        className="group relative bg-black px-6 pt-5 pb-[21px] text-[13px]/[18px] tracking-[-0.005em] text-[#ededed] antialiased @max-[200px]:px-3.5 @max-[200px]:py-[18px]">
        <LoopstrideLogo />
        <p className="mt-[3px] text-xs/4 text-neutral-400">
          Our interview prep partner
        </p>
        <div className="mt-3.5">
          <Headline />
        </div>
        <div className={clsx('mt-3.5', pictureClassname)}>
          <Picture />
        </div>
        <p className={clsx('mt-3 text-pretty text-[#c2c2c2]', copyClassname)}>
          {copy}
        </p>
        {/* The whole card opens the link, as the cards above it do. */}
        <a
          className="mt-3.5 flex h-10 items-center justify-center rounded-lg bg-[#ededed] text-sm font-medium tracking-[-0.01em] whitespace-nowrap text-[#060606] group-hover:bg-white after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-loopstride"
          href={`https://www.loopstride.com/?utm_source=grind75&utm_medium=partner&utm_campaign=2026-12_waitlist&utm_content=${variant}`}
          target="_blank"
          rel="noopener sponsored"
          onClick={() => {
            if (!isClicked.current) {
              isClicked.current = true;
              window.gtag?.('event', `${eventPrefix}_click`);
            }
          }}>
          Join the waitlist
        </a>
      </div>
    </section>
  );
}
