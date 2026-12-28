import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import { PARTNER_BOXES_ARE_LIVE } from './boxes';
import GuideBox from './GuideBox';
import HomeBox from './HomeBox';
import styles from './styles.module.css';

// One visit in five keeps the page without the boxes: a script in the page's
// head sets data-partner="off". Unknown until the page has loaded; the built
// page holds both versions, and the styles show one of them.
function useHeldBack() {
  const isBrowser = useIsBrowser();
  return isBrowser
    ? document.documentElement.dataset.partner === 'off'
    : undefined;
}

function sendEvent(name, action) {
  window.gtag?.('event', `loopstride_${name.replaceAll('-', '_')}_${action}`);
}

// Show the partner's box, or `children` to the visits that are held back.
export default function PartnerBox({ name, children }) {
  const heldBack = useHeldBack();
  const spot = useRef(null);
  const clicked = useRef(false);

  useEffect(() => {
    if (
      heldBack === undefined ||
      !spot.current ||
      !window.IntersectionObserver
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.intersectionRatio >= 0.5)) {
          observer.disconnect();
          sendEvent(name, heldBack ? 'held_back' : 'view');
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(spot.current);
    return () => observer.disconnect();
  }, [name, heldBack]);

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
    <>
      {!heldBack && (
        <section
          ref={spot}
          className={clsx(styles.box, !isHome && styles.guide)}
          aria-label="Our interview prep partner"
          data-nosnippet="">
          <Box name={name} link={link} />
        </section>
      )}
      {heldBack && (
        <div className={styles.heldBack}>
          <div>
            <div
              ref={spot}
              className={isHome ? styles.homeSpot : styles.guideSpot}
            />
          </div>
        </div>
      )}
      {heldBack !== false && children && (
        <div className={styles.today}>{children}</div>
      )}
    </>
  );
}

// What a page shows only to the visits that are held back.
export function HeldBackOnly({ children }) {
  const heldBack = useHeldBack();
  if (!PARTNER_BOXES_ARE_LIVE) {
    return children;
  }
  return heldBack !== false && <div className={styles.today}>{children}</div>;
}
