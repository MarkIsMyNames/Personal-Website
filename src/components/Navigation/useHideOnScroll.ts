import { useEffect, useRef, useState, type RefObject } from 'react';

const ALWAYS_SHOWN_ABOVE_PX: number = 10;
/** Safari before 26.2 has no `scrollend`, so a gap this long between scroll events ends a scroll. */
const SCROLL_GAP_MS: number = 200;

type HideOnScroll = Readonly<{
  hidden: boolean;
  /** Keeps the bar shown until the scroll a clicked link starts has ended. */
  pause: () => void;
}>;

/** Hides on scrolling down and shows again on scrolling up or near the top of the page. */
export function useHideOnScroll(): HideOnScroll {
  const [hidden, setHidden]: [boolean, (hidden: boolean) => void] = useState(false);
  const lastScrollYRef: RefObject<number> = useRef(0);
  const pausedUntilRef: RefObject<number> = useRef(0);

  useEffect((): (() => void) => {
    function update(): void {
      const { scrollY }: { scrollY: number } = window;
      if (performance.now() < pausedUntilRef.current) {
        pausedUntilRef.current = performance.now() + SCROLL_GAP_MS;
      } else {
        setHidden(scrollY >= ALWAYS_SHOWN_ABOVE_PX && scrollY > lastScrollYRef.current);
      }
      lastScrollYRef.current = scrollY;
    }
    window.addEventListener('scroll', update, { passive: true });
    return (): void => {
      window.removeEventListener('scroll', update);
    };
  }, []);

  function pause(): void {
    pausedUntilRef.current = performance.now() + SCROLL_GAP_MS;
    setHidden(false);
  }

  return { hidden, pause };
}
