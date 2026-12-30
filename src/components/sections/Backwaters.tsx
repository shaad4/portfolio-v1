'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import styles from './Backwaters.module.css';

const BlockBurst = lazy(() => import('./BlockBurst').then(module => ({ default: module.BlockBurst })));

export function Backwaters() {
  const { resolvedTheme } = useTheme();
  const [across, setAcross] = useState(false);
  const [inverted, setInverted] = useState(false);

  const scene = useRef<HTMLDivElement>(null);
  const [nearby, setNearby] = useState(false);

  // Keep the scene's space reserved, but wait to load and build its voxel world.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: '420px' });
    observer.observe(scene.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className={styles.footer} data-sailing={across} data-inverted={inverted}>
      <div className={styles.inner}>
        <span>© {new Date().getFullYear()} Mohammed Shaad N</span>
        <div className={styles.controls} role="group" aria-label="Explore the Kerala backwaters">
          <button type="button"
            aria-label={`${across ? 'Sail back' : 'Set sail'}. Sail a houseboat across the Kerala backwaters`}
            aria-pressed={across} onClick={() => setAcross(!across)}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M7 1h2v10H7V9H2V7h2V5h2V3h1zm3 3h1v2h2v2h1v1h-4zM0 11h16v1h-2v2h-2v1H4v-1H2v-2H0z" />
            </svg> {across ? 'Sail back' : 'Set sail'}
          </button>
          <button type="button" onClick={() => setInverted(!inverted)}>
            <span className={styles.dayAction}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 1h4v1H7v2H6v4h2v2h4V9h2V7h1v4h-2v2h-2v2H5v-1H3v-2H1V5h1V3h3zM12 1h1v2h2v1h-2v2h-1V4h-2V3h2z" />
              </svg>
              Night view
            </span>
            <span className={styles.nightAction}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z" />
              </svg>
              Day view
            </span>
          </button>
          <span className={styles.hint}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 1h6v1h2v1h2v2h1v2h1v6h-1v-3h-1V8h-2V6H9V4H7V3H5V2H3zM8 6h2v2H8v2H6v2H4v2H2v1H0v-2h2v-2h2V9h2V7h2z" />
            </svg>
            Hold to blast
          </span>
        </div>
        <div className={styles.links}>
          <a href="#connect" aria-haspopup="dialog" aria-label="Write a note">
            <Mail size={16} /> <span>Write a note</span>
          </a>
          <Link href="#top" prefetch={false} aria-label="Back to top"><span>Back to top</span> <ArrowUp size={15} /></Link>
        </div>
      </div>
      <div ref={scene} className={styles.scene}>
        {nearby && (
          <Suspense fallback={null}>
            <div className={styles.glints} />
            <div className={styles.boat} />
            <BlockBurst night={(resolvedTheme === 'dark') !== inverted} onTap={({ x, y }) => {
              // The short-tap targets follow the channel and lighthouse in both scenes.
              if (x > .23 && x < .81 && y > .62 && y < .87) setAcross(value => !value);
              if (x > .8 && x < .91 && y > .12 && y < .62) setInverted(value => !value);
            }} />
          </Suspense>
        )}
      </div>
    </footer>
  );
}
