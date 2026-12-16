'use client';

import { useEffect } from 'react';

/**
 * Publishes the scroll position as CSS variables on <html>: `--scroll` (px)
 * drives the hero parallax and `--scroll-progress` (0..1) the top progress bar.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty('--scroll', `${window.scrollY}`);
      root.style.setProperty('--scroll-progress', `${max > 0 ? window.scrollY / max : 0}`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-gold via-blush to-gold"
      style={{ transform: 'scaleX(var(--scroll-progress, 0))' }}
    />
  );
}
