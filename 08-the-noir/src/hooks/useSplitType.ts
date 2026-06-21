import { useEffect, useRef } from 'react';
import SplitType from 'split-type';

interface UseSplitTypeOptions {
  type?: string;
  tagName?: string;
  splitClass?: string;
}

export function useSplitType<T extends HTMLElement>(
  options: UseSplitTypeOptions = {}
) {
  const { type = 'chars, words', tagName = 'span', splitClass = 'split-char' } = options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const splitInstance = new SplitType(element, {
      types: type.split(', ') as any,
      tagName,
    });

    if (splitClass) {
      const chars = element.querySelectorAll('.char, .word');
      chars.forEach((char) => {
        char.classList.add(splitClass);
      });
    }

    return () => {
      splitInstance.revert();
    };
  }, [type, tagName, splitClass]);

  return ref;
}
