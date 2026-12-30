'use client';

import Image from 'next/image';
import { useState } from 'react';
import { MonitorPlay, ChartNoAxesColumn } from 'lucide-react';
import styles from './LoopPreview.module.css';

const screens = [
  { id: 'journey', title: 'Live session', icon: MonitorPlay, width: 909, height: 937,
    alt: 'Loop showing a browser session alongside the steps its agent took to find a contact form.' },
  { id: 'report', title: 'UX report', icon: ChartNoAxesColumn, width: 674, height: 962,
    alt: 'Loop report highlighting two confusing controls, with a screenshot and suggested fix for each.' },
];

export function LoopPreview() {
  const [screen, setScreen] = useState(screens[0]);

  return (
    <div className={styles.preview}>
      <div className={styles.window}>
        <Image key={screen.id} data-screen={screen.id} alt={screen.alt}
          src={`/projects/loop-${screen.id}.png`} width={screen.width} height={screen.height}
          sizes="(max-width: 44rem) 90vw, 600px" />
      </div>
      <div className={styles.switcher} role="group" aria-label="Loop screenshots">
        {screens.map(item => (
          <button key={item.id} type="button" aria-pressed={item === screen} onClick={() => setScreen(item)}>
            <item.icon size={15} strokeWidth={1.8} /> {item.title}
          </button>
        ))}
      </div>
    </div>
  );
}
