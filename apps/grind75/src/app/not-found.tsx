import Link from 'next/link';
import PageHero from '~/components/layouts/page-hero';
import art from '~/images/quiz.svg';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-[52rem] px-4 pt-6 pb-24 sm:px-6 md:pt-10">
      <PageHero label="404" title="Not Found" art={art}>
        <p className="mt-2">
          The page might have been moved, or never existed.
        </p>
        <Link className="button mt-5" href="/">
          Back to the questions
        </Link>
      </PageHero>
    </main>
  );
}
