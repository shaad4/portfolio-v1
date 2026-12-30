import { useEffect, useRef, useState } from 'react';

export const blastGoal = 3;
export const streakWindow = 4000;

export function useBlastStreak() {
  // A sustained press can span several renders. Its timer must see the
  // latest count and deadline, even if the browser throttled an expiry.
  const streak = useRef({ count: 0, expires: 0, timer: 0 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    const current = streak.current;
    return () => window.clearTimeout(current.timer);
  }, []);

  function reset() {
    window.clearTimeout(streak.current.timer);
    streak.current.count = 0;
    setCount(0);
  }

  function record() {
    const current = streak.current;
    if (current.count === blastGoal) return false;
    window.clearTimeout(current.timer);
    const now = performance.now();
    current.count = now < current.expires ? current.count + 1 : 1;
    setCount(current.count);
    if (current.count === blastGoal) return false;

    current.expires = now + streakWindow;
    current.timer = window.setTimeout(reset, streakWindow);
    return true;
  }

  return { count, record, reset };
}
