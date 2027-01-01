import { useEffect, useState } from 'react';
import { RiGithubFill } from 'react-icons/ri';
import { GITHUB_URL } from './links';

const REPOSITORY_API =
  'https://api.github.com/repos/yangshun/tech-interview-handbook';

export default function GitHubStars() {
  // Shown until GitHub answers, and when it can't be reached.
  const [thousands, setThousands] = useState(144);

  useEffect(() => {
    const controller = new AbortController();
    fetch(REPOSITORY_API, { signal: controller.signal })
      .then((response) => response.json())
      .then(({ stargazers_count: stars }) => {
        if (Number.isInteger(stars)) {
          setThousands(Math.round(stars / 1000));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <a
      className="flex h-9 items-center gap-1.5 rounded-[0.625rem] px-2 text-[0.8125rem] font-[650] tabular-nums hover:bg-ink/5"
      href={GITHUB_URL}
      target="_blank"
      rel="noopener"
      aria-label={`GitHub repository, ${thousands}k stars`}>
      <RiGithubFill className="text-lg" aria-hidden="true" />
      {thousands}k
    </a>
  );
}
