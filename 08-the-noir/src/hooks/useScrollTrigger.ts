import { useEffect, useRef } from 'react';

interface ScrollTriggerOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollTrigger<T extends HTMLElement>(
  options: ScrollTriggerOptions = {}
) {
  const { threshold = 0.15, rootMargin = '0px 0px -50px 0px', once = true } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.classList.remove('revealed');
          }
        });
      },
      { threshold, rootMargin }
    );

    const children = element.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    children.forEach((child) => observer.observe(child));

    return () => {
      children.forEach((child) => observer.unobserve(child));
    };
  }, [threshold, rootMargin, once]);

  return ref;
}
