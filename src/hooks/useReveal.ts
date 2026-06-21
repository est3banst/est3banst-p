import { useEffect, useRef } from 'react';

/**
 * Adds the `is-visible` class to elements with `.reveal` once they enter the
 * viewport. Single shared IntersectionObserver.
 */
export function useReveal<T extends HTMLElement>() {
  const rootRef = useRef<T | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = root.querySelectorAll<HTMLElement>('.reveal');
    if (els.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    els.forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);

  return rootRef;
}