import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  RiArrowRightUpLine,
  RiDiscordFill,
  RiGithubFill,
  RiTwitterXFill,
} from 'react-icons/ri';
import { discordUrl, repositoryUrl, xUrl } from '@site/src/data/links';
import styles from './styles.module.css';

const socialLinks = [
  { name: 'GitHub repository', url: repositoryUrl, Icon: RiGithubFill },
  { name: 'Discord community', url: discordUrl, Icon: RiDiscordFill },
  { name: 'Tech Interview Handbook on X', url: xUrl, Icon: RiTwitterXFill },
];

function FooterBrand() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <div className={styles.brand}>
      <Link className={styles.wordmark} to="/">
        <img src={useBaseUrl('img/logo.svg')} alt="" width={60} height={48} />
        <span>{siteConfig.title}</span>
      </Link>
      <p>Free, open-source interview preparation for software engineers.</p>
      <div className={styles.socials}>
        {socialLinks.map(({ name, url, Icon }) => (
          <Link key={url} href={url} aria-label={name} title={name}>
            <Icon aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function FooterLayout({ links, copyright }) {
  return (
    <footer id="footer" className={`footer ${styles.footer}`}>
      <div className={styles.container}>
        <div className={styles.main}>
          <FooterBrand />
          <nav aria-label="Footer">{links}</nav>
        </div>
        <div className={styles.bottom}>
          {copyright}
          <Link className="book-link" to="/advertise/">
            Advertise with us <RiArrowRightUpLine aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
