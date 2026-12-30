'use client';

import { useTheme } from 'next-themes';
import { useState } from 'react';
import { ArrowUp, Box, Mail, Moon, Sailboat, Sun } from 'lucide-react';
import { BlockBurst } from './BlockBurst';
import styles from './Backwaters.module.css';

export function Backwaters() {
  const { resolvedTheme } = useTheme();
  const [across, setAcross] = useState(false);
  const [inverted, setInverted] = useState(false);

  return (
    <footer className={styles.footer} data-sailing={across} data-inverted={inverted}>
      <div className={styles.inner}>
        <div className={styles.row}>
          <span>© {new Date().getFullYear()} Mohammed Shaad N</span>
          <a href="#connect" aria-haspopup="dialog"><Mail size={16} /> Write a note</a>
          <a href="#top">Back to top <ArrowUp size={14} /></a>
        </div>
        <div className={styles.controls} role="group" aria-label="Explore the Kerala backwaters">
          <button type="button"
            aria-label={`${across ? 'Sail back' : 'Set sail'}. Sail a houseboat across the Kerala backwaters`}
            aria-pressed={across} onClick={() => setAcross(!across)}>
            <Sailboat size={15} /> {across ? 'Sail back' : 'Set sail'}
          </button>
          <button type="button" onClick={() => setInverted(!inverted)}>
            <span className={styles.dayAction}><Moon size={15} /> Night view</span>
            <span className={styles.nightAction}><Sun size={15} /> Day view</span>
          </button>
          <span className={styles.hint}><Box size={14} aria-hidden="true" /> Hold to break blocks</span>
        </div>
      </div>
      <div className={styles.scene}>
        <div className={styles.glints} />
        <div className={styles.boat} />
        <BlockBurst night={(resolvedTheme === 'dark') !== inverted} onTap={({ x, y }) => {
          // The short-tap targets follow the channel and lighthouse in both scenes.
          if (x > .23 && x < .81 && y > .62 && y < .87) setAcross(value => !value);
          if (x > .8 && x < .91 && y > .12 && y < .62) setInverted(value => !value);
        }} />
      </div>
    </footer>
  );
}
