'use client';

import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useInterfaceSounds } from './useInterfaceSounds';
import { ThemeToggle } from './ThemeToggle';
import styles from './Tools.module.css';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    const compact = window.matchMedia('(max-width: 36rem)');
    let timer: number | undefined;
    function sync() {
      window.clearInterval(timer);
      if (compact.matches) return;
      update();
      timer = window.setInterval(update, 1000);
    }
    sync();
    compact.addEventListener('change', sync);
    return () => {
      compact.removeEventListener('change', sync);
      window.clearInterval(timer);
    };
  }, []);
  return (
    <span className={styles.time} title="Local time in Kerala, India">
      <span>Kerala</span>
      {time ? (
        <time dateTime={time}>
          {Array.from(time, (digit, i) => <span key={i}><span key={digit}>{digit}</span></span>)}
        </time>
      ) : <i aria-hidden="true" className="skeleton w-14 h-3 self-center" />}
    </span>
  );
}

export function Tools() {
  const { enabled: sound, toggle } = useInterfaceSounds();

  return (
    <div className={styles.tools} role="region" aria-label="Local time and preferences">
      <LocalTime />
      <button type="button" onClick={toggle} data-silent="" aria-label="Interface sounds" aria-pressed={sound}
        data-hint={sound ? 'Mute sounds' : 'Enable sounds'}>
        {sound ? <Volume2 /> : <VolumeX />}
      </button>
      <ThemeToggle />
    </div>
  );
}
