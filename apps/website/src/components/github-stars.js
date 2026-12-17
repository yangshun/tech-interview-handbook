import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import { RiGithubFill, RiStarFill } from 'react-icons/ri';
import { repository, repositoryUrl } from '@site/src/data/links';
import styles from './github-stars.module.css';

async function fetchStars() {
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`);
    if (response.ok) {
      const { stargazers_count: count } = await response.json();
      if (Number.isInteger(count)) {
        return `${Math.round(count / 1000)}k`;
      }
    }
  } catch {
    // GitHub can be unavailable or rate-limited.
  }
  return null;
}

// Share one request across the homepage and client-side chapter navigation.
let starsRequest = null;

export function useGitHubStars() {
  const [stars, setStars] = useState(null);
  useEffect(() => {
    starsRequest ??= fetchStars();
    starsRequest.then(setStars);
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
        stars ? `GitHub repository, ${stars} stars` : 'GitHub repository'
      }>
      <RiGithubFill aria-hidden="true" />
      <span className={styles.label}>GitHub</span>
      {stars && (
        <span className={styles.starCount}>
          <RiStarFill aria-hidden="true" /> {stars}
        </span>
      )}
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
