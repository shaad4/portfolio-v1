'use client';

import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import styles from './Tools.module.css';

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className={styles.time} title="Local time in Kerala, India">
      <span>Kerala</span>
      <time dateTime={time || undefined}>
        {Array.from(time || '--:--:--', (digit, i) => <span key={i}><span key={digit}>{digit}</span></span>)}
      </time>
    </span>
  );
}

export function Tools() {
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => {
    const context = audio.current;
    if (!sound || !context) return;
    // Short, decaying noise burst for the sound of a mechanical switch.
    const buffer = context.createBuffer(1, Math.round(context.sampleRate * .035), context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() - .5) * .09 * Math.exp(-9 * i / samples.length);
    }
    function tap() {
      if (!context) return;
      const click = context.createBufferSource();
      click.buffer = buffer;
      click.connect(context.destination);
      click.start();
    }
    function handle(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a, button:not([data-level]), summary')) tap();
    }
    tap();
    document.addEventListener('click', handle);
    return () => document.removeEventListener('click', handle);
  }, [sound]);

  function toggle() {
    if (!window.AudioContext) return;
    audio.current ??= new AudioContext();
    void audio.current.resume();
    setSound(!sound);
  }

  return (
    <div className={styles.tools} role="region" aria-label="Local time and preferences">
      <LocalTime />
      <button type="button" onClick={toggle} aria-label="Interface sounds" aria-pressed={sound}
        data-hint={sound ? 'Mute sounds' : 'Enable sounds'}>
        {sound ? <Volume2 /> : <VolumeX />}
      </button>
      <ThemeToggle />
    </div>
  );
}
