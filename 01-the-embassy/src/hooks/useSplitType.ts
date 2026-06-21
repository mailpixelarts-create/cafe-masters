import { useEffect, useRef, RefObject } from 'react';
import SplitType from 'split-type';

interface UseSplitTypeOptions {
  types?: 'chars' | 'words' | 'lines';
  tagName?: string;
  splitClass?: string;
}

export function useSplitType<T extends HTMLElement>(
  options: UseSplitTypeOptions = {}
): [RefObject<T>, SplitType | null] {
  const ref = useRef<T>(null);
  const splitRef = useRef<SplitType | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const split = new SplitType(ref.current, {
      types: options.types || 'chars,words',
      tagName: options.tagName || 'span',
      splitClass: options.splitClass,
    });

    splitRef.current = split;

    return () => {
      split.revert();
    };
  }, [options.types, options.tagName, options.splitClass]);

  return [ref, splitRef.current];
}
