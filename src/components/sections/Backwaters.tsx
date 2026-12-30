'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Football } from './Football';
import { blastGoal, streakWindow, useBlastStreak } from './useBlastStreak';
import styles from './Backwaters.module.css';

const BlockBurst = lazy(() => import('./BlockBurst').then(module => ({ default: module.BlockBurst })));

export function Backwaters() {
  const { resolvedTheme } = useTheme();
  const [across, setAcross] = useState(false);
  const [inverted, setInverted] = useState(false);

  const { count, record, reset } = useBlastStreak();
  const unlocked = count === blastGoal;
  const terrain = useRef<HTMLButtonElement>(null);
  const play = useRef<HTMLButtonElement>(null);
  const fromKeyboard = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (unlocked && fromKeyboard.current) play.current?.focus();
  }, [unlocked]);

  function onBlast(keyboard: boolean) {
    fromKeyboard.current = keyboard;
    return record();
  }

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

  const shoreline = (
    <svg className={`${styles.shoreline} ${nearby ? 'skeleton' : ''}`} aria-hidden="true"
      viewBox="0 0 320 100" preserveAspectRatio="none" fill="var(--bg-body)">
      <path fillRule="evenodd" d="M0 0H320V25H308V19H296V30H292V48H298V57H288V19H282V12H270V19H264V57H254V63H245V66H76V61H68V47H72V40H63V33H56V26H36V33H29V40H22V47H26V57H17V36H25V16H19V10H4V16H0ZM154 34H166V47H154Z" />
      <path opacity=".5" d="M76 66H245V73H236V80H229V87H220V100H99V87H91V80H84V73H76Z" />
    </svg>
  );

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
          <div className={styles.hint}>
            {unlocked ? (
              <button ref={play} type="button" className={styles.reward} aria-haspopup="dialog"
                aria-label="Play one penalty shootout, five kicks"
                onKeyDown={event => { if (event.key === 'Enter' && event.repeat) event.preventDefault(); }}
                onClick={() => setPlaying(true)}>
                <Image src="/favicon.svg" width={17} height={17} unoptimized alt="" />
                Shootout
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2v12l9-6z" /></svg>
              </button>
            ) : (
              <span key={count} className={count ? styles.streak : undefined}
                style={{ animationDuration: streakWindow + 'ms' }}>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 1h6v1h2v1h2v2h1v2h1v6h-1v-3h-1V8h-2V6H9V4H7V3H5V2H3zM8 6h2v2H8v2H6v2H4v2H2v1H0v-2h2v-2h2V9h2V7h2z" />
                </svg>
                {count ? `Streak ${count}/${blastGoal}` : 'Hold to blast'}
              </span>
            )}
          </div>
        </div>
        <div className={styles.links}>
          <a href="#connect" aria-haspopup="dialog" aria-label="Write a note">
            <Mail size={16} /> <span>Write a note</span>
          </a>
          <Link href="#top" prefetch={false} aria-label="Back to top"><span>Back to top</span> <ArrowUp size={15} /></Link>
        </div>
      </div>
      <span className="sr-only" role="status">
        {unlocked ? 'Penalty shootout unlocked. One round of five kicks.' :
          count > 0 ? `${count} of ${blastGoal} blasts. Keep going!` : ''}
      </span>
      <div ref={scene} className={styles.scene}>
        {nearby ? (
          <Suspense fallback={shoreline}>
            <div className={styles.glints} />
            <div className={styles.boat} />
            <BlockBurst terrainRef={terrain} onBlast={onBlast} night={(resolvedTheme === 'dark') !== inverted} onTap={({ x, y }) => {
              // The short-tap targets follow the channel and lighthouse in both scenes.
              if (x > .23 && x < .81 && y > .62 && y < .87) setAcross(value => !value);
              if (x > .8 && x < .91 && y > .12 && y < .62) setInverted(value => !value);
            }} />
          </Suspense>
        ) : shoreline}
      </div>
      {playing && <Football onClose={() => {
        setPlaying(false);
        reset();
        terrain.current?.focus({ preventScroll: true });
      }} />}
    </footer>
  );
}
