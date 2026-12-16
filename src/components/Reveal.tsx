'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

type Variant = 'up' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  /** Delay in ms, for staggering siblings. */
  delay?: number;
  className?: string;
}

/**
 * Fades its children in the first time they scroll into view. The hidden and
 * visible states live in globals.css (`.reveal`), which also turns the motion
 * off for users who prefer reduced motion.
 */
export default function Reveal({ children, variant = 'up', delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
}
