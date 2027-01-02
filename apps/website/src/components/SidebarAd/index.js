import React, { useEffect, useState } from 'react';
import Link from '@docusaurus/Link';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { RiArrowRightUpLine } from 'react-icons/ri';

import styles from './styles.module.css';

const AD_REFRESH_RATE = 20 * 1000;

const campaigns = {
  faangtechleads: {
    href: (position) =>
      `https://www.faangtechleads.com?utm_source=techinterviewhandbook&utm_medium=referral&utm_content=${position}&aff=1e80c401fe7e2`,
    title: 'Build your resume',
    copy: 'Start with real examples from FAANG Tech Leads.',
    action: 'View templates',
    art: 'resume-templates',
  },
  greatfrontend: {
    href: (position) =>
      `https://www.greatfrontend.com?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=${position}`,
    title: 'Ace front\u2011end interviews',
    copy: 'Practice on GreatFrontEnd and compare your code with expert solutions.',
    action: 'Start coding',
    art: 'practice',
  },
  'designgurus.system_design': {
    href: () =>
      'https://www.designgurus.io/course/grokking-the-system-design-interview?aff=kJSIoU',
    title: 'Practice system design',
    copy: 'Work through common design questions with DesignGurus.',
    action: 'Explore the course',
    art: 'topics/design',
  },
  'bytebytego.system_design': {
    href: () => 'https://bytebytego.com?fpr=techinterviewhandbook',
    title: 'Learn system design',
    copy: 'Study real systems with step-by-step guides from ByteByteGo.',
    action: 'View guides',
    art: 'topics/companies',
  },
};

function campaignFor(path, position) {
  if (
    position === 'in_doc' &&
    (path.includes('software-engineering-interview-guide') ||
      path.includes('coding-interview-prep'))
  ) {
    return 'greatfrontend';
  }
  if (path.includes('resume')) {
    return 'faangtechleads';
  }
  if (path.includes('system-design')) {
    return Math.random() < 0.5
      ? 'bytebytego.system_design'
      : 'designgurus.system_design';
  }
  return Math.random() < 0.5 ? 'faangtechleads' : 'greatfrontend';
}

function Sponsor({ position }) {
  const [name] = useState(() =>
    campaignFor(window.location.pathname, position),
  );
  const campaign = campaigns[name];
  return (
    <Link
      className={
        name === 'faangtechleads'
          ? `${styles.card} ${styles.resume}`
          : styles.card
      }
      href={campaign.href(position)}
      rel="noopener sponsored"
      onClick={() => window.gtag?.('event', `${name}.${position}.click`)}>
      <img
        src={useBaseUrl(`img/${campaign.art}.svg`)}
        alt=""
        width={188}
        height={94}
      />
      <span className={styles.title}>{campaign.title}</span>
      <span className={styles.copy}>{campaign.copy}</span>
      <span className={styles.action}>
        {campaign.action}
        <RiArrowRightUpLine aria-hidden="true" />
      </span>
    </Link>
  );
}

export default React.memo(function SidebarAd({ position }) {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      setCounter((counter) => counter + 1);
    }, AD_REFRESH_RATE);

    return () => clearTimeout(timer);
  }, [counter]);

  return (
    <BrowserOnly key={counter}>
      {() => <Sponsor position={position} />}
    </BrowserOnly>
  );
});
