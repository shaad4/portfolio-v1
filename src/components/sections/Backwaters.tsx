'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUp, Mail, Moon, Sailboat, Sun } from 'lucide-react';
import styles from './Backwaters.module.css';

function KeralaScene() {
  const [across, setAcross] = useState(false);
  const [inverted, setInverted] = useState(false);

  return (
    <div className={styles.scene} data-sailing={across} data-inverted={inverted}
      role="group" aria-label="Explore the Kerala backwaters">
      <div className={styles.world} aria-hidden="true">
        <div className={styles.sky}>
          <div className={styles.stars} />
          <div className={styles.sun} />
          <svg className={styles.birds} viewBox="0 0 76 28" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M0 13h4v2h3v2h4v-2h3v-2h4M28 4h4v2h3v2h3V6h3V4h4M50 20h4v2h3v2h4v-2h3v-2h4" />
          </svg>
        </div>
        <Image className={styles.island} alt="" src="/backwaters.webp" width={1880} height={627}
          sizes="(max-width: 56rem) 100vw, 850px" draggable={false} />
        <div className={styles.beacon} />
        <div className={styles.windows} />
        <svg className={styles.glints} viewBox="0 0 300 100">
          <path d="M65 71h2v-2h1v2h2v1h-2v2h-1v-2h-2ZM158 59h2v-2h1v2h2v1h-2v2h-1v-2h-2ZM236 72h2v-2h1v2h2v1h-2v2h-1v-2h-2ZM130 72h2v-2h1v2h2v1h-2v2h-1v-2h-2Z"/>
          <path d="M110 60h9v1h-9ZM96 76h12v1H96ZM139 68h7v1h-7ZM150 76h12v1h-12ZM192 61h6v1h-6ZM173 72h9v1h-9ZM224 70h6v1h-6Z" />
        </svg>
        <div className={styles.boat}>
          <Image src="/kettuvallam.webp" width={540} height={180} alt="" sizes="170px" draggable={false} />
        </div>
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.sail}
          aria-label={`${across ? 'Sail back' : 'Set sail'}. Sail a houseboat across the Kerala backwaters`}
          aria-pressed={across} onClick={() => setAcross(!across)}>
          <Sailboat size={15} /> {across ? 'Sail back' : 'Set sail'}
        </button>
        <button type="button" className={styles.switch} onClick={() => setInverted(!inverted)}>
          <span className={styles.dayAction}><Moon size={15} /> Night view</span>
          <span className={styles.nightAction}><Sun size={15} /> Day view</span>
        </button>
      </div>
    </div>
  );
}

export function Backwaters() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <span>© {new Date().getFullYear()} Mohammed Shaad N</span>
        <a href="#connect" aria-haspopup="dialog"><Mail size={16} /> Write a note</a>
        <a href="#top">Back to top <ArrowUp size={14} /></a>
      </div>
      <KeralaScene />
    </footer>
  );
}
