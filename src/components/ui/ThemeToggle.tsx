'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import styles from './Tools.module.css';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" aria-label="Switch color theme" data-hint="Switch theme"
      className={styles.theme} onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      <Sun className={styles.sun} />
      <Moon className={styles.moon} />
    </button>
  );
}
