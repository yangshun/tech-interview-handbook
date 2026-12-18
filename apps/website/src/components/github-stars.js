import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import NumberFlow from '@number-flow/react';
import clsx from 'clsx';
import { RiGithubFill, RiStarFill } from 'react-icons/ri';
import { repository, repositoryUrl } from '@site/src/data/links';
import { odometer } from './odometer';
import styles from './github-stars.module.css';

async function fetchStars() {
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`);
    if (response.ok) {
      const { stargazers_count: count } = await response.json();
      if (Number.isInteger(count) && count >= 0) {
        return Math.round(count / 1000);
      }
    }
  } catch {
    // GitHub can be unavailable or rate-limited.
  }
  return 144;
}

// Share one request and avoid replaying the count on client-side navigation.
let starsRequest = null;
let cachedStars = null;

export function useGitHubStars() {
  const [stars, setStars] = useState(cachedStars);
  useEffect(() => {
    starsRequest ??= fetchStars();
    starsRequest.then((count) => {
      cachedStars = count;
      setStars(count);
    });
  }, []);
  return stars;
}

function GitHubLink({ className, onClick }) {
  const stars = useGitHubStars();
  return (
    <Link
      className={className}
      onClick={onClick}
      href={repositoryUrl}
      aria-label={
        stars ? `GitHub repository, ${stars}k stars` : 'GitHub repository'
      }>
      <RiGithubFill aria-hidden="true" />
      <span className={styles.label}>GitHub</span>
      <span className={styles.starCount} aria-hidden="true">
        <RiStarFill />
        <NumberFlow
          value={stars ?? 100}
          locales="en-US"
          suffix="k"
          plugins={[odometer]}
        />
      </span>
    </Link>
  );
}

export default function GitHubButton({ large = false }) {
  return (
    <GitHubLink
      className={clsx('button button--secondary', large && 'button--lg')}
    />
  );
}

export function GitHubNavbarItem({ mobile, onClick }) {
  if (mobile) {
    return (
      <li className="menu__list-item">
        <GitHubLink
          className={clsx('menu__link', styles.menuLink)}
          onClick={onClick}
        />
      </li>
    );
  }
  return (
    <GitHubLink
      className={clsx(
        'navbar__item navbar__link navbar-icon',
        styles.navbarLink,
      )}
    />
  );
}
