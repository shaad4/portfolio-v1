'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './Football.module.css';

export function Football() {
  const ball = useRef<HTMLImageElement>(null);
  const [kicks, setKicks] = useState(0);

  useEffect(() => {
    if (!kicks) return;
    const timer = window.setTimeout(() => setKicks(0), 1800);
    return () => window.clearTimeout(timer);
  }, [kicks]);

  function kick() {
    setKicks(count => count + 1);
    const target = ball.current;
    if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Pick up the ball in midair when the visitor taps again.
    const start = getComputedStyle(target).transform;
    target.getAnimations().forEach(animation => animation.cancel());
    const direction = kicks % 2 ? -1 : 1;
    const up = 'cubic-bezier(.33,.67,.67,1)';
    const down = 'cubic-bezier(.33,0,.67,.33)';
    target.animate([
      { transform: start, easing: up },
      { transform: `translate(${direction * 18}%, var(--height)) rotate(${direction * 150}deg)`, offset: .29, easing: down },
      { transform: `translate(8%, 0) rotate(${direction * 264}deg)`, offset: .58, easing: up },
      { transform: `translate(3%, -30%) rotate(${direction * 320}deg)`, offset: .79, easing: down },
      { transform: `rotate(${direction * 360}deg)` },
    ], { duration: 950 });
  }

  return (
    <button type="button" className={styles.kick} onClick={kick} aria-label="Kick me! Play keep-ups with the football">
      <span className={styles.hint} aria-hidden="true">
        kick me
        <svg width="39" height="22" viewBox="0 0 39 22" fill="none" stroke="currentColor"
          strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 9Q22 31 37 2M29 5l8-3 .5 9"/>
        </svg>
      </span>
      <span className={styles.shadow} key={kicks} data-playing={!!kicks} aria-hidden />
      <Image ref={ball} src="/favicon.svg" width={44} height={44} alt="" draggable={false} />
      <span className={styles.score} role="status">
        {kicks > 0 && <span key={kicks}>×{kicks}</span>}
      </span>
    </button>
  );
}
