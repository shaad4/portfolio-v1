'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { revealHome } from './introInk';
import { IntroGarden } from './IntroGarden';
import { createPortrait, duration, exitAt } from './introPortrait';
import styles from './Startup.module.css';

export function Startup() {
  const [phase, setPhase] = useState<'idle' | 'drawing' | 'done'>('idle');
  const ink = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.dataset.startup !== 'pending') return;
    const screen = stage.current!;
    const controller = new AbortController();
    const options = { capture: true, passive: true, signal: controller.signal };
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new MutationObserver(finish);
    let animations: Animation[] = [];
    let frame: number;
    let skip: Animation | undefined;

    function dispose() {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      skip?.cancel();
      animations.forEach(animation => animation.cancel());
    }

    function finish() {
      dispose();
      delete root.dataset.startup;
      setPhase('done');
    }

    function write() {
      if (!ink.current || root.dataset.startup !== 'playing' || document.fonts.status === 'loading') return finish();
      delete root.dataset.startup;
      animations = revealHome(ink.current);
      void Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
        if (!controller.signal.aborted) finish();
      });
    }

    function dismiss() {
      if (animations.length) return finish();
      if (skip) return;
      cancelAnimationFrame(frame);
      root.dataset.startup = 'skipping';
      skip = screen.animate({ opacity: [1, 0] }, { duration: 180, easing: 'ease-out' });
      skip.onfinish = finish;
    }

    function begin() {
      const avatar = document.querySelector<SVGSVGElement>('#top [data-pixel-avatar]');
      if (!avatar || !root.dataset.startup || location.hash || scrollY || reduced.matches) return finish();
      const size = Math.min(460, screen.clientHeight * .62, screen.clientWidth * .86);
      screen.style.setProperty('--portrait', size + 'px');
      const draw = createPortrait(canvas.current!, avatar, size);
      if (!draw) return finish();
      root.dataset.startup = 'playing';
      setPhase('drawing');
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        if (elapsed >= duration) return write();
        draw(elapsed);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      observer.observe(root, { attributeFilter: ['class'] });
    }

    for (const event of ['pointerdown', 'wheel', 'touchstart']) window.addEventListener(event, dismiss, options);
    for (const event of ['keydown', 'focusin', 'resize', 'hashchange', 'pagehide']) window.addEventListener(event, finish, options);
    reduced.addEventListener('change', finish, options);
    frame = requestAnimationFrame(begin);
    return () => {
      dispose();
      if (root.dataset.startup !== 'pending') delete root.dataset.startup;
    };
  }, []);

  if (phase === 'done') return null;
  return (
    <>
      <div className={styles.stage} ref={stage} aria-hidden="true" style={{ '--exit': exitAt + 'ms' } as CSSProperties}>
        <canvas ref={canvas} className="absolute inset-0 size-full" />
        {phase === 'drawing' && <IntroGarden />}
      </div>
      {phase === 'drawing' && <div ref={ink} aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 select-none" />}
    </>
  );
}
