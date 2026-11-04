'use client';

import { useRef, useEffect, useCallback, useSyncExternalStore, type ReactNode, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { motion, useMotionValue, useTransform, useSpring, useReducedMotion, AnimatePresence, type MotionValue } from 'framer-motion';
import { useTheme } from 'next-themes';
import { portfolioData } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon, XIcon, InstagramIcon } from '@/components/ui/Icons';
import { Sun, Moon, FileText, Mail } from 'lucide-react';
import { applyLiquidGlass } from '@/lib/liquidGlass';
import styles from './FloatingDock.module.css';

const subscribeToMount = () => () => {};
const clientMounted = () => true;
const serverMounted = () => false;

function performThemeTransition(setTheme: (theme: string) => void, nextTheme: 'light' | 'dark') {
  if ('startViewTransition' in document && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => flushSync(() => setTheme(nextTheme)));
  } else {
    setTheme(nextTheme);
  }
}

function DockIcon({ mouseX, name, icon, url, onClick, reducedMotion, edge }: {
  mouseX: MotionValue<number>;
  name: string;
  icon: ReactNode;
  url?: string;
  onClick?: () => void;
  reducedMotion: boolean;
  edge?: 'start' | 'end';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const distance = useTransform(mouseX, (value: number) => {
    if (reducedMotion || (typeof window !== 'undefined' && window.matchMedia('(max-width: 639px), (hover: none)').matches)) return 1000;
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });
  const width = useSpring(useTransform(distance, [-150, 0, 150], [44, 72, 44]), { mass: 0.08, stiffness: 200, damping: 15 });
  const iconScale = useSpring(useTransform(distance, [-150, 0, 150], [1, 1.27, 1]), { mass: 0.08, stiffness: 200, damping: 15 });
  const y = useSpring(useTransform(distance, [-150, 0, 150], [0, -10, 0]), { mass: 0.08, stiffness: 200, damping: 15 });

  const content = (
    <motion.div ref={ref} style={{ width, height: width, y }} className={styles.well} aria-hidden="true">
      <motion.span style={{ scale: iconScale }} className={styles.glyph}>{icon}</motion.span>
      <span className={styles.tooltip} data-edge={edge}>{name}</span>
    </motion.div>
  );

  return url ? (
    <a href={url} className={styles.item} aria-label={name} {...(!url.startsWith('#') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{content}</a>
  ) : (
    <button type="button" onClick={onClick} className={styles.item} aria-label={name}>{content}</button>
  );
}

export function FloatingDock() {
  const mouseX = useMotionValue(Infinity);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribeToMount, clientMounted, serverMounted);
  const reducedMotion = Boolean(useReducedMotion());
  const glassRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mounted || !glassRef.current) return;
    const glass = applyLiquidGlass(glassRef.current, { scale: -65, chroma: 2, border: 0.12, mapBlur: 5, blur: 5, saturate: 1.45 });
    return () => glass.destroy();
  }, [mounted]);

  const isDark = resolvedTheme === 'dark';
  const handleThemeToggle = useCallback(() => {
    performThemeTransition(setTheme, isDark ? 'light' : 'dark');
  }, [isDark, setTheme]);

  function handlePointerMove(event: MouseEvent<HTMLElement>) {
    if (reducedMotion) return;
    mouseX.set(event.clientX);
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--glass-x', `${(event.clientX - bounds.left) / bounds.width * 100}%`);
    event.currentTarget.style.setProperty('--glass-y', `${(event.clientY - bounds.top) / bounds.height * 100}%`);
  }

  const links = [
    { name: 'X (Twitter)', icon: <XIcon />, url: portfolioData.socials.twitter },
    { name: 'LinkedIn', icon: <LinkedinIcon />, url: portfolioData.socials.linkedin },
    { name: 'GitHub', icon: <GithubIcon />, url: portfolioData.socials.github },
    { name: 'Instagram', icon: <InstagramIcon />, url: portfolioData.socials.instagram },
    { name: 'View résumé', icon: <FileText />, url: portfolioData.resumeUrl },
    { name: 'Let’s connect', icon: <Mail />, url: '#connect' },
  ];

  return (
    <div className={styles.positioner} style={{ viewTransitionName: 'none' }}>
      <motion.nav
        aria-label="Social profiles, résumé, and contact"
        onMouseMove={handlePointerMove}
        onMouseLeave={(event) => {
          mouseX.set(Infinity);
          event.currentTarget.style.setProperty('--glass-x', '50%');
          event.currentTarget.style.setProperty('--glass-y', '0%');
        }}
        initial={false}
        className={styles.dock}
      >
        <div ref={glassRef} className={styles.optics} aria-hidden="true" />
        <div className={styles.reflections} aria-hidden="true" />
        <div className={styles.rim} aria-hidden="true" />
        {links.map((link, index) => <DockIcon key={link.name} mouseX={mouseX} {...link} reducedMotion={reducedMotion} edge={index === 0 ? 'start' : undefined} />)}
        <span className={styles.divider} aria-hidden="true" />
        {mounted ? (
          <DockIcon
            mouseX={mouseX}
            name={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            reducedMotion={reducedMotion}
            edge="end"
            icon={
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'moon' : 'sun'}
                  initial={reducedMotion ? false : { y: 9, opacity: 0, rotate: -60 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { y: -9, opacity: 0, rotate: 60 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2 }}
                  className={isDark ? styles.moon : styles.sun}
                >
                  {isDark ? <Moon /> : <Sun />}
                </motion.span>
              </AnimatePresence>
            }
            onClick={handleThemeToggle}
          />
        ) : <span className={styles.placeholder} aria-hidden="true" />}
      </motion.nav>
    </div>
  );
}
