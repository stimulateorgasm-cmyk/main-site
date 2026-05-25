import { useEffect, useRef } from 'react';
import { reachGoal } from '@/lib/ym';

export function useScrollGoal(sectionId: string, ref: React.RefObject<HTMLElement | null>) {
  const fired = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || fired.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          reachGoal(`scroll_${sectionId}`);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [sectionId, ref]);
}
