import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { PARTNER_BOXES_ARE_LIVE } from './boxes';
import GuideBox from './GuideBox';
import HomeBox from './HomeBox';
import styles from './styles.module.css';

function sendEvent(name, action) {
  window.gtag?.('event', `loopstride_${name.replaceAll('-', '_')}_${action}`);
}

// Show the partner's box or, when the boxes are off, `children`.
export default function PartnerBox({ name, children }) {
  const box = useRef(null);
  const clicked = useRef(false);

  useEffect(() => {
    if (!box.current || !window.IntersectionObserver) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.5)) {
          observer.disconnect();
          sendEvent(name, 'view');
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [name]);

  if (!PARTNER_BOXES_ARE_LIVE) {
    return children ?? null;
  }

  const isHome = name === 'home';
  const Box = isHome ? HomeBox : GuideBox;
  const link = {
    href: `https://www.loopstride.com/?utm_source=techinterviewhandbook&utm_medium=partner&utm_campaign=2026-12_waitlist&utm_content=${name}`,
    rel: isHome ? 'noopener' : 'noopener sponsored',
    onClick() {
      if (!clicked.current) {
        clicked.current = true;
        sendEvent(name, 'click');
      }
    },
  };
  return (
    <section
      ref={box}
      className={clsx(styles.box, !isHome && styles.guide)}
      aria-label="Our interview prep partner"
      data-nosnippet="">
      <Box name={name} link={link} />
    </section>
  );
}

// What a page shows only when the boxes are off.
export function WithoutPartnerBoxes({ children }) {
  return PARTNER_BOXES_ARE_LIVE ? null : children;
}
