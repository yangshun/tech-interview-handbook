import React, { useEffect, useRef, useState } from 'react';

export default function ReadingProgress({ mobile = false }) {
  const ref = useRef(null);
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    const article = ref.current.closest('main')?.querySelector('article');
    if (!article) {
      return;
    }
    function update() {
      if (!ref.current?.offsetWidth) {
        return;
      }
      const distance =
        article.getBoundingClientRect().bottom +
        window.scrollY -
        window.innerHeight;
      const value = distance <= 0 ? 1 : window.scrollY / distance;
      setPercent(Math.round(100 * Math.min(1, Math.max(0, value))));
    }
    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <div className={mobile ? 'book-mobile-progress' : 'book-reading'} ref={ref}>
      {!mobile && (
        <>
          <h3>On this page</h3>
          <span>{percent}%</span>
        </>
      )}
      <progress aria-label="Reading progress" value={percent} max={100} />
    </div>
  );
}
