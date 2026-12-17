import React, { useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './practice-demo.module.css';

export function PracticeVideo({ label, poster, src }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!window.IntersectionObserver || reducedMotion.matches) {
      return;
    }

    let resume = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        // Respect a manual pause when the reader scrolls back.
        if (video.currentTime > 0) {
          resume = !video.paused;
        }
        video.pause();
      } else if (resume) {
        video.play().catch(() => {
          // Native controls remain available if autoplay is blocked.
        });
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      aria-label={label}
      poster={useBaseUrl(poster)}
      src={useBaseUrl(src)}
      width={1280}
      height={720}
      preload="none"
      muted={true}
      playsInline={true}
      loop={true}
      controls={true}
    />
  );
}

export function PracticeDemo({ name, title, caption, question, utmContent }) {
  const href = `https://www.greatfrontend.com/questions/${question}?fpr=yangshun&utm_source=techinterviewhandbook&utm_medium=referral&utm_content=${utmContent}`;
  return (
    <figure className={styles.demo}>
      <PracticeVideo
        label={`${title} on GreatFrontEnd`}
        poster={`videos/${name}.webp`}
        src={`videos/${name}.mp4`}
      />
      <figcaption>
        {caption} <Link href={href}>Try {title} on GreatFrontEnd</Link>
      </figcaption>
    </figure>
  );
}
