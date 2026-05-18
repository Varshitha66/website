import { useEffect, useRef } from "react";

export function useInertialScroll(callback: (scrollY: number) => void) {
  const currentScrollY = useRef(0);
  const targetScrollY = useRef(0);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => {
      targetScrollY.current = window.scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    targetScrollY.current = window.scrollY;
    currentScrollY.current = window.scrollY;

    const tick = () => {
      if (prefersReducedMotion) {
        currentScrollY.current = targetScrollY.current;
      } else {
        const diff = targetScrollY.current - currentScrollY.current;
        if (Math.abs(diff) < 0.1) {
          currentScrollY.current = targetScrollY.current;
        } else {
          currentScrollY.current += diff * 0.08;
        }
      }
      
      callback(currentScrollY.current);
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [callback]);
}
